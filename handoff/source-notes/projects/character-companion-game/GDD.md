# Character Companion Game: Practical Solo Dev Roadmap

## Purpose

This document exists to prevent overengineering, analysis paralysis, and scope explosion.

**The goal is NOT to build:**

* A perfect engine
* A scalable SaaS architecture
* A revolutionary AI platform
* A giant VN framework

**The goal is:** Ship a small, emotionally engaging character interaction prototype publicly.

---

## Core Project Vision

A lightweight character interaction app/game focused on:

* Attachment, interaction, personality, atmosphere, and character appeal.

The experience should feel:

* Cozy, personal, expressive, reactive, and expandable.

---

## Non-Goals (v0.1)

The following are explicitly **OUT OF SCOPE** for the prototype:

* Custom engine / Plugin framework / Modding SDK
* Multiplayer / Open world systems
* Full procedural AI simulation / Dynamic memory architecture
* Infinite content generation / Massive customization systems / Character creator
* Complex inventory systems / Huge progression trees
* Enterprise architecture / Generic reusable framework / Marketplace support
* Cloud backend / Authentication systems

**Rule:** If an idea does not directly improve emotional interaction, immersion, or shipping speed, it is postponed.

---

## Version Strategy (V0.1: Public Prototype)

* **Main Objective:** Release something small publicly. It does not need to be perfect, scalable, or final.
* **The Only Goal:** Prove the interaction loop is emotionally engaging.

### Core Features (Allowed)

* **Character Presentation:** One character only, static image or minimal animation, expression swapping, optional idle breathing/blinking.
* **Interaction:** Click/tap interaction, dialogue responses, affection variable, simple mood states.
* **UI:** Main interaction screen, dialogue box, simple settings menu, save/load.

### Optional Features (If easy)

* TTS, local AI integration, outfit switch, time-of-day background, headpat interaction, audio ambience.

---

## Development Philosophy

* **Important Rule:** Hardcoded is allowed. Temporary solutions are allowed. Messy code is allowed. Premature abstraction is **NOT** allowed.
* **Emotional Priority Order:**
    1. Character appeal
    2. Interaction feel
    3. Presentation
    4. Responsiveness
    5. Stability
    6. Technical quality
    7. Scalability (Remove if it hurts shipping speed)

---

## Production Constraints

* **Time Constraint:** 3–14 days. If the scope exceeds this, cut features.
* **Asset Strategy:** Reuse existing artwork, placeholder UI, simple backgrounds, minimal animation, single pose/room, recycled expressions. Avoid spending months on assets before gameplay validation.
* **Technical Direction:** Unity engine. Build only what the prototype needs.

---

## Suggested Systems

1. **Character Controller:** Expression, dialogue, affection, animation state.
2. **Dialogue System:** Display text, trigger reactions, change affection.
3. **Save System:** Save affection, settings, and progression flags.
4. **Interaction System:** Clicks, hover interactions, cooldowns.

---

## Future-Proofing & AI

* **Future-Proofing:** Only extract reusable systems *after* the prototype works and users respond positively. No abstraction before validation.
* **AI Integration:** Optional enhancement. The project must function without AI. Do not build around AI; build around character interaction.

---

## Daily Workflow & Anti-Paralysis

* **Daily Loop:** 1. Choose one small task (e.g., dialogue box, blinking).
    2. Finish it.
    3. Test immediately in-engine.
    4. Stop expanding scope.
* **Anti-Paralysis Rules:**
    1. No rewriting systems unless blocked.
    2. No rebuilding architecture during prototype phase.
    3. No researching replacement technologies mid-development.
    4. No "future-proof" systems before release.
    5. Shipping is more important than elegance.

---

## Prototype Checklist

### Foundation

- [ ] Create Unity project
- [ ] Create main scene
- [ ] Import artwork
- [ ] Create basic UI

### Character

- [ ] Display character
- [ ] Expression switching
- [ ] Idle state
- [ ] Basic reactions

### Dialogue

- [ ] Dialogue box
- [ ] Dialogue progression
- [ ] Random dialogue pool
- [ ] Affection variable

### Interaction

- [ ] Click interaction
- [ ] Hover interaction
- [ ] Simple interaction cooldown

### Persistence

- [ ] Save affection
- [ ] Save settings
- [ ] Load system

### Audio/Polish/Release

- [ ] Ambience, UI sounds, optional TTS
- [ ] Main menu, basic settings, export build
- [ ] Itchio page, screenshots, upload, devlog, gather feedback

---

## Success Criteria

Success is defined by users downloading, commenting on, and remembering the character. It is **NOT** defined by elegant architecture or reusable frameworks.

**Final Reminder:** A small released project teaches more than a massive unfinished system.