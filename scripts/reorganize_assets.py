#!/usr/bin/env python3
import os
import shutil
import glob
import json
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMG_DIR = os.path.join(ROOT, "assets", "img")

# Define target structure for team
TEAM_MAPPING = {
    "amrutha-swaminathan": "team/pi/amrutha-swaminathan",
    "greeshma-s": "team/doctoral/greeshma-s",
    "vartika-srivastava": "team/doctoral/vartika-srivastava",
    "dhiviya-cv": "team/doctoral/dhiviya-cv",
    "yuvaraj-m": "team/doctoral/yuvaraj-m",
    "pushpinder-singh": "team/doctoral/pushpinder-singh",
    "athira-ss": "team/fellows/athira-ss",
    "arundhathi-indu-valsaraj": "team/project-students/arundhathi-indu-valsaraj",
    "mrinaliny-s-kurup": "team/project-students/mrinaliny-s-kurup",
    "natasha-dandotia": "team/project-students/natasha-dandotia",
    "r-subhashree": "team/project-students/r-subhashree",
    "suvetha-v": "team/project-students/suvetha-v",
    "alumni-aleena-krishna": "team/alumni/aleena-krishna",
    "alumni-anagha-prakash": "team/alumni/anagha-prakash",
    "alumni-ks-niranjan": "team/alumni/ks-niranjan",
    "alumni-yuktha-nile": "team/alumni/yuktha-nile",
    "alumni-soujatya-banerjee": "team/alumni/soujatya-banerjee",
    "alumni-samyukta-anand": "team/alumni/samyukta-anand",
    "alumni-group-2024": "team/alumni/cohort-2024",
}

# 1. Create Directories & Move Team Assets
old_to_new_paths = {}

for prefix, target_sub in TEAM_MAPPING.items():
    target_dir = os.path.join(IMG_DIR, target_sub)
    os.makedirs(target_dir, exist_ok=True)
    # Match all files starting with prefix
    pattern = os.path.join(IMG_DIR, "team", f"{prefix}*")
    for fpath in glob.glob(pattern):
        if os.path.isfile(fpath):
            fname = os.path.basename(fpath)
            # Clean up filename if prefixed with alumni-
            clean_fname = fname.replace("alumni-", "")
            dest_path = os.path.join(target_dir, clean_fname)
            shutil.copy2(fpath, dest_path)
            
            rel_old = os.path.relpath(fpath, ROOT)
            rel_new = os.path.relpath(dest_path, ROOT)
            old_to_new_paths[rel_old] = rel_new

# 2. Research Assets
RESEARCH_MAPPING = {
    "stressres": "research/stress-resilience",
    "epilepsy": "research/neurodevelopmental-disorders",
}

for prefix, target_sub in RESEARCH_MAPPING.items():
    target_dir = os.path.join(IMG_DIR, target_sub)
    os.makedirs(target_dir, exist_ok=True)
    pattern = os.path.join(IMG_DIR, "research", f"{prefix}*")
    for fpath in glob.glob(pattern):
        if os.path.isfile(fpath):
            fname = os.path.basename(fpath)
            dest_path = os.path.join(target_dir, fname)
            shutil.copy2(fpath, dest_path)
            rel_old = os.path.relpath(fpath, ROOT)
            rel_new = os.path.relpath(dest_path, ROOT)
            old_to_new_paths[rel_old] = rel_new

# 3. Gallery Assets (Segregate by year)
gallery_files = glob.glob(os.path.join(IMG_DIR, "gallery", "*.*"))
for fpath in gallery_files:
    fname = os.path.basename(fpath)
    # Determine year from prefix (e.g. 2023, 2024, 2025, 2026)
    m = re.match(r"^(202[3-6])", fname)
    if m:
        year = m.group(1)
        target_dir = os.path.join(IMG_DIR, "gallery", year)
        os.makedirs(target_dir, exist_ok=True)
        dest_path = os.path.join(target_dir, fname)
        shutil.copy2(fpath, dest_path)
        rel_old = os.path.relpath(fpath, ROOT)
        rel_new = os.path.relpath(dest_path, ROOT)
        old_to_new_paths[rel_old] = rel_new

print(f"Total mapped paths: {len(old_to_new_paths)}")

# Update data/people.json
people_file = os.path.join(ROOT, "data", "people.json")
with open(people_file, "r", encoding="utf-8") as f:
    people_data = json.load(f)

def update_people_paths(obj):
    if isinstance(obj, dict):
        for k, v in obj.items():
            if isinstance(v, str) and v in old_to_new_paths:
                obj[k] = old_to_new_paths[v]
            elif isinstance(v, (dict, list)):
                update_people_paths(v)
    elif isinstance(obj, list):
        for item in obj:
            update_people_paths(item)

update_people_paths(people_data)
with open(people_file, "w", encoding="utf-8") as f:
    json.dump(people_data, f, indent=2, ensure_ascii=False)
print("Updated data/people.json")

# Update data/gallery.json
gallery_file = os.path.join(ROOT, "data", "gallery.json")
with open(gallery_file, "r", encoding="utf-8") as f:
    gallery_data = json.load(f)

update_people_paths(gallery_data)
with open(gallery_file, "w", encoding="utf-8") as f:
    json.dump(gallery_data, f, indent=2, ensure_ascii=False)
print("Updated data/gallery.json")

# Update HTML files
html_files = glob.glob(os.path.join(ROOT, "*.html"))
for hpath in html_files:
    with open(hpath, "r", encoding="utf-8") as f:
        content = f.read()
    changed = False
    for old_p, new_p in old_to_new_paths.items():
        if old_p in content:
            content = content.replace(old_p, new_p)
            changed = True
    if changed:
        with open(hpath, "w", encoding="utf-8") as f:
            f.write(content)
        print(f"Updated HTML: {os.path.basename(hpath)}")

# Generate ASSET_MANIFEST.md
manifest_path = os.path.join(ROOT, "assets", "ASSET_MANIFEST.md")
with open(manifest_path, "w", encoding="utf-8") as f:
    f.write("# Molecular Neurodevelopment Lab — Asset Manifest\n\n")
    f.write("This document tracks every asset segregated by section and person for clear tracking, provenance, and maintenance.\n\n")
    f.write("## 1. Directory Structure\n\n")
    f.write("```text\nassets/img/\n")
    f.write("├── brand/                          # Brand marks, favicons, OG image\n")
    f.write("├── research/                       # Research theme scientific figures\n")
    f.write("│   ├── stress-resilience/          # Theme 1: Early Life Stress Resilience\n")
    f.write("│   └── neurodevelopmental-disorders/ # Theme 2: Neurodevelopmental Disorders\n")
    f.write("├── team/                           # Laboratory personnel portraits & cohorts\n")
    f.write("│   ├── pi/\n")
    f.write("│   │   └── amrutha-swaminathan/    # Principal Investigator\n")
    f.write("│   ├── doctoral/                   # Doctoral (PhD) students\n")
    f.write("│   │   ├── dhiviya-cv/\n")
    f.write("│   │   ├── greeshma-s/\n")
    f.write("│   │   ├── pushpinder-singh/\n")
    f.write("│   │   ├── vartika-srivastava/\n")
    f.write("│   │   └── yuvaraj-m/\n")
    f.write("│   ├── fellows/                    # Research fellows\n")
    f.write("│   │   └── athira-ss/\n")
    f.write("│   ├── project-students/           # Master's / Project students\n")
    f.write("│   │   ├── arundhathi-indu-valsaraj/\n")
    f.write("│   │   ├── mrinaliny-s-kurup/\n")
    f.write("│   │   ├── natasha-dandotia/\n")
    f.write("│   │   ├── r-subhashree/\n")
    f.write("│   │   └── suvetha-v/\n")
    f.write("│   └── alumni/                     # Lab alumni & former cohorts\n")
    f.write("│       ├── aleena-krishna/\n")
    f.write("│       ├── anagha-prakash/\n")
    f.write("│       ├── ks-niranjan/\n")
    f.write("│       ├── samyukta-anand/\n")
    f.write("│       ├── soujatya-banerjee/\n")
    f.write("│       ├── yuktha-nile/\n")
    f.write("│       └── cohort-2024/\n")
    f.write("└── gallery/                        # Lab activities, conferences, outreach\n")
    f.write("    ├── 2023/                       # Lab founding, setup, first fish\n")
    f.write("    ├── 2024/                       # Conferences, trips, Symbiotica\n")
    f.write("    ├── 2025/                       # Graduates, awards, Onam, IAN\n")
    f.write("    └── 2026/                       # Talks, travel grants, celebrations\n")
    f.write("```\n\n")
    f.write("## 2. Segregated Assets Inventory\n\n")
    
    # List by section
    for section_name, base_sub in [
        ("Brand Assets", "brand"),
        ("Research: Theme 1 — Stress Resilience", "research/stress-resilience"),
        ("Research: Theme 2 — Neurodevelopmental Disorders", "research/neurodevelopmental-disorders"),
        ("Team: Principal Investigator", "team/pi/amrutha-swaminathan"),
        ("Team: Doctoral Students", "team/doctoral"),
        ("Team: Research Fellows", "team/fellows"),
        ("Team: Project Students", "team/project-students"),
        ("Team: Alumni", "team/alumni"),
        ("Gallery: 2023", "gallery/2023"),
        ("Gallery: 2024", "gallery/2024"),
        ("Gallery: 2025", "gallery/2025"),
        ("Gallery: 2026", "gallery/2026"),
    ]:
        f.write(f"### {section_name}\n\n")
        f.write("| File Path | Format | Size (bytes) |\n|---|---|---|\n")
        scan_dir = os.path.join(IMG_DIR, base_sub)
        if os.path.exists(scan_dir):
            for root, _, files in sorted(os.walk(scan_dir)):
                for fname in sorted(files):
                    f_full = os.path.join(root, fname)
                    rel = os.path.relpath(f_full, ROOT)
                    sz = os.path.getsize(f_full)
                    fmt = fname.split('.')[-1].upper()
                    f.write(f"| `{rel}` | {fmt} | {sz:,} |\n")
        f.write("\n")

print(f"Generated {manifest_path}")
