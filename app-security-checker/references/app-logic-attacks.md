# Application logic attacks

The bugs that ship in apps with perfectly good frameworks: the code does exactly what it
was written to do, and what it was written to do is wrong in a situation nobody pictured.
Work from the model (`app-model.md`): for every invariant and every state machine, try
to break it with the techniques below. For money-bearing endpoints also use `logic-probe.mjs`
and the families of the logic lab (`logic-lab.md`: cart, discounts, payment, stock, accounts, lifecycle, time).

## Contents
1. Tenant isolation and object access (BOLA / IDOR)
2. Roles and permissions (RBAC / ABAC matrix)
3. Property-level: mass assignment and read-only fields
4. Limits, quotas and resource consumption
5. Workflows and state machines
6. Sensitive business flows at scale
7. Identity, invitations, organisations and sharing
8. Files, imports, exports and processing pipelines
9. Search, filters, sorting, pagination
10. Background jobs, scheduled tasks and webhooks (confused deputy)
11. Concurrency and consistency
12. Time and ordering
13. Caching and derived data
14. AI / LLM features
15. Support, admin and impersonation tooling
16. Recording results

---

## 1. Tenant isolation and object access

Build the **two-tenant matrix**: tenant A (user A1, A2), tenant B (user B1), plus a guest
and an admin. Create one object of every type in A. Then, from B1 and the guest, try to
**read, list, update, delete, share, export, duplicate, comment on, subscribe to, download
the file of, and receive notifications about** every object of A — through every route that
mentions the type, including the indirect ones:

- direct (`/projects/17`), nested (`/teams/3/projects/17`: does it check 17 belongs to 3
  and 3 to B1's tenant?), bulk (`POST /projects/delete {ids:[…]}`), export, search results,
  autocomplete, activity feed, notification links, e-mail deep links, webhooks, file
  download URLs, thumbnails, previews, GraphQL nodes (`node(id:)`), aliases (`me`,
  `current`), `?user_id=` / `?tenant=` / `X-Tenant-Id` / `X-User-Id` headers, JWT claim
  `tenant`, subdomain vs header mismatch.
- identifiers: sequential ints (enumerable), UUIDs (not secret!), slugs, names; decode
  hashed/encoded ids; try ids of other types (a user id where a project id is expected).
- **Second-order**: A creates an object that *references* B's object (attach B's file to
  A's project, add B's user to A's team, move A's task into B's board, reply to B's
  comment): referenced objects must be authorised too.
- **Deleted/archived/draft** objects still reachable by id; **soft-deleted** data returned
  by list endpoints or restorable by anyone.
- **Tenant filter applied at the ORM/DB layer centrally** (row-level security, global
  scope) vs. each query by hand: grep for queries missing it (raw SQL, reports, exports,
  background jobs, admin tools, search indexes, analytics).

Result per object type × operation × actor: allowed / denied / **404-not-403** (preferred).

## 2. Roles and permissions

Write the permission matrix from the spec and the UI (rows = actions, columns = roles),
then **test the whole matrix through the API**, not the UI:

- every action × every role: expected allow/deny vs actual; especially *deny* cells;
- **vertical**: a normal user calls admin functions (found in bundles, docs, code, GraphQL
  schema); a member invites an owner; a viewer edits; a trial user uses paid features;
- **horizontal**: same role, other user's objects (section 1);
- **role changes**: can a user promote themselves, or demote the last owner (lockout), or
  keep access after removal (sessions, API keys, shared links, webhooks, scheduled jobs
  created earlier)?
- **token vs role**: JWT claims, cached permissions, session roles refreshed at role
  change; revoked users with live tokens;
- **default roles**: what does a brand-new account get? what does an invited user get when
  the invite is accepted by a different e-mail?
- **API keys and service accounts**: scopes enforced per route, not only at creation;
  keys can't create keys with more scope; rotation and revocation work immediately.

## 3. Property-level: mass assignment and read-only fields

For every create/update endpoint, send **extra properties**: `role`, `isAdmin`, `plan`,
`tier`, `credits`, `balance`, `status`, `verified`, `emailVerified`, `paid`, `price`,
`ownerId`, `userId`, `tenantId`, `orgId`, `createdAt`, `deletedAt`, `permissions`,
`stripeCustomerId`, internal flags — also nested (`user.role`), as arrays, as
`__proto__`/`constructor.prototype` (prototype pollution) and via different content types.
Then read the object back: did anything stick? Also check **PATCH semantics** (setting a
field to `null` clears a protection), **read-only fields in the response** (the UI omits
them from the form, the API accepts them), and GraphQL **input types** that include more
fields than the UI uses.

## 4. Limits, quotas and resource consumption

For every limit in the product (plan table, UI maxlength, upload size, rate, seats,
projects, API calls, export size, AI tokens, SMS/e-mail sends):

- is it enforced **on the server, atomically**, per user **and** per tenant **and** per IP?
- can it be bypassed by **parallel requests**, by creating objects through another route
  (import, API vs UI, duplicate), by **deleting and re-creating**, by changing the plan
  mid-way, by editing the counter, or by using several accounts?
- **unbounded inputs**: page size (`limit=1000000`), nested GraphQL depth/aliases/batching,
  `IN (…)` lists, regex or search patterns (ReDoS), recursive structures, zip bombs and
  decompression, XML entity expansion, image dimensions (pixel floods), PDFs/spreadsheets
  with huge sheets, long strings, many files, many websocket subscriptions;
- **amplification**: one request triggers N provider calls (e-mails, SMS, LLM calls),
  fan-out jobs, webhooks to user-supplied URLs, notifications to all followers;
- **cost abuse**: unauthenticated or free-tier access to the expensive route (AI, maps,
  PDF generation, video transcoding, SMS) — the owner's bill is the asset;
- **lockout abuse**: can anyone lock out a victim (failed-login lockouts, "too many
  resets" on someone else's account)?

Expected: a clear 4xx/429, bounded work, no growth of memory or queue without limit.
Test with small multiples on staging (10–50 requests); never run load tests on
production.

## 5. Workflows and state machines

From the state machines in the model, test:

- **illegal transitions** by API from each state and each actor (`cancelled → paid`,
  `draft → published` by a viewer, `pending → active` without verification);
- **skipping steps**: call step 3 without step 2; reuse a step-1 token on another object;
  open the "success" endpoint directly; omit a required field the UI always sends;
- **repeating steps**: submit twice, redeem twice, confirm twice, accept the invite twice,
  verify the e-mail twice (second time on another account);
- **going back**: edit after approval/submission/payment; change the object between check
  and use (TOCTOU): price, address, recipient, plan, file after virus scan;
- **parallel branches**: cancel and pay at the same time; two admins approving; two tabs.

## 6. Sensitive business flows at scale

Flows that are harmless once and harmful automated: sign-up, e-mail/phone verification,
password reset, OTP, invites, referral rewards, coupon use, ticket/slot purchase, voting,
reviews, "contact seller", messaging, exports, trial start, free-credit grants, gift
cards. For each: is there a per-user, per-IP and per-target limit? CAPTCHA or proof-of-work
where abuse is profitable? Can one person create 1 000 accounts and farm credits? Can the
flow be used to send mail/SMS to **third parties** (harassment, reputation damage)? Is the
reward granted before the underlying event is confirmed?

## 7. Identity, invitations, organisations and sharing

- **Registration / e-mail change**: e-mail normalisation (`+tag`, dots, case, Unicode
  look-alikes) creating duplicate accounts; registering with a victim's e-mail before they
  do (pre-account takeover via social login merge); changing e-mail without confirming
  the **new** address; confirmation links reusable or not bound to the account.
- **OAuth/social login**: `state`, PKCE, exact redirect match, linking accounts by
  unverified e-mail, provider-returned e-mail trusted without `email_verified`.
- **Invitations**: token guessable/reusable/not expiring; invite for role X accepted as
  role Y; invite to an org by someone who isn't a member; accept by another e-mail;
  invites that reveal org data before acceptance.
- **Organisations**: transfer of ownership, deleting an org with active subscription,
  removing a member who owns resources (orphans, dangling access), leaving an org keeps
  API keys alive.
- **Sharing links / public views**: unguessable? revocable? scoped to one object or the
  whole workspace? do they expose more fields than the owner sees? indexed by search
  engines? still valid after the object is made private or the user is removed?
- **Sessions**: logout invalidates server-side; password change kills other sessions;
  concurrent session limits; "remember me" token storage and rotation; session fixation.

## 8. Files, imports, exports and processing pipelines

- **Upload**: type by content not extension/`Content-Type`; size and dimension limits;
  random storage names; stored outside the web root or on a bucket with no script execution;
  served with `Content-Disposition` and a safe `Content-Type` from a **separate origin**;
  SVG/HTML/PDF with active content; polyglots; archive extraction (zip-slip `../`), symlinks;
  antivirus/scan before publish (state machine!); metadata stripping (EXIF location).
- **Parsers**: XML (XXE, entity expansion), YAML (unsafe load), CSV/Excel formula injection
  (`=HYPERLINK(...)`) in exports opened by staff, image libraries (decompression bombs),
  PDF generators (HTML → PDF with `file://` and SSRF), Markdown/HTML sanitisation,
  template engines with user-controlled templates (SSTI), deserialisation of user data
  (pickle, Java, PHP `unserialize`, `node-serialize`, JSON with type hints).
- **Imports**: import creates objects with ids/owners/roles from the file; imports bypass
  quotas and validation; import by URL (SSRF); huge files.
- **Exports/downloads**: authorisation per file at download time (not only when the link is
  created), signed URL scope, exports containing more than the screen shows, e-mailed
  exports to unconfirmed addresses.

## 9. Search, filters, sorting, pagination

Client-controlled `filter`, `sort`, `fields`, `include`/`expand`, `select`, `where`
parameters are mini query languages: allow-list the fields (sorting by `password_hash`,
filtering by `internal_notes`, `include=user.sessions` or `expand=customer` leak data and
act as oracles); operator injection (`filter[$ne]`, `where[or]`, Prisma/Sequelize
operators in JSON); ordering by hidden columns to infer values; pagination (`page=-1`,
`limit=0`, `offset` huge, deep pages = slow queries; cursors decoded/forged); **search
index scope** (the index contains private documents; results filtered after retrieval so
counts and snippets leak; suggestions across tenants).

## 10. Background jobs, scheduled tasks and webhooks (confused deputy)

A worker or cron job often has **more** rights than the user who triggered it. Test:

- user-controlled job parameters (file path, URL, user id, template, SQL fragment, shell
  argument) validated at **execution**, not only at enqueue; jobs re-check that the
  requesting user may still access the object;
- the job's output (report, export, notification) goes only to authorised recipients;
- **webhooks the app sends** to user-supplied URLs: SSRF protections, no internal targets,
  no redirect following, timeouts, signed payloads, no secrets in payloads, retry limits;
- **cron/trigger endpoints** (`/api/cron/*`, `/api/jobs/run`) require a secret and are not
  callable by users; **queue messages** can't be injected from the outside (open broker,
  public SQS/PubSub topics);
- failed jobs don't retry forever and don't half-apply state; poison messages are parked.

## 11. Concurrency and consistency

Race the **limited** and **single-use** things on staging with 10–20 parallel requests:
coupon/invite/token redemption, last stock item, seat or slot booking, balance/credit
spend (double spend), vote/like counters, "create if not exists", username/e-mail
uniqueness, file name uniqueness, quota counters, idempotency-key handling. Fixes: unique
constraints, transactions with row locks or atomic conditional updates
(`UPDATE … WHERE balance >= :x`), idempotency keys stored before the side effect, queues
for serialised work, optimistic locking with version columns for concurrent edits (lost
update).

## 12. Time and ordering

Server time decides everything; test expiry boundaries (token valid at 29:59 vs 30:01),
clock skew between services, DST and time zones for schedules and "daily" limits,
out-of-order events (webhook `updated` before `created`), late events after cancellation,
replayed old signed requests (no timestamp/nonce), "created_at" supplied by the client,
and unbounded validity (tokens/links/sessions that never expire).

## 13. Caching and derived data

Responses cached by a CDN/reverse proxy without per-user keys (private data served to the
next visitor; `Vary: Cookie` missing; caching of `Authorization` responses), cache
poisoning through unkeyed headers (`X-Forwarded-Host`, `X-Original-URL`), cache **deception**
(`/account/profile.css` served from cache), stale permissions in caches after role change,
denormalised copies (search index, analytics tables, materialised views) that keep data
after deletion or ignore tenant filters, soft-deleted data surviving in exports and backups.

## 14. AI / LLM features

- Prompt injection from every untrusted source the model reads (user text, uploaded files,
  web pages, e-mails, tool results, other users' content): the model may follow it.
  **Never** let model output authorise anything; tools run with the **user's** rights and
  validate arguments like any other API call; destructive tools need confirmation.
- Data exfiltration paths: markdown images/links with data in the URL, tool calls to
  attacker-controlled URLs, system-prompt leakage, cross-tenant context in RAG (retrieval
  filtered by tenant *before* ranking), memory shared between users.
- Cost and abuse: per-user token budgets, max prompt/response, rate limits, no open
  proxy to the provider, API keys server-side only.
- Output handling: model output rendered as HTML/markdown/SQL/shell/code without escaping
  or sandboxing; generated code executed.
- Logs and training: prompts containing personal data stored/shared with providers;
  retention and opt-out.

## 15. Support, admin and impersonation tooling

Often the least protected part: admin routes under a guessable path, no 2FA, one shared
admin login, "login as user" without audit/expiry/banner, admin actions without
authorisation checks beyond "is logged in", admin views rendering customer input
(stored XSS against staff), bulk tools (delete/refund/mail all) without confirmation or
rate limits, support access to data far beyond need, no audit log or a log admins can edit,
internal dashboards (Grafana, Kibana, Metabase, Retool) with public sharing links or
default passwords.

## 16. Recording results

Per section: cases planned / executed, findings with the broken invariant, the state
machine edge or the matrix cell, a safe reproduction (request/response, secrets masked),
business impact in one sentence, the fix (code or config), and the regression test. Put
the tenant matrix and the permission matrix into the report as tables with every cell
filled.
