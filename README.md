[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/calebakinjomo/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/calebakinjomo/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

# Deal Hound — Black Friday, checked

A static Black Friday deal finder: 33 real deals, each price-checked on Black Friday itself, Friday 27 November 2026, with the check time, the source, and an honest verdict on every deal.

Open `app/index.html` in a browser — no build step, no server, no network loads. Everything the site runs, styles or shows is a file in `app/`; the only links out are the store links on each deal.

## What it does

- **33 verified deals** across 11 categories (Audio, Wearables, Fitness, Smart home, Computing, TVs, Home, Kitchen, E-readers, Gaming, Toys) and 3 stores (Amazon, Best Buy, Walmart). Best discount −81%, total savings $5,981.
- **Search and filters that work**: text search, category, store, minimum discount (20/30/40/50%), and sorting by best discount, biggest saving, or lowest price. Filter state lives in the URL hash, so a filtered view is shareable.
- **A stats strip** that updates with the filters: deals shown, best discount shown, stores covered, total savings shown.
- **An honest verdict on every deal** — All-time low, Strong deal, Good price, or Routine sale — with the evidence behind it. Four deals are labelled Routine sale on purpose: a 3% cut on the Apple TV 4K and 5–9% on the Switch 2 bundles are barely discounts, and the site says so.
- **A page per deal** (`#/deal/<id>`) with the full check record.
- **Responsive**: three-column grid on desktop, single column on a phone.

## How the deals were checked

Every deal was verified by the builder against a live deals source on Black Friday, 27 November 2026 (checked 08:45 WAT, Africa/Lagos), and the source is named on the deal. Sources used: the TrendThread Black Friday Deals Diary (updated 27 Nov), Daily Fox News' Amazon Black Friday tech roundup (27 Nov), 9to5Mac / 9to5Google deals coverage, Tech Research Online, BeeBulletin, Yahoo Shopping's Black Friday roundup via The Gadgets Central, DansDeals' Walmart Black Friday post (27 Nov), NerdSnack's Black Friday deals for nerds, and TrendyBuys daily finds (via Tom's Guide / TechRadar).

Rules followed for every deal:

- No invented products, stores, prices or links. If a price could not be verified, the deal was not listed.
- The discount % is computed from the sale price vs the usual price — never typed in — and the site recomputes it from the same two numbers.
- The usual price is the store's own list price or the reference price the source reports.
- Prices move all day on Black Friday, so the site tells readers to check the price at the store before buying.

Deals that were considered and dropped: the Ring Battery Doorbell 2K, Kate Spade Lucy wristlet and LEGO Disney Princess advent calendar (last verified 25 Nov, not re-checked today); the Echo Spot (conflicting usual prices across sources); Bose QuietComfort headphones (store not named by the source); several Walmart TVs and games with no verified usual price; DeWalt, Weber and Shark deals last checked 3–8 Nov (stale); and the Apple Pencil USB-C and Mac mini M6, cut for size.

## Files

- `app/index.html`, `app/style.css`, `app/main.js`, `app/views.js`, `app/data.js` — the site, one file per job. `data.js` holds the deals.
- `screenshots/` — real renders of the site in a headless browser: desktop cover, a filtered (Audio) view, and a phone-size view.
- `main.ts` — copies `app/` and `screenshots/` to the output directory and writes `dossier.json` (run with `MAKEFUN_OUTPUT_DIR=out node main.ts`).
- `vendor/makefun-frontend.ts` — the make.fun dossier library, unchanged from the kit.

## License

MIT — see [LICENSE](LICENSE).
