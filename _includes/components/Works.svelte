<script>
  import { spring } from 'svelte/motion';
  
  export let works = [];
  
  let hoveredId = null;
  let mouseX = 0;
  let mouseY = 0;

  function handleMouseMove(e, work) {
    if (hoveredId !== work.title) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;
  }
</script>

<div class="playground-grid">
  {#each works as work}
    <div 
      class="p-card" 
      style="--p-color: {work.color || 'var(--accent)'}"
      on:mouseenter={() => hoveredId = work.title}
      on:mouseleave={() => hoveredId = null}
      on:mousemove={(e) => handleMouseMove(e, work)}
    >
      <div class="p-card-glow" style="left: {mouseX}px; top: {mouseY}px; opacity: {hoveredId === work.title ? 1 : 0}"></div>
      
      <div class="p-card-content">
        <div class="p-meta">
          <span class="p-year">{work.year}</span>
          <span class="p-cat">{work.category}</span>
        </div>
        
        <h3 class="p-title">{work.title}</h3>
        
        <p class="p-narration">{work.narration}</p>
        
        <div class="p-links">
          {#each (work.links || []) as link}
            <a href={link.url} class="p-link">
              <span>{link.label}</span>
              <svg viewBox="0 0 24 24" width="12" height="12"><path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" stroke-width="2" fill="none"/></svg>
            </a>
          {/each}
        </div>
      </div>
    </div>
  {/each}
</div>

<style>
  .playground-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(340px, 100%), 1fr));
    gap: var(--space-l);
  }

  .p-card {
    position: relative;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius-md);
    padding: var(--space-l);
    overflow: hidden;
    transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s ease;
    cursor: crosshair;
  }

  .p-card:hover {
    border-color: var(--p-color);
    transform: translateY(-8px) scale(1.02);
  }

  .p-card-glow {
    position: absolute;
    width: 300px;
    height: 300px;
    background: radial-gradient(circle, var(--p-color) 0%, transparent 70%);
    pointer-events: none;
    transform: translate(-50%, -50%);
    filter: blur(30px);
    mix-blend-mode: soft-light;
    transition: opacity 0.5s ease;
  }

  .p-card-content {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    height: 100%;
  }

  .p-meta {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: var(--space-m);
  }

  .p-year {
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
    letter-spacing: 0.1em;
  }

  .p-cat {
    font-family: var(--font-mono);
    font-size: 10px;
    text-transform: uppercase;
    color: var(--p-color);
    font-weight: 800;
  }

  .p-title {
    font-size: var(--text-xl);
    font-weight: 900;
    line-height: 1;
    margin-bottom: var(--space-s);
    text-transform: uppercase;
    letter-spacing: -0.04em;
  }

  .p-narration {
    font-size: var(--text-sm);
    color: var(--text-secondary);
    line-height: 1.6;
    margin-bottom: var(--space-xl);
    flex-grow: 1;
  }

  .p-links {
    display: flex;
    gap: var(--space-m);
  }

  .p-link {
    display: flex;
    align-items: center;
    gap: 4px;
    font-family: var(--font-mono);
    font-size: 10px;
    text-transform: uppercase;
    font-weight: 900;
    color: var(--text);
    text-decoration: none;
    border-bottom: 2px solid var(--p-color);
    padding-bottom: 2px;
  }

  .p-link:hover {
    background: var(--p-color);
    color: var(--bg);
  }
</style>
