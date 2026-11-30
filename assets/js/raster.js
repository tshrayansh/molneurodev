/**
 * Molecular Neurodevelopment Lab (MNDL)
 * RASTER / TRACE Component (Addendum A: A4.2)
 *
 * Real activity & illustrative raster plots with date ticks along a time axis.
 * Variants:
 *  - Site-Activity Raster (Home): News, Publications, People, Gallery from June 2023 to present.
 *  - Explainer Raster (Research): 12 anonymous animals ("Animal 01" to "Animal 12") illustrating recovery bursts.
 *  - Category Filter Raster (News): Categories as interactive rows.
 */

import { CONFIG, createRNG } from './config.js';

export class LabRaster {
  /**
   * Helper to parse date string (YYYY-MM-DD or Month YYYY) into fractional year
   */
  static parseToFractionalYear(dateStr) {
    if (!dateStr) return null;
    
    // YYYY-MM-DD or YYYY-MM
    const isoMatch = dateStr.match(/^(\d{4})-(\d{1,2})(?:-(\d{1,2}))?/);
    if (isoMatch) {
      const year = parseInt(isoMatch[1], 10);
      const month = parseInt(isoMatch[2], 10) - 1;
      const day = isoMatch[3] ? parseInt(isoMatch[3], 10) - 1 : 15;
      return year + (month * 30.5 + day) / 365.25;
    }

    // Month YYYY (e.g., "August 2023")
    const months = {
      january: 0, february: 1, march: 2, april: 3, may: 4, june: 5,
      july: 6, august: 7, september: 8, october: 9, november: 10, december: 11
    };
    const parts = dateStr.trim().toLowerCase().split(/\s+/);
    if (parts.length >= 2) {
      const mName = parts[0];
      const yVal = parseInt(parts[1], 10);
      if (!isNaN(yVal) && mName in months) {
        return yVal + (months[mName] + 0.5) / 12;
      }
    }

    // Just Year
    const yearOnly = parseInt(dateStr, 10);
    if (!isNaN(yearOnly) && yearOnly >= 2000) {
      return yearOnly + 0.5;
    }

    return null;
  }

  /**
   * Render the Site-Activity Raster on the Home page using real data from JSON
   */
  static async renderSiteActivity(container, dataUrls = {}) {
    if (!container) return;

    try {
      // Fetch datasets in parallel
      const [newsRes, pubsRes, peopleRes, galleryRes] = await Promise.all([
        fetch(dataUrls.news || 'data/news.json').then(r => r.json()).catch(() => []),
        fetch(dataUrls.pubs || 'data/publications.json').then(r => r.json()).catch(() => []),
        fetch(dataUrls.people || 'data/people.json').then(r => r.json()).catch(() => ({})),
        fetch(dataUrls.gallery || 'data/gallery.json').then(r => r.json()).catch(() => [])
      ]);

      const minYear = 2023 + 5 / 12; // June 2023 (lab opening)
      let maxYear = 2026 + 11 / 12; // November 2026

      // Extract real dates for each category
      // 1. News
      const newsDates = newsRes.map(n => LabRaster.parseToFractionalYear(n.date)).filter(d => d && d >= minYear);
      
      // 2. Publications (lab papers only: pre_lab == false)
      const pubDates = pubsRes
        .filter(p => !p.pre_lab)
        .map(p => {
          if (p.date) return LabRaster.parseToFractionalYear(p.date);
          const monthNum = p.month ? new Date(`${p.month} 1, 2000`).getMonth() : 6;
          return p.year + (monthNum + 0.5) / 12;
        })
        .filter(d => d && d >= minYear);

      // 3. People joining dates
      const peopleDates = [];
      const extractJoining = (list) => {
        if (!list) return;
        list.forEach(person => {
          if (person.joined) {
            const fy = LabRaster.parseToFractionalYear(person.joined);
            if (fy && fy >= minYear) peopleDates.push(fy);
          }
        });
      };
      if (peopleRes.current) {
        extractJoining(peopleRes.current.doctoral_students);
        extractJoining(peopleRes.current.postdoctoral_fellows);
        extractJoining(peopleRes.current.project_students);
      }
      if (peopleRes.alumni) extractJoining(peopleRes.alumni);
      if (peopleRes.minor_project_students) extractJoining(peopleRes.minor_project_students);
      if (peopleRes.interns) extractJoining(peopleRes.interns);

      // 4. Life in the Lab (Gallery events)
      const galleryDates = galleryRes.map(g => LabRaster.parseToFractionalYear(g.date)).filter(d => d && d >= minYear);

      const rows = [
        { label: 'NEWS', count: newsDates.length, dates: newsDates, url: 'news.html', desc: `${newsDates.length} dispatches, Jun 2023 to Nov 2026` },
        { label: 'PUBLICATIONS', count: pubDates.length, dates: pubDates, url: 'publications.html', desc: `${pubDates.length} lab papers published` },
        { label: 'PEOPLE', count: peopleDates.length, dates: peopleDates, url: 'people.html', desc: `${peopleDates.length} researcher arrivals` },
        { label: 'LIFE IN LAB', count: galleryDates.length, dates: galleryDates, url: 'gallery.html', desc: `${galleryDates.length} documented events` }
      ];

      LabRaster.buildRasterHTML(container, rows, minYear, maxYear, 'Site Activity Trace');
    } catch (e) {
      console.warn('Failed to render site activity raster:', e);
      container.innerHTML = '<p class="meta-label">Activity trace loading...</p>';
    }
  }

  /**
   * Render Explainer Raster for Research page (12 anonymous animals with simulated recovery bursts)
   */
  static renderExplainerRaster(container) {
    if (!container) return;

    const rng = createRNG(CONFIG.RNG_SEED);
    const numAnimals = 12;
    const minT = 0;
    const maxT = 60; // 60 seconds post-stress

    const rows = [];
    for (let i = 0; i < numAnimals; i++) {
      const animalId = `ANIMAL ${(i + 1).toString().padStart(2, '0')}`;
      // Earlier recovery onset for first 3-4 animals ("resilient")
      const isResilient = i < 3;
      const onset = isResilient ? 4 + rng() * 12 : 22 + rng() * 30;
      
      const burstTimes = [];
      let t = onset;
      while (t < maxT) {
        burstTimes.push(t);
        t += 1.5 + rng() * (isResilient ? 4 : 8);
      }

      rows.push({
        label: animalId,
        count: burstTimes.length,
        dates: burstTimes,
        url: '#',
        desc: `${burstTimes.length} swim bursts, onset at ${onset.toFixed(1)}s`
      });
    }

    LabRaster.buildRasterHTML(container, rows, minT, maxT, 'Illustrative Swimming Burst Raster', true);
  }

  /**
   * Helper to construct semantic HTML/SVG for a raster stack
   */
  static buildRasterHTML(container, rows, minVal, maxVal, title, isExplainer = false) {
    const range = maxVal - minVal;

    let html = `
      <div class="raster-component" role="region" aria-label="${title}">
        <div class="raster-header">
          <span class="meta-label">${title}</span>
          ${isExplainer ? '<span class="tape tape-clear tape-flat">ILLUSTRATIVE SIMULATION</span>' : '<span class="meta-label">REAL LAB DATA</span>'}
        </div>
        <div class="raster-stack">
    `;

    rows.forEach(row => {
      html += `
        <a href="${row.url}" class="raster-row" title="${row.desc}" aria-label="${row.label}: ${row.desc}">
          <div class="raster-row-label">
            <span class="row-label-text">${row.label}</span>
            <span class="row-count-badge">${row.count}</span>
          </div>
          <div class="raster-track">
            <div class="raster-baseline"></div>
            <div class="raster-ticks">
      `;

      row.dates.forEach(val => {
        const pct = Math.max(0, Math.min(100, ((val - minVal) / range) * 100));
        html += `<span class="raster-tick" style="left: ${pct.toFixed(2)}%;"></span>`;
      });

      html += `
            </div>
          </div>
        </a>
      `;
    });

    // Time Axis at Bottom
    html += `
        </div>
        <div class="raster-axis">
          <div class="raster-axis-spacer"></div>
          <div class="raster-axis-ticks">
    `;

    if (!isExplainer) {
      // Years: 2023 (Jun), 2024, 2025, 2026
      const years = [
        { label: 'JUN 2023 (LAB OPENED)', val: 2023 + 5 / 12 },
        { label: '2024', val: 2024 },
        { label: '2025', val: 2025 },
        { label: '2026 (PRESENT)', val: 2026 + 10 / 12 }
      ];
      years.forEach(y => {
        const pct = Math.max(0, Math.min(100, ((y.val - minVal) / range) * 100));
        html += `
          <div class="axis-mark" style="left: ${pct.toFixed(2)}%;">
            <div class="axis-line"></div>
            <span class="axis-label">${y.label}</span>
          </div>
        `;
      });
    } else {
      // Seconds 0, 15, 30, 45, 60s
      for (let s = 0; s <= 60; s += 15) {
        const pct = (s / 60) * 100;
        html += `
          <div class="axis-mark" style="left: ${pct.toFixed(2)}%;">
            <div class="axis-line"></div>
            <span class="axis-label">${s}s</span>
          </div>
        `;
      }
    }

    html += `
          </div>
        </div>
        <p class="raster-caption">
          ${isExplainer ? 'Illustrative simulation, not experimental data. Ticks depict swimming recovery bursts.' : 'Ticks represent verified lab records: paper publications, personnel arrivals, news dispatches, and public events.'}
        </p>
      </div>
    `;

    container.innerHTML = html;
  }
}
