#!/usr/bin/env python3
"""
Verify WCAG 2.2 AA Color Contrast Ratios for all design token pairs.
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

# Color tokens from tokens.css
TOKENS = {
    '--bg': '#FAF7F0',
    '--bg-alt': '#EBEFE8',
    '--bg-dark': '#0E2433',
    '--text': '#14202B',
    '--text-muted': '#4A5763',
    '--accent': '#276B66',
    '--accent-hover': '#1B514D',
    '--accent-2': '#A8482A',
    '--text-on-dark': '#F1EEE6',
    '--text-muted-on-dark': '#B7C4CC',
    '--btn-bg': '#0E2433',
    '--btn-text': '#FAF7F0',
    '--focus-dark': '#E6B65C',
    '--white': '#FFFFFF',
}

TEST_PAIRS = [
    # Light background body copy
    ('Primary Text on Ivory Background', '--text', '--bg', 4.5),
    ('Muted Text on Ivory Background', '--text-muted', '--bg', 4.5),
    ('Teal Accent Links on Ivory Background', '--accent', '--bg', 4.5),
    ('Primary Text on Sage Mist Background', '--text', '--bg-alt', 4.5),
    ('Muted Text on Sage Mist Background', '--text-muted', '--bg-alt', 4.5),
    ('Primary Text on Card White', '--text', '--white', 4.5),
    ('Muted Text on Card White', '--text-muted', '--white', 4.5),
    ('Teal Accent on Card White', '--accent', '--white', 4.5),
    
    # Dark background hero and footer
    ('Text on Midnight Navy Background', '--text-on-dark', '--bg-dark', 4.5),
    ('Muted Text on Midnight Navy Background', '--text-muted-on-dark', '--bg-dark', 4.5),
    ('Button Text on Button Background', '--btn-text', '--btn-bg', 4.5),
    ('Focus Ring Gold on Midnight Navy', '--focus-dark', '--bg-dark', 3.0),
    
    # Large UI & Terracotta indicators (3.0:1 threshold for large text/badges)
    ('Terracotta Marker on Ivory (Large/Badge)', '--accent-2', '--bg', 3.0),
]

def run_tests():
    all_passed = True
    print("=" * 70)
    print("WCAG 2.2 COLOR CONTRAST RATIO AUDIT")
    print("=" * 70)
    
    for label, fg_key, bg_key, min_ratio in TEST_PAIRS:
        fg_hex = TOKENS[fg_key]
        bg_hex = TOKENS[bg_key]
        ratio = contrast_ratio(fg_hex, bg_hex)
        passed = ratio >= min_ratio
        status = "PASS" if passed else "FAIL"
        if not passed:
            all_passed = False
        print(f"[{status}] {label:42} | {fg_hex} on {bg_hex} | Ratio: {ratio:5.2f}:1 (Req: {min_ratio}:1)")
        
    print("=" * 70)
    if all_passed:
        print("ALL CONTRAST PAIRS MEET OR EXCEED WCAG 2.2 AA REQUIREMENTS!")
    else:
        print("SOME CONTRAST PAIRS FAILED WCAG 2.2 AA REQUIREMENTS!")
        sys.exit(1)

if __name__ == '__main__':
    run_tests()
