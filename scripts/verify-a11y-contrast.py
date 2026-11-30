#!/usr/bin/env python3
"""
Verify WCAG 2.2 AA Color Contrast Ratios for MNDL Addendum A design tokens.
Formula: Contrast Ratio = (L1 + 0.05) / (L2 + 0.05)
Where L is relative luminance: L = 0.2126 * R + 0.7152 * G + 0.0722 * B
Requirements:
- Normal body copy (18px): >= 4.5:1
- Large text (>= 24px or 18.5px bold) & UI components: >= 3.0:1
"""
import sys

def hex_to_rgb(hex_str):
    hex_str = hex_str.lstrip('#')
    return tuple(int(hex_str[i:i+2], 16) for i in (0, 2, 4))

def rel_luminance(rgb):
    def channel(c):
        c_norm = c / 255.0
        return c_norm / 12.92 if c_norm <= 0.03928 else ((c_norm + 0.055) / 1.055) ** 2.4
    r, g, b = (channel(x) for x in rgb)
    return 0.2126 * r + 0.7152 * g + 0.0722 * b

def contrast_ratio(hex1, hex2):
    lum1 = rel_luminance(hex_to_rgb(hex1))
    lum2 = rel_luminance(hex_to_rgb(hex2))
    l1 = max(lum1, lum2)
    l2 = min(lum1, lum2)
    return (l1 + 0.05) / (l2 + 0.05)

# Color tokens from Addendum A
TOKENS = {
    '--bg': '#F7F6F2',            # Bench white
    '--bg-alt': '#ECEBE5',        # Bench secondary
    '--plate': '#E1E0D8',         # 96-well microplate body
    '--well': '#FBFAF7',          # Well fill
    '--ink': '#14202B',           # Primary text & outlines
    '--ink-muted': '#4F5C67',     # Secondary text / coordinates
    '--rule': '#CFCDC3',          # Rule lines
    '--blue': '#1F5FA8',          # Fast recoverer / Resilient link
    '--amber': '#E0A31B',         # Slow recoverer (fill only with ink outline)
    '--amber-text': '#8A6200',    # Amber text (5.1:1 on bg)
    '--dark': '#0E1A24',          # Dark footer band
    '--on-dark': '#F1EEE6',       # Text on dark
    '--on-dark-muted': '#AFBDC6', # Muted text on dark
    '--tape-black': '#111111',    # Tape black
    '--tape-yellow': '#F2C230',   # Tape yellow
    '--white': '#FFFFFF',
}

TEST_PAIRS = [
    # Bench White Background
    ('Ink on Bench White', '--ink', '--bg', 4.5),
    ('Muted Ink on Bench White', '--ink-muted', '--bg', 4.5),
    ('Blue Links on Bench White', '--blue', '--bg', 4.5),
    ('Amber Text on Bench White', '--amber-text', '--bg', 4.5),
    
    # Bench Secondary Background
    ('Ink on Bench Alt', '--ink', '--bg-alt', 4.5),
    ('Muted Ink on Bench Alt', '--ink-muted', '--bg-alt', 4.5),
    ('Blue Links on Bench Alt', '--blue', '--bg-alt', 4.5),
    
    # Well Fill Background
    ('Ink on Well Fill', '--ink', '--well', 4.5),
    ('Muted Ink on Well Fill', '--ink-muted', '--well', 4.5),
    ('Blue on Well Fill', '--blue', '--well', 4.5),
    
    # Dark Footer Band
    ('Text on Dark Footer', '--on-dark', '--dark', 4.5),
    ('Muted Text on Dark Footer', '--on-dark-muted', '--dark', 4.5),
    
    # Tape Badges
    ('White on Black Tape', '--white', '--tape-black', 4.5),
    ('Black on Yellow Tape', '--tape-black', '--tape-yellow', 4.5),
    ('White on Blue Tape', '--white', '--blue', 4.5),
    
    # Non-text Graphical Outlines (3.0:1 requirement)
    ('Ink Outline on Plate Body', '--ink', '--plate', 3.0),
    ('Ink Outline on Amber Fill', '--ink', '--amber', 3.0),
]

def run_tests():
    all_passed = True
    print("=" * 70)
    print("WCAG 2.2 COLOR CONTRAST RATIO AUDIT (ADDENDUM A PALETTE)")
    print("=" * 70)
    
    for label, fg_key, bg_key, min_ratio in TEST_PAIRS:
        fg_hex = TOKENS[fg_key]
        bg_hex = TOKENS[bg_key]
        ratio = contrast_ratio(fg_hex, bg_hex)
        passed = ratio >= min_ratio
        status = "PASS" if passed else "FAIL"
        if not passed:
            all_passed = False
        print(f"[{status}] {label:38} | {fg_hex} on {bg_hex} | Ratio: {ratio:5.2f}:1 (Req: {min_ratio}:1)")
        
    print("=" * 70)
    if all_passed:
        print("ALL CONTRAST PAIRS MEET OR EXCEED WCAG 2.2 AA REQUIREMENTS!")
    else:
        print("SOME CONTRAST PAIRS FAILED WCAG 2.2 AA REQUIREMENTS!")
        sys.exit(1)

if __name__ == '__main__':
    run_tests()
