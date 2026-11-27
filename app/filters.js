// Filtering and sorting for the deal list: one pure function per job.
// Nothing here touches the page; app.js owns the DOM.

export function discountOf(deal) {
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

export function savedOf(deal) {
  return deal.usual - deal.sale;
}

export function verdictRank(deal) {
  const ranks = { "new-low": 0, strong: 1, good: 2 };
  return ranks[deal.verdict] ?? 3;
}

export function applyFilters(deals, state) {
  const query = state.query.trim().toLowerCase();
  return deals.filter((deal) => {
    if (state.category !== "all" && deal.category !== state.category) return false;
    if (state.store !== "all" && deal.store !== state.store) return false;
    if (state.verdict !== "all" && deal.verdict !== state.verdict) return false;
    if (state.minDiscount > 0 && discountOf(deal) < state.minDiscount) return false;
    if (query) {
      const haystack = `${deal.name} ${deal.store} ${deal.category}`.toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });
}

export function sortDeals(deals, sort) {
  const list = [...deals];
  if (sort === "saved") {
    return list.sort((a, b) => savedOf(b) - savedOf(a));
  }
  if (sort === "price") {
    return list.sort((a, b) => a.sale - b.sale);
  }
  if (sort === "verdict") {
    return list.sort(
      (a, b) => verdictRank(a) - verdictRank(b) || discountOf(b) - discountOf(a),
    );
  }
  // Default: biggest discount first, ties broken by most dollars saved.
  return list.sort((a, b) => discountOf(b) - discountOf(a) || savedOf(b) - savedOf(a));
}
