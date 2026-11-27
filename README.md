# Eleventy Portfolio Forever

The fourth portfolio rewrite: Markdown and one CSS file, with Svelte islands only where computation demands them.

**Reviewed 2026-11-27** · 2026-04-24 → 2026-05-06 · 29 commits

- **What it is** — A static portfolio on Eleventy + Bun with browser-based Decap CMS editing.
- **Focus** — End the cycle of adding tools to a site whose content is Markdown.
- **Learning outcome** — Publish and edit a personal site with zero client JavaScript on content pages.
- **Innovation** — "If it can be HTML, it is HTML": Svelte islands are reserved for the WASM layout engine and XState widgets, while spacing and type derive from fluid `clamp()` tokens.
- **Build** — 12 days, 29 commits

## Screenshots / evidence

![Desktop layout](./desktop-layout.png)
Sidebar and main region at desktop width.

![Mobile layout](./mobile-works.png)
The same content at phone width.

## Run

```bash
bun install
bun run dev
bun run build
bun run serve
bun run check
```

## Details

- Dev server targets `http://localhost:3000` and fails fast if the port is busy; `PORT=4321 bun run dev` overrides it.
- Admin editing lives at `/admin` through Decap CMS, with no database and no runtime cost.
