/**
 * Molecular Neurodevelopment Lab (MNDL)
 * PLATE Component (Addendum A: A4.1)
 *
 * 96-well microplate (12 cols x 8 rows) instrument interface.
 * Variants:
 *  - Hero Plate: 12x8 interactive SVG with stress-to-recovery animation and index links
 *  - Mini Plate: 2x3 mark for header and favicon
 *  - Empty Plate: 404 page ("Well not found")
 */

import { CONFIG, createRNG } from './config.js';

export class LabPlate {
  /**
   * Render Hero 96-well plate SVG into a container
   * @param {HTMLElement} container 
   * @param {Object} options 
   */
  static renderHero(container, options = {}) {
    if (!container) return;

    const width = 640;
    const height = 440;
    const marginX = 54;
    const marginY = 46;
    const colSpacing = (width - marginX - 28) / 12;
    const rowSpacing = (height - marginY - 28) / 8;
    const wellRadius = Math.min(colSpacing, rowSpacing) * 0.31; // ~62% of pitch

    const rng = createRNG(CONFIG.RNG_SEED);

    // Determine deterministic "resilient" wells (approx 1 in 6, 16 wells)
    const resilientWells = new Set();
    const allCoords = [];
    for (let r = 0; r < CONFIG.PLATE_ROWS; r++) {
      for (let c = 0; c < CONFIG.PLATE_COLS; c++) {
        const id = `${CONFIG.ROW_LETTERS[r]}${c + 1}`;
        allCoords.push(id);
      }
    }
    
    // Seeded shuffle to select 16 wells
    const shuffled = [...allCoords];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    for (let i = 0; i < 16; i++) {
      resilientWells.add(shuffled[i]);
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasAnimated = sessionStorage.getItem('mndl_plate_anim') === 'done';
    const shouldAnimate = !prefersReducedMotion && !hasAnimated && !options.noAnimation;

    // SVG Chamfer Path: Rounded rectangle with cut top-left corner
    const chamferSize = 16;
    const platePath = `
      M ${10 + chamferSize},10
      H ${width - 24}
      Q ${width - 10},10 ${width - 10},24
      V ${height - 24}
      Q ${width - 10},${height - 10} ${width - 24},${height - 10}
      H 24
      Q 10,${height - 10} 10,${height - 24}
      V ${10 + chamferSize}
      Z
    `;

    // Construct SVG
    let svg = `<svg class="lab-plate-svg hero-plate" viewBox="0 0 ${width} ${height}" role="img" aria-label="96-well microplate navigation index and resilience visualization">`;
    svg += `<defs>
      <filter id="plate-shadow" x="-4%" y="-4%" width="108%" height="108%">
        <feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#14202B" flood-opacity="0.12" />
      </filter>
    </defs>`;

    // Plate body
    svg += `<path d="${platePath}" class="plate-body" fill="var(--plate)" stroke="var(--ink)" stroke-width="1.5" filter="url(#plate-shadow)" />`;

    // Chamfer label notch line
    svg += `<line x1="10" y1="${10 + chamferSize}" x2="${10 + chamferSize}" y2="10" stroke="var(--ink)" stroke-width="1.5" />`;

    // Column numbers (1 - 12)
    for (let c = 0; c < 12; c++) {
      const cx = marginX + c * colSpacing + colSpacing / 2;
      svg += `<text x="${cx}" y="32" text-anchor="middle" font-family="var(--font-mono)" font-size="11" font-weight="600" fill="var(--ink-muted)">${c + 1}</text>`;
    }

    // Row letters (A - H)
    for (let r = 0; r < 8; r++) {
      const cy = marginY + r * rowSpacing + rowSpacing / 2 + 4;
      svg += `<text x="32" y="${cy}" text-anchor="middle" font-family="var(--font-mono)" font-size="11" font-weight="600" fill="var(--ink-muted)">${CONFIG.ROW_LETTERS[r]}</text>`;
    }

    // Wells Grid
    svg += `<g class="wells-group">`;
    for (let r = 0; r < 8; r++) {
      const rowLetter = CONFIG.ROW_LETTERS[r];
      for (let c = 0; c < 12; c++) {
        const colNum = c + 1;
        const wellId = `${rowLetter}${colNum}`;
        const cx = marginX + c * colSpacing + colSpacing / 2;
        const cy = marginY + r * rowSpacing + rowSpacing / 2;
        const isResilient = resilientWells.has(wellId);
        const indexItem = CONFIG.WELL_INDEX_MAP[wellId];

        const initialFill = shouldAnimate ? 'var(--well)' : (isResilient ? 'var(--blue)' : 'var(--well)');
        const animClass = shouldAnimate ? (isResilient ? 'animate-resilient' : 'animate-susceptible') : '';
        const indexClass = indexItem ? 'index-well' : 'standard-well';

        if (indexItem) {
          // Navigable index well
          svg += `
            <a href="${indexItem.page}" class="well-link ${indexClass}" data-well="${wellId}" aria-label="Go to ${indexItem.label} (Well ${wellId})">
              <circle id="well-${wellId}" class="well-circle ${animClass}" cx="${cx}" cy="${cy}" r="${wellRadius}" 
                      fill="${initialFill}" stroke="var(--ink)" stroke-width="1.5" />
              <text class="well-coord-text" x="${cx}" y="${cy + 3.5}" text-anchor="middle" 
                    font-family="var(--font-mono)" font-size="9" font-weight="600" 
                    fill="var(--ink)" pointer-events="none">${wellId}</text>
            </a>
          `;
        } else {
          // Non-interactive decorative well
          svg += `
            <g class="well-cell" aria-hidden="true">
              <circle id="well-${wellId}" class="well-circle ${animClass}" cx="${cx}" cy="${cy}" r="${wellRadius}" 
                      fill="${initialFill}" stroke="var(--ink)" stroke-width="1.5" />
            </g>
          `;
        }
      }
    }
    svg += `</g>`;

    // Subtle scale label in bottom right corner
    svg += `<text x="${width - 24}" y="${height - 20}" text-anchor="end" font-family="var(--font-mono)" font-size="9" fill="var(--ink-muted)">96-WELL ANSI/SLAS</text>`;
    svg += `</svg>`;

    container.innerHTML = svg;

    // Run animation if enabled
    if (shouldAnimate) {
      LabPlate.runHeroAnimation(container, resilientWells);
      sessionStorage.setItem('mndl_plate_anim', 'done');
    }

    // Attach mutual hover/focus listeners
    LabPlate.attachIndexSync(container);
  }

  /**
   * Run stress-to-recovery animation sequence:
   * 1. Wells fill in --amber over 600ms (stress response)
   * 2. ~1 in 6 wells turn --blue in a staggered 900ms sequence (recovery)
   */
  static runHeroAnimation(container, resilientWells) {
    const circles = container.querySelectorAll('.well-circle');
    
    // Step 1: Stress phase (turn amber over 600ms)
    setTimeout(() => {
      circles.forEach((circle, i) => {
        circle.style.transition = `fill 400ms ease ${i * 4}ms`;
        circle.style.fill = 'var(--amber)';
      });
    }, 150);

    // Step 2: Recovery phase (selected ~16 turn blue over staggered 900ms, rest return to well / amber)
    setTimeout(() => {
      let delay = 0;
      resilientWells.forEach(wellId => {
        const circle = container.querySelector(`#well-${wellId}`);
        if (circle) {
          circle.style.transition = 'fill 350ms cubic-bezier(0.34, 1.56, 0.64, 1)';
          setTimeout(() => {
            circle.style.fill = 'var(--blue)';
          }, delay);
          delay += 50;
        }
      });

      // Keep susceptible wells in clean well fill with ink outline for calm reading
      setTimeout(() => {
        circles.forEach(circle => {
          const wellId = circle.id.replace('well-', '');
          if (!resilientWells.has(wellId)) {
            circle.style.transition = 'fill 600ms ease';
            circle.style.fill = 'var(--well)';
          }
        });
      }, 500);
    }, 850);
  }

  /**
   * Synchronize hover & focus between Hero Plate wells A1-A6 and the Hero Index Links
   */
  static attachIndexSync(container) {
    const wellLinks = container.querySelectorAll('.well-link');
    const pageIndexLinks = document.querySelectorAll('[data-hero-nav]');

    wellLinks.forEach(link => {
      const wellId = link.getAttribute('data-well');
      const matchingNav = document.querySelector(`[data-hero-nav="${wellId}"]`);

      link.addEventListener('mouseenter', () => {
        link.querySelector('.well-circle')?.classList.add('highlight-well');
        matchingNav?.classList.add('highlight-nav');
      });
      link.addEventListener('mouseleave', () => {
        link.querySelector('.well-circle')?.classList.remove('highlight-well');
        matchingNav?.classList.remove('highlight-nav');
      });
      link.addEventListener('focus', () => {
        link.querySelector('.well-circle')?.classList.add('highlight-well');
        matchingNav?.classList.add('highlight-nav');
      });
      link.addEventListener('blur', () => {
        link.querySelector('.well-circle')?.classList.remove('highlight-well');
        matchingNav?.classList.remove('highlight-nav');
      });
    });

    pageIndexLinks.forEach(navLink => {
      const wellId = navLink.getAttribute('data-hero-nav');
      const matchingWell = container.querySelector(`[data-well="${wellId}"]`);

      navLink.addEventListener('mouseenter', () => {
        matchingWell?.querySelector('.well-circle')?.classList.add('highlight-well');
      });
      navLink.addEventListener('mouseleave', () => {
        matchingWell?.querySelector('.well-circle')?.classList.remove('highlight-well');
      });
      navLink.addEventListener('focus', () => {
        matchingWell?.querySelector('.well-circle')?.classList.add('highlight-well');
      });
      navLink.addEventListener('blur', () => {
        matchingWell?.querySelector('.well-circle')?.classList.remove('highlight-well');
      });
    });
  }

  /**
   * Render Mini Plate (2x3 wells) for header logo mark
   * @param {HTMLElement} container 
   */
  static renderMiniPlate(container) {
    if (!container) return;
    const svg = `
      <svg class="mini-plate-svg" viewBox="0 0 44 32" width="44" height="32" role="img" aria-hidden="true">
        <rect x="1" y="1" width="42" height="30" rx="4" fill="var(--plate)" stroke="var(--ink)" stroke-width="1.5" />
        <circle cx="9" cy="9" r="4" fill="var(--blue)" stroke="var(--ink)" stroke-width="1.2" />
        <circle cx="22" cy="9" r="4" fill="var(--well)" stroke="var(--ink)" stroke-width="1.2" />
        <circle cx="35" cy="9" r="4" fill="var(--well)" stroke="var(--ink)" stroke-width="1.2" />
        <circle cx="9" cy="23" r="4" fill="var(--well)" stroke="var(--ink)" stroke-width="1.2" />
        <circle cx="22" cy="23" r="4" fill="var(--amber)" stroke="var(--ink)" stroke-width="1.2" />
        <circle cx="35" cy="23" r="4" fill="var(--well)" stroke="var(--ink)" stroke-width="1.2" />
      </svg>
    `;
    container.innerHTML = svg;
  }

  /**
   * Render Empty Plate for 404 Page ("Well not found")
   * @param {HTMLElement} container 
   * @param {string} requestedPath 
   */
  static renderEmptyPlate(container, requestedPath = '/404') {
    if (!container) return;
    const width = 560;
    const height = 360;
    const marginX = 48;
    const marginY = 40;
    const colSpacing = (width - marginX - 24) / 12;
    const rowSpacing = (height - marginY - 24) / 8;
    const wellRadius = Math.min(colSpacing, rowSpacing) * 0.31;

    let svg = `<svg class="empty-plate-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="Empty 96-well plate showing well not found">`;
    svg += `<rect x="8" y="8" width="${width - 16}" height="${height - 16}" rx="14" fill="var(--plate)" stroke="var(--ink)" stroke-width="1.5" />`;

    // Empty wells
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 12; c++) {
        const cx = marginX + c * colSpacing + colSpacing / 2;
        const cy = marginY + r * rowSpacing + rowSpacing / 2;
        svg += `<circle cx="${cx}" cy="${cy}" r="${wellRadius}" fill="var(--well)" stroke="var(--rule)" stroke-width="1" />`;
      }
    }

    // Center Message Overlay Card
    const cardW = 320;
    const cardH = 110;
    const cardX = (width - cardW) / 2;
    const cardY = (height - cardH) / 2;

    svg += `
      <g class="empty-message-card">
        <rect x="${cardX}" y="${cardY}" width="${cardW}" height="${cardH}" rx="4" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.5" />
        <text x="${width / 2}" y="${cardY + 32}" text-anchor="middle" font-family="var(--font-mono)" font-size="12" font-weight="600" fill="var(--ink)">MNDL / ERROR 404</text>
        <text x="${width / 2}" y="${cardY + 58}" text-anchor="middle" font-family="var(--font-display)" font-size="24" fill="var(--ink)">Well not found.</text>
        <text x="${width / 2}" y="${cardY + 84}" text-anchor="middle" font-family="var(--font-mono)" font-size="11" fill="var(--ink-muted)">COORDINATE: ${requestedPath}</text>
      </g>
    `;

    svg += `</svg>`;
    container.innerHTML = svg;
  }
}
