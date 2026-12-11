/**
 * Filter, search, and sort logic. Pure functions: no DOM access.
 * @module filters
 */

/** Filter groups shown as checkbox lists, in sidebar order. */
export const CHECKBOX_KEYS = ['industry', 'type', 'format', 'signal', 'region'];

/** Demand levels from strongest to weakest, used for sorting and the filter list. */
export const SIGNAL_ORDER = ['high', 'medium', 'low'];

/**
 * @typedef {object} FilterState
 * @property {Set<string>} industry Selected fields (empty = any).
 * @property {Set<string>} type Selected credential types.
 * @property {Set<string>} format Selected delivery formats.
 * @property {Set<string>} signal Selected demand levels.
 * @property {Set<string>} region Selected regions.
 * @property {number} maxCost Highest cost to show; Infinity = any.
 * @property {string} q Search text.
 */

/**
 * Create an empty filter state (nothing selected, any cost, no search).
 * @returns {FilterState}
 */
export function createFilterState() {
  return {
    industry: new Set(),
    type: new Set(),
    format: new Set(),
    signal: new Set(),
    region: new Set(),
    maxCost: Infinity,
    q: '',
  };
}

/**
 * Clear every filter and the search text in place.
 * @param {FilterState} state The state to reset.
 * @returns {void}
 */
export function resetFilterState(state) {
  CHECKBOX_KEYS.forEach((key) => state[key].clear());
  state.maxCost = Infinity;
  state.q = '';
}

/**
 * Count how many credentials have each value of a field.
 * @param {object[]} data All credential records.
 * @param {string} key The field to count, e.g. "industry".
 * @returns {Array<[string, number]>} [value, count] pairs, most common first, ties A→Z.
 */
export function facet(data, key) {
  const counts = {};
  data.forEach((c) => {
    counts[c[key]] = (counts[c[key]] || 0) + 1;
  });
  return Object.entries(counts).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

/**
 * Count credentials at each demand level, in high → low order.
 * @param {object[]} data All credential records.
 * @returns {Array<[string, number]>} [level, count] pairs.
 */
export function signalFacet(data) {
  return SIGNAL_ORDER.map((level) => [level, data.filter((c) => c.signal === level).length]);
}

/**
 * Decide whether one credential passes every active filter and the search.
 * @param {object} c A credential record.
 * @param {FilterState} state The current filters.
 * @returns {boolean} True if the credential should be shown.
 */
export function matches(c, state) {
  for (const key of CHECKBOX_KEYS) {
    if (state[key].size && !state[key].has(c[key])) return false;
  }
  if (c.cost > state.maxCost) return false;
  if (state.q) {
    const text = (c.name + c.org + c.desc + c.skills.join(' ') + c.occ.join(' ') + c.industry).toLowerCase();
    if (!text.includes(state.q.toLowerCase())) return false;
  }
  return true;
}

/**
 * Sort credentials in place by the chosen order. Ties are broken by name, so the
 * order on screen never depends on the order of records in the data file.
 * @param {object[]} rows The credentials to sort.
 * @param {string} mode One of "recent", "demand", "costlo", "costhi", "az".
 * @returns {object[]} The same array, sorted.
 */
export function sortRows(rows, mode) {
  const rank = { high: 3, medium: 2, low: 1 };
  return rows.sort((a, b) => {
    if (mode === 'recent') return b.updated.localeCompare(a.updated);
    if (mode === 'demand') return rank[b.signal] - rank[a.signal] || b.updated.localeCompare(a.updated);
    if (mode === 'costlo') return a.cost - b.cost || a.name.localeCompare(b.name);
    if (mode === 'costhi') return b.cost - a.cost || a.name.localeCompare(b.name);
    if (mode === 'az') return a.name.localeCompare(b.name);
    return 0;
  });
}
