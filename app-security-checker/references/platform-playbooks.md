# Platform playbooks

What changes depending on what kind of app it is. Pick the playbooks that match the
inventory; each lists the surface, the top tests and the typical fix. Tests marked
(local/staging) change state.

## Contents
1. SPA / server-rendered web app with an API
2. BaaS-backed apps (Supabase, Firebase, Appwrite, Convex, Pocketbase)
3. Electron and Tauri desktop apps
4. Local-server apps (a server on 127.0.0.1 used by a web UI)
5. Mobile apps (Android, iOS, React Native, Flutter)
6. Telegram / Discord / Slack bots and mini apps
7. CLI tools, agents and MCP servers
8. Browser extensions
9. Realtime systems (WebSocket, SSE, SignalR, socket.io)
10. Serverless, queues, cron and cloud setups
11. LLM and agent applications
12. Multi-tenant SaaS
13. Plugins, themes and marketplaces
14. Desktop updates and distribution (any installable app)

---

## 1. SPA / server-rendered web app with an API

Surface: every route the bundle calls, cookies/tokens, CORS, CSRF, hydration payloads.
Tests: the connection matrix (`connection-audit.md` §4) as guest/A/B/admin; HAR audit
for over-fetching and server-driven state; CSRF on cookie-auth state changes (token
or `SameSite` + custom header); CORS with credentials; token storage (HttpOnly cookie vs
`localStorage`); logout invalidation; XSS sinks (`innerHTML`, `dangerouslySetInnerHTML`,
`v-html`, markdown); CSP effectiveness; source maps; Next.js/Nuxt specifics (middleware
bypass, Server Actions need their own auth, `NEXT_PUBLIC_*` secrets, `getServerSideProps`
returning too much).
Fix: server-side authorisation on every handler (never middleware alone), DTOs, strict
schemas, HttpOnly + SameSite cookies, CSP.

## 2. BaaS-backed apps

The security rules **are** the backend. Test with the public key only:
- Supabase: every table → RLS enabled? policies per operation (`select/insert/update/
  delete`) with `using` and `with check`? try reading other users' rows, inserting rows
  with another `user_id`, updating protected columns; `security definer` functions and RPCs
  callable by anon; storage buckets public/private and upload policies; `service_role`
  never in the client; views bypassing RLS (`security_invoker`); realtime channels
  authorised.
- Firebase: Firestore/RTDB/Storage rules (`allow read, write: if true`, `if request.auth
  != null` = any logged-in user), App Check, callable functions' own authorisation, RTDB
  `/.json` readable.
- Appwrite/Convex/Pocketbase: collection permissions, API key scopes, public roles.
Fix: deny by default, one policy per operation, tests that run as anon/user A/user B.

## 3. Electron and Tauri desktop apps

Surface: renderer (web content), preload, main process, IPC, protocols, auto-updater,
local files, child processes.
Tests: `nodeIntegration`, `contextIsolation`, `sandbox`, `webSecurity`, CSP in the
HTML, `webview`/`BrowserView` usage, navigation and `window.open` handlers
(`setWindowOpenHandler`, `will-navigate`) restricting to an allow-list, `shell.openExternal`
and `app.setAsDefaultProtocolClient` inputs validated, every `ipcMain.handle/on` validating
the **sender frame** and arguments (paths, URLs, commands), remote content loaded over
HTTPS only, `@electron/fuses` (`RunAsNode`, `EnableNodeCliInspectArguments`,
`OnlyLoadAppFromAsar`) flipped, ASAR integrity, secrets not bundled (strings in the
package), updater signature and HTTPS. Any XSS in a renderer with Node access =
code execution as the user: test every place user/remote data is rendered.
Tauri: `tauri.conf.json` allowlist / capabilities, `invoke` command argument validation,
`fs`/`shell`/`http` scopes, `dangerousRemoteDomainIpcAccess`, CSP.
Fix: contextIsolation on, nodeIntegration off, narrow preload APIs (no generic `invoke`),
validate IPC, navigation allow-list, sign updates.

## 4. Local-server apps (a server on 127.0.0.1 used by a web UI)

Typical for tools that run `node server.js` and open `http://127.0.0.1:PORT`. "Only
localhost" is **not** a security boundary:
- **Any website the user visits can send requests to `http://127.0.0.1:PORT`** (the
  browser is on the same machine). Simple cross-site `POST`s/forms succeed (CSRF); with
  permissive CORS the page can also **read** the answers.
- **DNS rebinding**: an attacker's domain re-resolves to 127.0.0.1 and the page then talks
  to your server as same-origin → check the `Host` header against an allow-list.
- **Binding to 0.0.0.0** exposes it to the whole LAN (café, office, hotel, VPN).
- **Other local users/processes** can connect (shared machines, malware, browser extensions).
- Dangerous endpoints on such servers: file read/write, run command, open path, export,
  "restart", settings that change API keys, logs, configuration pages with keys.
Tests: `debug-probe.mjs http://127.0.0.1:PORT` (LAN exposure, debugger ports); send a
state-changing request with `Origin: https://evil.example` (and with no Origin) → must be
refused; `Host: evil.example` → must be refused; `Access-Control-Allow-Origin` must not
reflect arbitrary origins; every mutating route requires a **per-install secret** (token in
a custom header, not a cookie that a cross-site form would carry), `SameSite=Strict`
cookie plus an `Origin` check, JSON-only content type enforced (reject
`text/plain` and form posts).
Fix: bind `127.0.0.1`, validate `Host` and `Origin`, require a random token generated at
first start and delivered through the page (or a launcher), refuse non-JSON bodies, no
wildcard CORS, no file/command endpoints without the token.

## 5. Mobile apps

Static: manifest/Info.plist (debuggable, backup, cleartext, exported components, URL
schemes, permissions), hard-coded secrets and endpoints, third-party SDK list, root/jailbreak
and pinning logic, WebView settings (`javaScriptEnabled`, `addJavascriptInterface`, file
access, remote debugging), crypto use (ECB, static IVs, MD5/SHA1 for passwords),
local storage (tokens in `SharedPreferences`/`UserDefaults`/SQLite/`AsyncStorage` instead of
Keychain/Keystore), logs, screenshots/clipboard.
Dynamic (test device + proxy): the connection catalogue from traffic, auth token
lifecycle, certificate-pinning behaviour, deep-link and intent handling with hostile
parameters, push payload handling, behaviour with a tampered response (local proxy edits
`isPremium: true`), offline/sync conflict handling, biometric gates bypass (does the server
re-check?), in-app purchase receipt validation **on the server** (client-only validation =
free premium).
Backend: it is a public API; everything in §1 applies; the app's "secret" API key is not
secret.
Fix: Keystore/Keychain, server-side entitlement and receipt checks, no sensitive logs,
restrict exports/schemes/WebView, cert pinning where the threat model needs it.

## 6. Telegram / Discord / Slack bots and mini apps

- **Webhook endpoint**: secret token header (`X-Telegram-Bot-Api-Secret-Token`) or
  signature (Discord Ed25519, Slack signing secret with timestamp) verified on the raw body;
  endpoint URL not guessable is not enough.
- **Mini apps (Telegram WebApp)**: `initData` **HMAC validated on the server** with the bot
  token and `auth_date` freshness; never trust `initDataUnsafe` or a user id sent by the
  client.
- **Command authorisation**: who may call each command; admin commands restricted by user
  id **and** chat; commands in group chats vs private; callback data (`callback_data`,
  inline buttons) is client-controlled → validate and re-authorise on every callback; no
  secrets or ids that grant access inside callback data without a signature.
- **Account linking**: link codes single-use and short-lived; deep links (`/start <code>`)
  can't bind a victim's chat to the attacker's account.
- **Input handling**: user messages reach shell/SQL/LLM/file paths; message length;
  file downloads from user-supplied file ids; forwarded messages used as proof of identity.
- **Abuse**: flooding, spam to third parties, cost of LLM calls per user, group invites.
- **Secrets**: bot token in env, never in logs or client code; rotate after exposure.

## 7. CLI tools, agents and MCP servers

- Command and argument injection (shell=True, template strings into `exec`), path
  traversal and symlink following in file tools, unrestricted file read/write outside the
  working directory, download-and-execute, reading credentials from well-known paths,
  telemetry with secrets.
- **MCP servers / agent tools**: every tool is an API reachable by the model — validate
  arguments, enforce the user's permissions, require confirmation for destructive actions,
  separate read and write tools, don't expose a generic "run shell" / "fetch any URL" / "read
  any file" tool unless sandboxed; tool descriptions and results are untrusted text
  (prompt injection from fetched pages, files and other tools' output); servers bound to
  loopback with auth, not `0.0.0.0`; secrets in env, not in tool output; logging of tool
  calls for audit.
- Config and credential files (`~/.tool/config`) created with `0600`; tokens not printed.
- Update mechanism and install script: HTTPS, checksum/signature, no `curl | sh` without
  integrity.

## 8. Browser extensions

Permissions minimal (`host_permissions`, `activeTab` instead of `<all_urls>`), content
scripts treat page data as hostile, messaging between page ↔ content script ↔ background
validates the sender, `web_accessible_resources` narrow, no `eval`/remote code, CSP in
manifest v3, API keys not embedded, storage of tokens, update channel, what is sent to the
backend (browsing history = personal data), clickjacking of injected UI.

## 9. Realtime systems

See the realtime paragraph in `connection-audit.md` §4. Plus: reconnect logic that
re-authenticates, token expiry during a long-lived connection, server → client events that
the client treats as truth (price, balance, role), per-room membership checks on every
join/subscribe, presence data leaking users, message size and rate limits, origin checks
(cross-site WebSocket hijacking with cookie auth), SSE through proxies that buffer secrets,
fan-out amplification.

## 10. Serverless, queues, cron and cloud setups

Function URLs/API Gateway routes without auth, over-broad IAM roles (`*:*`), env vars with
secrets in logs, public buckets/containers (list and read), pre-signed URL scope, SNS/SQS
topic policies open to `*`, event injection (a user-controlled file name or S3 key reaches
a function that builds a path or command), cron endpoints without secrets, infrastructure-
as-code leaks (`tfstate` with secrets), default VPC/security groups with open ports,
unauthenticated metadata service access from the app (SSRF to `169.254.169.254` → role
credentials; IMDSv2 required), logging/audit enabled, cost alarms (denial of wallet).

## 11. LLM and agent applications

See `app-logic-attacks.md` §14. Additional: system prompt and tool list treated as public,
model provider keys server-side with budgets, structured output validated against a schema,
tool permission = user permission, no secrets in prompts, output sandboxing, evaluation of
jailbreak/prompt-injection with a fixed set of hostile documents, logging of prompts with
redaction, human confirmation for irreversible actions, rate limits per user and per
tenant, data-residency and retention settings with the provider.

## 12. Multi-tenant SaaS

The two-tenant matrix (`app-logic-attacks.md` §1) is the centre of the audit. Also:
tenant id derived from the **session**, never from request fields; tenant-scoped caches,
queues, search indexes, file prefixes, encryption keys, rate limits and quotas ("noisy
neighbour"); tenant deletion removes data everywhere; custom domains (takeover of dangling
DNS, certificate issuance), SSO/SAML (signature wrapping, `NameID` trust, JIT provisioning
roles), SCIM tokens scope, audit logs per tenant, support access controls.

## 13. Plugins, themes and marketplaces

Third-party code runs with your privileges: sandboxing (iframes with `sandbox`, workers,
isolated processes), permission model with user consent, review/signing, update channel
(plugin update replaced by a malicious one), `postMessage` origin checks, storage isolation
between plugins, resource limits, ability to read other plugins' data or the host's tokens,
WordPress-style plugin ecosystems (vulnerable/abandoned/nulled plugins).

## 14. Desktop updates and distribution

HTTPS update feed, signed packages with the verifying key pinned in the app, rollback and
downgrade protection, no execution of arbitrary downloaded files, installers signed
(Authenticode/notarisation), installer doesn't write world-writable files to protected
locations (DLL search order, unquoted service paths), per-user vs per-machine installs,
update server compromise blast radius, release artifacts without secrets (`app.asar`
strings, `.env`, source maps, debug symbols).
