/**
 * Prototype features that are simulated or misleading: Pull Data NOW,
 * the Source Manager, and the keyword "Ask" box.
 *
 * Kept in Phase 1 only so the split causes no visible change. This whole file
 * and its markup are deleted in Phase 2 (ADR-101, TASKS T2.1).
 * @module legacy
 */
import { escapeHTML as e, todayISO } from './util.js';

const PULL_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M4 4v5h5"/><path d="M20 20v-5h-5"/><path d="M4 9a8 8 0 0 1 14.93-2M20 15a8 8 0 0 1-14.93 2"/></svg>';
const STORE_KEY = 'credIntelSources_v1';

/**
 * Wire the "Pull Data NOW" button. It only shows timed messages; nothing is fetched.
 * @returns {void}
 */
export function initPullButton() {
  const btn = document.getElementById('pullBtn');
  const status = document.getElementById('pullStatus');
  btn.addEventListener('click', () => {
    btn.disabled = true;
    btn.textContent = 'Pulling…';
    status.className = 'pull-status visible';
    status.textContent = '⟳ Connecting to agent pipeline…';
    const steps = ['⟳ Fetching seed sources…', '⟳ Checking content hashes…', '⟳ Extracting changed records…', '⟳ Classifying & tagging…', '✓ Data pull complete — refresh the page to see updates.'];
    let i = 0;
    const timer = setInterval(() => {
      status.textContent = steps[i++];
      if (i >= steps.length) {
        clearInterval(timer);
        status.className = 'pull-status visible';
        btn.disabled = false;
        btn.innerHTML = PULL_ICON + ' Pull Data NOW';
      }
    }, 900);
  });
}

/**
 * Read the visitor's saved source list from browser storage.
 * @returns {Array<{name: string, url: string, cat: string, added: string}>}
 */
function loadSources() {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEY)) || [];
  } catch {
    return [];
  }
}

/**
 * Save the visitor's source list to browser storage.
 * @param {object[]} list The sources to save.
 * @returns {void}
 */
function saveSources(list) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(list));
  } catch {
    /* storage unavailable (private mode); the list just won't persist */
  }
}

/**
 * Choose the chip class for a source category.
 * @param {string} cat The category label.
 * @returns {string} "gov" for labor/government sources, otherwise "".
 */
function chipClass(cat) {
  return cat.includes('Gov') || cat.includes('Labor') ? 'gov' : '';
}

/**
 * Wire the Source Manager: the visitor's list (kept in localStorage) and the
 * recommended sources.
 * @param {Array<{name: string, url: string, cat: string, why: string}>} recommendations
 * @returns {void}
 */
export function initSourceManager(recommendations) {
  let sources = loadSources();
  if (!sources.length) {
    sources = [{ name: 'BLS Occupational Outlook Handbook', url: 'https://www.bls.gov/ooh/', cat: 'Labor / Gov', added: todayISO() }];
    saveSources(sources);
  }
  const msg = document.getElementById('srcMsg');

  /**
   * Show a short message under the add form, then clear it.
   * @param {string} text Message text.
   * @param {string} color A CSS color value.
   * @param {number} [ms] How long to show it; 0 keeps it.
   * @returns {void}
   */
  function flash(text, color, ms = 0) {
    msg.style.color = color;
    msg.textContent = text;
    if (ms) setTimeout(() => { msg.textContent = ''; }, ms);
  }

  /** Redraw the visitor's source list. @returns {void} */
  function renderSources() {
    const el = document.getElementById('srcList');
    document.getElementById('srcCount').textContent = sources.length;
    if (!sources.length) {
      el.innerHTML = '<div class="src-empty">No sources added yet.</div>';
      return;
    }
    el.innerHTML = sources.map((s, i) => `
    <div class="src-item">
      <div class="src-item-info">
        <div class="src-item-name">${e(s.name)}</div>
        <div class="src-item-url"><a href="${e(s.url)}" target="_blank" rel="noopener" style="color:inherit">${e(s.url)}</a></div>
        <div class="src-item-tags">
          <span class="src-chip ${chipClass(s.cat)}">${e(s.cat)}</span>
          ${s.added === todayISO() ? '<span class="src-chip new">Added today</span>' : ''}
        </div>
      </div>
      <div class="src-actions">
        <button class="src-pull-one" data-pull="${i}">Pull now</button>
        <button class="src-remove" data-remove="${i}">Remove</button>
      </div>
    </div>`).join('');
  }

  /** Redraw the recommended sources, marking ones already added. @returns {void} */
  function renderRecs() {
    document.getElementById('recList').innerHTML = recommendations.map((r, i) => {
      const already = sources.find((s) => s.url === r.url);
      return `<div class="rec-item">
      <div class="rec-info">
        <div class="rec-name">${e(r.name)}</div>
        <div class="rec-url"><a href="${e(r.url)}" target="_blank" rel="noopener" style="color:inherit">${e(r.url)}</a></div>
        <div class="rec-why">${e(r.why)}</div>
        <div style="margin-top:4px"><span class="src-chip ${chipClass(r.cat)}">${e(r.cat)}</span></div>
      </div>
      <button class="rec-add-btn${already ? ' added' : ''}" data-rec="${i}" ${already ? 'disabled' : ''}>
        ${already ? '✓ Added' : '+ Add'}
      </button>
    </div>`;
    }).join('');
  }

  /**
   * Add a source from the form or from a recommendation.
   * @param {{name: string, url: string, cat: string}} [prefill] A recommendation to add.
   * @returns {void}
   */
  function addSource(prefill) {
    const urlEl = document.getElementById('srcUrl');
    const nameEl = document.getElementById('srcName');
    const url = (prefill && prefill.url) || urlEl.value.trim();
    const name = (prefill && prefill.name) || nameEl.value.trim() || url;
    const cat = (prefill && prefill.cat) || document.getElementById('srcCat').value;
    if (!url) return flash('⚠ Enter a URL first.', 'var(--hi)');
    if (!/^https?:\/\//i.test(url)) return flash('⚠ URL must start with http:// or https://', 'var(--hi)');
    if (sources.find((s) => s.url === url)) return flash('Already in your source list.', 'var(--gold)');
    sources.push({ name, url, cat, added: todayISO() });
    saveSources(sources);
    renderSources();
    renderRecs();
    urlEl.value = '';
    nameEl.value = '';
    flash(`✓ "${name}" added to active sources.`, 'var(--hi2)', 3500);
  }

  document.getElementById('srcAddBtn').addEventListener('click', () => addSource());
  document.getElementById('srcList').addEventListener('click', (ev) => {
    const btn = ev.target.closest('button');
    if (!btn) return;
    if (btn.dataset.remove !== undefined) {
      const [removed] = sources.splice(Number(btn.dataset.remove), 1);
      saveSources(sources);
      renderSources();
      renderRecs();
      flash(`Removed "${removed.name}".`, 'var(--mute)', 2500);
    } else if (btn.dataset.pull !== undefined) {
      const s = sources[Number(btn.dataset.pull)];
      flash(`⟳ Pulling "${s.name}"…`, 'var(--hi2)');
      setTimeout(() => flash(`✓ Pull complete for "${s.name}". Refresh to see updates.`, 'var(--hi2)', 4000), 1800);
    }
  });
  document.getElementById('recList').addEventListener('click', (ev) => {
    const btn = ev.target.closest('button[data-rec]');
    if (btn && !btn.disabled) {
      const r = recommendations[Number(btn.dataset.rec)];
      addSource({ name: r.name, url: r.url, cat: r.cat });
    }
  });

  document.getElementById('recCount').textContent = recommendations.length;
  renderSources();
  renderRecs();
}

/**
 * Wire the "Ask a question" box: finds the FAQ entry sharing the most words.
 * @param {Array<{q: string, a: string}>} faqs The FAQ entries.
 * @returns {void}
 */
export function initAskBox(faqs) {
  const input = document.getElementById('faqAskInput');
  const box = document.getElementById('faqAnswerBox');

  /** Answer the typed question from the FAQ. @returns {void} */
  function answer() {
    const q = input.value.trim().toLowerCase();
    if (!q) return;
    let best = null;
    let bestScore = 0;
    faqs.forEach((f) => {
      const haystack = (f.q + ' ' + f.a).toLowerCase();
      const score = q.split(/\s+/).filter((w) => w.length > 2 && haystack.includes(w)).length;
      if (score > bestScore) {
        bestScore = score;
        best = f;
      }
    });
    box.className = 'faq-answer-box visible';
    box.innerHTML = best && bestScore > 0
      ? `<b style="color:var(--gold)">${e(best.q)}</b><br><br>${e(best.a)}`
      : 'No close match found in the FAQ. Try rephrasing, or check the <a href="#faqGrid" style="color:var(--gold)">FAQ entries above</a> for related topics.';
  }

  document.getElementById('faqAskBtn').addEventListener('click', answer);
  input.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter') answer();
  });
}
