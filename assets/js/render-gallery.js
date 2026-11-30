/**
 * Gallery Renderer (Life in the Lab)
 * Event-grouped photography, collapsible year sections, native lazy loading,
 * and integrated accessible lightbox modal.
 */
import { fetchJson } from './config.js';
import { Lightbox } from './lightbox.js';

export async function initGallery() {
  const container = document.getElementById('gallery-content');
  if (!container) return;

  const data = await fetchJson('data/gallery.json');
  if (!data) {
    container.innerHTML = `
      <div class="callout-box">
        <p>Unable to load gallery photos at this time.</p>
      </div>
    `;
    return;
  }

  const lightbox = new Lightbox();
  const allImagesFlat = [];

  // 1. Group events by year
  const yearGroups = {};
  data.forEach(event => {
    const yr = event.year || 'Archive';
    if (!yearGroups[yr]) yearGroups[yr] = [];
    yearGroups[yr].push(event);
  });

  const years = Object.keys(yearGroups).sort((a, b) => parseInt(b) - parseInt(a));

  // 2. Render Year Quick Jump Navigation
  const jumpNavHtml = `
    <nav class="gallery-jump-nav" aria-label="Jump to year" style="display:flex; gap:0.75rem; flex-wrap:wrap; margin-bottom:2.5rem; align-items:center;">
      <span class="meta-label">Jump to:</span>
      ${years.map(y => `
        <a href="#year-${y}" class="filter-chip" style="text-decoration:none;">${y}</a>
      `).join('')}
    </nav>
  `;

  // 3. Render Year Sections (Collapsible details)
  let sectionsHtml = '';
  let globalImgIndex = 0;

  years.forEach((year, yIdx) => {
    const events = yearGroups[year];
    const isFirstYear = yIdx === 0; // Latest year expanded by default

    const eventsHtml = events.map(event => {
      // If event has video (e.g. Science at the Sabha)
      const videoHtml = event.youtube_url ? `
        <div style="background:#FFFFFF; border:1px solid var(--border); border-radius:var(--radius-md); padding:1.5rem; margin-top:1rem;">
          <p style="margin-bottom:0.75rem; font-size:0.95rem;">
            Watch the complete invited lecture delivered by Amrutha Swaminathan at IMSc Chennai:
          </p>
          <a href="${event.youtube_url}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm" style="color:var(--accent);">
            ▶ Watch 'Science at the Sabha' Talk on YouTube ↗
          </a>
        </div>
      ` : '';

      // Image cards
      const figuresHtml = (event.images || []).map(img => {
        const itemIndex = globalImgIndex++;
        allImagesFlat.push({
          webp: img.webp,
          jpg: img.jpg,
          alt: img.alt,
          caption: `${event.caption} (${event.date})`
        });

        return `
          <figure class="gallery-figure" data-index="${itemIndex}" tabindex="0" role="button" aria-label="View photo: ${escapeHtml(img.alt)}">
            <div class="gallery-thumb-wrap">
              <picture>
                <source srcset="${img.webp}" type="image/webp">
                <img src="${img.jpg}" alt="${escapeHtml(img.alt)}" class="gallery-thumb" loading="lazy" width="400" height="300">
              </picture>
            </div>
            <figcaption class="gallery-caption">
              ${escapeHtml(img.alt)}
            </figcaption>
          </figure>
        `;
      }).join('');

      return `
        <div class="gallery-event" id="${event.id}" style="margin-bottom:3rem;">
          <div style="display:flex; align-items:baseline; gap:0.75rem; margin-bottom:0.75rem;">
            <time class="meta-label" style="color:var(--accent);">${event.date}</time>
            <h4 style="font-size:1.2rem; font-weight:500;">${escapeHtml(event.caption)}</h4>
          </div>
          ${videoHtml}
          ${figuresHtml ? `<div class="gallery-grid">${figuresHtml}</div>` : ''}
        </div>
      `;
    }).join('');

    sectionsHtml += `
      <section id="year-${year}" class="gallery-year-section" style="margin-bottom:4rem;">
        <details ${isFirstYear ? 'open' : ''} style="border:1px solid var(--border); border-radius:var(--radius-md); background:#FFFFFF; overflow:hidden;">
          <summary style="padding:1.25rem 1.75rem; background:var(--bg-alt); cursor:pointer; font-family:var(--font-serif); font-size:1.5rem; font-weight:500; display:flex; justify-content:space-between; align-items:center;">
            <span>${year} Archives</span>
            <span class="meta-label" style="font-size:0.8rem;">${events.length} milestones</span>
          </summary>
          <div style="padding:2rem 1.75rem;">
            ${eventsHtml}
          </div>
        </details>
      </section>
    `;
  });

  container.innerHTML = jumpNavHtml + sectionsHtml;

  // 4. Bind click and enter-key events to Lightbox
  container.querySelectorAll('.gallery-figure').forEach(fig => {
    const idx = parseInt(fig.getAttribute('data-index'), 10);

    fig.addEventListener('click', () => {
      lightbox.open(allImagesFlat, idx, fig);
    });

    fig.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        lightbox.open(allImagesFlat, idx, fig);
      }
    });
  });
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
