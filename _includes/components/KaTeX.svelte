<script lang="ts">
  import { onMount } from "svelte";
  import katex from "katex";

  export let displayMode: boolean = false;
  export let formula: string = "";

  let container: HTMLElement;
  let error: string | null = null;

  onMount(() => {
    try {
      if (formula) {
        katex.render(formula, container, {
          displayMode,
          throwOnError: true,
          trust: false,
        });
      }
    } catch (e: any) {
      error = e.message;
    }
  });
</script>

{#if error}
  <div class="katex-error">
    <code>{error}</code>
  </div>
{:else}
  <span bind:this={container} class="katex-wrapper" class:block={displayMode}></span>
{/if}

<style>
  .katex-wrapper {
    display: inline-block;
  }

  .katex-wrapper.block {
    display: block;
    margin-block: var(--space-s);
    overflow-x: auto;
  }

  .katex-error {
    display: inline-block;
    padding: var(--space-xs) var(--space-s);
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius-sm);
    font-size: var(--text-sm);
    color: var(--text-muted);
  }

  :global(.katex) {
    font-size: 1.1em;
  }

  :global(.katex-display) {
    margin: var(--space-m) 0;
    overflow-x: auto;
    overflow-y: hidden;
  }
</style>
