# TrackA_Tourism_Rebuild — source-grounded landing-page workflow notes

- **Candidate:** [TrackA_Tourism_Rebuild](../../handoff/projects/tracka-tourism-rebuild-b123373.md)
- **Source root:** `BusinessDevelopment\TrackA_Tourism_Rebuild`
- **Reviewed scope:** landing-page composition, typed site content, pricing display, and WhatsApp call-to-action configuration
- **Evidence level:** Source checked, selected systems only.
- **Human keep/document decision:** Pending.

## Page content and visitor flow

The home page composes Hero, value propositions, process steps, pricing tiers, trust content, a CTA banner, and footer in that order. Most copy and links are centralized in a typed `siteContent` object, so components render configured sections rather than owning the content directly. The main conversion path is an external WhatsApp link.

Source: `src\app\page.tsx`, `src\data\siteContent.ts`, and `src\components\PricingTiers\PricingTiers.tsx`.

```tsx
const pricingTiers = siteContent.pricingTiers;

return (
  <section className={`${styles.pricingTiers} ${className}`} id="pricing">
    {pricingTiers.tiers.map((tier, index) => (
      <div key={index} className={`${styles.tier} ${tier.popular ? styles.popular : ''}`}>
        {/* Tier copy and CTA are rendered from siteContent. */}
      </div>
    ))}
  </section>
);
```

## Boundaries visible in source

- A separate `src\config\pricing.ts` defines pricing tiers, payment methods, and discounts, but the inspected pricing component reads `siteContent.pricingTiers`; no use of `pricingConfig` was found under `src` during this pass.
- A separate `whatsappConfig` file describes contact/buttons/business hours and includes a TODO to replace the contact number. The landing-page CTA links are defined independently in `siteContent.ts`, so the two configuration objects are not unified in the reviewed components.
- The page is a static marketing flow; booking, payment, and itinerary fulfillment are not implemented in the files reviewed.

## Reuse inference

The typed content model is useful when several UI sections need a consistent, editable source. For an app, the same pattern could hold project metadata and reusable-system summaries, while a separate service handles search and ingestion.

## Test evidence

Test files were not read; tests were not run in this review.
