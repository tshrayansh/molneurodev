# Molecular Neurodevelopment Lab (MNDL) — Website
### Bench-Instrument Interface Architecture ("Plate · Trace · Threshold · Label")

A production-ready, multi-page static website for the **Molecular Neurodevelopment Lab (MNDL)**, School of Biology, Indian Institute of Science Education and Research (IISER) Thiruvananthapuram, India.

- **Principal Investigator:** Amrutha Swaminathan
- **Institution:** School of Biology, IISER Thiruvananthapuram
- **Address:** Room B108, School of Biology, IISER Thiruvananthapuram, Maruthamala PO, Vithura, Thiruvananthapuram 695551, Kerala, India
- **Tagline:** *"Understanding the contribution of molecules to behaviour and disease"*
- **GitHub Repository:** `https://github.com/tshrayansh/molneurodev.git`

---

## Table of Contents
1. [Design Thesis: Instrument Metaphor](#1-design-thesis-instrument-metaphor)
2. [Component Architecture & Usage Snippets](#2-component-architecture--usage-snippets)
3. [Asset Organization & Segregation](#3-asset-organization--segregation)
4. [Color Tokens & WCAG 2.2 AA Contrast Audit](#4-color-tokens--wcag-22-aa-contrast-audit)
5. [Typography](#5-typography)
6. [Local Preview & Development](#6-local-preview--development)
7. [Content Editing Guide (JSON Schemas)](#7-content-editing-guide)
8. [Deployment to GitHub Pages](#8-deployment-to-github-pages)
9. [Verification & Test Suite](#9-verification--test-suite)
10. [Styleguide & Visual QA](#10-styleguide--visual-qa)

---

## 1. Design Thesis: Instrument Metaphor

The website uses the lab's own laboratory instruments as its interface. Four core concepts, each with one clear job:

1. **PLATE** (96-well microplate, 12 columns &times; 8 rows): The laboratory identity, the hero interaction, and the directory index.
2. **TRACE** (horizontal baseline with vertical date ticks): Shows real lab activity over time (news dispatches, publications, personnel arrivals, public events).
3. **THRESHOLD** (draggable line separating dots into two classes): Dual-view ("Plate / Plot") interactive explainer modeling early-life stress resilience, plus a real-data publication year threshold filter.
4. **LABEL** (lab tape badges and sample tube labels): Typographic containers for headings, categories, member roles, and section markers (`MNDL-00` to `MNDL-06`).

**Guiding Rules:**
- Every graphic carries verified data from `/data/*.json` or is visibly labeled `"Illustrative Simulation"`.
- Zero stock photography, zero gratuitous drop-shadows, zero neon gradients.
- Color is never the sole carrier of meaning: fast recoverers ("resilient") are represented by blue circles, slow recoverers ("susceptible") by amber squares with ink outlines.
- Respects `prefers-reduced-motion` across all components.

---

## 2. Component Architecture & Usage Snippets

All visual components are implemented in vanilla ES modules generating clean inline SVG with zero external charting libraries or heavy runtimes:

### 2.1 PLATE (`assets/js/plate.js`)
Generates 96-well microplate SVGs (chamfered top-left corner, column numbers 1–12, row letters A–H, 96 circular wells with 1.5px ink outlines):
- **Hero Plate:** 12&times;8 interactive microplate with seeded stress-to-recovery animation. Interactive wells A1–A6 link to pages with mutual hover/focus highlights.
- **Mini Plate:** 2&times;3 well mark used as the header brand motif and favicon motif.
- **Empty Plate:** 404 page ("Well not found") displaying requested path as a coordinate label.

```javascript
import { LabPlate } from './assets/js/plate.js';

// Render Hero 96-well plate into container
LabPlate.renderHero(document.getElementById('hero-plate-container'));

// Render Mini Plate (2x3 wells)
LabPlate.renderMiniPlate(document.querySelector('.mini-plate-mark'));

// Render Empty Plate for 404
LabPlate.renderEmptyPlate(document.getElementById('empty-plate-container'), window.location.pathname);
```

### 2.2 TRACE / RASTER (`assets/js/raster.js`)
Renders stacked horizontal raster plots with vertical date ticks (2px wide, 14px tall) along an annotated timeline:
- **Site-Activity Raster:** Real data derived from `news.json`, `publications.json`, `people.json`, and `gallery.json` spanning June 2023 to the present.
- **Explainer Raster:** 12 simulated anonymous animals showing swimming burst onsets and recovery trajectories.

```javascript
import { LabRaster } from './assets/js/raster.js';

// Render Site Activity Raster from real JSON files
LabRaster.renderSiteActivity(document.getElementById('home-raster-container'));

// Render Explainer Simulation Raster (Research page)
LabRaster.renderExplainerRaster(document.getElementById('research-explainer-raster'));
```

### 2.3 THRESHOLD (`assets/js/threshold.js`)
Interactive 96-dot dual-view resilience threshold widget:
- **Views:** Switchable between "Plate View" (12&times;8 microplate positions) and "Plot View" (horizontal strip plot) using animated FLIP transforms.
- **Slider:** Accessible `<input type="range">` with draggable threshold line, live `aria-live="polite"` status announcements ("X of 96 fast recoverers"), and "View as table" disclosure.
- **Encoding:** Blue filled circle with ink outline (&ge; threshold) vs amber square with ink outline (&lt; threshold).

```javascript
import { LabThreshold } from './assets/js/threshold.js';

// Initialize interactive threshold widget
new LabThreshold(document.getElementById('home-threshold-container'), {
  initialThreshold: 80,
  defaultView: 'plate'
});
```

### 2.4 LABEL (`assets/css/label.css`)
Physical lab tape badges and tube labels:
- `.tape-black`: `#111111` background, `#FFFFFF` text (section markers e.g. `MNDL-00`).
- `.tape-yellow`: `#F2C230` background, `#111111` text (milestones, awards, warnings).
- `.tape-blue`: `#1F5FA8` background, `#FFFFFF` text (status, resilience).
- `.tape-clear`: Transparent background, 1.5px ink outline.
- `.tape-tilt-1` / `.tape-tilt-2`: Subtle physical rotations (&plusmn;0.5&deg;) for card headers.

---

## 3. Asset Organization & Segregation

All assets are segregated section-wise and name-wise for clear provenance and tracking (tracked in `assets/ASSET_MANIFEST.md`):

```text
assets/img/
├── brand/                          # Favicons, brand mark, OG image
├── research/                       # BioRender scientific figures
│   ├── stress-resilience/          # Theme 1 figures
│   └── neurodevelopmental-disorders/ # Theme 2 figures
├── team/                           # Personnel portraits (1:1 aspect ratio)
│   ├── pi/amrutha-swaminathan/
│   ├── doctoral/                   # PhD candidates
│   │   ├── greeshma-s/
│   │   ├── vartika-srivastava/
│   │   ├── dhiviya-cv/
│   │   ├── yuvaraj-m/
│   │   └── pushpinder-singh/
│   ├── fellows/                    # Research fellows
│   │   └── athira-ss/
│   ├── project-students/           # Master's / BS-MS project students
│   │   ├── arundhathi-indu-valsaraj/
│   │   ├── mrinaliny-s-kurup/
│   │   ├── natasha-dandotia/
│   │   ├── r-subhashree/
│   │   └── suvetha-v/
│   └── alumni/                     # Lab alumni & cohort group photos
│       ├── aleena-krishna/
│       ├── anagha-prakash/
│       ├── ks-niranjan/
│       ├── yuktha-nile/
│       ├── soujatya-banerjee/
│       ├── samyukta-anand/
│       └── cohort-2024/
└── gallery/                        # Lab activities segregated by year
    ├── 2023/
    ├── 2024/
    ├── 2025/
    └── 2026/
```

---

## 4. Color Tokens & WCAG 2.2 AA Contrast Audit

All color pairs satisfy WCAG 2.2 AA contrast standards (&ge;4.5:1 for body copy, &ge;3.0:1 for graphical objects and outlines).

| Element Pair | Foreground | Background | Measured Ratio | Standard | Status |
|---|---|---|---|---|---|
| Ink on Bench White | `#14202B` | `#F7F6F2` | **15.28:1** | &ge; 4.5:1 | **PASS** |
| Muted Ink on Bench White | `#4F5C67` | `#F7F6F2` | **6.35:1** | &ge; 4.5:1 | **PASS** |
| Blue Links on Bench White | `#1F5FA8` | `#F7F6F2` | **5.96:1** | &ge; 4.5:1 | **PASS** |
| Amber Text on Bench White | `#8A6200` | `#F7F6F2` | **5.07:1** | &ge; 4.5:1 | **PASS** |
| Ink on Bench Secondary | `#14202B` | `#ECEBE5` | **13.83:1** | &ge; 4.5:1 | **PASS** |
| Blue Links on Bench Secondary | `#1F5FA8` | `#ECEBE5` | **5.39:1** | &ge; 4.5:1 | **PASS** |
| Text on Dark Footer Band | `#F1EEE6` | `#0E1A24` | **15.20:1** | &ge; 4.5:1 | **PASS** |
| Muted Text on Dark Footer | `#AFBDC6` | `#0E1A24` | **9.16:1** | &ge; 4.5:1 | **PASS** |
| White on Black Lab Tape | `#FFFFFF` | `#111111` | **18.88:1** | &ge; 4.5:1 | **PASS** |
| Black on Yellow Lab Tape | `#111111` | `#F2C230` | **11.27:1** | &ge; 4.5:1 | **PASS** |
| Ink Outline on Plate Body | `#14202B` | `#E1E0D8` | **12.47:1** | &ge; 3.0:1 | **PASS** |
| Ink Outline on Amber Fill | `#14202B` | `#E0A31B` | **7.41:1** | &ge; 3.0:1 | **PASS** |

Run the automated audit script at any time:
```bash
python3 scripts/verify-a11y-contrast.py
```

---

## 5. Typography

Three self-hosted font families only in high-efficiency `.woff2` format:
- **Headlines & Display:** `Instrument Serif` (400, italic)
- **Body Text & Interface:** `Inter` (400, 500, 600)
- **Coordinates & Metadata:** `IBM Plex Mono` (400, 600 uppercase, letter-spacing 0.06em)

---

## 6. Local Preview & Development

Because the site uses standard HTML and ES modules, run:
```bash
python3 -m http.server 8000
```
Open `http://localhost:8000/` in your browser.

---

## 7. Content Editing Guide

All dynamic content is organized in `/data/*.json`:
- `data/people.json`: PI bio, doctoral researchers, fellows, project students, alumni, and rosters.
- `data/publications.json`: 18 verified publications with DOI, PubMed ID, and category metadata.
- `data/news.json`: 37 chronological announcements and milestones.
- `data/gallery.json`: Event-grouped photography with captions and dates.

---

## 8. Deployment to GitHub Pages

The repository deploys automatically on pushes to `main` via `.github/workflows/pages.yml`.
- Relative URLs ensure flawless hosting under repository subpaths (`https://USERNAME.github.io/molneurodev/`) or custom domains.
- A `.nojekyll` file ensures directory preservation.

---

## 9. Verification & Test Suite

Run the full verification suite before committing:
```bash
# 1. Verify content fidelity (18 papers, 37 news items, team rosters)
python3 scripts/verify-content.py

# 2. Verify all internal links, images, scripts, and fonts resolve
python3 scripts/verify-links.py

# 3. Verify WCAG AA color contrast
python3 scripts/verify-a11y-contrast.py

# 4. Verify GitHub Pages subpath compatibility
python3 scripts/verify-subpath-server.py
```

---

## 10. Styleguide & Visual QA

A hidden visual QA styleguide is available at `/styleguide.html` (marked `noindex` and excluded from `sitemap.xml`). It showcases all component states, plate animations, threshold controls, raster traces, tape labels, and typography swatches.
