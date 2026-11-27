// HTML for each page, built from the deal data. Every value is escaped
// before it goes into the page. Prices are shown in US dollars; the
// discount % is always computed from price vs was, never stored.

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) => `$${Number(n).toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;
const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);
const saved = (d) => d.was - d.price;
const day = (iso) =>
  new Date(iso).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Africa/Lagos' }) + ' WAT';

const VERDICT_CLASS = {
  'All-time low': 'v-low',
  'Strong deal': 'v-strong',
  'Good price': 'v-good',
  'Routine sale': 'v-routine',
  Inflated: 'v-inflated',
};

export function verdictBadge(d) {
  return `<span class="verdict ${VERDICT_CLASS[d.verdict] || 'v-good'}">${escape(d.verdict)}</span>`;
}

export function card(d) {
  return `<article class="card">
  <div class="card-top"><span class="store">${escape(d.store)}</span><span class="cat">${escape(d.category)}</span></div>
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <p class="price">${usd(d.price)} <s>${usd(d.was)}</s> <span class="pct">−${percentOff(d)}%</span></p>
  <p class="save">You save ${usd(saved(d))}</p>
  ${verdictBadge(d)}
  <p class="checked">Checked ${day(d.checked)}</p>
  <p class="cta"><a class="btn" href="${escape(d.url)}" rel="noopener" target="_blank">View at ${escape(d.store)} ↗</a></p>
</article>`;
}

export function rows(deals) {
  if (deals.length === 0) {
    return '<p class="empty">No deal matches those filters. Loosen the search or clear a filter.</p>';
  }
  return `<div class="grid">${deals.map(card).join('')}</div>`;
}

export function statsBar(all, shown) {
  const best = shown.length ? Math.max(...shown.map(percentOff)) : 0;
  const stores = [...new Set(shown.map((d) => d.store))].length;
  const totalSaved = shown.reduce((sum, d) => sum + saved(d), 0);
  return `<section class="stats" aria-label="Deal statistics">
  <div><strong>${shown.length}</strong><span>of ${all.length} deals shown</span></div>
  <div><strong>−${best}%</strong><span>best discount shown</span></div>
  <div><strong>${stores}</strong><span>store${stores === 1 ? '' : 's'} covered</span></div>
  <div><strong>${usd(Math.round(totalSaved))}</strong><span>total savings shown</span></div>
</section>`;
}

export function controls(state, categories, stores) {
  const opt = (list, current, allLabel) =>
    `<option value="">${allLabel}</option>` +
    list.map((v) => `<option value="${escape(v)}"${v === current ? ' selected' : ''}>${escape(v)}</option>`).join('');
  return `<form class="controls" id="controls">
  <label class="search">Search deals
    <input type="search" name="q" value="${escape(state.q)}" placeholder="Try “AirPods”, “TV”, “vacuum”…">
  </label>
  <label>Category
    <select name="cat">${opt(categories, state.cat, 'All categories')}</select>
  </label>
  <label>Store
    <select name="store">${opt(stores, state.store, 'All stores')}</select>
  </label>
  <label>Discount
    <select name="min">
      <option value="0"${state.min === 0 ? ' selected' : ''}>Any discount</option>
      <option value="20"${state.min === 20 ? ' selected' : ''}>20% off or more</option>
      <option value="30"${state.min === 30 ? ' selected' : ''}>30% off or more</option>
      <option value="40"${state.min === 40 ? ' selected' : ''}>40% off or more</option>
      <option value="50"${state.min === 50 ? ' selected' : ''}>50% off or more</option>
    </select>
  </label>
  <label>Sort by
    <select name="sort">
      <option value="discount"${state.sort === 'discount' ? ' selected' : ''}>Best discount first</option>
      <option value="saving"${state.sort === 'saving' ? ' selected' : ''}>Biggest saving first</option>
      <option value="price"${state.sort === 'price' ? ' selected' : ''}>Lowest price first</option>
    </select>
  </label>
</form>`;
}

export function list(all, shown, state, categories, stores) {
  return `<h1>Black Friday, checked.</h1>
<p class="lede">Every price below was read from a live source on Black Friday itself, Friday 27 November 2026 — with the check time and the source on each deal, and an honest verdict on whether it is really a deal.</p>
${statsBar(all, shown)}
${controls(state, categories, stores)}
<p class="count">${shown.length} deal${shown.length === 1 ? '' : 's'}${state.q || state.cat || state.store || state.min ? ' match your filters' : ''} · sorted by ${state.sort === 'discount' ? 'best discount' : state.sort === 'saving' ? 'biggest saving' : 'lowest price'}</p>
${rows(shown)}`;
}

export function deal(d) {
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <div class="card-top"><span class="store">${escape(d.store)}</span><span class="cat">${escape(d.category)}</span></div>
  <h1>${escape(d.title)}</h1>
  <p class="price big">${usd(d.price)} <s>${usd(d.was)}</s> <span class="pct">−${percentOff(d)}%</span></p>
  <p class="save">You save ${usd(saved(d))} off the usual price of ${usd(d.was)}.</p>
  ${verdictBadge(d)}
  <p class="evidence"><strong>Why this verdict:</strong> ${escape(d.evidence)}</p>
  <dl>
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Category</dt><dd>${escape(d.category)}</dd>
    <dt>Price checked</dt><dd>${day(d.checked)}</dd>
    <dt>Read in</dt><dd>${escape(d.source)}</dd>
  </dl>
  <p class="cta"><a class="btn big" href="${escape(d.url)}" rel="noopener" target="_blank">View it at ${escape(d.store)} ↗</a></p>
  <p class="note">Prices move all day on Black Friday — check the price at the store before you buy. The link opens the store's own search for this product.</p>
</article>`;
}

export function missing() {
  return `<h1>Not found</h1>
<p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
