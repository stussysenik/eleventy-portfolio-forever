<script lang="ts">
  import { browser } from "$lib/shims";

  export let edition: string = "01";
  export let currentPath: string = "/";

  if (browser) {
    currentPath = window.location.pathname;
  }

  function toggleTheme() {
    const root = document.documentElement;
    const current = root.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (_) {}
  }

  function setFont(font: string) {
    const root = document.documentElement;
    root.setAttribute("data-font", font);
    try { localStorage.setItem("font", font); } catch (_) {}
  }
</script>

<div class="bottom-toolbar">
  <div class="toolbar-left">
    <span class="toolbar-item mono">Portfolio Forever — Stüssy Senik</span>
  </div>

  <div class="toolbar-right">
    <span class="toolbar-item mono">Edition {edition}</span>
    <span class="toolbar-divider">|</span>
    <span class="toolbar-item mono">{currentPath}</span>
    <span class="toolbar-divider">|</span>
    <button class="toolbar-item mono toolbar-btn" on:click={toggleTheme} aria-label="Toggle theme">
      ◐
    </button>
    <select
      class="toolbar-item mono toolbar-select"
      aria-label="Choose typeface"
      on:change={(e) => setFont(e.currentTarget.value)}
    >
      <option value="inter">Inter</option>
      <option value="rubik">Rubik</option>
      <option value="graffiti">Graffiti</option>
      <option value="verdana">Verdana</option>
      <option value="helvetica">Helvetica</option>
      <option value="arial">Arial</option>
    </select>
  </div>
</div>

<style>
  .bottom-toolbar {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 4px var(--space-m);
    background: var(--surface);
    border-top: 1px solid var(--border);
    z-index: 200;
    font-size: 10px;
    height: 24px;
    backdrop-filter: var(--glass-bg, blur(12px));
  }

  .toolbar-left, .toolbar-right {
    display: flex;
    align-items: center;
    gap: var(--space-xs);
  }

  .toolbar-item {
    color: var(--text-muted);
    letter-spacing: 0.05em;
  }

  .toolbar-item.mono {
    font-family: var(--font-mono);
  }

  .toolbar-divider {
    color: var(--border);
  }

  .toolbar-btn {
    background: none;
    border: none;
    cursor: pointer;
    padding: 0;
    color: var(--text-muted);
  }

  .toolbar-btn:hover {
    color: var(--text);
  }

  .toolbar-select {
    background: var(--surface);
    color: var(--text-muted);
    border: 1px solid var(--border);
    border-radius: var(--radius-sm);
    padding: 0 4px;
    cursor: pointer;
    font-size: 10px;
  }

  .toolbar-select:focus {
    outline: none;
    border-color: var(--accent);
  }
</style>
