/**
 * @chenglou/pretext wrapper — DOM-free text measurement
 * Measures paragraph dimensions without triggering layout reflow
 */

import {
  prepare,
  layout,
  prepareWithSegments,
  layoutWithLines,
  measureLineStats,
} from "@chenglou/pretext";

export interface TextMeasureResult {
  height: number;
  lineCount: number;
  maxLineWidth: number;
  lines?: { text: string; width: number }[];
}

export function measureText(
  text: string,
  font: string,
  maxWidth: number,
  lineHeight: number,
): TextMeasureResult {
  const prepared = prepare(text, font);
  const { height, lineCount } = layout(prepared, maxWidth, lineHeight);
  return { height, lineCount, maxLineWidth: 0 };
}

export function measureTextDetailed(
  text: string,
  font: string,
  maxWidth: number,
  lineHeight: number,
): TextMeasureResult {
  const prepared = prepareWithSegments(text, font);
  const stats = measureLineStats(prepared, maxWidth);
  const { height, lineCount, lines } = layoutWithLines(
    prepared,
    maxWidth,
    lineHeight,
  );
  return {
    height,
    lineCount,
    maxLineWidth: stats.maxLineWidth,
    lines: lines.map((l) => ({ text: l.text, width: l.width })),
  };
}

export interface TextDimensions {
  width: number;
  height: number;
}

export function measureTextBounds(
  text: string,
  font: string,
): TextDimensions {
  const prepared = prepareWithSegments(text, font);
  const stats = measureLineStats(prepared, Infinity);
  return {
    width: stats.maxLineWidth,
    height: stats.lineCount * 0, // requires lineHeight from CSS
  };
}

export function shrinkWrapText(text: string, font: string): number {
  const prepared = prepareWithSegments(text, font);
  const stats = measureLineStats(prepared, Infinity);
  return stats.maxLineWidth;
}
