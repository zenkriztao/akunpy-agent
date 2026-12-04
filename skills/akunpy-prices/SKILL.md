---
name: akunpy-prices
description: "Compare live akunpy package prices in Indonesian Rupiah (Claude Pro/Max, ChatGPT Plus/Pro, SuperGrok Heavy, Gemini AI Pro, TradingView), including current promos and their end time, and recommend the cheapest package for the user's duration. Use when an Indonesian user asks how much an AI subscription costs or which package to pick. Read-only."
---

# akunpy-prices

Use this skill to answer "berapa harga …?" / "paket mana yang paling murah?" questions with live data.

## Steps
1. Read the live catalog: MCP tool `get_pricing` or `list_products` on `https://akunpy.com/mcp`, or
   `GET https://akunpy.com/api/v1/vouchers/products` (field `data[]`: `type` id, `name`, `duration_days`, `price_idr`).
   A human-readable version is at `https://akunpy.com/pricing.md` (frontmatter `last_updated` = data time).
2. Filter by the platform the user asked for (the `type` id starts with `claude_`, `chatgpt_`, `grok_`, `gemini_`, `tradingview_`).
3. Compute price per day (`price_idr / duration_days`) when the user compares durations; mention promos and when they end.
4. Answer in Indonesian, format prices as `Rp 111.111`, and always say when the prices were read.
5. Send the user to `https://akunpy.com/<platform>/buy?beli=<type>` to buy. Never sign in or pay for the user.

## Do not
- Quote prices from memory or from older answers; promos change daily.
- Promise features the catalog description does not state.
