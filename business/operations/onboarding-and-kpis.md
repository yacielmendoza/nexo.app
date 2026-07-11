# Client Onboarding & KPI System

## Onboarding checklist (new paying client — day 0 to day 7)

**Day 0 (payment received):**
- [ ] Welcome email (sequence 2 #1) with intake form link
- [ ] CRM status → `won`; create client folder structure `{Client}/{YYYY-MM}/…`
- [ ] Calendar: schedule 20-min onboarding call (or mark async if client prefers)

**Intake form fields:** brand assets (logo, colors, fonts) · offers & pricing to feature · promo calendar/seasonality · platforms in play · 3 admired brands · 3 competitors · voice notes ("we never say…") · access/delivery preferences.

**Day 0–2 (intake complete):**
- [ ] Build client brand profile (1-pager the production process reads from)
- [ ] Produce first batch (smallest promised unit, fastest win first)

**Day 3:** first delivery + sequence 2 #2. **Day 14:** publication check (seq 2 #3). **Day 30:** value review (seq 2 #4).

**Offboarding (cancel/pause):** deliver everything owed, export their assets, exit note (reason coded: budget / usage / quality / seasonality / ghost), 90-day win-back reminder.

---

## KPI definitions & targets

**Acquisition**
| KPI | Definition | Early target |
|---|---|---|
| Outreach touches/wk | Personalized first-touches sent | 100 |
| Sample rate | Samples delivered ÷ touches | ≥ 20% |
| Sample→paid | Paid within 30d of sample ÷ samples | ≥ 15% |
| Site conversion | Lead form submits ÷ unique visitors | ≥ 3% (landing pages ≥ 8%) |
| CAC | Sales+marketing spend ÷ new clients | < $700 |

**Revenue**
| KPI | Definition | Target |
|---|---|---|
| MRR | Sum active subscriptions | $10k by month 6 (≈11 clients) |
| Project revenue | Non-recurring, monthly | 30–50% of total early |
| ARPU | MRR ÷ subscription clients | ≥ $900 (mix goal) |

**Retention & delivery**
| KPI | Definition | Target |
|---|---|---|
| Logo churn | Cancels ÷ active, monthly | < 7% early, < 4% mature |
| Publication rate | Clients who published our work this month ÷ active | ≥ 80% (north star) |
| On-time delivery | Batches delivered within SLA ÷ batches | ≥ 95% |
| Revision cycles | Avg rounds to acceptance | ≤ 1.5 |
| QA escapes | Client-caught defects, monthly | 0 |

**Weekly metrics ritual (Fri, 30 min):** update the tracker (Supabase leads table gives acquisition numbers via the queries in `automations.md`; revenue from Stripe once wired), one sentence per red metric: cause + this week's fix. No dashboards until the numbers deserve them — a simple sheet beats an unused BI tool.

## Capacity model

Solo operator ≈ 12–15 subscription clients at Growth-tier scope (2–4 h/client/wk all-in). At 80% capacity for 2 consecutive weeks: raise prices for new clients AND start the first contractor (creative QA/production, $30–50/h, trained on SOPs + QA gate). Hiring doc: score test candidates by running SOP-06 on a dummy business — judge taste, speed, checklist discipline.
