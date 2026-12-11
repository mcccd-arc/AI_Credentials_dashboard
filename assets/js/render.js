/**
 * Builds the page's HTML from data. Every data value goes through escapeHTML.
 * Markup and classes match the prototype (Phase 1: no visible change).
 * @module render
 */
import { escapeHTML as e } from './util.js';
import { facet, signalFacet } from './filters.js';

/**
 * Fill the stats strip and the "last refresh" / "most recent record" labels.
 * @param {object[]} data All credential records.
 * @returns {void}
 */
export function renderStats(data) {
  const free = data.filter((c) => c.cost === 0).length;
  const fields = new Set(data.map((c) => c.industry)).size;
  const high = data.filter((c) => c.signal === 'high').length;
  document.getElementById('stats').innerHTML = [
    [data.length, 'Credentials indexed'],
    [fields, 'Tech fields covered'],
    [high, 'High-demand signals'],
    [free, 'No-cost options'],
  ].map(([n, label]) => `<div class="stat"><div class="n">${e(n)}</div><div class="l">${e(label)}</div></div>`).join('');

  const latest = data.map((c) => c.updated).sort().reverse()[0] || '—';
  document.getElementById('lastref').textContent = latest;
  document.getElementById('rec').textContent = 'Most recent record: ' + latest;
}

/**
 * Build the filter sidebar: one checkbox group per field, the cost slider,
 * and the reset button. Event wiring happens in main.js.
 * @param {object[]} data All credential records.
 * @param {number} maxCost The highest cost in the data (slider maximum).
 * @returns {void}
 */
export function renderFilters(data, maxCost) {
  const groups = [
    ['Industry', 'industry', facet(data, 'industry')],
    ['Credential Type', 'type', facet(data, 'type')],
    ['Delivery Format', 'format', facet(data, 'format')],
    ['Demand Signal', 'signal', signalFacet(data)],
    ['Region', 'region', facet(data, 'region')],
  ];
  let html = '';
  groups.forEach(([label, key, items]) => {
    html += `<div class="fgrp"><div class="flab">${e(label)}<span class="ct">${items.length}</span></div>`;
    items.forEach(([value, count]) => {
      html += `<label class="opt"><input type="checkbox" data-k="${e(key)}" value="${e(value)}">${e(value)}<span class="c">${e(count)}</span></label>`;
    });
    html += '</div>';
  });
  html += `<div class="fgrp"><div class="flab">Max Cost (USD)</div>
    <input type="range" id="cost" min="0" max="${e(maxCost)}" value="${e(maxCost)}" step="50">
    <div class="rngval" id="costv">Any cost</div></div>
    <button class="reset" id="reset">Reset all filters</button>`;
  document.getElementById('filters').innerHTML = html;
}

/**
 * Show the result count and the credential cards.
 * @param {object[]} rows The credentials to show, already filtered and sorted.
 * @param {number} total How many credentials exist in all.
 * @returns {void}
 */
export function renderGrid(rows, total) {
  document.getElementById('count').innerHTML = `Showing <b>${e(rows.length)}</b> of ${e(total)} indexed credentials`;
  const grid = document.getElementById('grid');
  if (!rows.length) {
    grid.innerHTML = '<div class="empty">No credentials match these filters.<br>Try widening your criteria.</div>';
    return;
  }
  grid.innerHTML = rows.map((c, i) => `<article class="card" style="animation-delay:${Math.min(i * 22, 300)}ms">
    <div class="top"><span class="tag ind">${e(c.industry)}</span><span class="sig ${e(c.signal)}">${e(c.signal)} demand</span></div>
    <span class="tag">${e(c.type)}</span>
    <h3>${e(c.name)}</h3><div class="org">${e(c.org)}</div>
    <p class="desc">${e(c.desc)}</p>
    <div class="skills">${c.skills.map((s) => `<span class="skill">${e(s)}</span>`).join('')}</div>
    <div class="facts">
      <div><span>Cost</span><b class="${c.cost === 0 ? 'cost-free' : ''}">${c.cost === 0 ? 'Free' : '$' + e(c.cost)}</b></div>
      <div><span>Duration</span><b>${e(c.duration)}</b></div>
      <div><span>Format</span><b>${e(c.format)}</b></div>
      <div><span>Region</span><b>${e(c.region)}</b></div>
      <div style="grid-column:1/-1"><span>Related roles</span><b>${e(c.occ.join(', '))}</b></div>
    </div>
    <div class="go"><a href="${e(c.url)}" target="_blank" rel="noopener">View credential ↗</a>
      <span class="upd">upd ${e(c.updated)}</span></div>
  </article>`).join('');
}

/**
 * Show the FAQ as a grid of expandable questions.
 * @param {Array<{q: string, a: string}>} faqs The FAQ entries.
 * @returns {void}
 */
export function renderFAQ(faqs) {
  document.getElementById('faqGrid').innerHTML = faqs.map((f, i) => `
    <div class="faq-item">
      <button class="faq-q" aria-expanded="false" data-faq="${i}">
        ${e(f.q)}<span class="arr">▾</span>
      </button>
      <div class="faq-a" id="fa${i}">${e(f.a)}</div>
    </div>`).join('');
}

/**
 * Replace the card grid with a message when the data can't be loaded.
 * @param {string} message Plain-language explanation.
 * @returns {void}
 */
export function renderLoadError(message) {
  document.getElementById('count').textContent = '';
  const grid = document.getElementById('grid');
  grid.innerHTML = '<div class="empty"></div>';
  grid.firstChild.textContent = message;
}
