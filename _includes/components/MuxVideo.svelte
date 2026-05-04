<script lang="ts">
  import { onMount } from "svelte";
  import { getPlayerAttributes, buildPosterUrl } from "$lib/mux";
  import { viewportMediaStore } from "$lib/viewport-media";

  export let playbackId: string;
  export let title: string = "";
  export let autoplay: boolean = false;
  export let muted: boolean = false;
  export let loop: boolean = false;
  export let poster: string = "";
  export let accentColor: string = "var(--accent)";
  export let thumbnailTime: number = 0;

  let container: HTMLElement;
  let loaded = false;
  let player: HTMLElement;
  let unsub: (() => void) | undefined;

  const playerAttrs = getPlayerAttributes({
    playbackId,
    title,
    autoplay,
    muted,
    loop,
    poster: poster || buildPosterUrl(playbackId, thumbnailTime),
    accentColor,
    thumbnailTime,
  });

  onMount(async () => {
    await import("@mux/mux-player");
    loaded = true;
    await tick();

    if (container) {
      unsub = viewportMediaStore.register(container, playbackId, "video");
      const unsubscribe = viewportMediaStore.subscribe(() => {
        if (player && typeof (player as any).play === "function") {
          const isActive = viewportMediaStore.activeVideoId === playbackId;
          try {
            if (isActive) {
              (player as any).play();
            } else {
              (player as any).pause();
            }
          } catch (_) {}
        }
      });
      unsub = () => {
        unsub?.();
        unsubscribe();
      };
    }

    tick().then(() => {
      const muxPlayer = container?.querySelector("mux-player");
      if (muxPlayer) player = muxPlayer as HTMLElement;
    });
  });

  function tick() {
    return new Promise((resolve) => setTimeout(resolve, 0));
  }
</script>

<div class="mux-wrapper" bind:this={container}>
  {#if loaded}
    <mux-player
      stream-type="on-demand"
      playback-id={playbackId}
      metadata-video-title={title}
      accent-color={accentColor}
      autoplay={autoplay ? "any" : undefined}
      muted={muted || undefined}
      loop={loop || undefined}
      poster={playerAttrs.poster || undefined}
      default-hidden-captions
    ></mux-player>
  {:else}
    <div class="mux-skeleton" style="aspect-ratio: 16/9;">
      <div class="mux-skeleton-shimmer"></div>
    </div>
  {/if}
</div>

<style>
  .mux-wrapper {
    position: relative;
    width: 100%;
    border-radius: var(--radius-md);
    overflow: hidden;
  }

  .mux-wrapper :global(mux-player) {
    width: 100%;
    aspect-ratio: 16/9;
    display: block;
  }

  .mux-skeleton {
    width: 100%;
    background: var(--surface);
    border-radius: var(--radius-md);
    overflow: hidden;
    border: 1px solid var(--border);
  }

  .mux-skeleton-shimmer {
    height: 100%;
    background: linear-gradient(
      90deg,
      transparent 0%,
      var(--surface-raised) 50%,
      transparent 100%
    );
    animation: shimmer 1.5s infinite;
  }

  @keyframes shimmer {
    0% { transform: translateX(-100%); }
    100% { transform: translateX(100%); }
  }
</style>
