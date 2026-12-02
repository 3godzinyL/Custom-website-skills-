# Connection audit: every link between every part of the app

Goal: **every** connection the app makes or accepts is listed, understood and tested —
not only browser→API. An app is a graph; the attack goes along its weakest edge.

## Contents
1. The seven kinds of connections
2. Discovering them, by app type
3. The catalogue (columns)
4. The test matrix per connection type
5. OWASP API Top 10 (2023) mapped to tests
6. Scaling: hundreds of endpoints, many services
7. Using the scripts
8. Recording results

---

## 1. The seven kinds of connections

1. **Client → server**: REST, GraphQL, gRPC, JSON-RPC, tRPC, Server Actions, form posts,
   uploads/downloads, long polling, WebSocket, SSE, SignalR/socket.io.
2. **Server → data**: SQL/NoSQL/Redis/search/object storage/queues; connection strings,
   network exposure, credentials scope, query construction.
3. **Server → third party**: payment, e-mail/SMS, AI/LLM, maps, analytics, CRM, OAuth
   providers, storage/CDN, webhooks it sends, **URLs it fetches for the user** (SSRF).
4. **Third party → server**: webhooks, OAuth callbacks, e-mail bounces, payment
   notifications, build hooks, import callbacks.
5. **Server ↔ server**: microservices, internal APIs ("trusted network"), queue
   producers/consumers, schedulers/cron, serverless triggers, admin/ops tools.
6. **Local app ↔ OS**: IPC (Electron renderer↔main, named pipes, Unix sockets), deep
   links/custom URL schemes, file associations, clipboard, local HTTP servers, browser
   extensions' native messaging, auto-updater, push notifications.
7. **Human ↔ system channels**: support e-mail, admin panels, impersonation, CI/CD,
   cloud consoles, shared secrets in chat. (List them: they are connections too.)

## 2. Discovering them, by app type

| App type | Sources |
|---|---|
| Web app / SPA | HAR from clicking every feature as every role; JS bundles and source maps (`fetch(`, `axios`, base URLs, GraphQL operation names, `new WebSocket`); `map-routes.mjs` on the code; OpenAPI/GraphQL schema; framework conventions (Next `app/**/route.*`, `pages/api`, Server Actions) |
| Mobile app | proxy capture (mitmproxy/Charles/Burp) from a test device; decompiled strings and manifests; deep-link table; push provider; SDK list (each SDK is a connection) |
| Electron / Tauri / desktop | `main` process code: `ipcMain.handle`, `app.setAsDefaultProtocolClient`, `autoUpdater`, `net.request`, spawned child processes, local servers (`listen(`), loaded URLs; Tauri `invoke` handlers and allowlist |
| Local server app | `listen(` calls and bind addresses, routes, CORS config, any `0.0.0.0`; websocket servers; what the page loads from CDNs |
| Bot / mini app | webhook URL and secret token, command handlers, callback-data parsing, `initData` validation, which chats/users may call which command |
| Backend-only / API | OpenAPI, router code, gateway config, API keys and scopes, rate-limit config, queue consumers, cron table |
| BaaS (Supabase/Firebase/Appwrite) | client config (public keys), tables/collections, RLS/rules, storage buckets, RPC/edge functions, auth providers |
| Serverless / cloud | function triggers (HTTP, queue, schedule, S3 events), IAM roles per function, API gateway routes, public buckets |
| CLI / agent / MCP server | commands and flags, files read/written, subprocesses, network calls, tool list with parameters, credentials location |

## 3. The catalogue (columns)

```
| # | Type (1–7) | From → To | Protocol / route | Source (traffic / code / spec / config) | Auth (none/cookie/bearer/key/mTLS/signature) | Authorisation (role/object/tenant) | Data (PII / money / secrets / internal) | Changes state? | Risk | Result |
```

Normalise paths (`/orders/123` → `/orders/:id`), merge duplicates, one row per
method + path (or per operation/message type). Risk order: money and permissions >
personal data and tenant isolation > code execution paths (uploads, parsers, templates,
IPC) > content editing > public read-only.

## 4. The test matrix per connection type

**Client → server (HTTP/GraphQL/RPC)** — for each row, as guest / user A / user B (other
tenant) / admin:

| Test | Finding if |
|---|---|
| Authentication: call without credentials, with an expired/foreign/tampered token | data or action works |
| Function level (BFLA): call admin/staff routes found in bundles, docs or code as a normal user | works for non-admin |
| Object level (BOLA/IDOR): other user's/tenant's id in path, query, body, header, GraphQL variable, JWT claim | foreign object read/changed (also: bulk/batch endpoints, exports, search, "me" aliases) |
| Property level (BOPLA): extra/read-only properties in request (`role`, `price`, `owner_id`, `tenant_id`); admin-only fields in the response | accepted / exposed |
| Methods and content types: `OPTIONS`, `PUT/PATCH/DELETE` where only `GET` is intended; JSON ↔ form ↔ `text/plain`; method override headers | bypass of validation or authorisation |
| Input handling: wrong types, arrays/objects for scalars, huge values, Unicode, null bytes, negative/zero/fractional, duplicate keys, parameter pollution | 500s, accepted garbage, logic break (see `logic-probe.mjs`) |
| Injection per sink: SQL/NoSQL operators, command, template, path traversal, XXE, deserialisation, header/CRLF, prompt injection | any reflected/executed payload |
| Resource consumption: unbounded `limit`, deep GraphQL queries, aliases/batching, large uploads, regex-heavy fields, expensive exports, many parallel jobs | one request or user can exhaust CPU/memory/spend |
| Sensitive business flows: sign-up, password reset, OTP, voucher, ticket purchase, invite, export — automated at scale | no limit, captcha, or cost control |
| CORS / CSRF / cookies: foreign `Origin` and `null`; state change cross-site without token; SameSite | reflected with credentials; succeeds |
| Caching: `Cache-Control`, `Vary`, CDN keys for authenticated responses | private data served to others |
| Idempotency / replay: same request twice and in parallel | double effect |
| Errors and oracles | see `response-hygiene.md` |

**Realtime (WebSocket / SSE / SignalR)**: origin check at handshake, authentication on
connect (not only on first message), authorisation **per channel/room/message**, message
schema validation, subscribe to other tenants' channels by changing a name/id, replay of
old messages, rate limits per connection, server-pushed events trusted by the client,
connection limits (resource exhaustion), tokens in the URL.

**Server → data**: network reachability from the internet and from other tenants,
authentication and TLS on the data store, least-privilege DB user per service (no DDL for
the app user; read-only reporting user), parametrised queries everywhere (grep for string
concatenation, `$queryRawUnsafe`, template literals in SQL), row-level security / tenant
filter applied centrally, encryption of sensitive columns, backups encrypted and tested.

**Server → third party**: secrets in env/secret manager (not in code, not in the client),
timeouts and retries with backoff, failure mode (fail closed for auth/payment; degrade for
analytics), minimal data sent, **responses treated as untrusted input** (validate before
use, escape before render), webhook signature on the way back, **user-controlled URLs**:
SSRF test (`http://127.0.0.1`, `http://169.254.169.254/`, `file://`, DNS rebinding, redirects,
IPv6, `0x7f000001`) — allow-list of hosts, resolve and block private ranges, no redirects
followed blindly, response size/time limits.

**Third party → server (webhooks, callbacks)**: signature verified over the **raw body**
with a constant-time compare, timestamp tolerance, replay protection (event id stored),
the payload's values re-checked against the database (amount, currency, order id, user),
idempotent handling, endpoint not usable to trigger actions for arbitrary objects, no
secrets in the URL path, IP allow-list as an addition not a substitute; OAuth callbacks:
`state` bound to the session, PKCE, exact `redirect_uri` match, no open redirects.

**Server ↔ server / queues / cron**: does the receiving service **authenticate** the
caller (mTLS, signed tokens) or trust the network? Can a user-reachable service call the
internal API (SSRF → internal admin)? Queue messages validated by the consumer as if from
the internet (they carry user data); job payloads can't name arbitrary files, URLs or
users; the worker acts with the **requesting user's** permissions, not its own broad ones
(confused deputy); cron/trigger URLs require a secret; failed jobs don't retry forever.

**Local app ↔ OS**: IPC handlers validate sender and arguments; deep links treated as
untrusted input (no action without user confirmation, parameters validated, no path or
command parameters); local HTTP servers bound to loopback with a per-install secret and
Host/Origin checks (`platform-playbooks.md` §4); auto-update over HTTPS with signed
packages; push payloads can't trigger privileged actions; file associations can't make the
app run code from the opened file.

## 5. OWASP API Security Top 10 (2023) mapped to tests

| Risk | Where it is tested |
|---|---|
| API1 Broken Object Level Authorisation | object-level row; two-tenant matrix (`endpoint-matrix.mjs`, `app-logic-attacks.md` §1) |
| API2 Broken Authentication | `checks.md` §5 (sessions, resets, OTP, JWT); `response-hygiene.md` oracles |
| API3 Broken Object **Property** Level Authorisation | property-level row; `har-audit.mjs` over-fetching; mass-assignment cases in `logic-probe.mjs` |
| API4 Unrestricted Resource Consumption | resource-consumption row; limits in `app-logic-attacks.md` §4 |
| API5 Broken Function Level Authorisation | function-level row; admin routes from docs/bundles |
| API6 Unrestricted Access to Sensitive Business Flows | business-flow row; `app-logic-attacks.md` §6 |
| API7 Server Side Request Forgery | server → third party row; every "fetch this URL" feature |
| API8 Security Misconfiguration | `debug-surface.md`, CORS, headers, defaults, verbose errors |
| API9 Improper Inventory Management | shadow/zombie endpoints: `har-audit.mjs --openapi`, old versions, other hosts |
| API10 Unsafe Consumption of APIs | third-party responses treated as trusted |

## 6. Scaling: hundreds of endpoints, many services

- Generate the catalogue by script (`map-routes.mjs`, HAR inventory, OpenAPI), never by
  hand; keep it as `KATALOG-POLACZEN.md/json`.
- Run the safe read-only matrix on **all** GET routes for all roles; deep-test every
  state-changing route that touches money, permissions, tenants or personal data.
- Group routes by the middleware/handler pattern; if 40 routes share one verified
  authorisation helper, test representatives **and** grep that none bypasses it.
- For many services, draw the graph first and test each edge type once thoroughly, then
  sample the rest by pattern and say so in the coverage table.

## 7. Using the scripts

```bash
node scripts/map-routes.mjs <project-dir> --out routes.json [--ignore "backup*,old-*,release*"]
node scripts/endpoint-matrix.mjs matrix.json --out matrix-results.json      # GET only, same-origin
node scripts/har-audit.mjs capture.har --first-party app.example.com --out audit.json
node scripts/debug-probe.mjs http://127.0.0.1:3000
node scripts/logic-probe.mjs probe.json --dry-run                           # then without --dry-run
```
`map-routes.mjs` resolves router mounts and prefix chains, API wrappers in the frontend,
and lists routes without an auth hint, calls without routes and routes without calls.
`endpoint-matrix.mjs` never sends credentials to another origin and skips GET routes that
look state-changing. `logic-probe.mjs` is state-changing by nature: local/staging only.

## 8. Recording results

Every row: `OK` · `PROBLEM #id` · `DO POTWIERDZENIA` · `NIE TESTOWANO (powód)`. The final
report includes the full catalogue as an appendix and states how many connections were
tested fully, by pattern, or not at all, per connection type (1–7).
