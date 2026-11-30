/**
 * Molecular Neurodevelopment Lab (MNDL)
 * News Page & Timeline Renderer (Addendum A: A5.5)
 *
 * Category Trace Raster filter, year-grouped timeline,
 * tape-label category chips, and verified dispatches.
 */

import { fetchJson } from './config.js';
import { LabRaster } from './raster.js';

export async function initNews() {
  const container = document.getElementById('news-timeline');
  const rasterContainer = document.getElementById('news-category-raster');
  if (!container) return;

  const data = await fetchJson('data/news.json');
  if (!data) {
    container.innerHTML = `
      <div class="callout-box">
        <p>Unable to load news updates at this time.</p>
      </div>
    `;
    return;
  }

  let currentCategory = 'all';

  // 1. Build Category Filter Raster at the top
  if (rasterContainer) {
    renderCategoryRaster();
  }

  function renderCategoryRaster() {
    const categories = ['Talk', 'Conference', 'Award', 'Joining', 'Graduation', 'Milestone', 'Organising', 'Visit'];
    const minYear = 2023 + 5 / 12; // June 2023
    const maxYear = 2026 + 11 / 12; // Nov 2026

    const rows = categories.map(cat => {
      const catItems = data.filter(item => item.category.toLowerCase() === cat.toLowerCase());
      const dates = catItems.map(item => LabRaster.parseToFractionalYear(item.date)).filter(d => d);
      return {
        label: cat.toUpperCase(),
        catName: cat,
        count: dates.length,
        dates: dates,
        url: `#filter-${cat.toLowerCase()}`,
        desc: `${dates.length} events in ${cat}`
      };
    });

    let html = `
      <div class="raster-component" role="region" aria-label="News Category Activity Raster">
        <div class="raster-header">
          <span class="meta-label">NEWS CATEGORY ACTIVITY TRACE (2023–2026)</span>
          <button type="button" id="clear-news-filter-btn" class="tape tape-clear" style="cursor: pointer;">
            ${currentCategory === 'all' ? 'SHOWING ALL (37)' : `FILTER: ${currentCategory.toUpperCase()} (RESET)`}
          </button>
        </div>
        <div class="raster-stack">
    `;

    rows.forEach(r => {
      const isSelected = currentCategory.toLowerCase() === r.catName.toLowerCase();
      html += `
        <div class="raster-row ${isSelected ? 'active-cat-row' : ''}" data-cat="${r.catName}" style="cursor: pointer;" title="Click to filter by ${r.catName}">
          <div class="raster-row-label">
            <span class="row-label-text" style="${isSelected ? 'color: var(--blue); font-weight: 700;' : ''}">${r.label}</span>
            <span class="row-count-badge">${r.count}</span>
          </div>
          <div class="raster-track">
            <div class="raster-baseline"></div>
            <div class="raster-ticks">
      `;
      r.dates.forEach(val => {
        const pct = Math.max(0, Math.min(100, ((val - minYear) / (maxYear - minYear)) * 100));
        html += `<span class="raster-tick" style="left: ${pct.toFixed(2)}%; ${isSelected ? 'background-color: var(--blue);' : ''}"></span>`;
      });
      html += `
            </div>
          </div>
        </div>
      `;
    });

    html += `
        </div>
        <p class="raster-caption">
          Select any category row above to filter dispatches below. Ticks indicate individual recorded lab events.
        </p>
      </div>
    `;

    rasterContainer.innerHTML = html;

    // Attach row click listeners for instant category filtering
    rasterContainer.querySelectorAll('.raster-row').forEach(row => {
      row.addEventListener('click', () => {
        const cat = row.getAttribute('data-cat');
        if (currentCategory.toLowerCase() === cat.toLowerCase()) {
          currentCategory = 'all';
        } else {
          currentCategory = cat;
        }
        renderCategoryRaster();
        renderTimeline();
      });
    });

    const clearBtn = document.getElementById('clear-news-filter-btn');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        currentCategory = 'all';
        renderCategoryRaster();
        renderTimeline();
      });
    }
  }

  // 2. Render Chronological Timeline
  function renderTimeline() {
    let filtered = data;
    if (currentCategory !== 'all') {
      filtered = data.filter(item => item.category.toLowerCase() === currentCategory.toLowerCase());
    }

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="callout-box" style="text-align: center; padding: 2rem; background: var(--well); border: 1.5px solid var(--ink); border-radius: var(--radius-md);">
          <p>No news items found under "${currentCategory}".</p>
        </div>
      `;
      return;
    }

    // Group by year
    const groups = {};
    filtered.forEach(item => {
      const yr = item.year || 'Other';
      if (!groups[yr]) groups[yr] = [];
      groups[yr].push(item);
    });

    const years = Object.keys(groups).sort((a, b) => {
      if (a === 'Award' || a === 'Other') return 1;
      if (b === 'Award' || b === 'Other') return -1;
      return parseInt(b, 10) - parseInt(a, 10);
    });

    let html = '';
    years.forEach(year => {
      const yearLabel = (year === 'Award') ? 'Honors & Recognitions' : year;
      html += `
        <div class="news-year-group" style="margin-bottom: 3.5rem;">
          <div style="display: flex; align-items: center; gap: 0.75rem; border-bottom: 1.5px solid var(--ink); padding-bottom: 0.5rem; margin-bottom: 1.5rem;">
            <span class="tape tape-black">${yearLabel}</span>
            <span class="meta-label">${groups[year].length} DISPATCHES</span>
          </div>
          <div style="display: flex; flex-direction: column; gap: 1rem;">
            ${groups[year].map(renderTimelineItem).join('')}
          </div>
        </div>
      `;
    });

    container.innerHTML = html;
  }

  function renderTimelineItem(item) {
    let tapeClass = 'tape-clear';
    if (item.category === 'Award') tapeClass = 'tape-yellow';
    else if (item.category === 'Talk' || item.category === 'Conference') tapeClass = 'tape-blue';
    else if (item.category === 'Graduation' || item.category === 'Joining' || item.category === 'Milestone') tapeClass = 'tape-black';

    const linksHtml = (item.links && item.links.length > 0) ? `
      <div style="margin-top: 0.5rem; display: flex; gap: 0.75rem; flex-wrap: wrap;">
        ${item.links.map(l => `
          <a href="${l.url}" target="_blank" rel="noopener" style="font-family: var(--font-mono); font-size: 0.78rem;">
            ${escapeHtml(l.label)} &rarr;
          </a>
        `).join('')}
      </div>
    ` : '';

    return `
      <article class="timeline-item card" id="${item.id}" style="background-color: var(--well); border: 1.5px solid var(--rule); border-radius: var(--radius-md); padding: 1.25rem 1.5rem;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem; flex-wrap: wrap; gap: 0.5rem;">
          <span class="meta-label">${item.date}</span>
          <span class="tape ${tapeClass}">${item.category.toUpperCase()}</span>
        </div>
        <p style="font-size: 0.95rem; line-height: 1.55; color: var(--ink); margin: 0;">${escapeHtml(item.text)}</p>
        ${linksHtml}
      </article>
    `;
  }

  function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  // Initial timeline render
  renderTimeline();
}

/**
 * Teaser for Home Page (index.html)
 */
export async function initHomeNews() {
  const container = document.getElementById('home-latest-news');
  if (!container) return;

  const data = await fetchJson('data/news.json');
  if (!data || data.length === 0) return;

  // Filter out standalone Award group if any, take top 3 chronological
  const top3 = data.filter(d => d.year !== 'Award').slice(0, 3);

  container.innerHTML = top3.map(item => {
    let tapeClass = 'tape-clear';
    if (item.category === 'Award') tapeClass = 'tape-yellow';
    else if (item.category === 'Talk' || item.category === 'Conference') tapeClass = 'tape-blue';
    else if (item.category === 'Graduation' || item.category === 'Joining') tapeClass = 'tape-black';

    return `
      <article class="card" style="background-color: var(--well); border: 1.5px solid var(--ink); border-radius: var(--radius-md); padding: 1.5rem; display: flex; flex-direction: column; justify-content: space-between;">
        <div>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
            <span class="meta-label">${item.date}</span>
            <span class="tape ${tapeClass}">${item.category.toUpperCase()}</span>
          </div>
          <p style="margin-block: 0.5rem; font-size: 0.95rem; line-height: 1.5; color: var(--ink);">${item.text}</p>
        </div>
        <a href="news.html#${item.id}" style="margin-top: 1rem; font-family: var(--font-mono); font-size: 0.78rem; font-weight: 600;">View in timeline &rarr;</a>
      </article>
    `;
  }).join('');
}
