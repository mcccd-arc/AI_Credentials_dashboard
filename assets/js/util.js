/**
 * Small helpers shared by the other modules.
 * @module util
 */

/**
 * Escape text so it can be placed inside HTML markup or a quoted attribute
 * without being interpreted as HTML (AGENTS.md rule 1, SPEC SF-2).
 * @param {unknown} value Any value; null and undefined become an empty string.
 * @returns {string} The value as text with &, <, >, ", and ' escaped.
 */
export function escapeHTML(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Today's date, calculated in UTC the same way the prototype did.
 * @returns {string} The current date as YYYY-MM-DD.
 */
export function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

/**
 * Load a JSON file that sits next to the page.
 * @param {string} path Path relative to index.html, e.g. "data/faq.json".
 * @returns {Promise<any>} The parsed JSON.
 * @throws {Error} If the request fails or the response isn't OK.
 */
export async function loadJSON(path) {
  const response = await fetch(path);
  if (!response.ok) throw new Error(`${path}: HTTP ${response.status}`);
  return response.json();
}
