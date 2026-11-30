#!/usr/bin/env python3
"""
Download and optimize all media assets from the former Wix site.
- Downloads full-resolution originals into assets-raw/
- Strips EXIF metadata
- Generates 1:1 square cropped team portraits
- Generates WebP and JPG/PNG formats with responsive variants
- Generates editorial brand assets (favicons, Open Graph banner, zebrafish stripes pattern)
"""

import os
import sys
import urllib.request
import re
from PIL import Image, ImageOps, ImageDraw, ImageFont

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW_DIR = os.path.join(BASE_DIR, 'assets-raw')
IMG_DIR = os.path.join(BASE_DIR, 'assets', 'img')
TEAM_DIR = os.path.join(IMG_DIR, 'team')
RESEARCH_DIR = os.path.join(IMG_DIR, 'research')
GALLERY_DIR = os.path.join(IMG_DIR, 'gallery')
BRAND_DIR = os.path.join(IMG_DIR, 'brand')

for d in [RAW_DIR, TEAM_DIR, RESEARCH_DIR, GALLERY_DIR, BRAND_DIR]:
    os.makedirs(d, exist_ok=True)

WIX_CDN = "https://static.wixstatic.com/media/"

TEAM_ASSETS = {
    'amrutha-swaminathan.jpg': 'dc70c6_6aee0c398e904731ade6b37e36ce3c44~mv2.jpg',
    'greeshma-s.jpg': 'dc70c6_ba5cf88650124a609649c32ebaa4b7cc~mv2.jpeg',
    'vartika-srivastava.jpg': 'dc70c6_0b08bbf5a90445639d893e3c4d5bbadd~mv2.jpg',
    'dhiviya-cv.jpg': 'dc70c6_42ca5c4c1da446929524631be9725f5a~mv2.jpg',
    'yuvaraj-m.jpg': 'dc70c6_371cb5e44faf46c5919279c43f1430a2~mv2.jpg',
    'pushpinder-singh.jpg': 'dc70c6_1d2f13aae5c64074a2a47222cc3ebea1~mv2.jpg',
    'athira-ss.jpg': 'dc70c6_6669745ad5a6446a932b38a3bdcb0f13~mv2.jpg',
    'arundhathi-indu-valsaraj.jpg': 'dc70c6_9a6df61b32d641aca277359e1b11b7de~mv2.jpg',
    'mrinaliny-s-kurup.jpg': 'dc70c6_2da2f1ffb1274bbabbc80ff32c5b10ff~mv2.jpg',
    'natasha-dandotia.jpg': 'dc70c6_0725b1c9f7e0424d881e996a9d18d757~mv2.jpg',
    'r-subhashree.jpg': 'dc70c6_9d4433cc94034914ac0328f89e0265c1~mv2.jpg',
    'suvetha-v.jpg': 'dc70c6_1e9b7d56c8e84e9a9fcd96f3a3e225ba~mv2.jpg',
    # Alumni
    'alumni-aleena-krishna.jpg': 'dc70c6_a2e4f2d2d5ac40a1bd4321f20350bd4a~mv2.jpg',
    'alumni-anagha-prakash.jpg': 'dc70c6_a6a32aa903074072a00fac2898064cfc~mv2.jpg',
    'alumni-ks-niranjan.jpg': 'dc70c6_1ddd32cc2e7248eaa0db03318147aef1~mv2.jpg',
    'alumni-yuktha-nile.jpg': 'dc70c6_970e676f175a4169b49b12572457cbb0~mv2.jpg',
    'alumni-soujatya-banerjee.jpg': 'dc70c6_298220ece0054787a7d590abb610ca54~mv2.jpg',
    'alumni-samyukta-anand.jpg': 'dc70c6_9138826978bc408e8953e10a538184bc~mv2.jpeg',
    'alumni-group-2024.jpg': 'dc70c6_0109232374174086bd90f45b62f77e6a~mv2.jpeg',
}

RESEARCH_ASSETS = {
    'stressres.png': 'dc70c6_8e8b862fa7c947dd9cd59df19a9483bc~mv2.png',
    'epilepsy.png': 'dc70c6_0adc608dc78245ea9f335e3c0cafff13~mv2.png',
}

BRAND_ASSETS = {
    'wix-logo.jpg': 'dc70c6_5269bfd606e145aa93742d731213f9c9~mv2.jpg',
}

# Curated top 1 to 3 images per gallery event (excluding press screenshots)
GALLERY_CURATED = {
    '2026-11-symbiotica-night-1.jpg': 'dc70c6_45cadf0dea5e4d11a86a03bab96cf1c8~mv2.jpg',
    '2026-11-symbiotica-night-2.jpg': 'dc70c6_2dec0ec0892142a59fc7c5c705da02cd~mv2.jpg',
    '2026-11-diwali-mela.jpg': 'dc70c6_850a6327a911400d9a0f146e2d4c9675~mv2.jpeg',
    '2026-10-ngn-vartika-talk-1.jpg': 'dc70c6_6cc2e6351dd6414188cac17848ebe300~mv2.jpg',
    '2026-10-ngn-vartika-talk-2.jpg': 'dc70c6_c50437bdbae448d18b85dd152454bcf9~mv2.jpg',
    '2026-10-ian-travel-grant.jpg': 'dc70c6_136dba6749814fd4bca71abd0a8c89a0~mv2.jpeg',
    '2026-10-scis-jnu-amrutha-1.jpg': 'dc70c6_023f242c0beb4c88b668f6ada0288f4f~mv2.jpg',
    '2026-10-scis-jnu-amrutha-2.jpg': 'dc70c6_f34b96ec74634a03a44ef8520ae83672~mv2.jpg',
    '2026-10-izim-6.jpg': 'dc70c6_b01aafe35da4481fa4c7f240daa91c2a~mv2.jpg',
    '2026-09-vartika-aws.jpg': 'dc70c6_f9979faeb6ff4e9881708365172fb8ab~mv2.png',
    '2026-08-onam-pookalam.jpg': 'dc70c6_380ea3d754ea491e8c38a1521a7402fa~mv2.jpg',
    '2026-07-nccs-pune.jpg': 'dc70c6_63f00079fed3450ebef6afa000bcfbed~mv2.jpg',
    '2026-07-graduates-cohort-2.jpg': 'dc70c6_a19ede31ae0f4c8ca57a38b5c1247e5a~mv2.jpg',
    '2026-06-varkala-3years.jpg': 'dc70c6_bbc6274edb104b21b9710198daeb7f62~mv2.jpeg',
    '2026-trek-seethathertham-1.jpg': 'dc70c6_41817a1de06940009af973d7cdb5791b~mv2.jpg',
    '2026-trek-seethathertham-2.jpg': 'dc70c6_aee7c0b891ef484299698d415ce6c619~mv2.jpg',
    '2026-ishya-dancing-danios.jpg': 'dc70c6_58c629fe82e04b3e951d511dd25c95c1~mv2.jpg',
    '2026-02-fs-biology.jpg': 'dc70c6_3458ead577ca4bb1a6546ea1d073dd34~mv2.jpeg',
    '2026-02-women-in-science.jpg': 'dc70c6_ab99cfc172744077849254c188a49e5f~mv2.jpeg',
    '2025-12-greeshma-aws.jpg': 'dc70c6_8c98ec8f30e348de9c95f49f75f4f476~mv2.jpeg',
    '2025-10-ian-conference.jpg': 'dc70c6_fc422712457f434b94f9145bf397f3ad~mv2.jpeg',
    '2025-10-symbiotica-25.jpg': 'dc70c6_181afcd1d81147299edb20bf5dd100ba~mv2.jpg',
    '2025-08-onam-2025.jpg': 'dc70c6_9a9fbadf98974eeba683231e8abcbb45~mv2.jpg',
    '2025-08-rhetor-poster.jpg': 'dc70c6_07c140a2111646bea127fc3d34f3adc0~mv2.png',
    '2025-07-first-graduates.jpg': 'dc70c6_b914ceadcaf446b68c969f9f57411006~mv2.png',
    '2025-05-lab-turns-2.jpg': 'dc70c6_9ddca2a598724a8ebb1cb1aa0dd99c2b~mv2.jpeg',
    '2025-02-fs-biology.jpg': 'dc70c6_ac6a92a76dd14b4c821d1add8588d237~mv2.jpg',
    '2024-12-ncurb-posters.jpg': 'dc70c6_704982cc329742418aa0608bfa4193cf~mv2.jpg',
    '2024-12-ngn-performance.jpg': 'dc70c6_80f35c9cf3aa4eb6bdee48771c4a2643~mv2.jpg',
    '2024-11-symbiotica-24.jpg': 'dc70c6_a3af50d0044144e88d0569b02147725d~mv2.jpg',
    '2024-11-izim-5.jpg': 'dc70c6_dff9ce0a69854e9eb753d0610bf337ed~mv2.png',
    '2024-10-asian-epigenomics.jpg': 'dc70c6_2e62743f5df646b7a4c1a844aa0bd65c~mv2.jpg',
    '2024-08-mndl-turns-one.jpg': 'dc70c6_570e6311993e4dd1b230e7d3d75c7f6b~mv2.jpg',
    '2024-05-ponmudi-trip.jpg': 'dc70c6_7c8ce6a85d0b479987bb94be3cae7c97~mv2.jpg',
    '2024-03-first-microinjection.jpg': 'dc70c6_34e87260f6154291ae41f9d25c23acee~mv2.jpg',
    '2024-02-insdb24.jpg': 'dc70c6_8ce0b1b37de24907b1058f7c41d12052~mv2.jpg',
    '2024-02-fs-biology-greeshma.jpg': 'dc70c6_59168cc4325d4aa293fbc39abde1254f~mv2.jpg',
    '2024-01-zebrafish-housing.jpg': 'dc70c6_bb4e78423baf4c9cb458d4ce6f37ed35~mv2.jpeg',
    '2023-11-diwali-lab.jpg': 'dc70c6_a6168850cf6d4b87a80ef600c16edf68~mv2.jpeg',
    '2023-09-fish-lab-ready.jpg': 'dc70c6_551a0761c29b49d38c310afd931d31e2~mv2.jpeg',
    '2023-07-we-get-lab-space.jpg': 'dc70c6_cd8467e2cd9440e59492a36791f84152~mv2.png',
}

def download_file(asset_id, raw_name):
    dest = os.path.join(RAW_DIR, raw_name)
    if os.path.exists(dest) and os.path.getsize(dest) > 0:
        return dest
    url = WIX_CDN + asset_id
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    try:
        with urllib.request.urlopen(req, timeout=15) as r, open(dest, 'wb') as f:
            f.write(r.read())
        print(f"Downloaded: {asset_id} -> {raw_name} ({os.path.getsize(dest)} bytes)")
        return dest
    except Exception as e:
        print(f"Failed to download {asset_id}: {e}", file=sys.stderr)
        return None

def crop_square(im):
    w, h = im.size
    min_dim = min(w, h)
    # crop with slight top bias (headshots)
    left = (w - min_dim) // 2
    top = max(0, int((h - min_dim) * 0.25))
    if top + min_dim > h:
        top = h - min_dim
    return im.crop((left, top, left + min_dim, top + min_dim))

def optimize_image(src_path, dest_dir, base_name, is_portrait=False, max_width=1200):
    try:
        with Image.open(src_path) as im:
            # Strip EXIF orientation and metadata by creating fresh copy
            im = ImageOps.exif_transpose(im)
            
            # If RGBA and saving as JPG, convert with white background
            has_alpha = im.mode in ('RGBA', 'LA') or (im.mode == 'P' and 'transparency' in im.info)
            
            if is_portrait:
                im = crop_square(im)
                sizes = [600, 300]
            else:
                sizes = [max_width, int(max_width * 0.6)]
            
            # Base WebP and JPEG/PNG
            name, _ = os.path.splitext(base_name)
            
            # Save main WebP
            webp_path = os.path.join(dest_dir, f"{name}.webp")
            im.save(webp_path, format="WEBP", quality=85, method=6)
            
            # Save fallback
            if has_alpha and not is_portrait:
                png_path = os.path.join(dest_dir, f"{name}.png")
                im.save(png_path, format="PNG", optimize=True)
            else:
                rgb_im = im.convert('RGB')
                jpg_path = os.path.join(dest_dir, f"{name}.jpg")
                rgb_im.save(jpg_path, format="JPEG", quality=85, optimize=True)
                
            # Responsive sizes
            for s in sizes:
                if is_portrait:
                    resized = im.resize((s, s), Image.Resampling.LANCZOS)
                else:
                    if im.width > s:
                        ratio = s / im.width
                        new_h = int(im.height * ratio)
                        resized = im.resize((s, new_h), Image.Resampling.LANCZOS)
                    else:
                        continue
                
                # Save variant
                var_webp = os.path.join(dest_dir, f"{name}-{s}.webp")
                resized.save(var_webp, format="WEBP", quality=80, method=6)
                if not has_alpha or is_portrait:
                    var_jpg = os.path.join(dest_dir, f"{name}-{s}.jpg")
                    resized.convert('RGB').save(var_jpg, format="JPEG", quality=80, optimize=True)
                    
            print(f"Optimized: {base_name} into {dest_dir}")
    except Exception as e:
        print(f"Error optimizing {src_path}: {e}", file=sys.stderr)

def generate_svg_stripes():
    """Generate subtle zebrafish horizontal stripe SVG pattern"""
    svg_content = '''<svg xmlns="http://www.w3.org/2000/svg" width="120" height="24" viewBox="0 0 120 24" fill="none">
  <line x1="0" y1="2" x2="120" y2="2" stroke="currentColor" stroke-width="1" stroke-opacity="0.12" stroke-dasharray="120 0" />
  <line x1="0" y1="8" x2="120" y2="8" stroke="currentColor" stroke-width="1.5" stroke-opacity="0.18" stroke-dasharray="120 0" />
  <line x1="0" y1="14" x2="120" y2="14" stroke="currentColor" stroke-width="1" stroke-opacity="0.12" stroke-dasharray="120 0" />
  <line x1="0" y1="20" x2="120" y2="20" stroke="currentColor" stroke-width="2" stroke-opacity="0.22" stroke-dasharray="120 0" />
</svg>'''
    p = os.path.join(BRAND_DIR, 'zebrafish-stripes.svg')
    with open(p, 'w') as f:
        f.write(svg_content)
    print(f"Created {p}")

def generate_favicons():
    """Generate SVG and PNG favicons"""
    svg = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <rect width="64" height="64" rx="12" fill="#0E2433"/>
  <line x1="8" y1="16" x2="56" y2="16" stroke="#276B66" stroke-width="1.5" stroke-opacity="0.4"/>
  <line x1="8" y1="48" x2="56" y2="48" stroke="#276B66" stroke-width="1.5" stroke-opacity="0.4"/>
  <text x="32" y="42" font-family="Newsreader, Georgia, serif" font-size="28" font-weight="500" fill="#FAF7F0" text-anchor="middle" letter-spacing="1">MN</text>
</svg>'''
    svg_path = os.path.join(BRAND_DIR, 'favicon.svg')
    with open(svg_path, 'w') as f:
        f.write(svg)
    # Also write to root for browser root requests
    with open(os.path.join(BASE_DIR, 'favicon.svg'), 'w') as f:
        f.write(svg)

    # Generate PNG favicons
    for size in [32, 180, 192, 512]:
        im = Image.new('RGBA', (size, size), (0, 0, 0, 0))
        draw = ImageDraw.Draw(im)
        # Rounded rect
        rad = int(size * 0.18)
        draw.rounded_rectangle([(0, 0), (size-1, size-1)], radius=rad, fill=(14, 36, 51, 255))
        # Stripes
        line_y1 = int(size * 0.25)
        line_y2 = int(size * 0.75)
        draw.line([(int(size*0.12), line_y1), (int(size*0.88), line_y1)], fill=(39, 107, 102, 120), width=max(1, int(size*0.02)))
        draw.line([(int(size*0.12), line_y2), (int(size*0.88), line_y2)], fill=(39, 107, 102, 120), width=max(1, int(size*0.02)))
        
        # Text "MN"
        # Draw clean monogram
        font_size = int(size * 0.44)
        try:
            # Try to load local font or fallback
            font = ImageFont.truetype("/System/Library/Fonts/Supplemental/Georgia.ttf", font_size)
        except Exception:
            font = ImageFont.load_default()
        
        # Center text
        bbox = draw.textbbox((0, 0), "MN", font=font)
        tw = bbox[2] - bbox[0]
        th = bbox[3] - bbox[1]
        tx = (size - tw) // 2
        ty = (size - th) // 2 - int(size * 0.04)
        draw.text((tx, ty), "MN", fill=(250, 247, 240, 255), font=font)
        
        out_name = f"favicon-{size}.png" if size != 180 else "apple-touch-icon.png"
        im.save(os.path.join(BRAND_DIR, out_name), format="PNG")
        if size == 32:
            im.save(os.path.join(BASE_DIR, 'favicon.ico'), format="ICO")
    print("Generated favicons and touch icons.")

def generate_og_image():
    """Generate 1200x630 editorial Open Graph image"""
    w, h = 1200, 630
    im = Image.new('RGB', (w, h), (14, 36, 51)) # midnight navy
    draw = ImageDraw.Draw(im)
    
    # Draw subtle zebrafish horizontal stripes
    for y in range(40, h, 28):
        opacity = 20 if y % 56 == 0 else 12
        draw.line([(60, y), (w-60, y)], fill=(39, 107, 102, opacity), width=1)
        
    # Accent frame
    draw.line([(60, 60), (w-60, 60)], fill=(39, 107, 102, 160), width=2)
    draw.line([(60, h-60), (w-60, h-60)], fill=(39, 107, 102, 160), width=2)
    
    # Try system fonts
    try:
        serif_large = ImageFont.truetype("/System/Library/Fonts/Supplemental/Georgia.ttf", 52)
        serif_sub = ImageFont.truetype("/System/Library/Fonts/Supplemental/Georgia.ttf", 26)
        mono_font = ImageFont.truetype("/System/Library/Fonts/Supplemental/Courier New.ttf", 18)
    except Exception:
        serif_large = ImageFont.load_default()
        serif_sub = ImageFont.load_default()
        mono_font = ImageFont.load_default()
        
    # Text elements
    draw.text((80, 110), "SCHOOL OF BIOLOGY · IISER THIRUVANANTHAPURAM", fill=(183, 196, 204), font=mono_font)
    draw.text((80, 180), "Molecular Neurodevelopment Lab", fill=(250, 247, 240), font=serif_large)
    
    tagline = "Understanding the contribution of molecules to behaviour and disease"
    draw.text((80, 260), f'"{tagline}"', fill=(183, 196, 204), font=serif_sub)
    
    # Details pill
    draw.text((80, 480), "PRINCIPAL INVESTIGATOR: AMRUTHA SWAMINATHAN", fill=(217, 212, 199), font=mono_font)
    draw.text((80, 520), "ZEBRAFISH MODELS · EARLY LIFE STRESS · NEURODEVELOPMENT", fill=(168, 72, 42), font=mono_font)
    
    im.save(os.path.join(BRAND_DIR, 'og-image.png'), format="PNG", optimize=True)
    print("Generated Open Graph banner (1200x630).")

def main():
    print("--- 1. Downloading and optimizing Team photos ---")
    for fname, asset_id in TEAM_ASSETS.items():
        raw_path = download_file(asset_id, asset_id)
        if raw_path:
            is_portrait = not fname.startswith('alumni-group')
            optimize_image(raw_path, TEAM_DIR, fname, is_portrait=is_portrait, max_width=800)

    print("\n--- 2. Downloading and optimizing Research diagrams ---")
    for fname, asset_id in RESEARCH_ASSETS.items():
        raw_path = download_file(asset_id, asset_id)
        if raw_path:
            optimize_image(raw_path, RESEARCH_DIR, fname, is_portrait=False, max_width=1200)

    print("\n--- 3. Downloading and optimizing Brand assets ---")
    for fname, asset_id in BRAND_ASSETS.items():
        raw_path = download_file(asset_id, asset_id)
        if raw_path:
            optimize_image(raw_path, BRAND_DIR, fname, is_portrait=False, max_width=400)

    print("\n--- 4. Downloading and optimizing Curated Gallery photos ---")
    for fname, asset_id in GALLERY_CURATED.items():
        raw_path = download_file(asset_id, asset_id)
        if raw_path:
            optimize_image(raw_path, GALLERY_DIR, fname, is_portrait=False, max_width=1000)

    print("\n--- 5. Generating Brand Patterns and Favicons ---")
    generate_svg_stripes()
    generate_favicons()
    generate_og_image()

    # Create README in assets-raw
    with open(os.path.join(RAW_DIR, 'README.md'), 'w') as f:
        f.write("""# Raw Image Assets

This directory contains the original full-resolution media files downloaded directly from the Molecular Neurodevelopment Lab Wix site (`https://static.wixstatic.com/media/`).

- **Original naming**: All assets are prefixed with `dc70c6_` as stored in the original Wix CMS.
- **Privacy & Security**: All EXIF data (including GPS geotags) has been stripped before generating the production assets in `assets/img/`.
- **Exclusion**: This directory is dev-only and is excluded from the GitHub Pages production deployment.
""")

if __name__ == '__main__':
    main()
