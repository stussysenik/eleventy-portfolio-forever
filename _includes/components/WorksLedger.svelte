<script lang="ts">
  export let works: any[] = [];

  const colorMap: Record<string, string> = {
    orange: "#F97242",
    cloud: "#EBEBEB",
    ocean: "#BAF1F9",
    gold: "#DAB230",
    pink: "#FFC0CB",
    "electric-green": "#39FF14",
    green: "#4CAF50",
    yellow: "#FFEB3B",
    red: "#F44336",
  };

  function getColor(item: any): string {
    return (item.featured && colorMap[item.featured]) || "var(--border)";
  }

  function formatDate(item: any): string {
    const y = item.year || "";
    const m = item.month ? `.${String(item.month).padStart(2, "0")}` : "";
    return `${y}${m}`;
  }
</script>

<div class="works-ledger">
  <div class="ledger-header">
    <span class="ledger-col date">Date</span>
    <span class="ledger-col title">Project</span>
    <span class="ledger-col category">Category</span>
    <span class="ledger-col links">Links</span>
  </div>

  {#each works as work}
    <div
      class="ledger-row"
      style="--row-accent: {getColor(work)}"
    >
      <span class="ledger-col date mono">{formatDate(work)}</span>
      <span class="ledger-col title">
        <a
          href={work.links?.[0]?.url || "#"}
          target="_blank"
          rel="noopener noreferrer"
          class="ledger-link"
        >
          {work.title}
        </a>
      </span>
      <span class="ledger-col category">
        {#if work.category}
          <span class="ledger-badge">{work.category}</span>
        {/if}
      </span>
      <span class="ledger-col links">
        {#if work.tools}
          <span class="ledger-tools">
            {work.tools?.slice(0, 3).join(", ")}
          </span>
        {/if}
      </span>
    </div>
  {/each}
</div>

<style>
  .works-ledger {
    width: 100%;
    overflow-x: auto;
    border: 1px solid var(--border);
    border-radius: var(--radius-md);
  }

  .ledger-header {
    display: grid;
    grid-template-columns: 8ch 1fr 12ch auto;
    gap: var(--space-s);
    padding: var(--space-s) var(--space-m);
    border-bottom: 1px solid var(--border);
    background: var(--surface);
    font-size: var(--text-xs);
    font-weight: var(--weight-semibold);
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 0.08em;
  }

  .ledger-row {
    display: grid;
    grid-template-columns: 8ch 1fr 12ch auto;
    gap: var(--space-s);
    padding: var(--space-s) var(--space-m);
    border-bottom: 1px solid var(--border);
    align-items: center;
    transition: background-color var(--transition-fast);
    border-left: 3px solid var(--row-accent, transparent);
  }

  .ledger-row:last-child {
    border-bottom: none;
  }

  .ledger-row:hover {
    background: var(--surface-raised);
  }

  .ledger-col {
    font-size: var(--text-sm);
    color: var(--text);
  }

  .ledger-col.mono {
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    color: var(--text-muted);
    font-variant-numeric: tabular-nums;
  }

  .ledger-col.date {
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    color: var(--text-muted);
    font-variant-numeric: tabular-nums;
  }

  .ledger-link {
    color: var(--text);
    text-decoration: none;
    font-weight: var(--weight-medium);
    border-bottom: 1px solid transparent;
    transition: border-color var(--transition-fast);
  }

  .ledger-link:hover {
    border-bottom-color: var(--accent);
    color: var(--accent);
  }

  .ledger-badge {
    display: inline-block;
    font-family: var(--font-mono);
    font-size: 10px;
    padding: 2px 6px;
    background: var(--surface-raised);
    border: 1px solid var(--border);
    border-radius: var(--radius-sm);
    color: var(--text-secondary);
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .ledger-tools {
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
  }
</style>
