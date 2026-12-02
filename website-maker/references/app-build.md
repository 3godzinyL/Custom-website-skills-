# Building a web app from an APP-BRIEF

Use this when the project is a **web application** (SaaS, dashboard, portal, internal tool, PWA)
and an `APP-BRIEF.md` from `app-strategist` exists — or the user asks for an app and you run a
lighter version. Websites and shops are built with the options in `tiers.md`; this file adds the
app-specific order of work. Mobile, desktop and bot builds follow the same slice discipline but
other stacks (`app-strategist/references/platform-choice.md`).

## Contents
1. Read the brief and confirm
2. Skeleton and environments
3. Order of work: model first
4. The slices
5. Auth, roles and tenancy
6. API and data discipline
7. UI for apps
8. Tests that keep the invariants closed
9. Security gates
10. Handoff

---

## 1. Read the brief and confirm

The APP-BRIEF is binding: scope (§5 MVP and the "not in MVP" list), roles matrix (§6), domain and
state machines (§7), screens (§8), stack decisions (§9), integrations (§10), monetization (§11),
invariants (§12), slice plan (§15), QA (§16). **Rejected ideas (§4.3) are never proposed.** Restate
the first slice and its definition of done in 5 lines, list placeholders and what is needed from the
owner (accounts, keys in sandbox mode, texts), create `SITE-PLAN.md` (or `PLAN.md`) with a
`Następny krok` line, and start. If the brief is missing, ask for it or recommend running
`app-strategist`; for a small tool run a short version (problem, user, three screens, roles,
entities, states) and record it as the brief.

## 2. Skeleton and environments

Before features: repository hygiene (`.gitignore` for env, data, databases, logs), `.env.example`,
configuration validated at start (fail closed in production), a database with versioned migrations,
test database, seed script with **non-production** accounts only, error handler without stack traces,
request ids, structured logs without secrets, health endpoint that returns `ok` only, security
headers, body limits, rate-limit middleware, CI running tests/lint/types/audit, preview deployments
if the host supports them. Local servers started for tests use an isolated data directory and port
and are stopped afterwards. (`secure-defaults.md` §1–§3 and §8–§9.)

## 3. Order of work: model first

1. **Schema and constraints** from §7: tables, FKs, `UNIQUE`, `CHECK`, enums, `tenant_id`, soft-delete
   and retention decisions, indexes for the first queries.
2. **Authorisation layer**: one function `can(actor, action, resource)` driven by the permissions matrix
   (§6), used by every route and job; tenant scoping applied centrally to queries (ORM global scope,
   row-level security or a repository wrapper).
3. **State transition functions** with tables for each machine in §7.
4. **API contract** for slice 1 (OpenAPI or typed router): inputs with bounds, DTO responses,
   error envelope, idempotency keys for creates and payments, pagination caps.
5. Only then the UI and the glue.

## 4. The slices

Follow §15 of the brief. Typical order: **(1)** the aha path with auth and one role, visible in the
browser at once; **(2)** account, settings, export and deletion; **(3)** second persona/collaboration/
invitations; **(4)** billing, plans and limits (see `shop-build.md` §3 for money logic: server-side
pricing, verified webhooks, frozen state); **(5)** notifications, integrations, webhooks; **(6)** admin/
support tooling, audit log; **(7)** hardening, full audit, launch checklist. Each slice meets its
definition of done: end to end on staging, unit and integration tests for rules, permission-matrix
tests for new actions, empty/loading/error/forbidden/limit states, accessibility, no secrets in the
client, reversible migration, analytics events fired.

## 5. Auth, roles and tenancy

Use a proven library or service; passkeys/magic links before passwords; MFA for admin and money;
sessions in HttpOnly `SameSite` cookies (or short-lived tokens with rotation), server-side revocation,
device list; account recovery designed with the same care as login. Roles are data, but **role
changes are state transitions** with rules (no escalation above own role, never remove the last
owner). Tenant id comes from the session, never from the request. Invitations: single-use tokens,
expiry, role capped by the inviter, accepted by the invited address. API keys: scoped, hashed at
rest, shown once, revocable, audit-logged. Admin impersonation (if any): audit trail, expiry, visible
banner, no access to secrets.

## 6. API and data discipline

- Strict schemas on every input (strip unknown fields), bounds on numbers and lengths, enums for states
  and roles; reject, don't coerce.
- A DTO per endpoint (no raw rows); different shapes per role where needed; tests assert the exact key
  set of each response so a new column cannot leak by accident.
- Pagination with cursor and max page size; filter/sort fields allow-listed; search respects tenant scope.
- Jobs: payloads carry ids, not secrets; authorisation re-checked at execution; idempotent; retries with
  backoff; dead-letter queue; run log visible to admins.
- Uploads: pre-signed short-lived URLs, type/size checks by content, scan state machine, private bucket,
  served from a separate origin with safe headers.
- Webhooks inbound: signature on the raw body, replay protection, re-check against the database;
  outbound: signed, retried, URLs validated against SSRF.
- Money, quotas and limited things: atomic updates and constraints (`secure-defaults.md` §6).
- AI features: provider keys server-side, per-user budgets and rate limits, tools run with the user's
  permissions, model output never authorises anything, output escaped/sandboxed.

## 7. UI for apps

Use `website-design/references/app-ui.md` and the shared tokens: navigation pattern chosen for the
information architecture, data tables with real states, forms with inline validation and clear errors,
empty states that teach, skeletons instead of spinners for known layouts, optimistic updates with
rollback, keyboard shortcuts and a command palette for power users, settings that group by intent,
dark mode designed (not inverted), responsive without losing function, accessibility (focus order,
labels, live regions for async updates). Polish copy with correct diacritics and plural forms.

## 8. Tests that keep the invariants closed

- **Permission matrix as a table-driven test**: every action × role × (own / other's / other tenant),
  expecting the matrix's allow/deny.
- **Tenant isolation test** with two tenants for every resource type and route family.
- **State machine tests**: every legal transition passes, every illegal one fails.
- **Response key-set tests** per DTO.
- **Limit and race tests**: quota enforcement, 10 parallel redemptions of a single-use thing.
- **Money tests** (if billing): the zoo of numeric values from `website-security-checker/references/logic-lab.md`
  against pricing and checkout.
- **E2E**: the aha path and the checkout, in CI against staging-like data.

## 9. Security gates

Self-check of `secure-defaults.md` §10 after slice 1 and slice 4 (and `logic-probe.mjs` on money
endpoints); a focused `app-security-checker` pass after slice 4 (matrices, responses, debug surface);
the full audit before the public launch; production-mode run with missing keys and a hostile `Host`
header; no debug ports, routes or source maps in the production build; secrets rotated if they were
ever in a client or a repo.

## 10. Handoff

Tell the owner, in their language: how to run locally and on staging, how to deploy and roll back, how
to create the first admin, how migrations run, environments and secrets list (names only), what is
tested and what is not, the invariant test list, open placeholders, and the recommended next steps
(security audit, beta, store listing and marketing site via website-strategist, the "Później" ideas
of the brief).
