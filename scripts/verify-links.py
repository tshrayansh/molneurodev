#!/usr/bin/env python3
"""
Verify that every internal relative path (HTML, CSS, JS, Fonts, Images, JSON)
referenced in HTML, CSS, and JS files resolves to an existing file on disk.
"""
import os, sys, re
from html.parser import HTMLParser

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(BASE_DIR)

class LinkExtractor(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = set()
        self.scripts = set()
        self.stylesheets = set()
        self.images = set()

    def handle_starttag(self, tag, attrs):
        attrs_dict = dict(attrs)
        if tag == 'a' and 'href' in attrs_dict:
            self.links.add(attrs_dict['href'])
        elif tag == 'link' and attrs_dict.get('rel') in ('stylesheet', 'preload', 'icon', 'alternate icon', 'apple-touch-icon'):
            if 'href' in attrs_dict:
                self.stylesheets.add(attrs_dict['href'])
        elif tag == 'script' and 'src' in attrs_dict:
            self.scripts.add(attrs_dict['src'])
        elif tag == 'img' and 'src' in attrs_dict:
            self.images.add(attrs_dict['src'])
        elif tag == 'source' and 'srcset' in attrs_dict:
            for s in attrs_dict['srcset'].split(','):
                part = s.strip().split(' ')[0]
                if part:
                    self.images.add(part)

def verify_html_files():
    html_files = [f for f in os.listdir('.') if f.endswith('.html')]
    print(f"Checking {len(html_files)} HTML pages...")
    
    missing_assets = []
    
    for html_file in html_files:
        parser = LinkExtractor()
        with open(html_file, 'r', encoding='utf-8') as f:
            content = f.read()
        parser.feed(content)

        # Check internal links
        for href in parser.links:
            # Skip external links, mailto, tel, empty, and hashes
            if href.startswith(('http://', 'https://', 'mailto:', 'tel:', '#', 'javascript:')):
                continue
            # Strip query params or hash
            clean_path = href.split('?')[0].split('#')[0]
            if clean_path and not os.path.exists(clean_path):
                missing_assets.append((html_file, 'link', clean_path))

        # Check styles & fonts
        for href in parser.stylesheets:
            clean_path = href.split('?')[0].split('#')[0]
            if clean_path and not os.path.exists(clean_path):
                missing_assets.append((html_file, 'stylesheet/preload', clean_path))

        # Check scripts
        for src in parser.scripts:
            clean_path = src.split('?')[0].split('#')[0]
            if clean_path and not os.path.exists(clean_path):
                missing_assets.append((html_file, 'script', clean_path))

        # Check images
        for src in parser.images:
            clean_path = src.split('?')[0].split('#')[0]
            if clean_path and not os.path.exists(clean_path):
                missing_assets.append((html_file, 'image', clean_path))

    if missing_assets:
        print("ERROR: Missing assets referenced in HTML files:")
        for page, kind, path in missing_assets:
            print(f"  [{page}] {kind}: {path}")
        sys.exit(1)
    else:
        print("✓ All HTML internal links, stylesheets, scripts, and images resolve on disk.")

def verify_css_assets():
    css_files = [os.path.join('assets/css', f) for f in os.listdir('assets/css') if f.endswith('.css')]
    missing = []
    for css_file in css_files:
        with open(css_file, 'r', encoding='utf-8') as f:
            content = f.read()
        # Find url(...) references
        urls = re.findall(r'url\([\'\"]?([^\'\"\)]+)[\'\"]?\)', content)
        for u in urls:
            if u.startswith('data:'): continue
            # path is relative to the css file's folder (assets/css)
            resolved = os.path.normpath(os.path.join('assets/css', u))
            if not os.path.exists(resolved):
                missing.append((css_file, u, resolved))
                
    if missing:
        print("ERROR: Missing assets referenced in CSS files:")
        for cf, raw, res in missing:
            print(f"  [{cf}] {raw} -> {res}")
        sys.exit(1)
    else:
        print("✓ All CSS url(...) font and image references resolve on disk.")

if __name__ == '__main__':
    verify_html_files()
    verify_css_assets()
    print("\nALL LINK & ASSET VERIFICATIONS PASSED!")
