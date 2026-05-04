<script lang="ts">
  import { onMount, onDestroy } from "svelte";
  import { createBuffers, computeFrame } from "../../src/lib/donut";
  import { makeDraggable } from "../../src/lib/drag";

  let preEl: HTMLPreElement;
  let frameId: number;
  let a = 1.0;
  let b_angle = 1.5;
  let buffers: ReturnType<typeof createBuffers>;

  onMount(() => {
    buffers = createBuffers();

    function render() {
      a += 0.04;
      b_angle += 0.02;
      if (preEl) {
        preEl.textContent = computeFrame(buffers, a, b_angle);
      }
      frameId = requestAnimationFrame(render);
    }

    render();

    return () => {
      cancelAnimationFrame(frameId);
    };
  });
</script>

<div class="donut-wrapper" use:makeDraggable>
  <div class="donut-container">
    <pre bind:this={preEl} class="donut-ascii">LOADING DONUT...</pre>
  </div>
</div>

<style>
  .donut-wrapper {
    position: relative;
    cursor: grab;
    z-index: 50;
    user-select: none;
    -webkit-user-select: none;
    touch-action: none;
  }

  .donut-wrapper:active {
    cursor: grabbing;
  }

  .donut-container {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 250px;
    overflow: hidden;
  }

  .donut-ascii {
    font-family: var(--font-mono);
    font-size: 8px;
    line-height: 8px;
    color: var(--accent);
    background: none;
    border: none;
    padding: 0;
    white-space: pre;
    text-align: center;
  }
</style>
