/**
 * News Renderer
 * Powers the chronological timeline on news.html and the latest 3 items teaser on index.html.
 */
import { fetchJson } from './config.js';

export async function initNews() {
  const container = document.getElementById('news-timeline');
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
  const filterChips = document.querySelectorAll('.filter-chip[data-category]');

  function render() {
    let filtered = data;
    if (currentCategory !== 'all') {
      filtered = data.filter(item => item.category.toLowerCase() === currentCategory.toLowerCase());
    }

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="callout-box" style="text-align:center; padding:2rem;">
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
      return parseInt(b) - parseInt(a);
    });

    let html = '';
    years.forEach(year => {
      const yearLabel = (year === 'Award') ? 'Honors & Recognitions' : year;
      html += `
        <div class="news-year-group" style="margin-bottom:3.5rem;">
          <h3 style="font-family:var(--font-mono); font-size:1.4rem; color:var(--accent); border-bottom:2px solid var(--border); padding-bottom:0.5rem; margin-bottom:2rem;">
            ${yearLabel}
          </h3>
          <div class="timeline">
            ${groups[year].map(renderTimelineItem).join('')}
          </div>
        </div>
      `;
    });

    container.innerHTML = html;
  }

  function renderTimelineItem(item) {
    const isAward = item.category === 'Award';
    const linksHtml = (item.links && item.links.length > 0) ? `
      <div style="margin-top:0.5rem; display:flex; gap:0.75rem; flex-wrap:wrap;">
        ${item.links.map(l => `
          <a href="${l.url}" target="_blank" rel="noopener noreferrer" style="font-family:var(--font-mono); font-size:0.8rem; color:var(--accent);">
            🔗 ${escapeHtml(l.label)} ↗
          </a>
        `).join('')}
      </div>
    ` : '';

    return `
      <article class="timeline-item ${isAward ? 'award' : ''}" id="${item.id}">
        <div class="timeline-header">
          <time class="timeline-date">${item.date}</time>
          <span class="category-tag ${item.category}">${item.category}</span>
        </div>
        <p class="timeline-text">${escapeHtml(item.text)}</p>
        ${linksHtml}
      </article>
    `;
  }

  filterChips.forEach(chip => {
    chip.addEventListener('click', () => {
      filterChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      currentCategory = chip.dataset.category;
      render();
    });
  });

  render();
}

/**
 * Powers latest news cards on the Homepage (index.html)
 */
export async function initHomeNews() {
  const container = document.getElementById('home-latest-news');
  if (!container) return;

  const data = await fetchJson('data/news.json');
  if (!data || data.length === 0) return;

  // Take first 3 news items (chronologically newest)
  const latest3 = data.slice(0, 3);

  container.innerHTML = latest3.map(item => `
    <article class="card" style="display:flex; flex-direction:column;">
      <div class="card-content" style="display:flex; flex-direction:column; height:100%;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.75rem;">
          <time class="meta-label">${item.date}</time>
          <span class="category-tag ${item.category}">${item.category}</span>
        </div>
        <p style="font-size:1rem; line-height:1.6; color:var(--text); flex-grow:1; margin-bottom:1rem;">
          ${escapeHtml(item.text)}
        </p>
        <a href="news.html#${item.id}" style="font-family:var(--font-mono); font-size:0.8rem; text-transform:uppercase; color:var(--accent); text-decoration:none; font-weight:500;">
          View in News →
        </a>
      </div>
    </article>
  `).join('');
}

function escapeHtml(str) {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
