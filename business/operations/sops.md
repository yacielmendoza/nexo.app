# Standard Operating Procedures

Every deliverable follows the same spine: **Intake → Produce → QA → Deliver → Revise → Archive.** Niche/service specifics below. Tools referenced generically — use whatever image stack is current (GPT Image, Flux, Midjourney, Nano Banana + an editor); the SOP is tool-agnostic on purpose.

---

## SOP-01 · Meta Ads Creative batch

1. **Intake:** offer, audience, promo dates, brand kit, past winners/losers (ask for Ads Manager screenshots), placements needed.
2. **Angles:** write 3–5 hooks BEFORE generating (pain, aspiration, proof, offer, curiosity). Each creative = one hook.
3. **Produce:** generate backgrounds/scenes per hook; compose headline overlays in the editor (never rely on model-rendered text for final type). Export 1:1, 4:5, 9:16 per concept.
4. **QA:** checklist below + Meta text-ratio sanity + claim check (no unsubstantiated results promises — FTC).
5. **Deliver:** shared drive folder `{Client}/{YYYY-MM}/ads/`, files named `{client}-{hook}-{variant}-{ratio}`. Include a launch note: which hooks to test against which, suggested budget split.
6. **Revise:** within 48h of feedback. **Archive:** record hook → performance when client shares results; feed the next batch.

## SOP-02 · AI Product Photography

1. **Intake:** client's product photos (3+ angles, daylight), marketplace requirements, reference brands ("shoot it like Apple/Nike"), scenes wanted.
2. **Produce:** cut out product → generate scenes/compositing with product preserved (product must be THEIR product — generate context, not the product itself). Mains: pure white, compliant framing. Lifestyle: AI models/environments allowed and disclosed.
3. **QA:** product fidelity side-by-side with source (label, proportions, color); marketplace compliance; artifact sweep.
4. **Deliver:** full-res + web-res, named per marketplace slot (`main`, `lifestyle-1`, `infographic-1`…).

## SOP-03 · Brand Identity

1. **Intake call:** positioning, competitors, taste references (have them react to 6 style tiles), usage list.
2. **Concepts:** 3 distinct directions — AI for exploration breadth, human refinement in vector for the chosen mark (logos must ship as clean SVG/vector, never raster AI output).
3. **System:** colors (with contrast checks), type pairing, usage rules → brand guide PDF from the standard template.
4. **QA + deliver:** mockups on real applications; hand off source files + guide; walk-through call on Complete/Premium.

## SOP-04 · Monthly Social Content

1. **Monthly plan (by the 20th for next month):** 1-page calendar (themes, promos, seasonal hooks) → client approves async.
2. **Produce in one batch:** templates keep brand consistency; mix formats (post/carousel/story). Captions + hashtags in a single doc.
3. **QA + deliver by the 25th:** full month in `{Client}/{YYYY-MM}/social/` + calendar mapping file→date. Offer scheduler setup on higher tiers.

## SOP-05 · Remodel Visualization

1. **Intake:** job-site photo(s), exact materials (manufacturer/line/color), scope notes.
2. **Produce:** image-to-image on the ACTUAL property photo; match materials faithfully; generate 2–3 material/color variants if quoted.
3. **QA:** structure fidelity (same house, same lot), material accuracy, realism sweep. Add the disclaimer footer: *"Illustrative visualization — not a construction document."*
4. **Deliver:** before/after slide (client's proposal template or ours) within 48–72h.

## SOP-06 · Free Sample / Visual Audit (sales-critical — treat as production)

1. Time-box: ≤ 25 min production. Same QA gate as paid work — the sample IS the brand.
2. Audit email structure: compliment → 2–3 specific gaps w/ screenshots → samples → ONE recommendation with price → single CTA.
3. Log: CRM status → `audit_sent`, note what was sent. Follow email sequence 1.

---

## Universal QA gate (run before ANY delivery, including samples)

- [ ] Anatomy/artifact sweep: hands, eyes, edges, reflections, duplicated objects
- [ ] Text: no garbled model-rendered text; all final type set in editor
- [ ] Brand: colors/logo/voice match the client's kit
- [ ] Fidelity: client's actual product/property/dish is recognizably theirs
- [ ] Rights: no third-party logos/likenesses we don't have rights to; model licenses OK for commercial use (see legal flags)
- [ ] Compliance: platform rules (Meta, Amazon) + industry rules (health claims, financial claims) respected
- [ ] Technical: correct dimensions, resolution, color space, file naming
- [ ] The squint test: would a pro photographer/designer sign this?

**Two-strike rule:** any QA miss that reaches a client → root-cause note in the ops log + checklist item added within 24h.

---

## Weekly ops cadence (solo-operator version)

- **Mon:** pipeline review (CRM statuses), plan week's production queue, 20 outreach touches
- **Tue–Thu:** production blocks AM (client work), outreach + samples PM
- **Fri:** deliveries wrap, client check-ins, metrics review (see kpis-and-analytics.md), next-week queue
- **Monthly:** client value reviews (email seq 2 #4), churn/pause audit, pricing/capacity check at >80% utilization → raise prices or add contractor
