// akunpy — zero-dependency client for akunpy's public, read-only API (https://akunpy.com/developers).
'use strict';

const BASE_URL = 'https://akunpy.com';

async function getJson(path, { baseUrl = BASE_URL, signal } = {}) {
  const res = await fetch(baseUrl + path, { headers: { accept: 'application/json' }, signal });
  if (!res.ok) throw new Error(`akunpy ${path}: HTTP ${res.status}`);
  return res.json();
}

/** Live catalog of every package (price in IDR, promo, buy link). */
async function listProducts(options) {
  return getJson('/api/v1/vouchers/products', options);
}

/** One package by its catalog `type` id, e.g. "claude_30d"; null when it does not exist. */
async function getProduct(id, options) {
  if (typeof id !== 'string' || !id) throw new TypeError('getProduct: id must be a non-empty string');
  const data = await listProducts(options);
  const items = Array.isArray(data) ? data : data.products || data.data || [];
  return items.find((p) => p && p.type === id) || null;
}

/** Service status for every platform. */
async function getStatus(options) {
  return getJson('/api/v1/status', options);
}

/** NLWeb search over akunpy's FAQ and catalog. */
async function ask(query, { baseUrl = BASE_URL, limit = 10, signal } = {}) {
  if (typeof query !== 'string' || !query.trim()) throw new TypeError('ask: query must be a non-empty string');
  const res = await fetch(baseUrl + '/ask', {
    method: 'POST',
    headers: { 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify({ query: { text: query }, limit }),
    signal,
  });
  if (!res.ok) throw new Error(`akunpy /ask: HTTP ${res.status}`);
  return res.json();
}

module.exports = { BASE_URL, listProducts, getProduct, getStatus, ask };
