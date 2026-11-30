# Architectural Plan: Molecular Neurodevelopment Lab Website

## 1. Project Overview & Scope
A production-ready, multi-page static website for the **Molecular Neurodevelopment Lab (MNDL)**, School of Biology, IISER Thiruvananthapuram, India (PI: Amrutha Swaminathan).
The website replaces the former Wix template with an editorial academic design reminiscent of a modern scientific journal combined with a clean university laboratory site.

Key Goals:
- **Accuracy**: Keep all factual and academic content strictly verified with zero hallucination. Verbatim team bios and original photographs harvested from the live site.
- **Editorial Design**: Warm ivory ground, midnight navy accents, deep teal UI highlights, subtle terracotta indicators, serif display typography (Newsreader), neutral body (Inter), and monospace metadata (IBM Plex Mono). Signature low-contrast horizontal stripe motif referencing zebrafish biology.
- **Maintainability**: Pure static HTML5/CSS/ES modules architecture with zero build steps or runtime npm dependencies. Lab members can update people, publications, news, and gallery by editing plain JSON files.
- **Zero Cost & Free Hosting**: Deploys via GitHub Actions to GitHub Pages (`USERNAME.github.io/REPO-NAME/` or custom domain).
- **Accessibility & Performance**: Target WCAG 2.2 AA compliance, keyboard navigability, skip links, semantic landmarks, responsive layouts from 360px to 1920px, native lazy loading, self-hosted fonts, and Lighthouse scores of 95+.

---

## 2. Information Architecture & Sitemap

All pages reside at the repository root to ensure uniform relative paths (`assets/...`, `data/...`, `page.html`):

1. **`index.html` (Home)**
   - Sticky header with wordmark and accessible navigation.
   - Editorial Hero (midnight navy with subtle 6% opacity zebrafish stripe pattern, institutional mono eyebrow, H1, serif tagline, quick CTA buttons).
   - "What we ask" two-column core research question overview.
   - Dual Research Theme feature cards ("Early life stress resilience" & "Neurodevelopmental disorders") with links to Research.
   - "Model system" strip (sage background) detailing 4 verified stages: Embryo, Larva, Juvenile, Adult.
   - Latest News teaser (pulls 3 newest events from `news.json`).
   - Selected Publications showcase (the two 2024 papers and the 2023 Cell Reports paper).
   - Team Snapshot (PI introduction and member portrait rail linking to People).
   - Join Us invitation callout & full institutional footer.

2. **`research.html` (Research)**
   - Page framing statement and sticky in-page navigation.
   - Theme 1: Early Life Stress Resilience (full narrative + BioRender diagram `Stressres.png`).
   - Theme 2: Neurodevelopmental Disorders (full narrative + BioRender diagram `Epilepsy.png`).
   - Model System deep dive (restricted to stated biological stages and techniques: behavioural modelling, transcriptomics, mutants).
   - Prospective Students guidance box linking to Join Us.

3. **`people.html` (People)**
   - Principal Investigator feature block (portrait, bio, verified career timeline: Chennai -> Mumbai -> MKU -> JNCASR -> CRCHUM -> Weizmann -> IISER-TVM, contacts & profiles).
   - Current Members categorized into:
     - Doctoral Researchers (Greeshma S, Vartika Srivastava, Dhiviya C V, Yuvaraj M, Pushpinder Singh)
     - Fellow (Dr Athira S S, DBT BioCARe Fellow)
     - Project Students (Arundhathi Indu Valsaraj, Mrinaliny S Kurup, Natasha Dandotia, R Subhashree, Suvetha V)
   - Consistent 1:1 square cropped portraits, title, research interest summary, and accessible expandable `<details>` full bios.
   - Alumni grid (7 alumni with degrees, years, and verified destinations).
   - Minor Project Students (6 students) & Interns (14 students) cleanly styled in responsive dual columns.

4. **`publications.html` (Publications)**
   - Header with Google Scholar integration and citation statistics notice.
   - Filter chips: All, Peer-reviewed Articles, Reviews, Book Chapter.
   - Instant client-side search box (searches titles, authors, journals).
   - Chronological grouping with clear "From the lab" badges on 2024 papers and a prominent divider for "Prior to establishing the lab" (papers 3–18).
   - Individual publication entries with highlighted PI name, joint author symbols (* and #) with an explanatory legend, DOI link buttons, Scholar query buttons, press coverage badges, plain-text "Copy citation" button, and dynamically generated Schema.org `ScholarlyArticle` JSON-LD.

5. **`news.html` (News)**
   - Chronological timeline categorized into Talks, Conferences, Awards, Joinings, Graduations, Milestones, Organising, and Visits.
   - Interactive category filter chips.
   - Grouped by calendar year (2026, 2025, 2024, 2023).

6. **`gallery.html` (Life in the Lab)**
   - Event-grouped photo gallery driven by `gallery.json`.
   - Collapsible year sections with quick "Jump to year" anchor links.
   - Responsive grid with native lazy loading, captions, and accessibility alt text.
   - Accessible lightbox modal dialog with focus trapping, keyboard navigation (Escape, Left/Right arrows), touch swipe, and focus restoration.

7. **`join.html` (Join Us & Contact)**
   - Distinct sections for Postdoctoral Fellows, PhD Candidates (IISER-TVM PhD programme link), and Project Positions.
   - "Where we are" physical address block with IISER Thiruvananthapuram OpenStreetMap link.
   - Contact details (PI email, lab phone numbers, institutional address).

8. **`404.html` (Not Found)**
   - Informative error message with links to all major sections, configured with dynamic `BASE_PATH` handling for subpaths.

---

## 3. Component Architecture & Design System

### 3.1 Design Tokens (`assets/css/tokens.css`)
- **Color Palette**:
  - `--bg`: `#FAF7F0` (warm ivory primary background)
  - `--bg-alt`: `#EBEFE8` (sage mist secondary background)
  - `--bg-dark`: `#0E2433` (midnight navy for hero, dark sections, footer)
  - `--text`: `#14202B` (deep charcoal primary text)
  - `--text-muted`: `#4A5763` (slate gray secondary text)
  - `--accent`: `#276B66` (deep teal for links and interactive highlights)
  - `--accent-hover`: `#1B514D`
  - `--accent-2`: `#A8482A` (terracotta for active states and date markers)
  - `--border`: `#D9D4C7` (warm subtle border)
  - `--border-dark`: `#2C4254`
  - `--text-on-dark`: `#F1EEE6`
  - `--text-muted-on-dark`: `#B7C4CC`
  - `--btn-bg`: `#0E2433` / `--btn-hover-bg`: `#276B66` / `--btn-text`: `#FAF7F0`
  - `--focus`: `#276B66` (3px outline, 2px offset; on dark sections `#E6B65C`)

### 3.2 Typography & Fonts (`assets/fonts/`)
- Self-hosted `.woff2` files with `font-display: swap`:
  - Headings & Display: **Newsreader** (400, 500, Italic)
  - Body & UI: **Inter** (400, 500, 600)
  - Metadata & Labels: **IBM Plex Mono** (400, uppercase, letter-spacing: 0.06em)

### 3.3 Reusable Component Patterns
- **Header & Navigation**: Sticky header with wordmark, desktop navigation bar with active page indicator (`aria-current="page"`), mobile hamburger button with animated state, and full-screen focus-trapped drawer.
- **Cards**: Flat 1px border, 4px border-radius, subtle hover accentuation with 2% image scale.
- **Buttons & Chips**: Accessible clickable targets with at least 44x44px hit areas, clear focus states, and high contrast.
- **Zebrafish Pattern**: Fine SVG horizontal stripes rendered at low opacity for editorial texture.
- **Footer**: Standardized across all pages with physical address, contact links, institutional affiliations, dynamic copyright year, and data-driven "Last updated" stamp.

---

## 4. Data Layer (`/data/*.json`)

- **`data/site.json`**: Laboratory identity, affiliation, address, PI info, emails, phones, social links, navigation structure, and last updated metadata.
- **`data/people.json`**: PI profile and full career trajectory, current team members with verbatim original bios and image paths, alumni records with destinations, minor project students, and interns.
- **`data/publications.json`**: All 18 verified publications structured with id, type, year, title, authors array, journal, volume_issue_pages, doi, highlights, and pre_lab boolean flag.
- **`data/news.json`**: Verified chronological events with date (YYYY-MM), category, headline text, and external links.
- **`data/gallery.json`**: Event-grouped gallery items with dates, captions, and curated image paths.

---

## 5. Scripts & Runtime Architecture

- **`assets/js/config.js`**: Central configuration providing `BASE_PATH` (defaults to auto-detecting current repository subpath or `/`) and shared helper functions.
- **`assets/js/main.js`**: Global page controller, header scroll watcher, footer auto-updater.
- **`assets/js/nav.js`**: Mobile menu controller with ARIA state handling and keyboard focus trapping.
- **`assets/js/reveal.js`**: IntersectionObserver-based scroll animations (fade & rise) disabled when `prefers-reduced-motion` is active.
- **`assets/js/render-people.js`**: Renders team cards and alumni grids with `<details>` disclosures and photo fallback handling.
- **`assets/js/render-publications.js`**: Renders publication listings, category filtering, search input matching, plain-text citation clipboard copying, and Schema.org injection.
- **`assets/js/render-news.js`**: Renders chronological news entries and interactive category chip filters.
- **`assets/js/render-gallery.js`**: Renders gallery events, collapsible year accordions, and integrates with the lightbox.
- **`assets/js/lightbox.js`**: Standalone modal dialog supporting keyboard navigation (Esc, Left, Right), touch swipe, and accessibility focus trapping.

---

## 6. Image Management & Optimization Pipeline

1. **Harvesting**:
   - Download raw full-resolution assets from Wix CDN (`static.wixstatic.com/media/dc70c6_...`) and store in `assets-raw/`.
2. **Processing (`scripts/optimize-images.py`)**:
   - Strip EXIF GPS metadata.
   - Crop portraits to consistent 1:1 squares with top/center gravity.
   - Generate modern `.webp` formats and `.jpg` fallbacks.
   - Generate responsive sizes (480px, 800px, 1280px).
   - Place optimized assets into `assets/img/team/`, `assets/img/research/`, `assets/img/gallery/`, and `assets/img/brand/`.
   - Provide plain colored SVG placeholder tiles with initials for any missing portraits (e.g. Suvetha/Anagha M fallback, labeled in code).

---

## 7. Deployment & GitHub Pages Configuration

- **Workflow**: `.github/workflows/pages.yml` using official GitHub Actions (`actions/checkout@v4`, `actions/configure-pages@v5`, `actions/upload-pages-artifact@v3`, `actions/deploy-pages@v4`).
- **Static files**: `.nojekyll` file at root to prevent Jekyll processing.
- **Relative Linking**: Strict use of relative URLs (`assets/...`, `data/...`, `research.html`) ensures the site works seamlessly on both `https://username.github.io/repo-name/` and custom root domains.
- **Exclusions**: `assets-raw/`, `scripts/`, `PLAN.md` are omitted from the production deployment bundle or kept lightweight.

---

## 8. Verification & Quality Assurance Strategy

1. **Link Verification (`scripts/verify-links.py`)**: Verify that all internal anchor tags, relative image paths, and JSON endpoints resolve with zero 404s.
2. **Data Integrity (`scripts/verify-content.py`)**: Confirm programmatically that all 18 publications, all 12 current members, all 7 alumni, 6 minor project students, 14 interns, and 38 news items match the prompt specifications.
3. **Contrast & WCAG 2.2 AA (`scripts/verify-a11y-contrast.py`)**: Calculate relative luminance and contrast ratio for all token combinations, ensuring at least 4.5:1 for body copy and 3.0:1 for large display text/UI.
4. **Responsive Testing**: Verify layout rendering across 360px, 390px, 768px, 1024px, 1440px, and 1920px viewports with zero horizontal scrolling.
5. **Subpath Simulation**: Serve the build from a nested subpath (e.g. `/molneurodev/`) using a local HTTP server to verify that all relative links and 404 handlers work properly on GitHub Pages project sites.
