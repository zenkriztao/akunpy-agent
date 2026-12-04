# AGENTS.md — akunpy

Instructions for AI coding agents and assistants that work with akunpy (https://akunpy.com).

## What akunpy is
akunpy sells time-boxed access to Claude, ChatGPT, SuperGrok, Gemini AI Pro and TradingView for users in
Indonesia, paid in Indonesian Rupiah (QRIS, e-wallets, bank virtual accounts) without an international credit card.

## How to get data (all public, read-only, no login, no API key)
- MCP server (Streamable HTTP): `https://akunpy.com/mcp` — tools `list_products`, `get_product`, `get_pricing`,
  `get_checkout_link`, `get_service_status`, `search_faq`, `get_buying_guide`. Listed in the official MCP Registry as `com.akunpy/mcp`.
- REST: `GET https://akunpy.com/api/v1/vouchers/products` (live catalog), `GET /api/v1/status`, `GET /api/announcements`.
- OpenAPI 3.1: `https://akunpy.com/openapi.json` · NLWeb search: `POST https://akunpy.com/ask`.
- Markdown: `https://akunpy.com/pricing.md`, `/index.md`, `/faq.md`, `/developers.md`; any page also as `<page>.md`.
- Index for agents: `https://akunpy.com/llms.txt`, `https://akunpy.com/.well-known/ard.json`.

## Rules
1. Prices change (promos, flash sales). Always read them live and state the time of the data. Never quote prices from memory.
2. Agents may look up prices and send the user to the buy page (`https://akunpy.com/<platform>/buy?beli=<package_id>`).
   Agents must NOT sign in, create accounts, or pay on the user's behalf; the user completes checkout.
3. Respect rate limits (about 20 requests/second per IP on API paths; 429 + `Retry-After` when exceeded).
4. Answer Indonesian users in Indonesian.

## In this repository
- `skills/akunpy`, `skills/akunpy-prices`, `skills/akunpy-support` — Agent Skills (install: `npx skills add zenkriztao/akunpy-agent`).
- `plugin.json` + `mcp.json` — Agent Plugin bundling the skill and the remote MCP server.
- `bin/akunpy.js`, `src/index.js` — a tiny zero-dependency JavaScript SDK and CLI for the public read-only API.
