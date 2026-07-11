# Nexoz Studio Brand Guide

## Brand story

Nexoz (from *nexus* — the connection point) exists because world-class visuals became a luxury good, and small businesses were priced out for decades. Nexoz Studio, the visual-production arm of Nexoz Digital, adds the missing ingredient AI alone can't provide — taste — and connects Main Street businesses to big-brand creative power. We are the nexus between AI capability and business results.

## Brand personality

- **Confident, not hyped.** We show output; we don't shout about AI. AI is the engine, results are the product.
- **Straight-talking.** SMB owners smell agency-speak instantly. Short sentences. Concrete numbers. No jargon.
- **Generous.** The free sample is the brand: we prove value before asking for money.
- **Fast.** Speed is part of the visual identity (turnaround times appear in copy as proof, not fine print).

## Voice & tone rules

1. Lead with the outcome ("Close bigger jobs"), never the technology ("We use diffusion models").
2. Name the customer's world precisely (shingle colors, ASINs, MLS, DoorDash) — niche fluency is the trust signal.
3. Honest about AI: we say we use it, and we say humans direct it. Never imply photographs of things that don't exist are real client results.
4. Numbers over adjectives: "72 hours" beats "lightning fast."

## Logo

- **Mark:** four nodes connected in an "N" — the nexus motif, shared with the parent Nexoz Digital mark. Files: `public/brand/nexo-mark.svg`, full lockups in `nexo-logo-dark.svg` / `nexo-logo-light.svg`, favicon `app/icon.svg`.
- Wordmark lockup: **Nexoz** (bold, tight tracking, full-brightness) + **Studio** (medium weight, muted tone) — same two-tone pattern the parent site uses for "Nexoz Digital."
- Clear space: one node-diameter around the mark. Don't recolor the gradient, rotate, or add effects.

## Color system

| Token | Hex | Use |
|---|---|---|
| Ink 950 | `#07090F` | Page background |
| Ink 900 | `#0A0E1A` | Surfaces, logo field |
| Ink 800 | `#111627` | Cards |
| Ink 100–400 | `#DDE0EB`–`#5B6584` | Text hierarchy on dark |
| Signal 500 | `#6D5CFF` | Primary actions, brand accent |
| Signal 300/400 | `#B0A6FF`/`#8D7FFF` | Hover, links on dark |
| Pulse 500 | `#00D4FF` | Gradient partner, highlights only |
| Amber glow | `#FFB547` | Sparing warmth (badges, stats) |

Brand gradient: Signal 500 → Pulse 500 at ~100°. Use for emphasis moments only (hero keyword, CTA glow, mark) — never body text.

Accessibility: body text on Ink 950 uses Ink 100/200 (AA+). Signal 500 on white and white on Signal 500 both pass AA for large text/buttons.

## Typography

- **Primary:** Inter (fallback: system UI stack — this is what the site ships for zero-latency loading).
- Headlines: bold (700), tight tracking (-0.02em). Body: regular (400), relaxed line height (1.6).
- Numbers/stats: bold, oversized — stats are a brand element.

## Imagery rules

- Show *categories of output* (product scenes, dishes, renders, ad layouts) in a dark, premium frame.
- Client work may only be shown with permission; concept pieces must be labeled "Concept preview."
- Never show raw AI artifacts (mangled hands/text). Everything public passes the QA checklist.

## Application checklist (any new asset)

- [ ] Dark ink field or white field only
- [ ] One gradient moment max per composition
- [ ] Outcome-led headline, number-backed proof
- [ ] Correct logo file, clear space respected
- [ ] Passes voice rules 1–4 above
