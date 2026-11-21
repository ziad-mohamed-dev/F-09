---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: []
---

# Counter Wrap — order screen

Mode: Operate. Scope: the Arabic RTL order screen. Tracking and staff inherit the visual system, not the order screen composition.

## Direction contract

**THESIS:** Make the order form usable immediately. The approved desktop comp is the reference to reproduce, not a mood board.

**OWN-WORLD:** Deep plum navigation and action, warm oatmeal paper, dark Arabic type, an ivory handwritten wordmark, and a branded takeaway cup. Use the measured region map and separate artwork from live labels and controls.

**STORY:** The customer sees Coffee of the Day, limited availability, and the mock price, then enters a first name and cup quantity, sees the total, and submits.

**FIRST VIEWPORT:** Match the approved 1586 × 992 desktop comp: full-width plum header, order form on the left, product and cup photo on the right, torn-paper seam between them. Adapt for phones without making the image crowd out the form.

**FORM:** Counter Wrap. `seed: none (pinned)`. User approval: “i loved the design in the Counter Wrap image generated i want it exactly like that.”

**FINISH:** unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Local references

- Approved desktop comp: `.impeccable/mocks/counter-wrap-approved.png`
- Authored region map: `.impeccable/build/counter-wrap-regions.json`
- Measured spec: `.impeccable/build/spec.json`

Keep these files local. Do not reroll Counter Wrap. Use the finished order screen and `DESIGN.md` as the references for tracking and staff. Carry over typography, palette, controls, and spacing. Do not repeat the photo or split layout on those screens.
