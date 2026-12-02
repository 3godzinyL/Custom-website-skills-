# MCP servers and tools worth suggesting

Ask **once**, in one message, after the inventory (Phase 1b): for each tool say what it
saves, why *this* app needs it and the install command. Never install anything yourself.
If the user declines, continue with the fallback — the audit must not depend on any of them.

| Need | Tool | Why / when | Fallback |
|---|---|---|---|
| Drive the app as a user and capture traffic | **Playwright MCP** (`claude mcp add playwright -- npx @playwright/mcp@latest`) or Chrome DevTools MCP | click every feature as every role, record a HAR (`recordHar`), read console and network errors | manual DevTools → Save all as HAR with content |
| Intercept and edit requests | **mitmproxy / Burp Community / OWASP ZAP** (ZAP has a headless daemon and an API) | mobile and desktop apps, edited responses, replay | `curl`/`fetch` from the console, `logic-probe.mjs` |
| Static analysis across a large repo | **Semgrep MCP** (`claude mcp add semgrep -- uvx semgrep-mcp`) | injection sinks, unsafe deserialisation, missing authorisation patterns, secrets | `grep` for the sinks in `code-review.md` |
| Secrets in code and history | **gitleaks** / **trufflehog** (CLI) | A1: keys in git history and image layers | `git log -p` greps, `git ls-files` |
| Dependency advisories | `npm audit --omit=dev`, `osv-scanner`, `pip-audit`, `trivy` (images) | A18 | advisory sites by version |
| Supabase | **Supabase MCP** | RLS advisors, tables without policies in one call | SQL on `pg_tables`/`pg_policies` |
| Firebase | Firebase CLI / emulator rules tests | rules unit tests as anon/user A/B | manual REST calls with the public key |
| Stripe / payments | **Stripe MCP** in test mode, `stripe listen` | webhooks, test clocks, idempotency | provider sandbox dashboards |
| Electron/desktop | `asar extract`, `electronegativity`, `@electron/fuses read` | A2 fuses, nodeIntegration, IPC audit | read `main.js` and `preload.js` |
| Android / iOS | `apktool`/`jadx`/`mobsf`, `frida` (authorised test devices) | manifests, strings, pinning, storage | proxy capture only |
| Containers and cloud | `trivy`, `checkov`/`tfsec` for IaC, `docker history` | image layers with secrets, IaC misconfig | read Dockerfile/compose/terraform |
| Documentation of libraries | **Context7 MCP** | correct secure usage of a framework API while writing fixes | project docs |

Local scripts in this skill (no install, Node 18+): `har-audit.mjs`, `debug-probe.mjs`,
`map-routes.mjs`, `endpoint-matrix.mjs`, `logic-probe.mjs`.
