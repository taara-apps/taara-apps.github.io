#!/usr/bin/env python3
"""WCAG contrast ratio of two colours.

Usage: python3 contrast.py FOREGROUND BACKGROUND [ALPHA]
Colours are #rrggbb. ALPHA (0 to 1) blends the foreground over the background first.
Example: python3 contrast.py '#66727f' '#ffffff'
"""
import sys


def rgb(h):
    h = h.lstrip('#')
    if len(h) == 3:
        h = ''.join(c * 2 for c in h)
    return [int(h[i:i + 2], 16) for i in (0, 2, 4)]


def lum(c):
    def ch(v):
        v /= 255
        return v / 12.92 if v <= 0.03928 else ((v + 0.055) / 1.055) ** 2.4
    r, g, b = (ch(v) for v in c)
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def main():
    if len(sys.argv) < 3:
        print(__doc__)
        sys.exit(1)
    fg, bg = rgb(sys.argv[1]), rgb(sys.argv[2])
    a = float(sys.argv[3]) if len(sys.argv) > 3 else 1.0
    fg = [round(f * a + b * (1 - a)) for f, b in zip(fg, bg)]
    l1, l2 = sorted((lum(fg), lum(bg)), reverse=True)
    r = (l1 + 0.05) / (l2 + 0.05)
    verdict = 'passes text (4.5:1)' if r >= 4.5 else 'passes large text, icons, focus (3:1)' if r >= 3 else 'FAILS 3:1'
    print(f'{r:.2f}:1  {verdict}')


if __name__ == '__main__':
    main()
