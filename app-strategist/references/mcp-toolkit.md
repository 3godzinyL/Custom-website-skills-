# MCP servers worth suggesting for app strategy

Ask **once**, in one message, after decoding the idea (and again before the build, for build
tools). For each: what it saves, why this project needs it, the install command. Never install
anything yourself; if declined, use built-in search/fetch and say the research is shallower.

| Need | Tool | Why | Install (verify in docs) |
|---|---|---|---|
| Many competitor sites and docs at once | **Firecrawl MCP** | crawl to clean markdown, map sites | `claude mcp add firecrawl -e FIRECRAWL_API_KEY=… -- npx -y firecrawl-mcp` |
| Search the web semantically | **Exa MCP** / **Brave Search MCP** | leaders, news pulse, policies | Exa remote `https://mcp.exa.ai/mcp`; Brave per vendor docs |
| See flows and pricing pages as a user | **Playwright MCP** | screenshots, click through onboarding and paywalls of web products | `claude mcp add playwright -- npx -y @playwright/mcp@latest` |
| Performance of web products | **Chrome DevTools MCP** | traces, console and network | `claude mcp add chrome-devtools -- npx -y chrome-devtools-mcp@latest` |
| Keyword and SERP data | **DataForSEO / Ahrefs / Semrush** MCPs (paid) | demand for the category and comparison queries | per vendor docs |
| Product analytics of an existing app | PostHog / Amplitude / Mixpanel / Google Analytics MCPs | funnels, retention, events | per vendor docs; read-only access |
| Backend while building | **Supabase MCP** (RLS advisors), **Stripe MCP** (test mode), **Sentry MCP** | schema, policies, test payments, errors | per vendor docs |
| Library docs while building | **Context7 MCP** | current framework API docs | per docs |
| Design files | **Figma MCP** | tokens and screens | per Figma docs |

Free helpers in this pack: `website-strategist/scripts/site-census.mjs` (stack and sitemap census of
competitor sites/landing pages) and `scripts/brief-lint.mjs` (the brief gate).

```
Żeby radar rynku opierał się na faktach, przydadzą się:
1. Exa MCP (wyszukiwanie liderów, newsów i zmian zasad sklepów): remote https://mcp.exa.ai/mcp
2. Playwright MCP (przejście przez onboarding i cenniki konkurentów w przeglądarce):
   claude mcp add playwright -- npx -y @playwright/mcp@latest
Bez nich też zrobię analizę, tylko na mniejszej próbce. Napisz „gotowe” albo „bez MCP”.
```
