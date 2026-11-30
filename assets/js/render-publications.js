/**
 * Publications Page Renderer
 * Grouping by year & lab founding, category filter chips, instant search,
 * plain-text citation copying, and Schema.org ScholarlyArticle JSON-LD generation.
 */
import { fetchJson } from './config.js';

export async function initPublications() {
  const container = document.getElementById('publications-list');
  if (!container) return;

  const data = await fetchJson('data/publications.json');
  if (!data) {
    container.innerHTML = `
      <div class="callout-box">
        <p>Unable to load publications. Please view the full list on <a href="https://scholar.google.com/citations?hl=en&user=fxPimXIAAAAJ" target="_blank" rel="noopener noreferrer">Google Scholar</a>.</p>
      </div>
    `;
    return;
  }

  // Inject Schema.org ScholarlyArticle JSON-LD
  injectJsonLd(data);

  let currentFilter = 'all';
  let searchQuery = '';

  const filterChips = document.querySelectorAll('.filter-chip[data-filter]');
  const searchInput = document.getElementById('pub-search');

  function render() {
    // 1. Filter by category
    let filtered = data.filter(item => {
      if (currentFilter === 'all') return true;
      if (currentFilter === 'articles') return item.type === 'article';
      if (currentFilter === 'reviews') return item.type === 'review';
      if (currentFilter === 'chapter') return item.type === 'chapter';
      return true;
    });

    // 2. Filter by search query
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
        <div class="callout-box" style="text-align:center; padding:3rem 1rem;">
          <p style="font-size:1.1rem; color:var(--text-muted); margin-bottom:1rem;">No publications found matching your search.</p>
          <button type="button" class="btn btn-outline btn-sm" id="reset-search-btn">Clear Search & Filters</button>
        </div>
      `;
      const resetBtn = document.getElementById('reset-search-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          currentFilter = 'all';
          searchQuery = '';
          if (searchInput) searchInput.value = '';
          filterChips.forEach(c => c.classList.toggle('active', c.dataset.filter === 'all'));
          render();
        });
      }
      return;
    }

    // 3. Separate into "From the lab" and "Prior to establishing the lab"
    const labPapers = filtered.filter(p => !p.pre_lab);
    const priorPapers = filtered.filter(p => p.pre_lab);

    let html = '';

    if (labPapers.length > 0) {
      html += `
        <div class="pub-group">
          <div class="pub-group-title">
            <span>Publications from MNDL</span>
            <span class="pub-badge-lab">At IISER-TVM</span>
          </div>
          ${labPapers.map(renderPubRow).join('')}
        </div>
      `;
    }

    if (priorPapers.length > 0) {
      html += `
        <div class="pub-group" style="margin-top:4rem;">
          <div class="pub-group-title" style="color:var(--text-muted);">
            <span>Prior to establishing the lab (PhD & Postdoctoral Research)</span>
          </div>
          ${priorPapers.map(renderPubRow).join('')}
        </div>
      `;
    }

    container.innerHTML = html;
    bindCopyButtons();
  }

  function renderPubRow(item) {
    // Format authors highlighting Swaminathan A
    const authorsFormatted = item.authors.map(author => {
      if (author.includes('Swaminathan A')) {
        return `<span class="pub-author-pi">${escapeHtml(author)}</span>`;
      }
      return escapeHtml(author);
    }).join(', ');

    // Actions
    const doiBtn = item.doi ? `
      <a href="${item.doi}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm" title="View publication via DOI">
        DOI ↗
      </a>
    ` : '';

    const scholarBtn = item.scholar_url ? `
      <a href="${item.scholar_url}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm" title="Find on Google Scholar">
        Scholar ↗
      </a>
    ` : '';

    const highlightsBtns = (item.highlights || []).map(h => `
      <a href="${h.url}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm" style="border-color:var(--accent-2); color:var(--accent-2);" title="Media coverage">
        ★ ${escapeHtml(h.label)} ↗
      </a>
    `).join('');

    const plainCitation = `${item.authors.join(', ')}. "${item.title}" ${item.journal}. ${item.year}; ${item.volume_issue_pages}.${item.doi ? ' DOI: ' + item.doi : ''}`;

    const labBadge = (!item.pre_lab) ? `<span class="pub-badge-lab">MNDL</span>` : '';

    return `
      <article class="pub-item" id="${item.id}">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:1rem;">
          <h3 class="pub-title">${escapeHtml(item.title)}</h3>
          ${labBadge}
        </div>
        <div class="pub-authors">${authorsFormatted}</div>
        <div class="pub-meta">
          <span class="pub-journal">${escapeHtml(item.journal)}</span>
          <span>·</span>
          <span>${item.year}</span>
          ${item.volume_issue_pages ? `<span>·</span><span>${escapeHtml(item.volume_issue_pages)}</span>` : ''}
          ${item.status_note ? `<span>·</span><em style="color:var(--accent-2);">${escapeHtml(item.status_note)}</em>` : ''}
        </div>
        <div class="pub-actions">
          ${doiBtn}
          ${scholarBtn}
          ${highlightsBtns}
          <button type="button" class="btn-citation" data-citation="${escapeHtml(plainCitation)}" aria-label="Copy citation text">
            Copy citation
          </button>
        </div>
      </article>
    `;
  }

  function bindCopyButtons() {
    container.querySelectorAll('.btn-citation').forEach(btn => {
      btn.addEventListener('click', async () => {
        const text = btn.getAttribute('data-citation');
        try {
          await navigator.clipboard.writeText(text);
          const original = btn.textContent;
          btn.textContent = '✓ Copied!';
          btn.classList.add('copied');
          setTimeout(() => {
            btn.textContent = original;
            btn.classList.remove('copied');
          }, 2000);
        } catch (err) {
          // Fallback if clipboard API blocked
          const temp = document.createElement('textarea');
          temp.value = text;
          document.body.appendChild(temp);
          temp.select();
          document.execCommand('copy');
          document.body.removeChild(temp);
          btn.textContent = '✓ Copied!';
          setTimeout(() => { btn.textContent = 'Copy citation'; }, 2000);
        }
      });
    });
  }

  // Bind filter chips
  filterChips.forEach(chip => {
    chip.addEventListener('click', () => {
      filterChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      currentFilter = chip.dataset.filter;
      render();
    });
  });

  // Bind search input
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      render();
    });
  }

  render();
}

function injectJsonLd(publications) {
  const schema = {
    "@context": "https://schema.org",
    "@graph": publications.map(p => ({
      "@type": "ScholarlyArticle",
      "@id": p.doi || `https://amruthaswaminathan.wixsite.com/molneurodev/#${p.id}`,
      "headline": p.title,
      "name": p.title,
      "datePublished": `${p.year}`,
      "isPartOf": {
        "@type": "Periodical",
        "name": p.journal
      },
      "author": p.authors.map(name => ({
        "@type": "Person",
        "name": name.replace(/[*#]/g, '')
      }))
    }))
  };

  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(schema);
  document.head.appendChild(script);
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
