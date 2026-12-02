# Response hygiene: what the server tells the client that it should not

Most audits ask what an attacker can *send*. This file asks what the attacker can
*learn from what comes back* — and which unnecessary answers, fields, hints and
"next steps" let them do something they could not do alone. Every response is an
interface: anything in it that the legitimate UI does not need is attack surface.

> Principle: **the response contains the minimum the caller is entitled to and needs, and
> nothing that lets the caller decide, guess or skip something the server must decide.**

## Contents
1. Over-fetching: fields the UI never uses
2. Other people's data in a response
3. Oracles: answers that confirm guesses
4. Errors that explain too much
5. Server-driven state the client is trusted to obey
6. Tokens, URLs and capabilities handed out too freely
7. Hints in headers, metadata and side channels
8. Data returned by write operations
9. How to test: capture, diff, replay, shrink
10. Fix patterns
11. Recording results

---

## 1. Over-fetching: fields the UI never uses

Frameworks and ORMs return whole rows. The UI shows 6 fields; the JSON carries 40.

Look for: `password`, `password_hash`, `salt`, `token`, `reset_token`, `verification_token`,
`api_key`, `secret`, `mfa_secret`, `recovery_codes`, `stripe_customer_id`, `ip`,
`last_login_ip`, `user_agent`, `is_admin`, `role`, `permissions`, `internal_notes`,
`cost_price`, `supplier`, `margin`, `deleted_at`, `created_by`, `owner_email`,
`tenant_id`, `debug`, `query`, `sql`, raw provider payloads (full Stripe/Google objects),
and objects embedded in objects (an order that includes the whole user, a comment that
includes the author's e-mail and phone).

How to find them without reading every response by hand: capture the app's traffic as a
HAR and run `node scripts/har-audit.mjs capture.har --ui-fields fields.txt`, where
`fields.txt` lists the field names the UI really shows. The script prints, per endpoint,
the fields returned but not used — each is a candidate to remove — and flags secret-like
and internal-looking names and values (`$2b$` hashes, JWTs, API keys).

Rule: a field that is not rendered or used by the client must not be sent. "It's only
visible in DevTools" is not a control.

## 2. Other people's data in a response

- **Lists** that return every user's e-mail, phone, address or last activity because the
  UI has an autocomplete or a "team" screen. Count distinct e-mails per response.
- **Embedded relations**: `/api/projects/17` → includes `members[].email`, `owner.phone`.
- **Search and autocomplete**: returns people outside the caller's tenant.
- **Activity feeds, notifications, audit views, comments, mentions** showing data across
  tenants or including hidden objects ("N hidden items").
- **Aggregates and counts** that reveal private facts ("12 people viewed your profile",
  "balance of the shared wallet", number of users in a competitor's workspace).
- **Property-level (BOPLA)**: the object is yours but some of its properties belong to
  someone else or to the server (`price`, `owner_id`, `role`, `internal_status`). Test
  both reading (does a normal user see admin-only properties?) and writing (mass
  assignment, see `app-logic-attacks.md`).
- **Two sessions, same endpoint**: capture the same screens as user A and user B and run
  `har-audit.mjs a.har --compare b.har` — identical bodies on authenticated endpoints, or
  e-mails appearing in both, point to missing per-user scoping.

## 3. Oracles: answers that confirm guesses

An oracle lets the attacker test a guess cheaply and learn the truth from the *difference*
between answers.

| Oracle | Probe | Bad sign |
|---|---|---|
| **User enumeration** | register, login, reset, invite and "is this e-mail taken?" with an existing and a non-existing address | different message, status, length or **time**; lockout only for real accounts |
| **Object existence** | `GET /files/123` for an object of another tenant vs. one that doesn't exist | 403 vs 404 (existence leaks); "not allowed" vs "not found" |
| **Permission oracle** | the same action as roles A/B/admin | error text states which role is missing ("requires admin plan") |
| **Code / token validity** | coupon, invite, reset, OTP, share-link | "expired" vs "invalid" vs "used" distinguishes real codes; no rate limit |
| **Timing** | login and token compare with right vs wrong prefix | measurable difference; non-constant-time compare |
| **Size and shape** | same call with different ids | body length, field count or header differences reveal state |
| **Pagination/cursor** | decode opaque cursors, `next` tokens | base64 of `{"id":..., "tenant":...}`, SQL fragments, internal ids |
| **Validation messages** | send one wrong field at a time | the message names internal column/class/regex ("must match ^[a-f0-9]{24}$") |
| **GraphQL suggestions** | misspell a field | "Did you mean `adminNotes`?" discloses the schema even when introspection is off |
| **Search** | query with a prefix of a private title | results/counts/highlight reveal private content |

Standard: the same generic answer for every failure of the same kind, the same status and
shape, constant-time comparison for secrets, rate limits and lockout that don't depend on
the account existing.

## 4. Errors that explain too much

Send malformed input to every route family (`%ZZ`, `%E0%A4%A`, invalid JSON, wrong types,
huge body, wrong `Content-Type`, array instead of string, missing required field, unknown
enum) and read the **body, status and headers**:

- stack traces, file paths, line numbers, framework and version, SQL fragments, table and
  column names, ORM messages, internal hostnames and IPs, queue names, cloud account ids;
- validation errors echoing secrets (the password or token you sent);
- different behaviour in `NODE_ENV=production` vs development (test both);
- `5xx` on input that should be `4xx` (unhandled exception → crash risk, log flood);
- errors from third parties passed through verbatim (payment, AI, storage error payloads
  with keys, request ids or account details).

`node scripts/debug-probe.mjs <url>` sends the safe malformed-path probes and flags traces.

## 5. Server-driven state the client is trusted to obey

When the response says *what to do next*, an attacker can change the answer or skip the
step. Check every field that works as an instruction:

- `permissions: [...]`, `features: {...}`, `plan: "pro"`, `isAdmin`, `canEdit` — used by
  the client only for display (fine) or **sent back / trusted by the server** (not fine).
- `redirectTo`, `returnUrl`, `next`, `callback` — open redirect; payment return URLs that
  carry `status=paid`.
- `nextStep`, `step: 3`, wizard tokens, `checkoutId` — skip steps by calling the later
  one; replay an earlier token.
- Server-sent **commands** to the client: feature toggles, remote config, push payloads
  with actions, deep-link targets, auto-update URLs, HTML/JS in CMS fields, markdown with
  active content, `eval`-like config. If the client executes it, the server (or whoever can
  write that data) controls the client.
- **Prices, totals and quotas computed by the server but accepted back from the client**
  at the next step (see the shop logic lab).
- **Timestamps and ids generated by the client** and trusted (created_at, client ids,
  idempotency keys, sequence numbers).

Test: edit the response in a proxy (or replay the request with the edited field) and see
whether the app grants anything; then send the "granted" value back to the server.

## 6. Tokens, URLs and capabilities handed out too freely

- **Pre-signed URLs** (S3, GCS, Azure SAS): scope (read vs write), expiry, path
  restriction, content-type/size limits, one per object or a wildcard prefix; do they
  leak other users' keys through the path; are they logged or cached.
- **Direct-upload credentials**: STS/temporary keys with broader rights than "put this
  one object".
- **Signed links** for downloads/invoices/exports: predictable, long-lived, shareable,
  not bound to the user; revoked after logout or refund?
- **Tokens in responses**: access token returned again in later responses; refresh tokens
  in JSON instead of HttpOnly cookies; long-lived JWT with role claims.
- **Capability URLs in e-mails/SMS**: long, random, single-use, expiring; not guessable ids.
- **Provider objects returned verbatim**: Stripe client secrets for other customers' intents,
  signed OAuth state, Pusher/Ably/Firebase tokens with broad channel rights.
- **Sessions**: a response that sets a session for a different user than the caller
  (impersonation endpoints, "login as" for support) without audit and expiry.

## 7. Hints in headers, metadata and side channels

`Server`, `X-Powered-By`, `X-Debug-*`, `X-Runtime`, `Server-Timing` (query durations,
cache hits), `Via`, internal request ids, `ETag` (hash of private content, cross-user
cache hits), `Age`/`X-Cache` (is private data cacheable by a CDN?), `Link` headers with
internal URLs, CORS headers (`Access-Control-Allow-Origin: *` on authenticated routes,
reflected origins with credentials), `Set-Cookie` flags, missing `Cache-Control: no-store`
on personal data, `robots.txt` and `sitemap.xml` listing hidden paths, source maps,
`.well-known` files, OpenAPI/GraphQL schema exposure, metrics and health endpoints with
internals, analytics/APM payloads (Sentry, Datadog) that contain user data.

## 8. Data returned by write operations

`POST`/`PUT`/`PATCH` responses often return the whole saved object, including server-set
fields (`role`, `credits`, `internal_status`, `owner_id`, hashed password) and the values
the attacker injected (proof of mass assignment). Check what a create/update returns, what
`DELETE` returns, and whether "resource created" responses confirm ids of objects the
caller can't read.

## 9. How to test: capture, diff, replay, shrink

1. **Capture** every screen and action as each role (guest, user A, user B, admin) into a
   HAR (DevTools → Save all as HAR with content; Playwright `recordHar`; proxy export).
2. **Run** `node scripts/har-audit.mjs <file> --first-party <hosts> --ui-fields fields.txt
   [--openapi spec.json] [--compare other.har] --out audit.json`.
3. **Diff roles**: for the same endpoint, compare field sets per role; the admin-only
   fields must not appear for users.
4. **Shrink**: for each endpoint ask "what is the smallest response the UI works with?" —
   write the field list; the difference is the finding.
5. **Replay edited**: take server-driven fields from section 5 and replay them edited.
6. **Probe errors and oracles** (sections 3–4) with paired requests (exists / doesn't
   exist, allowed / not allowed) and compare status, body, length and time (10 samples
   each; differences under network noise don't count).

## 10. Fix patterns

- **DTO / serializer per endpoint** (explicit allow-list of fields), never `res.json(row)`
  or `return user`; separate public/self/admin shapes; tests that assert the exact key set.
- **Field-level authorisation** in GraphQL/REST serializers; deny by default.
- **One generic error shape** (`{"error":"invalid_request","id":"<correlation id>"}`) with
  details only in server logs; production error handler without stack traces.
- **Same answer for exists / doesn't exist** (accounts, objects, codes); 404 for objects
  the caller must not know about; constant-time comparisons; per-IP **and** per-target
  rate limits.
- **Server decides the next step**: state stored server-side, each step checks the state;
  no `status`/`step` accepted from the client; `redirectTo` validated against an allow-list.
- **Short-lived, narrow capabilities**: signed URLs per object, minutes not days, content
  type and size pinned, bound to the user where possible.
- **Strip infrastructure headers** at the edge; `Cache-Control: no-store` on personal
  data; `Vary` correct; separate cache keys per user.
- **Disable introspection and suggestions** in production GraphQL; persisted queries when
  possible.

## 11. Recording results

For each endpoint family record: fields returned vs needed, other-people data (yes/no),
oracle checks run (enumeration, existence, timing), error behaviour in production mode,
server-driven fields found and what happens when edited, capabilities handed out and their
scope/expiry. Each finding: the response excerpt (masked), the minimum response the UI needs,
the exploit it enables ("with the returned `reset_token` anyone can take over the account"),
the fix, and a regression test that asserts the exact key set.
