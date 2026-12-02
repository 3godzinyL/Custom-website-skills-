# Product definition: from radar to a thin, testable MVP

The radar says what the category expects. This file turns that into **what to build first
and why**: who the user is, the job, the core loop, the first value moment, the smallest
scope that proves the idea, how users come back, how it earns, and how you will know.

## Contents
1. Users, jobs and journeys
2. The core loop and the aha moment
3. Activation, and the first-run experience
4. MVP scope: MoSCoW, RICE, the cut line
5. Retention and engagement levers
6. Notifications and permissions strategy
7. Monetization and packaging
8. Metrics: the tree, the events, the experiments
9. Content, copy and onboarding text
10. Accessibility, localisation, offline
11. Idea board and directions for apps
12. Risks: the four questions

---

## 1. Users, jobs and journeys

- **Personas, but lean**: 2–3 people with a situation, not demographics: "Marta, prowadzi 3
  salony, rezerwacje w Excelu, traci 5 h tygodniowo na odwoływanie wizyt". Each persona needs
  *the trigger* that makes them look for a solution and *the alternative* they use today.
- **Jobs to be done** — functional ("zaplanować dzień"), emotional ("czuć, że panuję nad tym"),
  social ("żeby zespół widział postęp"). Rank by frequency × pain.
- **Buyer ≠ user**: map who pays, who uses, who approves (security/IT), who is affected
  (customers). Each has a different "yes" condition.
- **Journey map** of the main persona from trigger → discovery → sign-up → first value →
  habit → renewal/referral, with the places where users drop (from the radar's complaints).

## 2. The core loop and the aha moment

- **Core loop**: the smallest repeated sequence that delivers value — *trigger → action →
  reward → investment (data/time that makes the next round better)*. Write it as one sentence
  and one diagram. Everything in the MVP serves this loop; everything else waits.
- **Aha moment**: the first time the user *feels* the promise (the first plan generated, the
  first message synced, the first trade mirrored on paper, the first report shared). Define it
  observably ("created ≥ 1 plan and opened it the next day").
- **Time-to-value budget**: from the radar, the fastest leader's time to aha is the bar;
  set a target (e.g. ≤ 3 min, ≤ 5 screens, no sign-up before value if possible).

## 3. Activation, and the first-run experience

- **Activation metric** = the early behaviour that predicts retention (not "installed").
- First-run principles: show the product before asking for permissions and sign-up when
  possible; ask only what personalises the first value; pre-fill with sensible defaults/
  templates/sample data; one primary action per screen; progress visible; skippable steps
  with defaults; ask for notification/location/camera permission **in context**, after the user
  sees why (a pre-prompt explaining the benefit), never at launch.
- **Empty states** are onboarding: say what goes here, offer the one action, show a sample.
- **Sign-up**: social/passkey/e-mail magic link; verify when needed, not first; account is
  needed for sync/payment, not for trying; "continue as guest" if the loop allows.
- Failure states of the first run (no network, denied permission, wrong data) must lead
  somewhere useful.

## 4. MVP scope: MoSCoW, RICE, the cut line

1. List every candidate feature from the ledger, ideas and the owner's wishes.
2. **MoSCoW** against the core loop: *Must* (the loop does not work without it, or the
   law/store requires it), *Should*, *Could*, *Won't (now)*. Compliance and account basics
   (privacy page, deletion, export, error states) are Must even if boring.
3. **RICE** for Should/Could: Reach × Impact × Confidence ÷ Effort — numbers are rough and
   labelled as such; confidence reflects evidence.
4. **The cut line**: the MVP is the *thinnest vertical slice that delivers the aha moment
   to the first real user*, plus the Must basics. Write the "not in MVP" list and the trigger
   that would pull each item in (e.g. "SSO — when the first customer over 50 seats asks").
5. **Slices, not layers**: the first build slice goes UI → logic → data end to end (see
   `app-brief-format.md`), so something works in the user's hands early.
6. Check the scope against **platform rules** (store review, permissions, payments) and
   **effort** (one person for how many weeks?) — cut again if needed.

## 5. Retention and engagement levers

Pick the levers that match the loop; avoid manipulation:
- **Value accrual** (data, history, templates, integrations — switching gets costly because
  the product is *better with use*).
- **Triggers**: scheduled reminders the user controls, event-driven notifications (a real
  event, not a nudge), digest e-mails, widgets, shortcuts.
- **Progress and feedback**: streaks only when they serve the goal (always offer a pause),
  summaries, milestones.
- **Social/collaboration**: invites that give the inviter value, shared spaces, comments.
- **Integrations**: calendar, e-mail, chat, storage, import from the leader's format.
- **Win-back**: after inactivity, one helpful message with a concrete reason to return.
- **Ethics and law**: no dark patterns (fake urgency, hidden cancel, confirmshaming);
  cancellation as easy as sign-up; clear renewal reminders; respect do-not-disturb and
  opt-outs; nothing that exploits children or vulnerable states.

## 6. Notifications and permissions strategy

For each notification: **who triggers it, what real event, what the user can do in one tap,
how to control it** (per type, quiet hours, frequency caps, channel: push/e-mail/SMS/in-app).
Start with transactional and user-requested ones; add behavioural ones only with evidence. For
each permission (notifications, location, camera, microphone, contacts, photos, calendar,
Bluetooth, tracking): why, when asked, what works without it, how to change it later, and the
store's usage-string text.

## 7. Monetization and packaging

- **Model** from the radar's price teardown: free, freemium, free trial, paid upfront,
  subscription, usage-based, seats, marketplace fee, ads, B2B contract.
- **Value metric**: what price scales with (seats, projects, runs, tokens, connected
  accounts); it should rise as the customer gets more value, and be easy to explain.
- **Packaging**: 2–3 plans max at launch; clear free limits; one "recommended"; annual option;
  upgrade prompts at the moment the limit blocks value; downgrade and cancel paths designed.
- **Paywall timing**: after the aha moment, not before; show what changes, price in local
  currency, trial length and renewal terms in plain words (stores require clarity).
- **Where payments happen**: in-app purchase through the store, web checkout, or both — decided
  with the platform rules of each store and region (verify current rules; they have been
  changing and differ by country); B2B invoicing; marketplace payouts.
- **Unit economics sketch**: price, cost to serve (cloud, AI tokens, SMS, support), payment
  fees, store fees, expected conversion range (label as assumption) → margin per user.
- **AI cost control** for AI features: per-user budgets, rate limits, caching, model choice
  by task, a plan that does not lose money at the heaviest user.

## 8. Metrics: the tree, the events, the experiments

- **North Star**: the one metric that captures value delivered (weekly active teams running
  ≥ 1 automation, minutes of planned focus time per week…); not downloads, not revenue.
- **Input metrics** per stage: acquisition (visitors → installs/sign-ups), activation (aha rate,
  time to value), retention (D1/D7/D30 or weekly cohorts), revenue (trial → paid, ARPU, churn),
  referral.
- **Event plan** (a table): event name · when fired · properties · owner of the question it
  answers; consistent naming (`object_action`), user and org ids, no personal data in event
  properties, consent-aware. Define the funnel from the radar's flows.
- **Guardrail metrics**: crash-free sessions, latency, support tickets, refund rate, opt-out rate.
- **Experiments**: 3 hypotheses for the first 90 days with the metric, the minimum effect worth
  caring about, and the decision rule.
- **Qualitative loop**: 5 user interviews per month, session recordings with consent, an
  in-app feedback channel.

## 9. Content, copy and onboarding text

Write the microcopy as part of the product: the promise (store title/subtitle), first-run
screens, empty states, error messages that say what to do, permission pre-prompts, upgrade
prompts, e-mails. The tone matches the audience and the category conventions found by the radar;
UI strings in the audience's language with correct diacritics; no invented testimonials or
numbers.

## 10. Accessibility, localisation, offline

- Accessibility from the start (WCAG 2.2 AA for web; platform guidelines for native): contrast,
  dynamic type, screen-reader labels, focus order, touch targets, reduced motion, captions.
- Localisation: string externalisation from day one; plural forms and Polish declension; date,
  number and currency formats; right-to-left readiness only if the market needs it.
- Offline and poor networks: decide per feature (read-only cache, queue-and-sync, fully
  offline); show sync state; define conflict rules; test on throttled networks.

## 11. Idea board and directions for apps

Generate ideas through these lenses, each tied to evidence: **Fastest to first value**,
**Depth of workflow**, **Trust and privacy**, **Integrations**, **Collaboration/social**,
**Automation and AI (with limits)**, **Data and insight**, **Delight and craft**, **Distribution
loops**, **Business model**. Each idea card: name · one-line · evidence (radar item/complaint) ·
type (Standard / Fala / Wyróżnik / Odważne) · MoSCoW · effort · impact · risk. Mark 3–5 as ★
recommended. Write 2–3 **product directions** that change what the MVP puts first ("Najszybszy
start" — minimal loop, no accounts; "Najgłębszy workflow" — fewer users, deeper integration;
"Społeczność najpierw" — shared spaces first) with who it wins, who it loses, what it costs, and
a radar example. The owner replies TAK / NIE / MOŻE per idea and picks a direction.

## 12. Risks: the four questions

For the MVP decision, record the largest risk in each class and the cheapest test:
- **Desirability**: will anyone use it? (interviews, a fake-door page, a prototype, a waitlist)
- **Feasibility**: can we build it? (a spike on the hardest part: sync, model quality, API
  limits, device capability)
- **Viability**: can we earn more than it costs? (unit economics, price test)
- **Compliance and platform**: may we ship it? (store rules, regulation, data protection)
The first slice should retire the biggest risk, not the easiest task.
