/**
 * Molecular Neurodevelopment Lab (MNDL)
 * Gallery Renderer — Life in the Lab (Addendum A: A5.6)
 *
 * Event-grouped photography, tape-label date headers,
 * rectangular uncropped images with ink outlines, and accessible lightbox.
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

  // Group events by year
  const yearGroups = {};
  data.forEach(event => {
    const yr = event.year || 'Archive';
    if (!yearGroups[yr]) yearGroups[yr] = [];
    yearGroups[yr].push(event);
  });

  const years = Object.keys(yearGroups).sort((a, b) => parseInt(b, 10) - parseInt(a, 10));

  // Render Year Jump Navigation
  const jumpNavHtml = `
    <nav class="gallery-jump-nav" aria-label="Jump to year" style="display: flex; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 2.5rem; align-items: center;">
      <span class="meta-label">Jump to Year:</span>
      ${years.map(y => `
        <a href="#year-${y}" class="tape tape-clear" style="text-decoration: none;">${y}</a>
      `).join('')}
    </nav>
  `;

  let sectionsHtml = '';
  let globalImgIndex = 0;

  years.forEach(year => {
    const events = yearGroups[year];

    const eventsHtml = events.map(event => {
      const videoHtml = event.youtube_url ? `
        <div style="background: var(--well); border: 1.5px solid var(--ink); border-radius: var(--radius-md); padding: 1.25rem; margin-top: 1rem;">
          <p style="margin-bottom: 0.5rem; font-size: 0.95rem;">
            Watch the complete invited lecture delivered by Amrutha Swaminathan at IMSc Chennai:
          </p>
          <a href="${event.youtube_url}" target="_blank" rel="noopener" class="tape tape-blue" style="text-decoration: none;">
            ▶ Watch 'Science at the Sabha' Talk on YouTube &rarr;
          </a>
        </div>
      ` : '';

      const figuresHtml = (event.images || []).map(img => {
        const itemIndex = globalImgIndex++;
        allImagesFlat.push({
          webp: img.webp,
          jpg: img.jpg,
          alt: img.alt,
          caption: `${event.caption} (${event.date})`
        });

        return `
          <figure class="gallery-figure" data-index="${itemIndex}" tabindex="0" role="button" aria-label="View photo: ${escapeHtml(img.alt)}"
                  style="background-color: var(--well); border: 1.5px solid var(--ink); border-radius: var(--radius-md); overflow: hidden; margin: 0; cursor: pointer; transition: transform 150ms ease;">
            <div style="background-color: var(--plate); overflow: hidden; display: flex; align-items: center; justify-content: center;">
              <picture>
                <source srcset="${img.webp}" type="image/webp">
                <img src="${img.jpg}" alt="${escapeHtml(img.alt)}" loading="lazy" width="400" height="300" 
                     style="width: 100%; height: auto; max-height: 320px; object-fit: contain; display: block;">
              </picture>
            </div>
            <figcaption style="padding: 0.75rem 1rem; font-size: 0.85rem; color: var(--ink-muted); line-height: 1.4; border-top: 1px solid var(--rule);">
              ${escapeHtml(img.alt)}
            </figcaption>
          </figure>
        `;
      }).join('');

      return `
        <div class="gallery-event" id="${event.id}" style="margin-bottom: 3.5rem;">
          <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1rem; flex-wrap: wrap;">
            <span class="tape tape-black">${event.date}</span>
            <h3 style="font-family: var(--font-display); font-size: 1.5rem; font-weight: 400; margin: 0; color: var(--ink);">${escapeHtml(event.caption)}</h3>
          </div>
          ${videoHtml}
          ${figuresHtml ? `<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem; margin-top: 1rem;">${figuresHtml}</div>` : ''}
        </div>
      `;
    }).join('');

    sectionsHtml += `
      <section id="year-${year}" class="gallery-year-section" style="margin-bottom: 4rem;">
        <div style="display: flex; align-items: center; gap: 0.75rem; border-bottom: 2px solid var(--ink); padding-bottom: 0.5rem; margin-bottom: 2rem;">
          <span class="tape tape-yellow" style="font-size: 0.85rem; padding: 0.25rem 0.65rem;">YEAR ${year}</span>
          <span class="meta-label">${events.length} DOCUMENTED EVENTS</span>
        </div>
        ${eventsHtml}
      </section>
    `;
  });

  container.innerHTML = jumpNavHtml + sectionsHtml;

  // Initialize Lightbox Click Listeners
  lightbox.setItems(allImagesFlat);
  const figures = container.querySelectorAll('.gallery-figure');
  figures.forEach(fig => {
    const idx = parseInt(fig.getAttribute('data-index'), 10);
    fig.addEventListener('click', () => lightbox.open(idx));
    fig.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        lightbox.open(idx);
      }
    });
  });
}

function escapeHtml(str) {
  if (!str) return '';
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
