/**
 * Molecular Neurodevelopment Lab (MNDL)
 * Publications Page Renderer (Addendum A: A5.4)
 *
 * Real-Data Year-Threshold Filter strip plot, tape filter chips,
 * instant search, citation clipboard copying, and Schema.org JSON-LD.
 */

import { fetchJson } from './config.js';

export async function initPublications() {
  const container = document.getElementById('publications-list');
  const stripContainer = document.getElementById('pub-year-strip-container');
  if (!container) return;

  const data = await fetchJson('data/publications.json');
  if (!data) {
    container.innerHTML = `
      <div class="callout-box">
        <p>Unable to load publications. Please view the full list on <a href="https://scholar.google.com/citations?hl=en&user=fxPimXIAAAAJ" target="_blank" rel="noopener">Google Scholar</a>.</p>
      </div>
    `;
    return;
  }

  injectJsonLd(data);

  let currentCategory = 'all';
  let searchQuery = '';
  let minYear = 2012; // Initial threshold: show all

  const searchInput = document.getElementById('pub-search');
  const filterChips = document.querySelectorAll('.filter-chip[data-filter]');

  // Initialize and render Year Strip Plot
  renderYearStripPlot();

  function renderYearStripPlot() {
    if (!stripContainer) return;

    const width = 640;
    const height = 110;
    const startYear = 2012;
    const endYear = 2025;
    const padX = 40;
    const plotW = width - padX * 2;

    // Count dots per year to stagger Y offsets
    const yearCounts = {};
    const dots = data.map(p => {
      const y = p.year;
      yearCounts[y] = (yearCounts[y] || 0) + 1;
      const countIndex = yearCounts[y] - 1;
      const x = padX + ((y - startYear) / (endYear - startYear)) * plotW;
      const yPos = 45 + (countIndex % 3) * 14;
      return { id: p.id, year: y, title: p.title, x, yPos };
    });

    const activeCount = data.filter(p => p.year >= minYear).length;
    const lineX = padX + ((minYear - startYear) / (endYear - startYear)) * plotW;

    let svg = `
      <div class="pub-threshold-box" style="background-color: var(--well); border: 1.5px solid var(--ink); border-radius: var(--radius-md); padding: 1.25rem 1.5rem; margin-bottom: 2rem;">
        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem; margin-bottom: 0.75rem;">
          <div style="display: flex; align-items: center; gap: 0.5rem;">
            <span class="tape tape-black">REAL DATA</span>
            <span class="meta-label">YEAR THRESHOLD FILTER</span>
          </div>
          <div style="font-family: var(--font-mono); font-size: 0.82rem; font-weight: 600;" aria-live="polite" id="pub-count-status">
            Showing <span style="color: var(--blue); font-size: 1.05rem;">${activeCount}</span> of 18 papers (${minYear}–2024)
          </div>
        </div>

        <!-- Slider Bar -->
        <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 0.75rem;">
          <label for="pub-year-range" style="font-family: var(--font-mono); font-size: 0.78rem; font-weight: 600; white-space: nowrap;">
            From Year: <span class="threshold-val-readout" id="pub-year-display">${minYear}</span>
          </label>
          <input type="range" id="pub-year-range" min="2012" max="2024" step="1" value="${minYear}"
                 aria-label="Filter publications by starting publication year"
                 style="flex: 1; height: 8px; background: var(--plate); border: 1px solid var(--ink); border-radius: 999px; outline: none; cursor: ew-resize;">
          <button type="button" id="reset-pub-filter-btn" class="tape tape-clear" style="cursor: pointer;">RESET</button>
        </div>

        <!-- Strip Plot SVG -->
        <svg class="pub-strip-svg" viewBox="0 0 ${width} ${height}" style="width: 100%; height: auto; display: block;" role="img" aria-label="18 publication dots arranged chronologically">
          <!-- Baseline -->
          <line x1="${padX}" y1="80" x2="${width - padX}" y2="80" stroke="var(--ink)" stroke-width="1.5" />

          <!-- Year axis ticks -->
          ${[2012, 2014, 2016, 2018, 2020, 2022, 2024].map(yr => {
            const tx = padX + ((yr - startYear) / (endYear - startYear)) * plotW;
            return `
              <line x1="${tx}" y1="80" x2="${tx}" y2="86" stroke="var(--ink-muted)" stroke-width="1" />
              <text x="${tx}" y="100" text-anchor="middle" font-family="var(--font-mono)" font-size="10" fill="var(--ink-muted)">${yr}</text>
            `;
          }).join('')}

          <!-- Draggable Threshold Vertical Line -->
          <line id="pub-thresh-line" x1="${lineX}" y1="20" x2="${lineX}" y2="80" stroke="var(--ink)" stroke-width="2" stroke-dasharray="3,2" />

          <!-- Publication Dots -->
          <g class="pub-dots-group">
            ${dots.map(d => {
              const isActive = d.year >= minYear;
              if (isActive) {
                return `
                  <circle cx="${d.x}" cy="${d.yPos}" r="6.5" fill="var(--blue)" stroke="var(--ink)" stroke-width="1.5">
                    <title>${d.year}: ${d.title}</title>
                  </circle>
                `;
              } else {
                return `
                  <rect x="${d.x - 5}" y="${d.yPos - 5}" width="10" height="10" rx="2" fill="var(--amber)" stroke="var(--ink)" stroke-width="1.5">
                    <title>${d.year}: ${d.title} (Before ${minYear})</title>
                  </rect>
                `;
              }
            }).join('')}
          </g>
        </svg>
      </div>
    `;

    stripContainer.innerHTML = svg;

    // Attach range input listener
    const rangeInput = document.getElementById('pub-year-range');
    if (rangeInput) {
      rangeInput.addEventListener('input', (e) => {
        minYear = parseInt(e.target.value, 10);
        renderYearStripPlot();
        render();
      });
    }

    const resetBtn = document.getElementById('reset-pub-filter-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        minYear = 2012;
        currentCategory = 'all';
        searchQuery = '';
        if (searchInput) searchInput.value = '';
        filterChips.forEach(c => c.classList.toggle('tape-black', c.dataset.filter === 'all'));
        renderYearStripPlot();
        render();
      });
    }
  }

  function render() {
    // 1. Filter by Year
    let filtered = data.filter(item => item.year >= minYear);

    // 2. Filter by Category
    if (currentCategory !== 'all') {
      filtered = filtered.filter(item => {
        if (currentCategory === 'articles') return item.type === 'article';
        if (currentCategory === 'reviews') return item.type === 'review';
        if (currentCategory === 'chapter') return item.type === 'chapter';
        return true;
      });
    }

    // 3. Filter by Search Query
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(item => {
        const titleMatch = item.title.toLowerCase().includes(q);
        const authorMatch = item.authors.some(a => a.toLowerCase().includes(q));
        const journalMatch = item.journal.toLowerCase().includes(q);
        const yearMatch = item.year.toString().includes(q);
        return titleMatch || authorMatch || journalMatch || yearMatch;
      });
    }

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="callout-box" style="text-align: center; padding: 3rem 1rem; background: var(--well); border: 1.5px solid var(--ink); border-radius: var(--radius-md);">
          <p style="font-size: 1.1rem; color: var(--ink-muted); margin-bottom: 1rem;">No publications found matching your search and threshold.</p>
          <button type="button" class="btn" id="reset-search-btn" style="background: var(--dark); color: var(--on-dark); padding: 0.5rem 1rem; border-radius: var(--radius-sm); font-family: var(--font-mono); font-size: 0.85rem; cursor: pointer;">
            Clear Search &amp; Reset Year Filter
          </button>
        </div>
      `;
      const resetBtn = document.getElementById('reset-search-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          minYear = 2012;
          currentCategory = 'all';
          searchQuery = '';
          if (searchInput) searchInput.value = '';
          filterChips.forEach(c => c.classList.toggle('tape-black', c.dataset.filter === 'all'));
          renderYearStripPlot();
          render();
        });
      }
      return;
    }

    // Separate into lab papers (post June 2023) and prior papers
    const labPapers = filtered.filter(p => !p.pre_lab);
    const priorPapers = filtered.filter(p => p.pre_lab);

    let html = '';

    if (labPapers.length > 0) {
      html += `
        <div class="pub-group" style="margin-bottom: 3rem;">
          <div style="display: flex; align-items: center; gap: 0.75rem; border-bottom: 1.5px solid var(--ink); padding-bottom: 0.5rem; margin-bottom: 1.5rem;">
            <span class="tape tape-blue">PUBLICATIONS FROM MNDL</span>
            <span class="meta-label">AT IISER THIRUVANANTHAPURAM (EST. JUNE 2023)</span>
          </div>
          <div style="display: flex; flex-direction: column; gap: 1.25rem;">
            ${labPapers.map(renderPubRow).join('')}
          </div>
        </div>
      `;
    }

    if (priorPapers.length > 0) {
      html += `
        <div class="pub-group" style="margin-top: 3rem;">
          <div style="display: flex; align-items: center; gap: 0.75rem; border-bottom: 1.5px solid var(--rule); padding-bottom: 0.5rem; margin-bottom: 1.5rem;">
            <span class="tape tape-clear">PRIOR TO ESTABLISHING THE LAB</span>
            <span class="meta-label">PHD &amp; POSTDOCTORAL RESEARCH (2012–2023)</span>
          </div>
          <div style="display: flex; flex-direction: column; gap: 1.25rem;">
            ${priorPapers.map(renderPubRow).join('')}
          </div>
        </div>
      `;
    }

    container.innerHTML = html;
    attachCopyCitationHandlers();
  }

  function renderPubRow(p) {
    const authorsFormatted = p.authors.map(a => {
      if (a.toLowerCase().includes('swaminathan')) {
        return `<strong>${a}</strong>`;
      }
      return a;
    }).join(', ');

    const doiLink = p.doi ? `
      <a href="https://doi.org/${p.doi}" target="_blank" rel="noopener" class="pub-link">
        DOI: ${p.doi} &rarr;
      </a>
    ` : '';

    const pubmedLink = p.pmid ? `
      <a href="https://pubmed.ncbi.nlm.nih.gov/${p.pmid}/" target="_blank" rel="noopener" class="pub-link">
        PubMed: ${p.pmid} &rarr;
      </a>
    ` : '';

    const citationText = `${p.authors.join(', ')} (${p.year}). ${p.title}. ${p.journal}${p.volume ? `, ${p.volume}` : ''}${p.pages ? `, ${p.pages}` : ''}.${p.doi ? ` https://doi.org/${p.doi}` : ''}`;

    let typeBadge = 'tape-clear';
    if (p.type === 'article') typeBadge = 'tape-clear';
    if (p.type === 'review') typeBadge = 'tape-blue';
    if (p.type === 'chapter') typeBadge = 'tape-yellow';

    return `
      <article class="pub-row card" id="pub-${p.id}" style="background-color: var(--well); border: 1.5px solid var(--rule); border-radius: var(--radius-md); padding: 1.5rem;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem; flex-wrap: wrap; gap: 0.5rem;">
          <span class="meta-label">${p.year} · ${p.journal}</span>
          <span class="tape ${typeBadge}">${p.type.toUpperCase()}</span>
        </div>

        <h3 style="font-family: var(--font-display); font-size: 1.4rem; font-weight: 400; line-height: 1.2; margin-bottom: 0.5rem; color: var(--ink);">
          ${p.title}
        </h3>

        <p style="font-size: 0.92rem; color: var(--ink-muted); margin-bottom: 0.75rem; line-height: 1.5;">
          ${authorsFormatted}
        </p>

        <div style="display: flex; flex-wrap: wrap; gap: 1rem; align-items: center; font-family: var(--font-mono); font-size: 0.78rem; margin-top: 0.75rem; padding-top: 0.75rem; border-top: 1px dashed var(--rule);">
          ${doiLink}
          ${pubmedLink}
          <button type="button" class="copy-cite-btn tape tape-clear" data-citation="${encodeURIComponent(citationText)}" style="cursor: pointer;">
            Copy Citation
          </button>
        </div>
      </article>
    `;
  }

  function attachCopyCitationHandlers() {
    const copyBtns = container.querySelectorAll('.copy-cite-btn');
    copyBtns.forEach(btn => {
      btn.addEventListener('click', async () => {
        const text = decodeURIComponent(btn.getAttribute('data-citation'));
        try {
          await navigator.clipboard.writeText(text);
          const orig = btn.textContent;
          btn.textContent = '✓ Copied!';
          setTimeout(() => { btn.textContent = orig; }, 2000);
        } catch {
          alert(`Citation:\n\n${text}`);
        }
      });
    });
  }

  // Filter chips click handling
  filterChips.forEach(chip => {
    chip.addEventListener('click', () => {
      filterChips.forEach(c => c.classList.remove('tape-black'));
      chip.classList.add('tape-black');
      currentCategory = chip.dataset.filter;
      render();
    });
  });

  // Search input handling
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      render();
    });
  }

  // Initial render
  render();

  function injectJsonLd(pubs) {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    const items = pubs.map(p => ({
      "@type": "ScholarlyArticle",
      "headline": p.title,
      "datePublished": `${p.year}`,
      "author": p.authors.map(a => ({ "@type": "Person", "name": a })),
      "publisher": { "@type": "Organization", "name": p.journal },
      ...(p.doi ? { "identifier": `https://doi.org/${p.doi}` } : {})
    }));
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": items
    });
    document.head.appendChild(script);
  }
}
