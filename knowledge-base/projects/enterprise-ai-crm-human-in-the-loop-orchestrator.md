# Enterprise AI CRM Human-in-the-Loop Orchestrator — source-grounded notes

- **Candidate:** [Enterprise-AI-CRM-Human-in-the-Loop-Orchestrator](../../handoff/projects/enterprise-ai-crm-human-in-the-loop-orchestra-0da98e5.md)
- **Source root:** `D:\Development\WEB Development\Enterprise-AI-CRM-Human-in-the-Loop-Orchestrator`
- **Reviewed scope:** README claims; FastAPI startup and WhatsApp webhook; guardrail and AI response generation; conversation approval, edit, reject, and human-send routes; SQLAlchemy models; messaging adapters; WebSocket manager; selected dashboard behavior; test source.
- **Evidence level:** Source checked; test source read, not run. Partial system review, not a full audit of the 192 source-like files.
- **Human keep/document decision:** Pending.

This is a customer communication workflow rather than a game. The reviewed implementation receives WhatsApp or simulator messages, stores conversation state, applies a keyword guardrail, builds business context for an OpenAI-compatible model, and places suggestions into a human review flow. The README describes a production-grade, multi-channel, multi-tenant orchestrator; the inspected implementation supports some of that shape, while several advertised guarantees are not present in the reviewed paths.

## Inbound message and guardrail flow

The WhatsApp webhook accepts either Meta-shaped events or a flat simulator payload. It handles incoming text and simplified media placeholders, creates or finds a client by phone number, finds or creates an active conversation, stores the inbound message, and broadcasts a `new_message` event to connected dashboards. Meta delivery/read status callbacks update the stored message found by external ID and broadcast a status event.

Before invoking the AI, the webhook loads the active configuration and runs `GuardrailEngine.prescan_message`. The detector lowercases the message, then checks for literal substrings from hard-coded Spanish lists for social/political topics, abuse, legal topics, and medical or emergency topics. A match in the high-risk lists marks the user message as a violation, stores the classification and matched words in its metadata, broadcasts a security alert, and returns without creating an AI response. A configured forbidden business topic is classified as `out_of_scope` but remains safe to answer; it continues toward the model.

This is a deterministic keyword screen, not semantic moderation. Phrases without one of the listed substrings can pass through, and benign text containing a listed substring can be stopped. The detector itself has no language-aware normalization beyond lowercasing and no human review stage before the webhook blocks a match.

Source: `server\routers\whatsapp.py`, `server\guardrail\engine.py`, and `server\models.py`.

    guardrail_result = GuardrailEngine.prescan_message(message_content, forbidden_topics)
    if guardrail_result.classification in ["security_violation", "legal_violation", "medical_violation"]:
        user_msg.is_violation = True
        await db.commit()
        await manager.broadcast_security_alert(sender_phone, f"Violation: {guardrail_result.classification}")
        return {"status": "blocked", "reason": "sentinel_violation"}

The README says flagged messages receive a cold neutral response. In the webhook path reviewed here, the flagged incoming message is recorded and the dashboard is alerted, but no neutral reply is sent to the customer. `AIAgent` contains a separate post-model neutral-response override, but the webhook returns before reaching it for these classifications.

## AI context and response rules

If AI is disabled for the conversation, the webhook returns after saving the user message. Otherwise `AIAgent` builds a prompt from the active business identity, configured rules and intent mappings, active datasets, active products, forbidden business topics, and up to five recent orders. It also appends up to five prior user/assistant turns from an in-memory context dictionary keyed by the phone number. It does not load prior chat messages from the database into that model history; this conversational context is lost when the process restarts.

The model call uses an OpenAI-compatible chat-completions client and asks for structured JSON containing the reply, classification, intent, order details, knowledge flag, and self-assessed confidence. If the response is not valid JSON, the code falls back to treating the raw completion as an ordinary in-scope reply with confidence 50. Confidence is the model's own number, not a separately calibrated score.

After inference, the agent adjusts its result:

- High-risk classifications are assigned zero confidence and a neutral template response.
- An order request is forced below the configured auto-response threshold so it should require human review.
- Out-of-business-scope requests are given a friendly redirect and are not treated as security violations.
- A commercial answer flagged as outside the knowledge base is capped at confidence 25.
- Other in-scope answers keep the model's self-assessment.

There is a source-level casing mismatch in the business-boundary handoff. `AIAgent` assigns the intent `Out_of_Scope`, while the webhook checks for the exact lower-case string `out_of_scope` before forcing escalation. The checked code therefore does not reliably apply the webhook's “always escalate” branch to the agent's own out-of-scope intent. The model may still be held by the confidence thresholds, but that is a different rule.

Source: `server\services\ai_agent.py`, `server\guardrail\engine.py`, and `server\routers\whatsapp.py`.

## Confidence routing and human review

The webhook stores each generated reply as a `Message` with its content, confidence, metadata, and status. Its routing rules are:

| Condition | Stored state / action |
|---|---|
| Intent equals the webhook's lower-case out-of-scope token | Pending, intended to escalate |
| Confidence meets auto-response threshold | Stored as `sent` |
| Confidence meets review threshold but not auto threshold | Stored as `pending`; schedules delayed task when configured |
| Confidence below review threshold | Stored as `pending` for manual review |
| Human approval | Marks the message `sent`, may create an order, then calls the channel adapter |
| Human rejection | Deletes the suggestion and records a generic audit-log event |

    elif confidence >= auto_threshold:
        msg_status = "sent"
    elif config and confidence >= config.review_threshold:
        msg_status = "pending"
        should_delay_send = True

The automatic branches currently change database status but do not call `MessagingHubService` or a WhatsApp adapter. The delayed task also only changes a still-pending row to `sent` and broadcasts an update. So `sent` in these paths is not proof that a message was delivered. The model comment describes `auto_send_delay` in seconds, while `delayed_auto_send` multiplies its argument by 60 as minutes; the default numeric value is therefore treated as minutes by this task. The automatic-delivery path and its delay need source changes before the README's auto-reply diagram matches this code.

The explicit approval route requires an authenticated user. It loads the message and conversation, changes status to `sent`, optionally creates an order from the message metadata, commits, broadcasts the update, and calls the channel adapter. It does not verify that the message is still pending or AI-generated. Repeating approval can therefore attempt another send and, for an order suggestion, another order. Adapter failure is also not reflected back into the message status: the route records `sent` before sending and does not convert a false return into a failed status.

Editing changes the stored suggestion; it does not send it. The dashboard exposes the edit and approval actions separately. Rejecting deletes the message and writes a generic `REJECT_MESSAGE` audit event. The browser updates approval/edit/reject state optimistically and restores the prior local state if its API call fails.

Sources: `server\routers\conversations.py`, `server\routers\whatsapp.py`, `server\services\messaging_hub.py`, `server\services\whatsapp_service.py`, `client\src\components\ChatDashboard.tsx`, and `client\src\components\ChatWindow.tsx`.

## Orders and channel adapters

When an approved suggestion contains `requires_order_creation` and `order_details`, the approval route resolves each product ID from the product table and uses the current database price, then creates a pending order with currency `CRC`. This is a useful separation from model-provided pricing, but the reviewed route does not check available stock or decrement it. The approval handler does not enforce a one-time transition before creating the order.

The WhatsApp adapter defaults to a mock driver; the Meta driver sends a text payload through the Graph API and returns an external message ID when one is present. Email, Instagram, and Messenger adapters only log the attempted send and return mock IDs in the inspected `MessagingHubService`; their presence in the adapter factory does not establish real channel integrations. Outbound media is also not implemented by the Meta driver's simplified text payload.

Human-authored messages and approved suggestions use the channel adapter. Both routes mark the message as `sent` before delivery and leave that status unchanged if the adapter returns failure. The auto-response and delayed-response branches do not call the adapter at all.

## Persistence, audit, and live dashboard

SQLAlchemy models separate clients, conversations, messages, AI configuration, datasets, products, orders, security audits, and operator audit logs. `Message` holds both inbound and outbound conversation records; `SecurityAudit` separately stores the model input, generated output, classification, confidence, latency, token count, status, reasoning, and matched keywords. Operator approval, edit, and rejection are represented in `AuditLog`, but rejected suggestion text is deleted from `Message` and the rejection audit stores only a generic description.

The WebSocket manager keeps a process-local list of sockets and broadcasts each event sequentially to every connected socket. Its limit counts broadcast calls globally and drops calls after 100 in a rolling second; it has no per-client queue, UUID event token, or replay store in the inspected implementation. The WebSocket endpoint accepts a socket without an authentication dependency in that route. The README's claimed idempotent event tokens and bounded slow-client queues were not found in the reviewed manager. The React dashboard consumes message and status broadcasts and reconnects after closure.

The models include `tenant_id` fields, but the reviewed webhook, conversation, active-config, and WebSocket paths do not scope their reads or broadcasts by tenant. These selected paths do not establish multi-tenant data isolation, despite that capability being described in the README.

## Boundaries and unfinished behavior

- Incoming webhook messages are stored with an external ID, but the inspected incoming flow does not check whether that ID was already processed before inserting a new message. Provider retries can therefore collide with the unique database field instead of being idempotently acknowledged.
- Security and legal/medical screening is substring-based. It is narrow, language-specific, and can create false positives and false negatives.
- Blocked categories stop before model generation, so the tested webhook behavior is no customer-facing neutral response.
- Automatic high-confidence and delayed responses are marked sent without invoking a delivery adapter; configured delay units also disagree with the task's minutes conversion.
- The webhook and agent use different casing for the out-of-scope intent token.
- The review route can approve any found message and does not guard against duplicate approval/order creation; message status can remain sent after channel failure.
- Channel adapters other than WhatsApp are mock implementations in the reviewed service.
- WebSocket broadcasts are in-memory and global; no tenant-specific subscription, authenticated socket, durable queue, or replay/idempotency behavior was found in this scope.
- `tenant_id` exists in the schema but does not appear in the reviewed data queries.
- The README's “production-grade,” full auditability, neutral response, idempotency, backpressure, and auto-reply claims are broader than the checked paths support. This note reports only the reviewed code, not a whole-project verdict.

## Reuse inference

Potentially reusable patterns, subject to redesign and validation:

- A clear event pipeline can separate inbound normalization, guardrail outcome, context construction, model classification, human decision, and provider delivery.
- Configurable confidence bands can distinguish immediate automation, review, and escalation; the delivery state should remain separate from the review decision and provider receipt.
- Keeping the current product price authoritative at order creation is safer than trusting a model-generated price. Add stock checks and idempotent order keys before applying it in a real commerce workflow.
- A relational conversation ledger plus a separate audit record provides useful traceability, but raw customer input/output needs an intentional retention and access policy.
- Channel adapters can isolate provider-specific delivery behind a shared interface. Real channel status, error handling, retries, and deduplication still need to be part of the contract.

These are reuse suggestions inferred from the source; they are not claims that the current implementation already provides those guarantees.

## Test evidence

Read, not run: `tests\test_guardrail.py` (literal trigger, safe message, business-boundary cases), `tests\unit\test_ai_agent.py` (unconfigured response and intent-mapping context), and `tests\test_zero_echo.py` (guardrail classification and neutral-response text assertions). `tests\test_hitl_pipeline.py.disabled` contains a disabled integration scenario for pending suggestion approval and mock-provider delivery; it is not an active test. No tests were run for this registry review.