/**
 * Main Application Entry Point
 * Initializes navigation, scroll observers, footer auto-updates, and page-specific renderers.
 */

import { initNav } from './nav.js';
import { initReveal } from './reveal.js';
import { fetchJson } from './config.js';
import { initHomeNews, initNews } from './render-news.js';
import { initPeople } from './render-people.js';
import { initPublications } from './render-publications.js';
import { initGallery } from './render-gallery.js';

document.addEventListener('DOMContentLoaded', async () => {
  // 1. Initialize Site-Wide UI
  initNav();
  initReveal();

  // 2. Sticky Header Scroll Effect
  const header = document.querySelector('.site-header');
  if (header) {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  }

  // 3. Dynamic Footer Elements
  const yearEls = document.querySelectorAll('[data-current-year]');
  const currentYear = new Date().getFullYear();
  yearEls.forEach(el => {
    el.textContent = currentYear;
  });

  // 4. Fetch site metadata for Last Updated date
  const siteData = await fetchJson('data/site.json');
  if (siteData) {
    const lastUpdatedEl = document.getElementById('site-last-updated');
    if (lastUpdatedEl && siteData.last_updated) {
      lastUpdatedEl.textContent = siteData.last_updated;
    }
  }

  // 5. Page-Specific Dispatcher
  const pageId = document.body.dataset.page;

  switch (pageId) {
    case 'home':
      initHomeNews();
      break;
    case 'people':
      initPeople();
      break;
    case 'publications':
      initPublications();
      break;
    case 'news':
      initNews();
      break;
    case 'gallery':
      initGallery();
      break;
    default:
      break;
  }
});
