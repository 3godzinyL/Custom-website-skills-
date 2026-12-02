# The app model: think about the system before you attack it

A scanner asks "is this header present?". An engineer who thinks like an attacker asks
"what does this system *believe*, and can I make it believe something false?". Every app
is a set of **beliefs** — "this request comes from the logged-in owner", "this price came
from the catalogue", "this job was queued by our code", "this file is an image" — spread
across **trust boundaries**. A vulnerability is a belief that can be falsified.

This file turns the app into a model you can reason about, in four artefacts. Build them
in Phase 1 and keep them in the report (section 3, "Model aplikacji"); the later phases
test the model, not a random list of payloads.

## Contents
1. Actors and what each one may do
2. Assets: what is worth stealing, changing or blocking
3. Trust boundaries and data flows
4. Invariants: sentences that must stay true
5. State machines: the lifecycle of every important object
6. Abuse cases: turning the model into tests
7. Model-driven questions (the checklist)
8. Output: the "Model aplikacji" block

---

## 1. Actors

List every kind of caller, including the ones nobody thinks of:

| Actor | Examples |
|---|---|
| Anonymous | visitor, bot, scraper, anyone with the URL of an API |
| Authenticated user (role A) | normal user, free plan |
| Authenticated user (role B) | paying user, member of another organisation / tenant |
| Privileged | admin, support agent, moderator, owner, "staff" impersonating users |
| Machine | API key holder, service account, CI token, webhook sender, cron/scheduler, queue worker |
| Third party | payment/e-mail/AI/storage provider, OAuth identity provider, an embedded widget |
| Local | other processes on the machine, other websites open in the user's browser (for a local app), a user on the same Wi-Fi |
| Malicious insider / compromised account | a user whose session was stolen, a stolen API key, a compromised dependency |

For each: how it authenticates, what it is allowed to do, and what it is **not** allowed
to do. The second list is the one that gets tested.

## 2. Assets

What would hurt if read, changed, deleted or blocked: personal and payment data, private
content of one tenant, credentials and tokens, money and credits, the integrity of orders,
audit logs, the availability of the service, the owner's cloud bill (AI/SMS/e-mail
spend), the reputation of the sending domain, the ability to run code on the server or on
users' machines. Rank them; severity later = exploitability × asset value.

## 3. Trust boundaries and data flows

Draw (as a list or a Mermaid diagram) every place where data crosses from a less trusted
to a more trusted zone:

```
[Browser / app / bot] ─(1)→ [Edge: CDN, WAF, reverse proxy] ─(2)→ [API / server]
[API] ─(3)→ [DB / cache / queue / object storage]   [API] ─(4)→ [third parties]
[Third party] ─(5)→ [Webhook endpoint]   [Worker / cron] ─(6)→ [DB, third parties]
[Local app] ←(7)→ [OS, other local processes, IPC, deep links, files]
```

At **every crossing** write: what data crosses, who authenticates it, what is validated
and **where** (client only? edge? server?), what the receiver assumes. The crossings
without a validator on the receiving side are the findings of the future. Typical weak
crossings: client → API (everything), webhook → API, queue → worker (jobs trusted because
"only we enqueue"), service → service ("internal network"), file → parser, LLM output →
tool call, deep link → app action, IPC renderer → main process, local HTTP → local app.

## 4. Invariants: sentences that must stay true

An invariant is a rule that must hold after every request, in every order, for every actor.
Write 10–40 of them, grouped:

- **Identity and access** — "A user can read and change only objects of their own
  tenant", "A role cannot grant a role higher than its own", "A password reset token works
  once, for one account, for 30 minutes".
- **Integrity** — "The total is computed from database prices", "An order moves only along
  `created → paid → shipped → delivered`", "A balance never goes below 0", "An audit-log
  entry can't be edited".
- **Limits** — "A free plan has ≤ 3 projects", "One user starts ≤ 5 exports a day", "An
  uploaded file is ≤ 10 MB and is an image", "Search returns ≤ 50 items per page".
- **Confidentiality of output** — "Responses contain only the fields the UI needs", "Errors
  never contain stack traces", "Logs never contain tokens or passwords".
- **Availability** — "No single request can trigger unbounded work", "A failing provider
  doesn't take the app down or leave it in a half-written state".
- **Money** — see `logic-lab.md` and `logic-probe.mjs`; for apps with billing, credits
  or marketplaces, add the invariants M1–M17 of `logic-lab.md` in the app's own words.

Where invariants come from: the README and product spec, the data model (constraints,
enums), UI limits (every `maxlength`, plan table, disabled button is a hidden invariant),
the code (`if (user.role !== 'admin') throw`), support tickets, and the owner's words
("nobody should see other people's trades").

## 5. State machines

Every object with a lifecycle gets its states and **legal transitions** as a table, with
*who* may trigger each and *by which event*:

```
Order:  created ──pay(webhook)──▶ paid ──ship(staff)──▶ shipped ──deliver(carrier)──▶ delivered
           │                        │                                 
           └─cancel(owner)─▶ cancelled   paid ──refund(staff)──▶ refunded
Illegal on purpose: created→shipped, shipped→created, cancelled→paid, delivered→paid …
```

Typical objects: orders, payments, subscriptions, trials, bookings, invitations, password
resets, e-mail changes, uploads (pending → scanned → published), jobs (queued → running →
done/failed), documents (draft → in review → published), accounts (pending → active →
suspended → deleted), API keys (active → revoked), sessions. Test every **illegal**
transition from every state, by every actor, directly through the API.

## 6. Abuse cases: turning the model into tests

For every invariant write the abuse case that tries to break it, in one line, in the
attacker's voice: "As free user B I read project 17 of tenant A by changing the id."
"I replay an old webhook for a refunded order." "I run 30 exports in parallel to exceed the
daily limit." "I make the server fetch `http://169.254.169.254/` through the image URL
field." The abuse-case list is the audit's test plan; the coverage section of the report
counts how many were executed.

Sources of abuse cases beyond your own: the OWASP API Security Top 10 (2023: BOLA, broken
authentication, BOPLA = object **property** level authorisation, unrestricted resource
consumption, BFLA = function level authorisation, unrestricted access to sensitive business
flows, SSRF, security misconfiguration, improper inventory management, unsafe consumption
of APIs), the OWASP Top 10:2025 (access control and SSRF at #1, misconfiguration #2,
supply chain #3, mishandling of exceptional conditions), and the platform playbooks in
`platform-playbooks.md`.

## 7. Model-driven questions (use on every feature)

1. **Who can call this, and how do I know?** (authentication, authorisation, per object)
2. **What does the server believe because the client said so?** (every request field,
   header, cookie, token claim, file name, content type, size, id, timestamp, price, role)
3. **What does the client believe because the server said so?** (permissions arrays,
   feature flags, `redirectTo`, `nextStep`, signed URLs, "isAdmin" — and what if I replay,
   edit or fake the response?)
4. **What happens in the wrong order, twice, or at the same time?**
5. **What happens when a dependency is slow, down, or lies?** (provider timeout, webhook
   retried, queue duplicated, clock skew, partial write)
6. **What does a failure reveal?** (error text, status code, timing, response size,
   headers, logs, metrics)
7. **What can this feature cost?** (CPU, memory, storage, provider spend, e-mails sent to
   third parties)
8. **What is left behind?** (test accounts, debug routes, sample data, old versions,
   backups, source maps, tokens in git history)
9. **If this component were compromised, how far could the attacker go?** (blast radius,
   least privilege, secrets scope, network segmentation)
10. **How would I notice an attack?** (logging of auth failures, alerts, audit trail)

## 8. Output: the "Model aplikacji" block (report section 3)

```markdown
### Model aplikacji
**Aktorzy i uprawnienia:** tabela (kto, jak się uwierzytelnia, co wolno, czego nie wolno)
**Zasoby (ranking):** 1. … 2. … 3. …
**Granice zaufania i przepływy:** lista/diagram; przy każdej granicy: co przechodzi,
kto weryfikuje, gdzie waliduje, co zakłada odbiorca
**Niezmienniki (n):** tabela: # · niezmiennik · źródło · wynik testu · problem #
**Maszyny stanów:** obiekt · stany · dozwolone przejścia · kto/jakie zdarzenie · wynik testów przejść niedozwolonych
**Przypadki nadużyć (n zaplanowanych / n wykonanych):** lista z wynikiem
```
