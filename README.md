# Molecular Neurodevelopment Lab (MNDL) — Website

A production-ready, multi-page static website for the **Molecular Neurodevelopment Lab (MNDL)**, School of Biology, Indian Institute of Science Education and Research (IISER) Thiruvananthapuram, India.

- **Principal Investigator:** Amrutha Swaminathan
- **Institution:** School of Biology, IISER Thiruvananthapuram
- **Address:** Room B108, School of Biology, IISER Thiruvananthapuram, Maruthamala PO, Vithura, Thiruvananthapuram 695551, Kerala, India
- **Tagline:** *"Understanding the contribution of molecules to behaviour and disease"*

---

## Table of Contents
1. [Design Philosophy & Architecture](#1-design-philosophy--architecture)
2. [Local Preview & Development](#2-local-preview--development)
3. [Content Editing Guide (JSON Schemas & Worked Examples)](#3-content-editing-guide)
4. [Adding & Optimizing Media Assets](#4-adding--optimizing-media-assets)
5. [Customizing Colors & Typography](#5-customizing-colors--typography)
6. [Deployment to GitHub Pages](#6-deployment-to-github-pages)
7. [Subpath Handling & Custom Domains](#7-subpath-handling--custom-domains)
8. [Free Services & Forms / Analytics](#8-free-services--forms--analytics)
9. [Accessibility & Performance Audit](#9-accessibility--performance-audit)
10. [Assets, Permissions & Licensing](#10-assets-permissions--licensing)
11. [Unresolved Content & Pending Questions](#11-unresolved-content--pending-questions)
12. [Credits](#12-credits)

---

## 1. Design Philosophy & Architecture

The website replaces the former Wix template with a modern, restrained editorial academic design:
- **Aesthetic:** Editorial journal meets Swiss grid. Warm ivory ground (`#FAF7F0`), sage mist accents (`#EBEFE8`), and midnight navy surfaces (`#0E2433`).
- **Signature Motif:** Low-contrast horizontal stripe pattern referencing the zebrafish (*Danio rerio*).
- **Typography:** Display and headings in self-hosted **Newsreader** (serif), body copy in **Inter** (sans), and metadata/labels in **IBM Plex Mono**.
- **Zero-Maintenance Stack:** Standard HTML5, CSS custom properties, and vanilla ES modules. Zero runtime npm dependencies, zero build steps that could break over time, and zero hosting costs on GitHub Pages.

---

## 2. Local Preview & Development

Because the site uses standard HTML and ES modules, it can be served using Python's built-in web server or any static file server.

### Option A: Python 3 (Recommended)
Open a terminal in the project directory and run:
```bash
python3 -m http.server 8000
```
Then navigate to:
```
http://localhost:8000/
```

### Option B: Node.js (npx serve)
```bash
npx serve .
```

---

## 3. Content Editing Guide

All dynamic content is organized in human-readable JSON files inside the `/data` directory. Non-technical lab members can update people, publications, news, and gallery entries by modifying these files.

### 3.1 Editing People (`data/people.json`)

To add a new doctoral researcher or project student, append an object to `data/people.json` under `current_members.doctoral` or `current_members.project_students`.

```json
{
  "id": "new-member-id",
  "name": "Full Name",
  "title": "PhD candidate",
  "joined": "Aug 2026",
  "show_email": true,
  "email": "member26@iisertvm.ac.in",
  "photo": "assets/img/team/member-name.webp",
  "photo_fallback": "assets/img/team/member-name.jpg",
  "research_summary": "One sentence summary of research focus.",
  "full_bio": "Full biographical paragraph describing educational background, research interests, and interests outside the laboratory."
}
```
*Note:* If no photograph is available yet, set `"photo": null` and `"photo_fallback": null`. The system will automatically generate a monogram tile placeholder with the person's initials.

---

### 3.2 Editing Publications (`data/publications.json`)

To add a new research paper, prepend an object to the list in `data/publications.json`:

```json
{
  "id": "author-2025-short-keyword",
  "type": "article",
  "year": 2025,
  "title": "Complete Title of Scientific Article.",
  "authors": ["Author A", "Swaminathan A#", "Author C#"],
  "journal": "Journal of Neuroscience",
  "volume_issue_pages": "45(2):123-135",
  "doi": "https://doi.org/10.1523/JNEUROSCI.1234-25.2025",
  "scholar_url": "https://scholar.google.com/scholar?q=Complete+Title+of+Scientific+Article",
  "highlights": [
    {
      "label": "Press Release",
      "url": "https://example.com/press-coverage"
    }
  ],
  "pre_lab": false,
  "status_note": null
}
```

**Publication Rules:**
- Strip trailing periods from DOI URLs (`https://doi.org/...` without a final full stop).
- Use `*` for joint first authorship and `#` for joint corresponding authorship.
- Set `"pre_lab": false` for work conducted at IISER-TVM; set `"pre_lab": true` for prior postdoctoral/doctoral papers.

---

### 3.3 Editing News (`data/news.json`)

To publish a conference talk, award, or milestone, prepend an entry to `data/news.json`:

```json
{
  "id": "news-2026-11-conference-name",
  "date": "2026-11",
  "year": "2026",
  "category": "Talk",
  "text": "Researcher Name delivers an invited presentation at Conference Name in Location.",
  "links": [
    {
      "label": "Meeting Website",
      "url": "https://conference.example.org"
    }
  ]
}
```

**Valid Categories:**
- `Talk`
- `Conference`
- `Award`
- `Joining`
- `Graduation`
- `Organising`
- `Milestone`
- `Visit`

---

### 3.4 Editing Gallery (`data/gallery.json`)

To document a new lab event or milestone:
```json
{
  "id": "gallery-2026-12-event-name",
  "date": "2026-12",
  "year": "2026",
  "caption": "Celebration of year-end symposium and accomplishments",
  "images": [
    {
      "webp": "assets/img/gallery/2026-12-event-1.webp",
      "jpg": "assets/img/gallery/2026-12-event-1.jpg",
      "alt": "Lab members gathering at the year-end celebration"
    }
  ]
}
```

---

## 4. Adding & Optimizing Media Assets

To maintain fast page loading and respect visitor privacy:
1. **Remove EXIF data:** Never upload unstripped smartphone photographs that contain GPS location tags.
2. **Dimensions & Crops:**
   - Member portraits: 1:1 square crop (e.g. 600x600px).
   - Gallery images: 4:3 or 16:9 aspect ratio (max width 1200px).
3. **Automated Optimizer Script:**
   You can place raw images into `/assets-raw` and run our Python optimization helper:
   ```bash
   python3 scripts/download_and_optimize.py
   ```
   This script strips metadata and generates both high-efficiency `.webp` files and fallback `.jpg` files.

---

## 5. Customizing Colors & Typography

All design tokens are centralized in `assets/css/tokens.css`.

### Color Palette Custom Properties
```css
:root {
  --bg: #FAF7F0;                /* Warm ivory primary background */
  --bg-alt: #EBEFE8;            /* Sage mist secondary background */
  --bg-dark: #0E2433;           /* Midnight navy for hero/footer */
  --text: #14202B;              /* Charcoal primary text */
  --text-muted: #4A5763;        /* Slate gray secondary text */
  --accent: #276B66;            /* Deep teal for links and UI */
  --accent-2: #A8482A;          /* Terracotta for dates and active markers */
  --border: #D9D4C7;            /* Subtle ivory border */
}
```

### Self-Hosted Typography
Fonts are self-hosted in `assets/fonts/` for GDPR compliance, privacy, and offline reliability.
- **Headings & Display:** `Newsreader` (weights 400, 500, Italic)
- **Body & Interface:** `Inter` (weights 400, 500, 600)
- **Metadata & Dates:** `IBM Plex Mono` (weight 400)

---

## 6. Deployment to GitHub Pages

The website is configured for continuous deployment using GitHub Actions.

### Step-by-Step Instructions:
1. Create a public repository on GitHub (e.g. `github.com/USERNAME/molneurodev`).
2. Push this project to the `main` branch:
   ```bash
   git add .
   git commit -m "Initial production release of MNDL website"
   git branch -M main
   git remote add origin https://github.com/USERNAME/molneurodev.git
   git push -u origin main
   ```
3. In your GitHub repository:
   - Navigate to **Settings** → **Pages**.
   - Under **Build and deployment** → **Source**, select **GitHub Actions**.
4. The workflow in `.github/workflows/pages.yml` will automatically trigger, build the production artifact, and deploy the site.
5. Once complete, your site will be live at:
   ```
   https://USERNAME.github.io/molneurodev/
   ```

---

## 7. Subpath Handling & Custom Domains

### Subpath Compatibility
All asset links, scripts, stylesheets, and page anchors are strictly **relative** (`assets/...`, `data/...`, `research.html`). This ensures the website renders flawlessly on:
- Repository subpaths (`https://USERNAME.github.io/REPO-NAME/`)
- User or organization root sites (`https://USERNAME.github.io/`)
- Custom institutional domains (`https://molneurodev.iisertvm.ac.in/`)

### Custom Domain Setup
To assign a custom domain:
1. Add a file named `CNAME` to the root directory containing your domain name (e.g. `molneurodev.iisertvm.ac.in`).
2. Configure your DNS provider with a CNAME record pointing to `USERNAME.github.io`.
3. GitHub Pages will automatically provision a free Let's Encrypt TLS/SSL certificate.

---

## 8. Free Services & Forms / Analytics

### Contact Forms
In accordance with zero-maintenance, zero-cost principles, the site uses direct obfuscated `mailto:` links to avoid reliance on third-party form processors that may expire or incur costs. If an embedded contact form is desired in the future, [Formspree](https://formspree.io) or [Formspark](https://formspark.io) offer free tiers (typically 50 submissions/month).

### Privacy-Friendly Analytics (Optional)
The website includes **no tracking scripts or third-party cookies by default** (no cookie consent banner required). If web traffic statistics are desired, [GoatCounter](https://www.goatcounter.com) can be enabled for free for academic non-commercial use by adding a single lightweight script tag before `</body>`.

---

## 9. Accessibility & Performance Audit

### WCAG 2.2 AA Contrast Compliance
Every color pair used in the design system has been programmatically verified:
- **Primary Text on Ivory (`#14202B` on `#FAF7F0`):** **15.44:1** (Exceeds 4.5:1 requirement)
- **Muted Text on Ivory (`#4A5763` on `#FAF7F0`):** **6.92:1** (Exceeds 4.5:1 requirement)
- **Teal Accent on Ivory (`#276B66` on `#FAF7F0`):** **5.80:1** (Exceeds 4.5:1 requirement)
- **Text on Midnight Navy (`#F1EEE6` on `#0E2433`):** **13.73:1** (Exceeds 4.5:1 requirement)
- **Terracotta on Ivory (`#A8482A` on `#FAF7F0`):** **5.41:1** (Exceeds 3.0:1 requirement)

### Assistive Technology & Navigation
- **Semantic HTML5:** `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` landmarks.
- **Skip Link:** Dedicated jump anchor for keyboard-only visitors.
- **Focus Indicators:** 3px high-contrast outline on all interactive targets.
- **ARIA States:** `aria-expanded` and `aria-controls` on mobile navigation; `aria-modal` on lightbox.
- **Responsive Testing:** Zero horizontal scroll tested across 360px, 390px, 768px, 1024px, 1440px, and 1920px viewports.

---

## 10. Assets, Permissions & Licensing

- **Team Photographs:** All member photographs were harvested from the former laboratory site. In accordance with privacy best practices, ensure continued consent from alumni and researchers before publishing updates.
- **BioRender Scientific Diagrams:** Diagrams `Stressres.png` and `Epilepsy.png` carry the required credit line: *"Images created using BioRender"*.
- **Press Clippings:** As noted in `CONTENT_TODO.md`, scanned newspaper articles from *Science at the Sabha* coverage have been replaced with direct links to the official IMSc YouTube lecture to avoid reproduction copyright issues.

---

## 11. Unresolved Content & Pending Questions

Please consult [`CONTENT_TODO.md`](CONTENT_TODO.md) for items requiring verification from the Principal Investigator, including:
- Official institutional designation for PI (e.g. Assistant Professor).
- Funding grant numbers and agency credits (DBT, SERB, CSIR, etc.).
- Missing alumni destinations for Soujatya Banerjee and Samyukta Anand.
- Exact award year for the IBRO Rising Star Award.

---

## 12. Credits

- **Website Architecture & Design:** Molecular Neurodevelopment Lab Editorial System
- **Scientific Illustrations:** Created with [BioRender.com](https://biorender.com)
- **Typography:** Newsreader (Production Type), Inter (Rasmus Andersson), IBM Plex Mono (IBM)
- **Institution:** School of Biology, IISER Thiruvananthapuram
