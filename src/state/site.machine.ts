import { createMachine, assign, fromPromise } from "xstate";
import type { ConstraintIntent, GeometryMapOutput } from "$lib/proto";
import { encodeConstraintBatch, decodeGeometryMap } from "$lib/proto";

export interface SiteContext {
  theme: "light" | "dark";
  font: string;
  viewportWidth: number;
  viewportHeight: number;
  wasmReady: boolean;
  layoutData: GeometryMapOutput | null;
  layoutIntents: ConstraintIntent[];
}

export type SiteEvent =
  | { type: "HYDRATED" }
  | { type: "RESIZE"; width: number; height: number }
  | { type: "TOGGLE_THEME" }
  | { type: "SET_FONT"; font: string }
  | { type: "WASM_READY" }
  | { type: "LAYOUT_REQUESTED"; intents: ConstraintIntent[] }
  | { type: "LAYOUT_COMPLETE"; data: GeometryMapOutput };

export const siteMachine = createMachine({
  id: "site",
  initial: "boot",
  context: {
    theme: "light",
    font: "inter",
    viewportWidth: 0,
    viewportHeight: 0,
    wasmReady: false,
    layoutData: null,
    layoutIntents: [],
  } satisfies SiteContext,
  states: {
    boot: {
      entry: assign({
        viewportWidth: () =>
          typeof window !== "undefined" ? window.innerWidth : 1440,
        viewportHeight: () =>
          typeof window !== "undefined" ? window.innerHeight : 900,
      }),
      on: {
        HYDRATED: {
          target: "idle",
          actions: assign({
            theme: () => {
              if (typeof window === "undefined") return "light";
              const root = document.documentElement;
              return root.getAttribute("data-theme") === "dark"
                ? "dark"
                : "light";
            },
            font: () => {
              if (typeof window === "undefined") return "inter";
              const root = document.documentElement;
              return root.getAttribute("data-font") || "inter";
            },
          }),
        },
      },
    },
    idle: {
      on: {
        RESIZE: {
          actions: assign({
            viewportWidth: ({ event }) => event.width,
            viewportHeight: ({ event }) => event.height,
          }),
        },
        TOGGLE_THEME: {
          actions: assign({
            theme: ({ context }) =>
              context.theme === "light" ? "dark" : "light",
          }),
        },
        SET_FONT: {
          actions: assign({ font: ({ event }) => event.font }),
        },
        WASM_READY: {
          actions: assign({ wasmReady: true }),
        },
        LAYOUT_REQUESTED: {
          target: "solving",
          actions: assign({
            layoutIntents: ({ event }) => event.intents,
          }),
        },
      },
    },
    solving: {
      invoke: {
        src: "layoutActor",
        input: ({ context }) => ({
          intents: context.layoutIntents,
          viewportWidth: context.viewportWidth,
          viewportHeight: context.viewportHeight,
        }),
        onDone: {
          target: "idle",
          actions: assign({
            layoutData: ({ event }) => event.output,
          }),
        },
        onError: {
          target: "idle",
          actions: () => {
            console.warn("Layout solve failed, using CSS fallback");
          },
        },
      },
    },
  },
  types: {} as {
    context: SiteContext;
    events: SiteEvent;
  },
});
