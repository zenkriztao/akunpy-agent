#!/usr/bin/env node
'use strict';
const { listProducts, getProduct, getStatus, ask } = require('../src/index.js');

const USAGE = `akunpy — public, read-only akunpy data (https://akunpy.com/developers)

Usage:
  akunpy products [platform]   live packages and prices in IDR (platform: claude, chatgpt, grok, gemini, tradingview)
  akunpy product <id>          one package, e.g. claude_30d
  akunpy status                service status
  akunpy ask "<question>"      search akunpy's FAQ and catalog
`;

async function main([cmd, arg]) {
  if (cmd === 'products') {
    const data = await listProducts();
    const items = Array.isArray(data) ? data : data.products || data.data || [];
    const rows = arg ? items.filter((p) => String(p.type || '').toLowerCase().startsWith(arg.toLowerCase())) : items;
    return rows;
  }
  if (cmd === 'product' && arg) return getProduct(arg);
  if (cmd === 'status') return getStatus();
  if (cmd === 'ask' && arg) return ask(arg);
  process.stdout.write(USAGE);
  return undefined;
}

main(process.argv.slice(2))
  .then((out) => { if (out !== undefined) process.stdout.write(JSON.stringify(out, null, 2) + '\n'); })
  .catch((err) => { process.stderr.write(`akunpy: ${err.message}\n`); process.exitCode = 1; });
