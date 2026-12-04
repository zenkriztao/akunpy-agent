# akunpy agent kit

Public, read-only agent resources for **[akunpy](https://akunpy.com)** — live prices in Indonesian Rupiah, service
status, FAQ and buy links for Claude, ChatGPT, SuperGrok, Gemini AI Pro and TradingView in Indonesia.

| Resource | Where |
|---|---|
| MCP server (Streamable HTTP, no auth) | `https://akunpy.com/mcp` — MCP Registry: `com.akunpy/mcp` |
| OpenAPI 3.1 | https://akunpy.com/openapi.json |
| Developer docs | https://akunpy.com/developers |
| Prices (Markdown) | https://akunpy.com/pricing.md |
| llms.txt | https://akunpy.com/llms.txt |
| Agent Skills | [`akunpy`](skills/akunpy/SKILL.md), [`akunpy-prices`](skills/akunpy-prices/SKILL.md), [`akunpy-support`](skills/akunpy-support/SKILL.md) |
| Agent Plugin | [`plugin.json`](plugin.json) + [`mcp.json`](mcp.json) |
| Rules for agents | [`AGENTS.md`](AGENTS.md) |

## Use it
```bash
# Claude Code
claude mcp add --transport http akunpy https://akunpy.com/mcp
# Agent Skill
npx skills add zenkriztao/akunpy-agent
# CLI / SDK (Node 18+)
npx akunpy products claude
```
```js
const { listProducts, getStatus, ask } = require('akunpy');
const catalog = await listProducts();
```

Agents may look up prices and send users to the buy page; they must not sign in or pay for the user.
