/**
 * Entry point: loads the data files, draws the page, and wires the controls.
 * @module main
 */
import { loadJSON } from './util.js';
import { createFilterState, resetFilterState, matches, sortRows } from './filters.js';
import { renderStats, renderFilters, renderGrid, renderFAQ, renderLoadError } from './render.js';
import { initPullButton, initSourceManager, initAskBox } from './legacy.js';

/**
 * Wire the search box, sort menu, filter checkboxes, cost slider, and reset
 * button, and draw the first set of results.
 * @param {object[]} data All credential records.
 * @returns {void}
 */
function initDashboard(data) {
  const state = createFilterState();
  const maxCost = Math.max(...data.map((c) => c.cost));
  const search = document.getElementById('q');
  const sort = document.getElementById('sort');

  /** Filter, sort, and redraw the cards. @returns {void} */
  function update() {
    renderGrid(sortRows(data.filter((c) => matches(c, state)), sort.value), data.length);
  }

  renderStats(data);
  renderFilters(data, maxCost);

  const cost = document.getElementById('cost');
  const costLabel = document.getElementById('costv');
  const checkboxes = () => document.querySelectorAll('aside input[type=checkbox]');

  checkboxes().forEach((cb) => {
    cb.addEventListener('change', () => {
      const set = state[cb.dataset.k];
      if (cb.checked) set.add(cb.value);
      else set.delete(cb.value);
      update();
    });
  });
  cost.addEventListener('input', () => {
    state.maxCost = Number(cost.value) >= maxCost ? Infinity : Number(cost.value);
    costLabel.textContent = state.maxCost === Infinity ? 'Any cost' : '≤ $' + state.maxCost;
    update();
  });
  document.getElementById('reset').addEventListener('click', () => {
    resetFilterState(state);
    search.value = '';
    cost.value = maxCost;
    costLabel.textContent = 'Any cost';
    checkboxes().forEach((cb) => { cb.checked = false; });
    update();
  });
  search.addEventListener('input', () => {
    state.q = search.value;
    update();
  });
  sort.addEventListener('change', update);

  update();
}

/**
 * Wire the FAQ question buttons to show and hide their answers.
 * @returns {void}
 */
function initFAQToggles() {
  document.getElementById('faqGrid').addEventListener('click', (ev) => {
    const btn = ev.target.closest('button[data-faq]');
    if (!btn) return;
    const open = document.getElementById('fa' + btn.dataset.faq).classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
}

/**
 * Load every data file, then build each section of the page.
 * @returns {Promise<void>}
 */
async function start() {
  initPullButton();
  let credentials, faqs, sources;
  try {
    [credentials, faqs, sources] = await Promise.all([
      loadJSON('data/credentials.json'),
      loadJSON('data/faq.json'),
      loadJSON('data/sources.json'),
    ]);
  } catch (err) {
    console.error(err);
    renderLoadError('The credential list couldn’t be loaded. Refresh the page to try again. (Opening the file directly from your computer won’t work; see the README for running it locally.)');
    return;
  }
  initDashboard(credentials);
  initSourceManager(sources);
  renderFAQ(faqs);
  initFAQToggles();
  initAskBox(faqs);
}

start();
