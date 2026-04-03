/**
 * Interpolates between two hex colors based on a normalized value (0–1).
 */
export function interpolateColor(hex1: string, hex2: string, t: number): string {
  const r1 = parseInt(hex1.slice(1, 3), 16);
  const g1 = parseInt(hex1.slice(3, 5), 16);
  const b1 = parseInt(hex1.slice(5, 7), 16);
  const r2 = parseInt(hex2.slice(1, 3), 16);
  const g2 = parseInt(hex2.slice(3, 5), 16);
  const b2 = parseInt(hex2.slice(5, 7), 16);
  const r = Math.round(r1 + (r2 - r1) * t);
  const g = Math.round(g1 + (g2 - g1) * t);
  const b = Math.round(b1 + (b2 - b1) * t);
  return `rgb(${r},${g},${b})`;
}

/**
 * Normalizes a value within a min–max range to 0–1.
 */
export function normalize(value: number, min: number, max: number): number {
  if (max === min) return 0;
  return (value - min) / (max - min);
}

/**
 * Returns a color for a value using a 3-stop gradient (low → mid → high).
 */
export function getColor(value: number, min: number, max: number, low: string, mid: string, high: string): string {
  const t = normalize(value, min, max);
  if (t < 0.5) return interpolateColor(low, mid, t * 2);
  return interpolateColor(mid, high, (t - 0.5) * 2);
}