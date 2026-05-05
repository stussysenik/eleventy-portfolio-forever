<script>
  let { siteActor } = $props();

  let entries = $derived(siteActor?.getSnapshot()?.context?.layoutData?.entries ?? []);
  let vw = $derived(siteActor?.getSnapshot()?.context?.layoutData?.viewportWidth ?? 0);
  let vh = $derived(siteActor?.getSnapshot()?.context?.layoutData?.viewportHeight ?? 0);
  let wasmReady = $derived(siteActor?.getSnapshot()?.context?.wasmReady ?? false);
  let intents = $derived(siteActor?.getSnapshot()?.context?.layoutIntents ?? []);

  // Request layout on mount and when intents change
  $effect(() => {
    if (!wasmReady) return;
    if (intents.length > 0) {
      siteActor.send({ type: "LAYOUT_REQUESTED", intents });
    }
  });
</script>

{#if entries.length > 0 && wasmReady}
  <div class="layout-renderer" style="position:fixed; inset:0; pointer-events:none; z-index:1000;">
    {#each entries as entry}
      <div
        style="position:absolute;
          transform: translate3d({entry.x}px, {entry.y}px, {entry.z}px);
          width: {entry.w}px;
          height: {entry.h}px;
          border: 1px dashed var(--accent);
          opacity: 0.15;
          font-size: 9px;
          font-family: var(--font-mono);
          color: var(--accent);
          padding: 2px;
          overflow: hidden;"
      >
        {entry.id}
      </div>
    {/each}
  </div>
{/if}

{#if !wasmReady && intents.length > 0}
  <div class="layout-fallback" style="display:none;">Wasm layout engine loading...</div>
{/if}
