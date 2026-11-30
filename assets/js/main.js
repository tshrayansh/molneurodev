/**
 * Molecular Neurodevelopment Lab (MNDL)
 * Main Application Entry Point (Addendum A: "PLATE · TRACE · THRESHOLD · LABEL")
 */

import { initNav } from './nav.js';
import { initReveal } from './reveal.js';
import { fetchJson } from './config.js';
import { LabPlate } from './plate.js';
import { LabRaster } from './raster.js';
import { LabThreshold } from './threshold.js';
import { initHomeNews, initNews } from './render-news.js';
import { initPeople } from './render-people.js';
import { initPublications } from './render-publications.js';
import { initGallery } from './render-gallery.js';

document.addEventListener('DOMContentLoaded', async () => {
  // 1. Initialize Site-Wide UI
  initNav();
  initReveal();

  // 2. Render Mini Plates (Header & Footer marks)
  document.querySelectorAll('.mini-plate-mark').forEach(el => LabPlate.renderMiniPlate(el));
  document.querySelectorAll('.footer-mini-plate').forEach(el => LabPlate.renderMiniPlate(el));

  // 3. Sticky Header Scroll Effect
  const header = document.querySelector('.site-header');
  if (header) {
    const handleScroll = () => {
      if (window.scrollY > 15) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  }

  // 4. Dynamic Footer Elements
  const yearEls = document.querySelectorAll('[data-current-year]');
  const currentYear = new Date().getFullYear();
  yearEls.forEach(el => {
    el.textContent = currentYear;
  });

  // 5. Fetch site metadata for Last Updated date
  const siteData = await fetchJson('data/site.json');
  if (siteData) {
    const lastUpdatedEl = document.getElementById('site-last-updated');
    if (lastUpdatedEl && siteData.last_updated) {
      lastUpdatedEl.textContent = siteData.last_updated;
    }
  }

  // 6. Page-Specific Dispatcher
  const pageId = document.body.dataset.page;

  switch (pageId) {
    case 'home': {
      // Hero Plate
      const heroPlateWrap = document.getElementById('hero-plate-container');
      if (heroPlateWrap) LabPlate.renderHero(heroPlateWrap);

      // Home Threshold Interactive Model
      const homeThreshWrap = document.getElementById('home-threshold-container');
      if (homeThreshWrap) new LabThreshold(homeThreshWrap);

      // Site Activity Raster Trace
      const homeRasterWrap = document.getElementById('home-raster-container');
      if (homeRasterWrap) LabRaster.renderSiteActivity(homeRasterWrap);

      initHomeNews();
      break;
    }
    case 'research': {
      // Explainer Raster
      const explainerWrap = document.getElementById('research-explainer-raster');
      if (explainerWrap) LabRaster.renderExplainerRaster(explainerWrap);

      // Research Threshold Model
      const researchThreshWrap = document.getElementById('research-threshold-container');
      if (researchThreshWrap) new LabThreshold(researchThreshWrap);
      break;
    }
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
    case '404': {
      const emptyPlateWrap = document.getElementById('empty-plate-container');
      if (emptyPlateWrap) LabPlate.renderEmptyPlate(emptyPlateWrap, window.location.pathname);
      break;
    }
    default:
      break;
  }
});
