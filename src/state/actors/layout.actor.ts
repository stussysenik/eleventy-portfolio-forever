import { fromPromise } from "xstate";
import { encodeConstraintBatch, decodeGeometryMap } from "$lib/proto";
import type { ConstraintIntent, GeometryMapOutput } from "$lib/proto";

interface LayoutRequest {
  intents: ConstraintIntent[];
  viewportWidth: number;
  viewportHeight: number;
}

interface WasmEngine {
  new (w: number, h: number): WasmEngine;
  update_viewport(w: number, h: number): void;
  compute_layout(bytes: Uint8Array): Uint8Array;
}

let engine: WasmEngine | null = null;
let wasmInit: (() => Promise<void>) | null = null;

async function getEngine(): Promise<WasmEngine> {
  if (engine) return engine;

  if (!wasmInit) {
    try {
      const mod = await import("/assets/layout_engine.js");
      wasmInit = mod.default;
      await wasmInit!();
      const { LayoutEngine } = mod as any;
      engine = new LayoutEngine(window.innerWidth, window.innerHeight);
    } catch (e) {
      throw new Error(`Wasm init failed: ${e}`);
    }
  }

  return engine!;
}

export const layoutActor = fromPromise<GeometryMapOutput, LayoutRequest>(
  async ({ input }) => {
    const engine = await getEngine();
    engine.update_viewport(input.viewportWidth, input.viewportHeight);

    const encoded = encodeConstraintBatch(
      input.intents,
      input.viewportWidth,
      input.viewportHeight,
    );

    const resultBytes = engine.compute_layout(encoded);
    return decodeGeometryMap(resultBytes);
  },
);
