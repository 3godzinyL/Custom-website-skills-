# Architecture brief: from product to a buildable, testable design

This file turns the product definition into the technical artefacts a builder (and the
security audit) needs: the domain model, who may do what, the lifecycle of important
objects, the API contract, tenancy, integrations, jobs, notifications, observability and the
**invariants** that `app-security-checker` will try to break. Keep it as small as the MVP
allows: only what the first slices need is detailed; the rest is outlined.

## Contents
1. Principles
2. Domain model
3. Roles and permissions matrix
4. State machines
5. Screens and flows (the UX skeleton)
6. API contract
7. Tenancy and data ownership
8. Integrations and webhooks
9. Background jobs and notifications
10. Files, imports, exports
11. Observability, audit and operations
12. Security invariants and requirements (the handoff)
13. Non-functional targets
14. Output checklist

---

## 1. Principles

- **Model first, code second.** The data model, permissions and state machines are written
  before the first line; they are the contract between UI, API, database and tests.
- **The server decides.** Prices, totals, roles, plans, quotas, states, timestamps and ids that
  matter are computed or validated on the server; clients express intent.
- **Least privilege everywhere**: users, services, API keys, database roles, cloud roles.
- **Thin slices through every layer** prove the architecture early; avoid "backend first".
- **Everything reversible is cheaper**: migrations, feature flags, expand-contract changes.
- **Boring technology** for the parts that are not the product's advantage.

## 2. Domain model

List **entities** with fields that matter, relationships and constraints:

```
Entity: Project
  id (uuid) · tenant_id (FK, required) · owner_id (FK User) · name (1–80) · status (enum)
  created_at/updated_at (server) · deleted_at (soft delete, nullable)
  constraints: UNIQUE(tenant_id, name) · CHECK(status in …)
  relations: has many Task; belongs to Tenant; many-to-many Users via Membership(role)
  access: see matrix row "project.*"
```

Rules: ids are random (UUID/ULID), not sequential, where enumeration matters; every tenant-owned
table has `tenant_id` and every query is scoped by it centrally; money in integer minor units
with currency; timestamps in UTC; enums, not free text, for states and roles; soft delete vs
hard delete and retention decided per entity (legal retention vs right to erasure); personal
data fields tagged (for export/delete and minimisation).

## 3. Roles and permissions matrix

Rows = actions on resources, columns = roles (guest, user, member, admin, owner, support,
service account, API key scope). Cells: **allow / own / deny / conditional (rule)**.

```
| Zasób.akcja            | gość | użytkownik | członek org | admin org | właściciel org | support | klucz API (scope) |
|------------------------|------|------------|-------------|-----------|----------------|---------|-------------------|
| project.read           | deny | own        | allow       | allow     | allow          | audit   | projects:read     |
| project.create         | deny | allow(≤3)  | allow       | allow     | allow          | deny    | projects:write    |
| project.delete         | deny | own        | deny        | allow     | allow          | deny    | deny              |
| member.invite          | deny | deny       | deny        | allow     | allow          | deny    | deny              |
| role.change(≤ own)     | deny | deny       | deny        | allow     | allow          | deny    | deny              |
| billing.manage         | deny | own        | deny        | deny      | allow          | deny    | deny              |
```
This matrix is tested **through the API** by the security audit (every cell, both allow and
deny). Define: default role for new users and invitees, role-change rules (no escalation above
own role, no removing the last owner), what happens to resources when a member leaves, support
access with audit and expiry, and what API keys can ever do.

## 4. State machines

For each object with a lifecycle write the states, the **legal transitions**, who/what may
trigger each (actor and event), side effects, and the *explicitly illegal* transitions:

```
Subscription:  trialing ─pay_ok(webhook)→ active ─cancel(owner)→ cancel_at_period_end ─period_end(job)→ canceled
               active ─pay_failed(webhook)→ past_due ─retry_ok→ active | ─grace_end(job)→ unpaid → canceled
Illegal: canceled→active (needs new checkout), trialing→trialing (second trial), any→active by client request.
```
Typical machines: account, invitation, subscription/trial, order/payment, booking, upload/scan/
publish, job/run, document review, API key, session. Implement as one transition function per
object with a table, enforced server-side (and by DB constraints where possible).

## 5. Screens and flows (the UX skeleton)

A list of screens grouped by flow, with for each: purpose, entry points, primary action, data
shown, states (empty, loading, error, offline, forbidden, limit reached), and the permissions
required. Mark the **first slice** screens. Include account/settings/billing/export/delete
screens (they are always needed). `website-design/references/app-ui.md` gives the UI patterns.

## 6. API contract

- **Style**: REST/JSON with OpenAPI, GraphQL (with depth/complexity limits, persisted queries),
  tRPC for TypeScript monorepos, gRPC for services; choose one primary.
- **Contract first**: for the first slices write endpoint, request/response schema (types,
  bounds, required), status codes, error shape, auth, rate limit, idempotency (for creates and
  payments), pagination (cursor, max page size), filtering/sorting allow-list, versioning policy.
- **Response shape discipline**: explicit DTO per endpoint (no raw rows), only fields the client
  needs, different shapes per role where needed.
- **Errors**: one envelope (`code`, `message`, `requestId`), generic for auth failures, no internals.
- **Validation**: a schema validator on every input (strip unknown fields); bounds on numbers
  and lengths; enums; file constraints.
- **Realtime/webhooks**: event names and payload schemas, signing, retries and ordering rules.

## 7. Tenancy and data ownership

Choose and record: single-tenant per customer (isolation, cost), shared schema with `tenant_id`
and row-level security or a central query scope, schema-per-tenant, database-per-tenant. Decide
tenant resolution (from the session/subdomain, never from request fields), per-tenant quotas
and rate limits, encryption keys, backups/restore per tenant, data export and deletion on
churn, data residency, noisy-neighbour protection, and custom domains/SSO later.

## 8. Integrations and webhooks

Per integration: purpose, direction, auth method, data sent/received, failure behaviour (fail
closed for auth/payment, degrade for analytics), timeouts and retries with backoff, idempotency,
rate limits, secrets handling, test/sandbox mode, monitoring. **Inbound webhooks**: signature on
the raw body, timestamp tolerance, replay protection, payload values re-checked against the
database, idempotent handler, return 2xx quickly and process asynchronously. **Outbound**
webhooks the app sends: signed, retried, user-configurable URLs validated against SSRF.

## 9. Background jobs and notifications

Queue per workload; each job: trigger, payload (ids, not secrets), authorisation at execution,
idempotency key, retry/backoff, dead-letter handling, visibility (run log), timeout, concurrency
limit, cost cap. Scheduled tasks (reminders, renewals, cleanups, digests) with locks so two
workers don't run the same job. Notification service: templates, channels, user preferences,
quiet hours, frequency caps, delivery tracking, unsubscribe and legal categories (transactional
vs marketing).

## 10. Files, imports, exports

Upload flow (pre-signed URL → type/size validation → scan → process → publish state machine);
storage layout with random names and tenant prefixes; private by default; serving from a separate
origin with safe headers; image/video processing as jobs; import mapping with validation and
quota checks; export formats (CSV/JSON/PDF) with formula-injection protection; retention and
deletion.

## 11. Observability, audit and operations

Structured logs with request ids and tenant/user ids, **no secrets or personal data**; error
tracking with PII scrubbing; metrics for the North Star inputs and guardrails; tracing on the
critical path; uptime checks and a status page; **audit log** (who did what to which object, when,
from where) for sensitive actions, append-only; alerting with owners; backup schedule and **tested
restore**; runbooks for the three likeliest incidents; feature flags and kill switches (especially
for AI and payments).

## 12. Security invariants and requirements (the handoff)

Write **15–40 invariants** — sentences that must stay true — grouped; they become section 12 of
the APP-BRIEF and the test plan of `app-security-checker`. Derive them from the matrix, the
state machines, the data model and the product promises.

```
Tożsamość i dostęp
 I1  Użytkownik czyta i zmienia wyłącznie obiekty swojej organizacji (każde zapytanie ma filtr tenant_id).
 I2  Rola nigdy nie może nadać roli wyższej niż własna; ostatni właściciel nie może zostać usunięty.
 I3  Token resetu hasła jest jednorazowy, ważny 30 minut, związany z jednym kontem.
Integralność i pieniądze
 I4  Cena, suma, rabat i plan są obliczane na serwerze z bazy; klient przesyła tylko id i ilość.
 I5  Zamówienie/subskrypcja zmienia stan wyłącznie przez tabelę przejść; „opłacone” tylko po podpisanym webhooku z zgodną kwotą.
 I6  Saldo/kredyty nie spadają poniżej 0; wydanie jest atomowe.
Limity i zasoby
 I7  Plan darmowy: ≤ 3 projekty, egzekwowane na serwerze atomowo, per użytkownik i organizacja.
 I8  Żadne pojedyncze żądanie nie uruchamia nieograniczonej pracy (limity stron, rozmiaru, głębokości, liczby zadań).
Poufność odpowiedzi
 I9  Odpowiedzi zawierają tylko pola potrzebne klientowi (DTO per endpoint); brak hashy, tokenów, danych innych osób.
 I10 Błędy nie zawierają śladu stosu ani szczegółów wewnętrznych; odpowiedzi „istnieje / nie istnieje” są nieodróżnialne.
Platforma
 I11 Serwer lokalny (jeśli jest) nasłuchuje na 127.0.0.1, wymaga tokenu per instalacja i sprawdza Host i Origin.
 I12 Brak portów debugowania, tras diagnostycznych i map źródłowych w buildzie produkcyjnym.
 I13 Wywołania narzędzi AI działają z uprawnieniami użytkownika; wyniki modelu niczego nie autoryzują.
Audyt
 I14 Działania wrażliwe (zmiany ról, eksport, usunięcie, logowanie jako użytkownik) trafiają do niemodyfikowalnego dziennika.
```
Add requirements the audit checks: authentication strength and recovery, session handling,
secret storage, dependency policy, logging policy, backup/restore, data retention and erasure,
compliance texts, and the **abuse cases** the team already fears.

## 13. Non-functional targets

Performance budgets (first-run time to value, API p95, app start, bundle size), availability
target, RPO/RTO, scalability expectation for 12 months, supported devices/OS/browsers, accessibility
level, localisation, data residency, retention. Number them; they become acceptance criteria.

## 14. Output checklist

Domain model · permissions matrix · state machines · screen list with first-slice marks · API
contract for the first slices · tenancy decision · integration table · jobs/notifications plan ·
observability plan · **invariants (≥ 15)** · non-functional targets · decision records for stack
and platform · open questions. Anything unknown is an explicit `ZAŁOŻENIE:`.
