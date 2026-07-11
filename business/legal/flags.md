# Legal & Compliance Flags

⚠️ **This file lists items needing attention or licensed review. The privacy policy and ToS shipped on the site are solid standard templates but have NOT been reviewed by an attorney — get a one-time review (~$500–1,500) before meaningful revenue.**

## 1. Trademark — "Nexoz" / "Nexoz Studio" / "Nexoz Digital"

Lower risk than the earlier standalone "Nexo" naming: "Nexoz" is a distinct coined word, and the crypto lender that prompted the original flag (nexo.com, "Nexo") is a closer match to the bare word "Nexo" than to "Nexoz." Still worth diligence before spending on brand equity:
- [ ] Run a USPTO TESS search for "Nexoz," "Nexoz Studio," and "Nexoz Digital" in classes 35 (advertising/business services) and 42 (design/tech services)
- [ ] Consider filing our own mark once revenue justifies (~$350/class DIY)
- Mitigation: always use the full "Nexoz Studio" (never bare "Nexoz") in legal/formal contexts, and keep the "by Nexoz Digital" attribution visible on the site footer as evidence of consistent, non-confusing use.

## 2. AI-generated content — commercial use & copyright

- **Copyright:** under current US Copyright Office guidance, purely AI-generated images have limited copyright protection; human-authored arrangements/edits are protectable. Our ToS §5 already discloses this to clients. Keep human-edit records (working files) as evidence of authorship contribution.
- **Tool licenses (verify current terms before onboarding each tool):**
  - [ ] Confirm paid/commercial tier on every generation tool used for client work (free tiers often restrict commercial use or take broad licenses)
  - [ ] Keep a per-tool license notes file; recheck quarterly (terms change fast)
- **Client materials:** ToS §5–6 put rights warranty on the client for materials they provide. Keep that.

## 3. Advertising law (our clients' ads = our output)

- FTC truth-in-advertising: never fabricate testimonials, results claims, or before/afters that didn't happen. Our QA gate includes a claim check.
- **Industry-specific:** dental/medical (no misleading health claims; some states restrict patient imagery), real estate (MLS rules on altered photos — **virtual staging must be disclosed as virtually staged**; never alter structural elements in listing photos), contractors (visualizations carry the "illustrative, not construction document" disclaimer — shipped in SOP-05).
- [ ] Add a one-page "client content standards" to onboarding (what we won't produce).

## 4. AI disclosure

- Emerging state laws (e.g., synthetic media/deepfake statutes) target deceptive uses and likenesses, not product scenes. Our practices (no real-person likenesses without consent, staging disclosure, honest marketing) keep us clear. Recheck landscape every 6 months.
- [ ] Never generate a recognizable real person (including "AI models" resembling real people) without written consent.

## 5. Business formation & money (owner action)

- [ ] Form an LLC (Florida assumed in ToS §10 — change venue if formed elsewhere) + EIN
- [ ] Business bank account; sales tax nexus check (services generally exempt in FL, but digital goods rules vary by client state — ask the accountant)
- [ ] General liability + professional (E&O) insurance rider for creative services (~$40–80/mo)
- [ ] Independent-contractor agreement template before first hire (IP assignment + confidentiality clauses mandatory)

## 6. Privacy / data

- CCPA: we're under thresholds, but the privacy policy already grants CA rights (good practice, low cost).
- CAN-SPAM: outreach emails must include a working unsubscribe/opt-out and a physical address once sending at volume — [ ] add address to email footer when ESP is wired.
- Lead data lives in Supabase (US region recommended at project creation); service-role key stays server-side only (already enforced by the API route design).
