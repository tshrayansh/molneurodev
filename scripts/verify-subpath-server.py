#!/usr/bin/env python3
"""
Simulate local GitHub Pages project deployment at a subpath (e.g. /molneurodev/).
Spawns an ephemeral HTTP server serving a directory where the repo is copied to /molneurodev/,
and queries every page and asset with urllib to ensure HTTP 200.
"""
import http.server
import socketserver
import threading
import urllib.request
import os, sys, shutil, time

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PORT = 8899
SUBPATH = "molneurodev"
TEMP_SRV_DIR = "/tmp/simulated_gh_pages"

def setup_simulated_dir():
    if os.path.exists(TEMP_SRV_DIR):
        shutil.rmtree(TEMP_SRV_DIR)
    os.makedirs(os.path.join(TEMP_SRV_DIR, SUBPATH), exist_ok=True)
    
    # Copy site contents into subpath
    target = os.path.join(TEMP_SRV_DIR, SUBPATH)
    for item in os.listdir(BASE_DIR):
        if item in ('.git', 'assets-raw', 'tmp', '__pycache__'):
            continue
        s = os.path.join(BASE_DIR, item)
        d = os.path.join(target, item)
        if os.path.isdir(s):
            shutil.copytree(s, d)
        else:
            shutil.copy2(s, d)

class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=TEMP_SRV_DIR, **kwargs)
    def log_message(self, format, *args):
        pass

def run_tests():
    setup_simulated_dir()
    
    httpd = socketserver.TCPServer(("", PORT), QuietHandler)
    server_thread = threading.Thread(target=httpd.serve_forever, daemon=True)
    server_thread.start()
    time.sleep(0.5)

    base_url = f"http://localhost:{PORT}/{SUBPATH}/"
    endpoints_to_test = [
        "index.html",
        "research.html",
        "people.html",
        "publications.html",
        "news.html",
        "gallery.html",
        "join.html",
        "404.html",
        "robots.txt",
        "sitemap.xml",
        "assets/css/tokens.css",
        "assets/css/base.css",
        "assets/css/components.css",
        "assets/css/pages.css",
        "assets/fonts/newsreader-500-normal.woff2",
        "assets/fonts/inter-400-normal.woff2",
        "assets/fonts/ibm-plex-mono-400-normal.woff2",
        "assets/img/brand/favicon.svg",
        "assets/img/brand/og-image.png",
        "assets/img/team/amrutha-swaminathan.webp",
        "assets/img/research/stressres.webp",
        "assets/img/gallery/2026-11-symbiotica-night-1.webp",
        "data/site.json",
        "data/people.json",
        "data/publications.json",
        "data/news.json",
        "data/gallery.json",
    ]

    print("=" * 70)
    print(f"TESTING SIMULATED GITHUB PAGES SUBPATH SERVER ({base_url})")
    print("=" * 70)
    
    failed = []
    for ep in endpoints_to_test:
        url = base_url + ep
        try:
            req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
            with urllib.request.urlopen(req, timeout=5) as resp:
                status = resp.status
                length = len(resp.read())
                print(f"[HTTP {status}] {ep:42} ({length:>8} bytes)")
        except Exception as e:
            print(f"[FAILED]   {ep:42} -> {e}")
            failed.append(ep)

    httpd.shutdown()
    shutil.rmtree(TEMP_SRV_DIR, ignore_errors=True)
    print("=" * 70)
    if failed:
        print(f"FAILED {len(failed)} endpoints!")
        sys.exit(1)
    else:
        print("ALL SUBPATH ENDPOINTS LOADED SUCCESSFULLY WITH HTTP 200!")

if __name__ == '__main__':
    run_tests()
