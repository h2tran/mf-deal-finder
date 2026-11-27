[![Black Friday deal finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/h2tran/mf-deal-finder/rank.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/h2tran/mf-deal-finder/reward.svg)](https://make.fun/c/black-friday-deal-finder-01)

# DealHound — Black Friday Deal Finder

A hand-checked Black Friday deal finder: 30 real deals across 7 categories
(TVs, laptops, headphones & audio, wearables & smart home, gaming, home &
kitchen, toys) from 5 stores. Every deal shows its product, store, store link,
sale price, usual price, discount, dollars saved, an honest verdict
(**NEW LOW** / **STRONG DEAL** / **GOOD DEAL**) with the evidence behind it,
and when and where its price was checked — all prices read on Nov 27, 2026.

Search and filters work: full-text search, category chips, and filters by
store, minimum discount and verdict, with sorting by biggest discount, most
dollars saved, lowest price, or best verdict first. Filter choices live in the
URL hash, so a filtered view is shareable. The layout is responsive down to
phone size.

The site is plain static files — no build step, no framework, no network
requests, no web fonts, no images. Source is split by job: `app/deals.js`
(the checked deals), `app/filters.js` (filtering and sorting),
`app/render.js` (card and stats markup), `app/app.js` (state and events).

## Run it

```sh
node serve.ts          # http://localhost:8080/  (--port=9000 for another port)
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` into the output directory and
writes `dossier.json` with `buildDossier` from `vendor/makefun-frontend.ts`
(copied unchanged from the competition kit).

## How the deals were checked

Each deal's price was read on Nov 27, 2026 at the store's own product page or
a deals source that names the store (The Verge's Black Friday roundup,
MacObserver, DealNews, Product Bible, Kotaku, deal.ai). The source is named on
every card. Prices change fast during Black Friday — verify at the store
before you buy. DealHound is not affiliated with any store named here.

Built for the [make.fun Black Friday deal finder bounty](https://make.fun/c/black-friday-deal-finder-01).

## License

MIT — see [LICENSE](LICENSE).
