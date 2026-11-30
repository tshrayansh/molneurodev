/**
 * Molecular Neurodevelopment Lab (MNDL)
 * THRESHOLD Component (Addendum A: A4.3)
 *
 * 96-dot dual-view ("Plate / Plot") interactive resilience threshold explorer.
 * Dual encoding:
 *   - Above threshold: Blue filled circle with ink outline (Fast recoverer / "Resilient")
 *   - Below threshold: Amber square with ink outline (Slow recoverer / "Susceptible")
 */

import { CONFIG, createRNG } from './config.js';

export class LabThreshold {
  constructor(container, options = {}) {
    this.container = container;
    this.options = options;
    this.currentView = window.innerWidth < 600 ? 'plot' : (options.defaultView || 'plate');
    this.thresholdValue = options.initialThreshold || 80; // ~16 items above threshold
    this.items = [];
    this.rng = createRNG(CONFIG.RNG_SEED);

    this.initData();
    this.render();
    this.attachEvents();
  }

  initData() {
    this.items = [];
    const width = 640;
    const height = 400;
    const plateMarginX = 54;
    const plateMarginY = 46;
    const colSpacing = (width - plateMarginX - 28) / 12;
    const rowSpacing = (height - plateMarginY - 28) / 8;

    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 12; c++) {
        const id = `${CONFIG.ROW_LETTERS[r]}${c + 1}`;
        // Generate illustrative score between 0 and 100 with a natural distribution
        const u1 = this.rng();
        const u2 = this.rng();
        // Box-Muller normal distribution around 50, stdev 20
        const z = Math.sqrt(-2.0 * Math.log(u1 + 1e-9)) * Math.cos(2.0 * Math.PI * u2);
        let score = Math.round(50 + z * 22);
        score = Math.max(5, Math.min(98, score));

        // Plate coordinates
        const plateX = plateMarginX + c * colSpacing + colSpacing / 2;
        const plateY = plateMarginY + r * rowSpacing + rowSpacing / 2;

        // Plot coordinates: X = score mapped to plot width; Y = jittered across strip height
        const plotMarginX = 40;
        const plotWidth = width - plotMarginX * 2;
        const plotX = plotMarginX + (score / 100) * plotWidth;
        const plotY = 60 + this.rng() * (height - 140);

        this.items.push({
          id,
          score,
          plateX,
          plateY,
          plotX,
          plotY
        });
      }
    }
  }

  render() {
    const width = 640;
    const height = 400;
    const aboveCount = this.items.filter(item => item.score >= this.thresholdValue).length;

    let html = `
      <div class="threshold-widget" role="region" aria-label="Interactive resilience threshold model">
        <!-- Top Controls: View Toggle & Draggable Range -->
        <div class="threshold-toolbar">
          <div class="threshold-toggle-group" role="radiogroup" aria-label="View selection">
            <button type="button" class="view-btn ${this.currentView === 'plate' ? 'active' : ''}" 
                    data-view="plate" role="radio" aria-checked="${this.currentView === 'plate'}">
              Plate View
            </button>
            <button type="button" class="view-btn ${this.currentView === 'plot' ? 'active' : ''}" 
                    data-view="plot" role="radio" aria-checked="${this.currentView === 'plot'}">
              Plot View
            </button>
          </div>

          <div class="threshold-slider-container">
            <label for="threshold-range-input" class="threshold-slider-label">
              <span class="label-title">Recovery threshold:</span>
              <span class="threshold-val-readout" id="threshold-val-display">${this.thresholdValue}</span>
            </label>
            <input type="range" id="threshold-range-input" class="threshold-range-input" 
                   min="10" max="95" step="1" value="${this.thresholdValue}"
                   aria-label="Recovery score threshold slider"
                   aria-valuemin="10" aria-valuemax="95" aria-valuenow="${this.thresholdValue}" />
          </div>

          <div class="threshold-live-count" aria-live="polite" aria-atomic="true" id="threshold-live-status">
            <span class="count-number">${aboveCount}</span> of 96 fast recoverers
          </div>
        </div>

        <!-- SVG Container for Plate / Plot -->
        <div class="threshold-svg-wrap">
          <svg class="threshold-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="96 sample dots divided by resilience threshold">
            <defs>
              <filter id="dot-shadow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="1" stdDeviation="1" flood-color="#14202B" flood-opacity="0.15" />
              </filter>
            </defs>

            <!-- Background Plate Outline (Visible in Plate View) -->
            <rect class="thresh-plate-bg ${this.currentView === 'plate' ? 'visible' : 'hidden'}" 
                  x="12" y="12" width="${width - 24}" height="${height - 24}" rx="14" 
                  fill="var(--plate)" stroke="var(--ink)" stroke-width="1.5" />

            <!-- Plot Axis & Baseline (Visible in Plot View) -->
            <g class="thresh-plot-axis ${this.currentView === 'plot' ? 'visible' : 'hidden'}">
              <line x1="40" y1="${height - 50}" x2="${width - 40}" y2="${height - 50}" stroke="var(--ink)" stroke-width="1.5" />
              <text x="40" y="${height - 28}" font-family="var(--font-mono)" font-size="10" fill="var(--ink-muted)">0 (SLOW RECOVERY)</text>
              <text x="${width - 40}" y="${height - 28}" text-anchor="end" font-family="var(--font-mono)" font-size="10" fill="var(--ink-muted)">100 (FAST RECOVERY)</text>
              
              <!-- Plot Grid Marks -->
              <line x1="40" y1="40" x2="40" y2="${height - 50}" stroke="var(--rule)" stroke-dasharray="2,2" />
              <line x1="${width / 2}" y1="40" x2="${width / 2}" y2="${height - 50}" stroke="var(--rule)" stroke-dasharray="2,2" />
              <line x1="${width - 40}" y1="40" x2="${width - 40}" y2="${height - 50}" stroke="var(--rule)" stroke-dasharray="2,2" />
            </g>

            <!-- Draggable Threshold Line (Active in Plot View) -->
            <g class="thresh-divider-line ${this.currentView === 'plot' ? 'visible' : 'hidden'}" id="thresh-line-group">
              <line id="thresh-visual-line" x1="${40 + (this.thresholdValue / 100) * (width - 80)}" y1="30" 
                    x2="${40 + (this.thresholdValue / 100) * (width - 80)}" y2="${height - 50}" 
                    stroke="var(--ink)" stroke-width="2.5" stroke-dasharray="4,3" />
              <text id="thresh-visual-text" x="${40 + (this.thresholdValue / 100) * (width - 80)}" y="22" 
                    text-anchor="middle" font-family="var(--font-mono)" font-size="10" font-weight="600" fill="var(--ink)">
                THRESHOLD: ${this.thresholdValue}
              </text>
            </g>

            <!-- 96 Interactive Dots (Circle = Resilient, Square = Susceptible) -->
            <g class="thresh-dots-group">
    `;

    this.items.forEach(item => {
      const isAbove = item.score >= this.thresholdValue;
      const targetX = this.currentView === 'plate' ? item.plateX : item.plotX;
      const targetY = this.currentView === 'plate' ? item.plateY : item.plotY;

      if (isAbove) {
        // Above Threshold: BLUE CIRCLE (Shape: Circle)
        html += `
          <g class="dot-item resilient" id="dot-${item.id}" transform="translate(${targetX}, ${targetY})" data-score="${item.score}">
            <circle cx="0" cy="0" r="7" fill="var(--blue)" stroke="var(--ink)" stroke-width="1.5" />
            <title>${item.id}: Score ${item.score} (Resilient)</title>
          </g>
        `;
      } else {
        // Below Threshold: AMBER SQUARE with rounded corners (Shape: Square)
        html += `
          <g class="dot-item susceptible" id="dot-${item.id}" transform="translate(${targetX}, ${targetY})" data-score="${item.score}">
            <rect x="-6" y="-6" width="12" height="12" rx="2" fill="var(--amber)" stroke="var(--ink)" stroke-width="1.5" />
            <title>${item.id}: Score ${item.score} (Susceptible)</title>
          </g>
        `;
      }
    });

    html += `
            </g>
          </svg>
        </div>

        <!-- Legend (Shapes + Colors) -->
        <div class="threshold-legend" aria-label="Resilience classification legend">
          <div class="legend-item">
            <span class="legend-shape legend-circle" aria-hidden="true"></span>
            <span class="legend-text"><strong>Resilient</strong> (Rapid recovery: score &ge; threshold)</span>
          </div>
          <div class="legend-item">
            <span class="legend-shape legend-square" aria-hidden="true"></span>
            <span class="legend-text"><strong>Susceptible</strong> (Prolonged recovery: score &lt; threshold)</span>
          </div>
        </div>

        <!-- Mandatory Disclaimer & Lab Link -->
        <div class="threshold-disclaimer">
          <p class="disclaimer-text">
            <strong>Model Note:</strong> Illustrative simulation based on 96 randomly generated values; not experimental lab assay data. 
            <a href="research.html#stress-resilience" class="disclaimer-link">How the lab measures resilience &rarr;</a>
          </p>
        </div>

        <!-- Accessible Table Disclosure -->
        <details class="threshold-table-disclosure">
          <summary class="disclosure-summary">View as table (96 simulated sample scores)</summary>
          <div class="table-scroll-wrap">
            <table class="threshold-data-table">
              <thead>
                <tr>
                  <th>Well ID</th>
                  <th>Simulated Score</th>
                  <th>Classification</th>
                </tr>
              </thead>
              <tbody>
    `;

    this.items.forEach(item => {
      const isAbove = item.score >= this.thresholdValue;
      html += `
        <tr>
          <td><code>${item.id}</code></td>
          <td>${item.score}</td>
          <td><span class="tape ${isAbove ? 'tape-blue' : 'tape-clear'}">${isAbove ? 'Resilient' : 'Susceptible'}</span></td>
        </tr>
      `;
    });

    html += `
              </tbody>
            </table>
          </div>
        </details>
      </div>
    `;

    this.container.innerHTML = html;
  }

  attachEvents() {
    // 1. View Toggle Buttons
    const viewButtons = this.container.querySelectorAll('.view-btn');
    viewButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const view = btn.getAttribute('data-view');
        if (view !== this.currentView) {
          this.currentView = view;
          this.updateViewTransform();
        }
      });
    });

    // 2. Threshold Slider Input
    const slider = this.container.querySelector('#threshold-range-input');
    if (slider) {
      slider.addEventListener('input', (e) => {
        this.thresholdValue = parseInt(e.target.value, 10);
        this.updateThresholdUI();
      });
    }

    // 3. Resize handler for responsive auto-switch
    window.addEventListener('resize', () => {
      if (window.innerWidth < 600 && this.currentView === 'plate') {
        this.currentView = 'plot';
        this.updateViewTransform();
      }
    });
  }

  updateViewTransform() {
    const width = 640;
    const height = 400;

    // Toggle button active state
    this.container.querySelectorAll('.view-btn').forEach(btn => {
      const isActive = btn.getAttribute('data-view') === this.currentView;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-checked', isActive.toString());
    });

    // Toggle background layers
    const plateBg = this.container.querySelector('.thresh-plate-bg');
    const plotAxis = this.container.querySelector('.thresh-plot-axis');
    const lineGroup = this.container.querySelector('#thresh-line-group');

    if (this.currentView === 'plate') {
      plateBg?.classList.replace('hidden', 'visible');
      plotAxis?.classList.replace('visible', 'hidden');
      lineGroup?.classList.replace('visible', 'hidden');
    } else {
      plateBg?.classList.replace('visible', 'hidden');
      plotAxis?.classList.replace('hidden', 'visible');
      lineGroup?.classList.replace('hidden', 'visible');
    }

    // Animate dots to new positions
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.items.forEach(item => {
      const dotEl = this.container.querySelector(`#dot-${item.id}`);
      if (dotEl) {
        const targetX = this.currentView === 'plate' ? item.plateX : item.plotX;
        const targetY = this.currentView === 'plate' ? item.plateY : item.plotY;
        if (!prefersReduced) {
          dotEl.style.transition = 'transform 600ms cubic-bezier(0.2, 0.8, 0.2, 1)';
        }
        dotEl.setAttribute('transform', `translate(${targetX}, ${targetY})`);
      }
    });
  }

  updateThresholdUI() {
    const width = 640;
    const height = 400;
    const lineX = 40 + (this.thresholdValue / 100) * (width - 80);

    // Update readout text
    const display = this.container.querySelector('#threshold-val-display');
    if (display) display.textContent = this.thresholdValue;

    // Update SVG Line & Text
    const line = this.container.querySelector('#thresh-visual-line');
    const text = this.container.querySelector('#thresh-visual-text');
    if (line) {
      line.setAttribute('x1', lineX);
      line.setAttribute('x2', lineX);
    }
    if (text) {
      text.setAttribute('x', lineX);
      text.textContent = `THRESHOLD: ${this.thresholdValue}`;
    }

    // Update dot colors, shapes & count
    let aboveCount = 0;
    this.items.forEach(item => {
      const isAbove = item.score >= this.thresholdValue;
      if (isAbove) aboveCount++;

      const dotEl = this.container.querySelector(`#dot-${item.id}`);
      if (dotEl) {
        if (isAbove) {
          dotEl.className = 'dot-item resilient';
          dotEl.innerHTML = `
            <circle cx="0" cy="0" r="7" fill="var(--blue)" stroke="var(--ink)" stroke-width="1.5" />
            <title>${item.id}: Score ${item.score} (Resilient)</title>
          `;
        } else {
          dotEl.className = 'dot-item susceptible';
          dotEl.innerHTML = `
            <rect x="-6" y="-6" width="12" height="12" rx="2" fill="var(--amber)" stroke="var(--ink)" stroke-width="1.5" />
            <title>${item.id}: Score ${item.score} (Susceptible)</title>
          `;
        }
      }
    });

    // Announce with throttled aria-live
    const liveStatus = this.container.querySelector('#threshold-live-status');
    if (liveStatus) {
      liveStatus.innerHTML = `<span class="count-number">${aboveCount}</span> of 96 fast recoverers`;
    }
  }
}
