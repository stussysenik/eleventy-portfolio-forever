/**
 * ASCII Donut Math Engine
 * Ported from stussysenik/portfolio-forever (donut.ts)
 * Based on Andy Sloane's "donut.c" torus renderer
 */

const COLS = 80;
const ROWS = 24;
const CHARS = ".,-~:;=!*%#@";

export function createBuffers() {
  return {
    b: new Uint8Array(COLS * ROWS),
    z: new Float32Array(COLS * ROWS),
  };
}

export function computeFrame(
  buffers: { b: Uint8Array; z: Float32Array },
  a: number,
  b_angle: number,
): string {
  const { b, z } = buffers;
  b.fill(32); // space char
  z.fill(0);

  const cosA = Math.cos(a);
  const sinA = Math.sin(a);
  const cosB = Math.cos(b_angle);
  const sinB = Math.sin(b_angle);

  for (let j = 0; j < Math.PI * 2; j += 0.07) {
    const ct = Math.cos(j);
    const st = Math.sin(j);

    for (let i = 0; i < Math.PI * 2; i += 0.02) {
      const sp = Math.sin(i);
      const cp = Math.cos(i);
      const h = ct + 2;
      const d = 1 / (sp * h * sinA + st * cosA + 5);
      const t = sp * h * cosA - st * sinA;
      const x = Math.floor(40 + 30 * d * (cp * h * cosB - t * sinB));
      const y = Math.floor(12 + 15 * d * (cp * h * sinB + t * cosB));
      const o = x + COLS * y;
      const n = Math.floor(
        8 *
          ((st * sinA - sp * ct * cosA) * cosB -
            sp * ct * sinA -
            st * cosA -
            cp * ct * sinB),
      );

      if (y < ROWS && y >= 0 && x >= 0 && x < COLS && d > z[o]) {
        z[o] = d;
        b[o] = CHARS.charCodeAt(n > 0 ? n : 0);
      }
    }
  }

  const lines: string[] = [];
  for (let i = 0; i < ROWS; i++) {
    const start = i * COLS;
    lines.push(String.fromCharCode(...b.slice(start, start + COLS)));
  }
  return lines.join("\n");
}
