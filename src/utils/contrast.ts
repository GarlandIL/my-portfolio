import type { WcagGrade } from '../types/portfolio';

/**
 * Computes W3C WCAG 2.1 relative luminance for a 6-digit hex color.
 */
export function hexToLuminance(hex: string): number {
  const clean = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((offset) => {
    const channel = parseInt(clean.slice(offset, offset + 2), 16) / 255;
    return channel <= 0.03928
      ? channel / 12.92
      : Math.pow((channel + 0.055) / 1.055, 2.4);
  });

  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * Returns the WCAG 2.1 contrast ratio between foreground and background hex colors.
 */
export function getContrastRatio(fgHex: string, bgHex: string): number {
  const l1 = hexToLuminance(fgHex);
  const l2 = hexToLuminance(bgHex);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export function getWcagGrade(ratio: number): WcagGrade {
  if (ratio >= 7) return 'AAA';
  if (ratio >= 4.5) return 'AA';
  return 'AA Large';
}
