<script>
  import { onMount } from 'svelte';
  
  export let data = {};
  const { profile = {} } = data;

  let canvas;
  let ctx;
  let blobs = [];
  let mouse = { x: 0, y: 0 };
  
  onMount(() => {
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });
    resize();
    
    ctx = canvas.getContext('2d');
    
    const colors = [
      'var(--chroma-blue)',
      'var(--chroma-pink)',
      'var(--chroma-green)',
      'var(--chroma-orange)'
    ];

    // Create "Liquid Blobs"
    for (let i = 0; i < 6; i++) {
      blobs.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        targetX: Math.random() * canvas.width,
        targetY: Math.random() * canvas.height,
        size: Math.random() * 200 + 150,
        color: colors[i % colors.length],
        vx: 0,
        vy: 0
      });
    }
    
    let frame;
    const loop = () => {
      ctx.fillStyle = 'var(--bg)';
      ctx.globalAlpha = 0.1;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.globalAlpha = 1.0;
      
      blobs.forEach(b => {
        let dx = (mouse.x || b.targetX) - b.x;
        let dy = (mouse.y || b.targetY) - b.y;
        
        b.vx += dx * 0.0001;
        b.vy += dy * 0.0001;
        b.vx *= 0.98;
        b.vy *= 0.98;
        
        b.x += b.vx;
        b.y += b.vy;
        
        let grad = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.size);
        grad.addColorStop(0, b.color);
        grad.addColorStop(1, 'transparent');
        
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.size, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.globalCompositeOperation = 'screen';
        ctx.fill();
        ctx.globalCompositeOperation = 'source-over';
      });
      
      frame = requestAnimationFrame(loop);
    };
    
    loop();
    
    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(frame);
    };
  });
</script>

<canvas bind:this={canvas} class="liquid-playground"></canvas>

{#if profile.name}
<div class="hero-overlay container stack stack-m">
  <div class="hero-content">
    <div class="stack stack-xs">
      <h1 class="hero-name">{profile.name}</h1>
      {#if profile.taglines && profile.taglines.length > 0}
        <p class="hero-tagline">{profile.taglines[0].text}</p>
      {/if}
    </div>
    {#if profile.shortBio}
      <p class="hero-bio">{profile.shortBio}</p>
    {/if}
  </div>
</div>
{/if}

<style>
  .liquid-playground {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: -2;
    pointer-events: none;
    filter: blur(40px) contrast(1.2);
    opacity: 0.4;
  }

  .hero-overlay {
    position: relative;
    z-index: 10;
    padding-block: var(--gap-y);
    pointer-events: none;
    display: none; /* Hidden by default, shown when svelte-hero is intended to override */
  }

  :global(#svelte-hero) .hero-overlay {
    display: block;
  }

  .hero-name {
    color: var(--accent);
    text-shadow: 0 0 40px var(--accent-glow);
  }

  .hero-content {
    max-width: var(--measure);
  }

  .hero-bio {
    font-size: var(--text-base);
    line-height: 1.618;
    color: var(--text-secondary);
  }
</style>
