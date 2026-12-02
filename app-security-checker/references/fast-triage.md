# App triage: 20 failures that sink apps in the first week

Run it right after the model and inventory (Phase 1c), before the systematic phases:
15–30 minutes, safe tests only. It finds most of what would hurt the owner *this week*;
the long phases re-check everything in depth, so triage is a head start, not a shortcut.

## How to run it

- Work from the inventory; mark items that don't apply N/A (no desktop shell → skip A2's
  Electron parts).
- Every item has a quick test that is safe: read-only, own test data, ≤ 20 requests.
- A hit becomes a finding with an ID at once and is written into the report file; a
  **Critical or High hit goes to the user immediately**, in 3–5 lines: what, impact, fix,
  "naprawić od razu czy dokończyć audyt?".
- Record Hit / OK / N/A / Not checked (+ reason) for all 20; the table is report section 1b.

## The 20 items

| # | Failure | Quick test | Bad sign |
|---|---|---|---|
| A1 | **Secrets in what you ship** | search bundles, app packages (`app.asar`, APK/IPA strings), `public/`, container image layers and git history for `sk_live`, `service_role`, `AKIA`, `whsec_`, `sk-ant-`/`sk-`, private keys, DB URLs, `.env*`; `gitleaks`/`trufflehog` | a server secret reachable by a client, an installer or a repo reader |
| A2 | **Debug mode or debugger port in production** | `node scripts/debug-probe.mjs <url>`; launch commands for `--inspect`, `--remote-debugging-port`; `DEBUG=True`, `APP_DEBUG`, `next dev`, Werkzeug console, actuator | open 9229/9222, debug console, `/actuator/env` |
| A3 | **Local server reachable by any website or the LAN** | for apps with a loopback server: foreign `Origin` and `Host: evil.example` on a state-changing route; bind address; `debug-probe` LAN check | request accepted, `0.0.0.0`, wildcard/reflected CORS, no per-install token |
| A4 | **Routes without authentication or role check (BFLA)** | `map-routes.mjs` → "routes without auth hint"; call admin/staff/data routes as guest and as a normal user | 200 with data or effect for the wrong caller |
| A5 | **IDOR / BOLA on the main objects** | two users in two tenants; object ids in path, body, query, headers, GraphQL, bulk/export/search routes; `endpoint-matrix.mjs` | B reads or changes A's object |
| A6 | **State the client is trusted to own** | role/plan/premium/price/credits/permissions in tokens, storage, request bodies and server-driven responses; edit and replay (`response-hygiene.md` §5) | server honours it |
| A7 | **Mass assignment / over-posting** | extra properties (`role`, `isAdmin`, `plan`, `tenantId`, `ownerId`, `price`, `paid`) on every create/update, incl. nested and `__proto__`; `logic-probe.mjs` | property saved or echoed back |
| A8 | **Over-fetching: hashes, tokens, other people's data** | `har-audit.mjs` on role captures (+ `--ui-fields`); `password_hash`, `reset_token`, `api_key`, lists of e-mails | secrets or foreign PII in any response |
| A9 | **Verbose errors in production** | malformed paths/JSON/types on each route family; GraphQL misspelling; production mode vs dev | stack traces, SQL, paths, schema hints, 5xx on bad input |
| A10 | **Enumeration oracles** | login, reset, register, invite, "object exists?" with real vs non-existing; compare status, body, length, time | different answers; lockout only for real accounts |
| A11 | **Webhooks and callbacks unauthenticated** | read the handler: signature on the raw body, timestamp/replay, amount/order re-check; replay with a changed id (test mode) | trusted by URL secrecy, no signature, body re-serialised before verifying |
| A12 | **SSRF in URL-fetching features** | every "import by URL", link preview, webhook target, avatar URL, PDF/screenshot renderer: `http://127.0.0.1`, `169.254.169.254`, redirects, DNS rebinding | server fetches internal addresses or returns the content |
| A13 | **Unsafe file handling** | upload `.html/.svg/.php`, double extensions, oversized, zip with `../`; where it is stored and served from; parsers (XML/YAML/CSV/PDF) | executable/served from the app origin, traversal, no limits |
| A14 | **Injection sinks** | grep for string-built SQL/NoSQL/commands/templates (`$queryRawUnsafe`, `exec(`, `eval(`, template strings in queries, `child_process`); probes `'`, `{"$ne":1}`, `;id` on inputs | user input reaches a sink unescaped |
| A15 | **Weak admin and support tooling** | guessable admin URL/subdomain, no 2FA, default or seeded password, shared login, impersonation without audit/expiry, admin lists rendering customer input (stored XSS) | admin reachable by guessing or brute force |
| A16 | **Unbounded resource use and cost abuse** | `limit=100000`, GraphQL depth/aliases, 100 MB body, unauthenticated AI/SMS/e-mail/PDF routes, 50 parallel exports (staging) | no 4xx/429; spend or CPU grows with the attacker's effort |
| A17 | **Races on limited or single-use things** | 10–20 parallel redemptions/bookings/spends on staging | more than one success; negative balance; double credit |
| A18 | **Vulnerable or hostile dependencies** | `npm audit --omit=dev` / `pip-audit` / `osv-scanner`, lockfile present and committed, install scripts, abandoned packages, framework advisories (`checks.md` §20) | exploitable known CVE, unpinned `latest`, typosquats |
| A19 | **Data stores exposed or over-privileged** | DB/Redis/Mongo/Elastic/RabbitMQ reachable from outside and auth-less; app DB user can `DROP`; public buckets; Supabase/Firebase rules | open store, `*` IAM, anon read/write |
| A20 | **Blind spots: logs, audit, backups** | secrets/PII in logs; auth failures and admin actions logged? alerts? last restore test? | no trail, secrets in logs, no tested backup |

## After triage

Write the table into the report, list the hits with their IDs, tell the user about
Critical/High ones, then continue with Phase 2. Items found OK are covered again in depth
by the systematic phases, which have the last word.
