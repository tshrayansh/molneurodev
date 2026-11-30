/**
 * Molecular Neurodevelopment Lab (MNDL)
 * Global Configuration & Shared State (Addendum A)
 */

export const CONFIG = {
  SITE_NAME: 'Molecular Neurodevelopment Lab',
  ABBREVIATION: 'MNDL',
  INSTITUTION: 'IISER Thiruvananthapuram',
  SCHOOL: 'School of Biology',
  LAB_OPENED: '2023-06',
  RNG_SEED: 42,
  PLATE_ROWS: 8,
  PLATE_COLS: 12,
  TOTAL_WELLS: 96,
  ROW_LETTERS: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
  WELL_INDEX_MAP: {
    'A1': { page: 'research.html', label: 'Research', section: 'MNDL-01' },
    'A2': { page: 'people.html', label: 'People', section: 'MNDL-02' },
    'A3': { page: 'publications.html', label: 'Publications', section: 'MNDL-03' },
    'A4': { page: 'news.html', label: 'News', section: 'MNDL-04' },
    'A5': { page: 'gallery.html', label: 'Life in the Lab', section: 'MNDL-05' },
    'A6': { page: 'join.html', label: 'Join Us', section: 'MNDL-06' }
  }
};

/**
 * Seeded Mulberry32 Pseudo-Random Number Generator
 * Ensures illustrative visualizations are 100% deterministic and reproducible across visits.
 */
export function createRNG(seed = CONFIG.RNG_SEED) {
  let s = Math.floor(seed) >>> 0;
  return function() {
    s = (s + 0x6D2B79F5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}


/**
 * Fetch and parse JSON with graceful error logging
 * @param {string} url 
 * @returns {Promise<any>}
 */
export async function fetchJson(url) {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
    return await res.json();
  } catch (err) {
    console.warn(`Failed to fetch ${url}:`, err);
    return null;
  }
}
