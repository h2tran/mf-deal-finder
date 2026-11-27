// Rendering: turns deal objects into card HTML and paints the stats bar,
// the filter chips and the result count. app.js owns state and events.

import { CHECKED_ON } from "./deals.js";
import { discountOf, savedOf } from "./filters.js";

export const VERDICT_LABELS = {
  "new-low": "NEW LOW",
  strong: "STRONG DEAL",
  good: "GOOD DEAL",
};

function esc(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// $229.99 stays, $999.00 becomes $999, $17.50 stays $17.50.
export function money(amount) {
  return "$" + amount.toFixed(2).replace(/\.00$/, "");
}

export function cardHtml(deal) {
  const pct = discountOf(deal);
  const label = VERDICT_LABELS[deal.verdict] ?? "";
  const note = deal.note ? `<p class="card-note">${esc(deal.note)}</p>` : "";
  return `<article class="card">
    <div class="card-top">
      <span class="category">${esc(deal.category)}</span>
      <span class="verdict verdict-${deal.verdict}">${label}</span>
    </div>
    <h3 class="card-name">${esc(deal.name)}</h3>
    <p class="card-store">${esc(deal.store)}</p>
    <div class="card-price">
      <span class="sale">${money(deal.sale)}</span>
      <span class="usual">${money(deal.usual)}</span>
      <span class="pct">-${pct}%</span>
    </div>
    <p class="card-save">You save ${money(savedOf(deal))}</p>
    <p class="card-evidence">${esc(deal.evidence)}</p>
    ${note}
    <p class="card-checked">Checked ${CHECKED_ON} &middot; Source: ${esc(deal.source)}</p>
    <a class="card-link" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} &rarr;</a>
  </article>`;
}

export function statsHtml(deals) {
  const newLows = deals.filter((deal) => deal.verdict === "new-low").length;
  const best = Math.max(...deals.map((deal) => discountOf(deal)));
  const categories = new Set(deals.map((deal) => deal.category)).size;
  const stores = new Set(deals.map((deal) => deal.store)).size;
  return `<div class="stat"><b>${deals.length}</b><span>real deals checked</span></div>
  <div class="stat"><b>${newLows}</b><span>at a new low price</span></div>
  <div class="stat"><b>${best}%</b><span>biggest discount</span></div>
  <div class="stat"><b>${categories} categories</b><span>${stores} stores &middot; TVs to toys</span></div>`;
}

export function chipsHtml(categories, active) {
  const all = `<button type="button" class="chip${active === "all" ? " active" : ""}" data-category="all">All</button>`;
  const rest = categories
    .map(
      (category) =>
        `<button type="button" class="chip${active === category ? " active" : ""}" data-category="${esc(category)}">${esc(category)}</button>`,
    )
    .join("");
  return all + rest;
}

export function storeOptionsHtml(stores, active) {
  const all = `<option value="all"${active === "all" ? " selected" : ""}>All stores</option>`;
  const rest = stores
    .map(
      (store) =>
        `<option value="${esc(store)}"${active === store ? " selected" : ""}>${esc(store)}</option>`,
    )
    .join("");
  return all + rest;
}

export function paintStats(statsEl, deals) {
  statsEl.innerHTML = statsHtml(deals);
}

export function paintGrid(gridEl, emptyEl, deals) {
  gridEl.innerHTML = deals.map((deal) => cardHtml(deal)).join("");
  emptyEl.hidden = deals.length > 0;
}

export function paintCount(countEl, shown, total) {
  countEl.textContent =
    shown === total
      ? `Showing all ${total} deals`
      : `Showing ${shown} of ${total} deals`;
}
