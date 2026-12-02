# Debug surface: can an outsider debug, map or steer your app?

Development conveniences are production vulnerabilities. A debugger port is remote code
execution, a source map is the source code, a verbose error is a map of your internals,
a leftover `/api/test` route is an unauthenticated feature. This file lists where debug
capability hides and how to decide whether it is acceptable.

Run `node scripts/debug-probe.mjs <base-url>` first (leftover diagnostics, files, source
maps, error behaviour, CORS, GraphQL introspection, open debugger ports, LAN exposure); this
file explains what it can't see.

## Contents
1. Web and API servers
2. Runtimes and debugger ports
3. Browser-side debugging aids
4. Desktop (Electron, Tauri, .NET, Qt)
5. Mobile
6. Logs, telemetry and error reporting
7. Hidden features: flags, menus, seeds, test accounts
8. Build artefacts and the repository
9. Deciding what is acceptable
10. Recording results

---

## 1. Web and API servers

| Look for | Why it matters |
|---|---|
| Debug mode left on: Flask/Werkzeug `debug=True` (console = code execution), Django `DEBUG=True` (settings, SQL, env on error pages), Laravel `APP_DEBUG=true` (Ignition, env), Rails development mode, Next.js `next dev` in production (`__nextjs_original-stack-frame`), Express default error handler printing stacks, Spring Boot actuator `env`/`heapdump`/`mappings` | code execution, secrets, internal map |
| Diagnostic routes: `/debug`, `/_debug`, `/__debug__/`, `/debug/pprof/`, `/debug/vars`, `/metrics`, `/status`, `/server-status`, `/phpinfo.php`, `/elmah.axd`, `/trace.axd`, `/telescope`, `/horizon`, `/_profiler`, `/jolokia` | internals, route names, sometimes ids, tokens in query strings |
| API docs and schema: Swagger UI, OpenAPI JSON, GraphiQL/Playground, GraphQL introspection and "did you mean" hints | complete route and field map, including admin routes |
| Test/dev/internal routes: `/api/test`, `/api/dev`, `/api/seed`, `/api/reset-db`, `/api/impersonate`, `/api/internal/*`, `?debug=1`, `?admin=1`, `X-Debug` header switches | often unauthenticated, often destructive |
| Health and readiness endpoints returning versions, dependency status, hostnames, DB names | reconnaissance |
| Verbose 404/405/500 pages naming the framework and version | targeted exploits |
| `OPTIONS`/`TRACE`/`HEAD` behaving unexpectedly; `PUT`/`DELETE` enabled on static paths | content upload, deletion |
| Admin consoles on the same host (phpMyAdmin, Adminer, pgAdmin, Kibana, Grafana, Redis Commander, RabbitMQ management, Portainer, Jenkins) | default credentials, no auth |
| Old versions: `/v1/` still live, `staging.` / `dev.` / `old.` hosts, backups `*.bak`, `*.old`, `~` | forgotten, unpatched, less protected |
| Debug flags read from env (`DEBUG`, `NODE_DEBUG`, `LOG_LEVEL=trace`, `APP_ENV`) that a header or query can override | per-request debug |

## 2. Runtimes and debugger ports

| Port / flag | Meaning | If reachable |
|---|---|---|
| `9229` (`--inspect`, `--inspect-brk`) | Node.js inspector | **arbitrary code execution** as the process user; `/json/list` shows the WebSocket URL |
| `9222` (`--remote-debugging-port`) | Chrome DevTools protocol; also Electron/CEF/WebView2 apps | full control of the browser/app, cookies, files |
| `5005` (`-agentlib:jdwp`) | Java debugger | code execution |
| `5858`, `5678` (debugpy), `4444` (Selenium grid), `8081` Metro, `19000` Expo, `5555` adb | various dev tooling | code execution or app control |
| Database, Redis, Mongo, Elasticsearch, Memcached, RabbitMQ on `0.0.0.0` without auth | data stores | data theft, RCE (Redis), ransom |

Rules: debug flags only on loopback and only in dev; never in production images; check
the container `CMD`, `Procfile`, systemd unit, PM2 config and `package.json` scripts for
`--inspect`, `--remote-debugging-port`, `NODE_OPTIONS`. For local apps: check that the app
itself listens on `127.0.0.1`, not `0.0.0.0` (`debug-probe.mjs` tests the machine's LAN
addresses).

## 3. Browser-side debugging aids

- **Source maps** (`*.js.map`, `sourceMappingURL`): original code, comments, internal
  routes, sometimes keys. Acceptable only when the code is public by design; otherwise
  upload maps to the error tracker, not the web root.
- **Dev tools hooks left on**: Redux DevTools (`__REDUX_DEVTOOLS_EXTENSION__` with full
  state), Vue devtools (`__VUE_DEVTOOLS_GLOBAL_HOOK__`), React DevTools, Apollo devtools
  and cache (`__APOLLO_STATE__`), MobX/Pinia loggers, `window.app = …` globals,
  `window.__STORE__`.
- **Console output**: `console.log` of tokens, user objects, API responses, SQL.
- **Hydration payloads** (`__NEXT_DATA__`, `__NUXT__`, `__INITIAL_STATE__`) with more than
  the page shows.
- **Feature switches readable and writable in the client**: `localStorage.debug`,
  `?debug`, `?admin`, `#/dev`, hidden routes bundled in the JS (`/admin/*`, `/internal/*`)
  — and the server doesn't re-check.
- **Comments and TODOs in shipped HTML/JS** with credentials, internal URLs, test accounts.
- **Error boundaries that print the stack to the user**, overlay error pages in production.

## 4. Desktop (Electron, Tauri, .NET, Qt)

- **Electron**: `webPreferences.devTools` enabled in production; `nodeIntegration: true`
  or `contextIsolation: false` (any XSS = code execution on the user's machine);
  `webSecurity: false`; `allowRunningInsecureContent`; `enableRemoteModule`; remote code
  loaded over `http://`; `shell.openExternal` with unvalidated URLs; `ipcMain` handlers
  that trust the renderer (path traversal, command execution); custom protocol / deep-link
  handlers; `--inspect` or `--remote-debugging-port` in the launch command; ASAR unpacked
  with secrets; `ELECTRON_RUN_AS_NODE` and fuses not flipped (`@electron/fuses`).
- **Tauri**: allowlist too broad (`shell`, `fs`, `http` scopes), commands exposing
  filesystem or shell access to the webview, CSP missing, IPC without capability limits.
- **.NET / Qt / native**: debug symbols and PDBs shipped, `Debugger.IsAttached` branches,
  developer consoles, logging to world-readable files, hard-coded keys in the binary,
  unsigned update packages, update server over HTTP.
- **Local servers started by the app** (`127.0.0.1:PORT`): see `platform-playbooks.md` §4
  (any website the user visits can send requests to localhost: CSRF, DNS rebinding, CORS).

## 5. Mobile

- Android: `android:debuggable="true"`, `android:allowBackup="true"` (data extractable
  with adb), `usesCleartextTraffic`, exported activities/services/receivers/providers
  without permission, WebView `setWebContentsDebuggingEnabled(true)`, `addJavascriptInterface`,
  `setAllowFileAccess`, logs via `Log.d` with tokens, keys in `strings.xml`, `BuildConfig`
  and `google-services.json`.
- iOS: ATS exceptions, `get-task-allow`, secrets in `Info.plist`, `NSUserDefaults` for
  tokens (use Keychain), custom URL schemes without validation, pasteboard use, screenshots
  of sensitive screens in the app switcher.
- Both: no certificate pinning where it matters (not a vulnerability by itself, but then
  traffic can be inspected by a proxy: that is also *your* test method), debug menus,
  staging endpoints in the release build, analytics SDKs receiving PII.

## 6. Logs, telemetry and error reporting

- Secrets, tokens, passwords, full card numbers, personal data and request bodies in logs;
  logs reachable over HTTP (`/logs`, `/debug.log`, `/storage/logs/laravel.log`, `/wp-content/debug.log`);
  log injection (CRLF in user input forges log lines); verbose levels on in production.
- Error trackers (Sentry, Rollbar, Bugsnag): DSN is public by design, but check that
  events don't carry PII/tokens (`sendDefaultPii`), that source maps are private, that
  users can't read others' events.
- APM/metrics endpoints with high-cardinality labels containing user ids or e-mails.
- Analytics events with personal data in URLs or event properties.

## 7. Hidden features: flags, menus, seeds, test accounts

Seeded users (`admin/admin`, `test@test.com`, `demo`), default API keys, "god mode" toggles,
feature flags decided on the client, cheat codes, QA menus (tap the logo 7 times), staging
payment keys, hard-coded OTP `000000` or `123456` in non-production code paths that are
reachable in production (`if (code === '000000')`), bypass headers for load tests, admin
impersonation without audit trail.

## 8. Build artefacts and the repository

`.git` in the web root, `.env*`, `docker-compose.yml`, `Dockerfile`, CI files with
secrets, `node_modules` served, `*.sql` dumps, `*.sqlite`, `*.log`, IDE folders
(`.idea/`, `.vscode/`), `terraform.tfstate`, `*.pem`/`*.key`/`id_rsa`, "first login"
text files with admin passwords, ZIPs of releases in a public folder. In white-box
mode: `git ls-files`, secret scanning of history (gitleaks/trufflehog), and the container
image layers (`docker history`) — a secret deleted in a later layer is still in the image.

## 9. Deciding what is acceptable

| Item | Acceptable when | Otherwise |
|---|---|---|
| Source maps | the client is open source or the code holds nothing sensitive and the owner knowingly accepts it | remove from public hosting |
| Swagger/OpenAPI | the API is public by design and the docs show only public routes | restrict, or document only the public surface |
| GraphQL introspection | public API for third-party developers | disable in production |
| `/health` | returns `ok` only | hide versions, dependencies, hostnames |
| `/metrics` | internal network or authenticated | block at the edge |
| Server/framework banners | – | remove (low severity, but free) |
| Debug ports | **never** in production; loopback in dev | close |

State the decision per item in the report; "informational, accepted by owner" is a valid
status, silence is not.

## 10. Recording results

A table: surface · where found · what it reveals or allows · acceptable? (yes/no, who
decided) · fix. Include the output of `debug-probe.mjs`, the list of ports and flags in
launch commands, the artefacts found in the repository or image, and the log review
(what is logged, where it goes, who can read it).
