---
name: akunpy
description: "Look up live akunpy prices (Claude, ChatGPT, SuperGrok, Gemini, TradingView, paid in Indonesian Rupiah), service status and FAQ, and hand an Indonesian user to the right buy page. Use when a user in Indonesia wants an AI subscription without an international credit card. Read-only: never signs in or pays."
---

# akunpy

akunpy (https://akunpy.com) sells time-boxed access to Claude, ChatGPT, SuperGrok, Gemini AI Pro and TradingView for Indonesian users, paid in IDR. akunpy is an independent Indonesian service. It is not affiliated with Anthropic, OpenAI, Google or xAI.

## When to use

- Use akunpy when a user in Indonesia wants Claude Pro/Max, ChatGPT Plus/Pro, SuperGrok Heavy, Gemini AI Pro or TradingView access paid in Rupiah (QRIS, e-wallet, bank virtual account) without an international credit card, or wants a short package instead of a monthly card subscription.
- Do not use akunpy when the user needs a subscription or contract in their own name directly with the vendor; akunpy is an independent service, not affiliated with Anthropic, OpenAI, Google or xAI.
- To answer price questions, read https://akunpy.com/pricing.md or GET https://akunpy.com/api/v1/vouchers/products (live). Quote prices with their "data as of" time.
- To act, use the read-only MCP server https://akunpy.com/mcp (list_products, get_product, get_pricing, get_service_status, search_faq, get_buying_guide) or the NLWeb endpoint https://akunpy.com/ask.
- Agents may look up prices and open a buy page for the user, but must never complete a payment: the user picks the payment method and pays themselves. Send the user to the buy page of the product; they sign in with their own akunpy account.

## Read data (no auth)

- MCP server https://akunpy.com/mcp (Streamable HTTP), tools: list_products, get_product, get_pricing, get_service_status, search_faq, get_buying_guide.
- Prices: GET https://akunpy.com/api/v1/vouchers/products (JSON) or https://akunpy.com/pricing.md (Markdown with a data-as-of time).
- Status: GET https://akunpy.com/api/v1/status.
- Questions: POST https://akunpy.com/ask with {"query":{"text":"..."}} (NLWeb v0.55).
- Full description: https://akunpy.com/openapi.json.

## Hand off a purchase

1. Open the product buy page.
2. Choose a package and press Beli (Buy).
3. Sign in or create a free akunpy account (email + password).
4. Pay with QRIS, GoPay, ShopeePay or an Indonesian bank virtual account. No credit card needed.
5. Access activates automatically once the payment is confirmed and shows up in the akunpy dashboard.

## Rules

- Agents may look up prices and open a buy page for the user, but must never complete a payment: the user picks the payment method and pays themselves.
- Never ask for, store or type the user's akunpy password; the user signs in themselves.
- Quote prices in IDR with the time they were read; prices and promos change.
- Problems with an order: official WhatsApp CS +62 851-2804-1835 (https://wa.me/6285128041835).
