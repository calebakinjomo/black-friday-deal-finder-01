// Deal Hound: the deal finder. Deals live in data.js, so the site needs no
// network to show them; each deal links out to its store.
//
//   #/                 the deal board, with search + filters + sorting
//   #/?cat=Audio       the board, pre-filtered (shareable, screenshottable)
//   #/deal/<id>        one deal, with its verdict and evidence
//
// Filter state lives in the hash, so a filtered view is a real address.
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals } from './data.js';
import { deal, list, missing } from './views.js';

const app = document.getElementById('app');
const categories = [...new Set(deals.map((d) => d.category))].sort();
const stores = [...new Set(deals.map((d) => d.store))].sort();

function readState() {
  const query = location.hash.split('?')[1] || '';
  const p = new URLSearchParams(query);
  return {
    q: p.get('q') || '',
    cat: p.get('cat') || '',
    store: p.get('store') || '',
    min: Number(p.get('min') || 0),
    sort: p.get('sort') || 'discount',
  };
}

function writeState(state) {
  const p = new URLSearchParams();
  if (state.q) p.set('q', state.q);
  if (state.cat) p.set('cat', state.cat);
  if (state.store) p.set('store', state.store);
  if (state.min) p.set('min', String(state.min));
  if (state.sort !== 'discount') p.set('sort', state.sort);
  const next = '#/' + (p.toString() ? '?' + p.toString() : '');
  if (location.hash !== next) history.replaceState(null, '', next);
}

export function filterDeals(state) {
  const q = state.q.trim().toLowerCase();
  const shown = deals.filter((d) => {
    if (q && !`${d.title} ${d.store} ${d.category} ${d.verdict}`.toLowerCase().includes(q)) return false;
    if (state.cat && d.category !== state.cat) return false;
    if (state.store && d.store !== state.store) return false;
    if (state.min && Math.round((1 - d.price / d.was) * 100) < state.min) return false;
    return true;
  });
  const by = {
    discount: (a, b) => a.price / a.was - b.price / b.was,
    saving: (a, b) => b.was - b.price - (a.was - a.price),
    price: (a, b) => a.price - b.price,
  }[state.sort] || ((a, b) => b.price / b.was - a.price / a.was);
  return shown.sort(by);
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : 'Not found'} | Deal Hound`;
    app.innerHTML = found ? deal(found) : missing();
  } else {
    const state = readState();
    document.title = 'Deal Hound — Black Friday, checked';
    app.innerHTML = list(deals, filterDeals(state), state, categories, stores);
    const form = app.querySelector('#controls');
    // Apply the current filter state: write it to the hash, then re-render
    // only the stats, count and grid so the search box keeps focus.
    const applyFilters = () => {
      const data = new FormData(form);
      const next = {
        q: String(data.get('q') || ''),
        cat: String(data.get('cat') || ''),
        store: String(data.get('store') || ''),
        min: Number(data.get('min') || 0),
        sort: String(data.get('sort') || 'discount'),
      };
      writeState(next);
      const shown = filterDeals(next);
      const stats = app.querySelector('.stats');
      const count = app.querySelector('.count');
      const grid = app.querySelector('.grid, .empty');
      const fresh = document.createElement('div');
      fresh.innerHTML = list(deals, shown, next, categories, stores);
      stats.replaceWith(fresh.querySelector('.stats'));
      count.replaceWith(fresh.querySelector('.count'));
      grid.replaceWith(fresh.querySelector('.grid, .empty'));
    };
    // Debounce typing in the search box (150 ms) so a fast typist does not
    // re-filter and rewrite the hash on every keystroke; select changes
    // still apply immediately.
    let searchTimer = null;
    form.addEventListener('input', (e) => {
      if (e.target && e.target.name === 'q') {
        clearTimeout(searchTimer);
        searchTimer = setTimeout(applyFilters, 150);
        return;
      }
      applyFilters();
    });
    form.addEventListener('submit', (e) => e.preventDefault());
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
