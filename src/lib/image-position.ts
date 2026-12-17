// Focus for the wide photo crops (cards, Compare, Breed Finder, share image).
//
// Keywords match CSS object-position and Sharp's cover gravity.
// A two-value percentage, such as "50% 20%", is a CSS object-position.
// Sharp cannot take that string, so the image service turns it into a crop.

import { IMAGE_POSITIONS } from "./options";

const PERCENT_PAIR = /^(\d{1,3}(?:\.\d+)?)%\s+(\d{1,3}(?:\.\d+)?)%$/;

export function parsePercentPosition(value: string): { x: number; y: number } | null {
  const match = value.trim().match(PERCENT_PAIR);
  if (!match) return null;
  const x = Number(match[1]);
  const y = Number(match[2]);
  if (x > 100 || y > 100) return null;
  return { x: x / 100, y: y / 100 };
}

export function isImagePosition(value: string): boolean {
  return (IMAGE_POSITIONS as readonly string[]).includes(value) || parsePercentPosition(value) !== null;
}

// Source rectangle for object-fit: cover at an object-position percentage.
// x and y are 0–1, matching CSS: 0 is the start edge, 1 is the end edge.
export function coverWindow(
  srcWidth: number,
  srcHeight: number,
  targetWidth: number,
  targetHeight: number,
  x: number,
  y: number,
): { left: number; top: number; width: number; height: number } {
  const targetRatio = targetWidth / targetHeight;
  const srcRatio = srcWidth / srcHeight;
  let width: number;
  let height: number;
  if (srcRatio > targetRatio) {
    height = srcHeight;
    width = Math.min(srcWidth, Math.max(1, Math.round(srcHeight * targetRatio)));
  } else {
    width = srcWidth;
    height = Math.min(srcHeight, Math.max(1, Math.round(srcWidth / targetRatio)));
  }
  const left = Math.min(srcWidth - width, Math.max(0, Math.round((srcWidth - width) * x)));
  const top = Math.min(srcHeight - height, Math.max(0, Math.round((srcHeight - height) * y)));
  return { left, top, width, height };
}
