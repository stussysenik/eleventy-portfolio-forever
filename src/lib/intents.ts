import type { ConstraintIntent } from "$lib/proto";
import type { LayoutConfig } from "$lib/schema";

const GOLDEN = 1.618034;
const PERFECT_FOURTH = 1.333;

function gapMultiplier(gap: string): number {
  return gap === "perfect-fourth" ? PERFECT_FOURTH : GOLDEN;
}

/**
 * Derives ConstraintIntent[] from a page's layoutConfig frontmatter.
 * Each intent maps to a layout region: measure, column, grid cell, etc.
 */
export function layoutConfigToIntents(
  config: LayoutConfig,
  viewportWidth: number,
  viewportHeight: number,
): ConstraintIntent[] {
  const mode = config?.mode ?? "editorial";
  const columns = config?.columns ?? 13;
  const align = config?.align ?? "start";
  const gapMult = gapMultiplier(config?.gap ?? "golden");

  const baseUnit = viewportWidth / (columns * gapMult);
  const gutter = baseUnit * (gapMult - 1);

  const intents: ConstraintIntent[] = [];

  // Always emit a root viewport constraint
  intents.push({
    id: "viewport",
    type: "viewport",
    minWidth: viewportWidth,
    maxWidth: viewportWidth,
    aspectRatio: viewportWidth / viewportHeight,
    priority: 10,
    group: "root",
    constraints: [],
    textMetrics: null,
  });

  if (mode === "editorial") {
    // Measure: content column width derived from golden ratio
    const measure = baseUnit * GOLDEN;
    intents.push({
      id: "measure",
      type: "measure",
      minWidth: measure * 0.8,
      maxWidth: measure * 1.2,
      aspectRatio: 0,
      priority: 9,
      group: "content",
      constraints: [`|viewport[width]| / ${gapMult.toFixed(4)}`],
      textMetrics: null,
    });

    // Sidebar
    intents.push({
      id: "sidebar",
      type: "rail",
      minWidth: 180,
      maxWidth: 280,
      aspectRatio: 0,
      priority: 8,
      group: "sidebar",
      constraints: [],
      textMetrics: null,
    });

    // Each column
    for (let i = 0; i < columns; i++) {
      intents.push({
        id: `col-${i}`,
        type: "column",
        minWidth: baseUnit * 0.5,
        maxWidth: baseUnit * 2,
        aspectRatio: 0,
        priority: 5,
        group: "grid",
        constraints: [
          `col-${i}[x] = ${align === "start" ? "sidebar[x] + sidebar[w]" : align === "center" ? "(viewport[w] - ${columns} * col[w]) / 2" : "viewport[w] - col[w]"} + ${i} * (col[w] + ${gutter.toFixed(2)})`,
        ],
        textMetrics: null,
      });
    }
  }

  if (mode === "grid") {
    const cellW = (viewportWidth - gutter * (columns - 1)) / columns;
    for (let row = 0; row < Math.ceil(viewportHeight / cellW); row++) {
      for (let col = 0; col < columns; col++) {
        intents.push({
          id: `cell-${row}-${col}`,
          type: "cell",
          minWidth: cellW * 0.5,
          maxWidth: cellW * 2,
          aspectRatio: 1,
          priority: 5,
          group: "grid",
          constraints: [],
          textMetrics: null,
        });
      }
    }
  }

  if (mode === "masonry") {
    // Variable-height columns with flow
    for (let i = 0; i < columns; i++) {
      intents.push({
        id: `masonry-col-${i}`,
        type: "masonry-column",
        minWidth: baseUnit * 0.6,
        maxWidth: baseUnit * 1.5,
        aspectRatio: 0,
        priority: 5,
        group: "masonry",
        constraints: [],
        textMetrics: null,
      });
    }
  }

  if (mode === "canvas") {
    // Free-form canvas accepts arbitrary positions
    intents.push({
      id: "canvas",
      type: "canvas",
      minWidth: viewportWidth,
      maxWidth: viewportWidth,
      aspectRatio: 1,
      priority: 1,
      group: "canvas",
      constraints: [],
      textMetrics: null,
    });
  }

  if (mode === "ledger") {
    // Tabular ledger with row and column constraints
    intents.push({
      id: "ledger",
      type: "ledger",
      minWidth: viewportWidth * 0.6,
      maxWidth: viewportWidth * 0.95,
      aspectRatio: 0,
      priority: 8,
      group: "ledger",
      constraints: [],
      textMetrics: null,
    });
  }

  if (mode === "paged") {
    // Fixed-page layout like a reader
    intents.push({
      id: "page",
      type: "page",
      minWidth: 600,
      maxWidth: 900,
      aspectRatio: 1 / Math.sqrt(2),
      priority: 8,
      group: "page",
      constraints: [],
      textMetrics: null,
    });
  }

  return intents;
}
