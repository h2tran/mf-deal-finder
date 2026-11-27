// Wiring: filter state, events, shareable filter links in the URL hash,
// and the first paint. Data lives in deals.js, math in filters.js,
// markup in render.js.

import { DEALS, CATEGORIES, STORES } from "./deals.js";
import { applyFilters, sortDeals } from "./filters.js";
import {
  paintStats,
  paintGrid,
  paintCount,
  chipsHtml,
  storeOptionsHtml,
} from "./render.js";

const DEFAULT_STATE = {
  query: "",
  category: "all",
  store: "all",
  minDiscount: 0,
  verdict: "all",
  sort: "discount",
};

const searchEl = document.querySelector("#search");
const chipsEl = document.querySelector("#category-chips");
const storeEl = document.querySelector("#store");
const discountEl = document.querySelector("#min-discount");
const verdictEl = document.querySelector("#verdict");
const sortEl = document.querySelector("#sort");
const countEl = document.querySelector("#result-count");
const clearEl = document.querySelector("#clear-filters");
const gridEl = document.querySelector("#grid");
const emptyEl = document.querySelector("#empty");
const statsEl = document.querySelector("#stats");

function stateFromHash() {
  const state = { ...DEFAULT_STATE };
  const params = new URLSearchParams(window.location.hash.slice(1));
  if (params.get("q")) state.query = params.get("q");
  if (params.get("category") && CATEGORIES.includes(params.get("category"))) {
    state.category = params.get("category");
  }
  if (params.get("store") && STORES.includes(params.get("store"))) {
    state.store = params.get("store");
  }
  const min = Number(params.get("min"));
  if ([25, 40, 50].includes(min)) state.minDiscount = min;
  if (["new-low", "strong", "good"].includes(params.get("verdict"))) {
    state.verdict = params.get("verdict");
  }
  if (["discount", "saved", "price", "verdict"].includes(params.get("sort"))) {
    state.sort = params.get("sort");
  }
  return state;
}

function hashFromState(state) {
  const params = new URLSearchParams();
  if (state.query) params.set("q", state.query);
  if (state.category !== "all") params.set("category", state.category);
  if (state.store !== "all") params.set("store", state.store);
  if (state.minDiscount > 0) params.set("min", String(state.minDiscount));
  if (state.verdict !== "all") params.set("verdict", state.verdict);
  if (state.sort !== "discount") params.set("sort", state.sort);
  const hash = params.toString();
  history.replaceState(null, "", hash ? `#${hash}` : window.location.pathname);
}

let state = stateFromHash();

function paint() {
  const visible = sortDeals(applyFilters(DEALS, state), state.sort);
  paintGrid(gridEl, emptyEl, visible);
  paintCount(countEl, visible.length, DEALS.length);
  chipsEl.innerHTML = chipsHtml(CATEGORIES, state.category);
  hashFromState(state);
}

function syncControls() {
  searchEl.value = state.query;
  storeEl.value = state.store;
  discountEl.value = String(state.minDiscount);
  verdictEl.value = state.verdict;
  sortEl.value = state.sort;
}

searchEl.addEventListener("input", () => {
  state.query = searchEl.value;
  paint();
});

chipsEl.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  state.category = button.dataset.category;
  paint();
});

storeEl.addEventListener("change", () => {
  state.store = storeEl.value;
  paint();
});

discountEl.addEventListener("change", () => {
  state.minDiscount = Number(discountEl.value);
  paint();
});

verdictEl.addEventListener("change", () => {
  state.verdict = verdictEl.value;
  paint();
});

sortEl.addEventListener("change", () => {
  state.sort = sortEl.value;
  paint();
});

clearEl.addEventListener("click", () => {
  state = { ...DEFAULT_STATE };
  syncControls();
  paint();
});

storeEl.innerHTML = storeOptionsHtml(STORES, state.store);
paintStats(statsEl, DEALS);
syncControls();
paint();
