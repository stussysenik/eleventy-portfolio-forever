import { mount } from 'svelte';
import { createActor } from 'xstate';
import { siteMachine } from '$state/site.machine';
import { layoutActor } from '$state/actors/layout.actor';
import { browser } from '$lib/shims';
import { layoutConfigToIntents } from '$lib/intents';
import Hero from '@components/Hero.svelte';
import Works from '@components/Works.svelte';
import BottomToolbar from '@components/BottomToolbar.svelte';
import AsciiDonut from '@components/AsciiDonut.svelte';
import WorksLedger from '@components/WorksLedger.svelte';
import LayoutRenderer from '@components/LayoutRenderer.svelte';

// Initialize XState site machine with layout actor
const siteActor = createActor(siteMachine, {
  actors: { layoutActor },
});
siteActor.start();

const supersetData = window.__SUPERSET_DATA__ || {};

// Hydrate XState
siteActor.send({ type: 'HYDRATED' });

// Derive layout intents from page frontmatter and feed to solver
function requestLayoutSolve() {
  const layoutConfig = window.__LAYOUT_CONFIG__;
  if (!layoutConfig) return;

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const intents = layoutConfigToIntents(layoutConfig, vw, vh);

  if (intents.length > 0) {
    siteActor.send({ type: 'LAYOUT_REQUESTED', intents });
  }
}

// Initial solve after Wasm is ready
const wasmReadyInterval = setInterval(() => {
  if (siteActor.getSnapshot().context.wasmReady) {
    clearInterval(wasmReadyInterval);
    requestLayoutSolve();
  }
}, 100);

// Timeout fallback: if Wasm never loads, still try after 3s (CSS fallback active)
setTimeout(() => {
  clearInterval(wasmReadyInterval);
  if (window.__LAYOUT_CONFIG__) {
    requestLayoutSolve();
  }
}, 3000);

if (browser) {
  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      siteActor.send({
        type: 'RESIZE',
        width: window.innerWidth,
        height: window.innerHeight,
      });
      requestLayoutSolve();
    }, 200);
  });
}

// Initialize Wasm engine
async function initWasm() {
  try {
    const mod = await import('/assets/layout_engine.js');
    await mod.default();
    siteActor.send({ type: 'WASM_READY' });
    console.log('[wasm] Layout engine ready');
  } catch (e) {
    // Wasm not available — CSS fallback active
  }
}
initWasm();

function mountHero(target) {
  mount(Hero, { target, props: { data: supersetData } });
}

function mountWorks(target) {
  mount(Works, { target, props: { works: supersetData.works || [] } });
}

function mountToolbar(target) {
  mount(BottomToolbar, { target, props: {} });
}

function mountDonut(target) {
  mount(AsciiDonut, { target, props: {} });
}

function mountWorksLedger(target) {
  mount(WorksLedger, { target, props: { works: supersetData.works || [] } });
}

function mountLayoutRenderer(target) {
  mount(LayoutRenderer, { target, props: { siteActor } });
}

// Component mounters keyed by element ID
const mounters = {
  'svelte-hero': mountHero,
  'svelte-works': mountWorks,
  'svelte-toolbar': mountToolbar,
  'svelte-donut': mountDonut,
  'svelte-works-ledger': mountWorksLedger,
  'svelte-layout-renderer': mountLayoutRenderer,
};

// Mount all currently-available components
for (const [id, mounter] of Object.entries(mounters)) {
  const target = document.getElementById(id);
  if (target) {
    mounter(target);
    target.dataset.svelteMounted = 'true';
  }
}

// Watch for <is-land> lazy hydration inserting mount points
const observer = new MutationObserver((mutations) => {
  for (const mutation of mutations) {
    for (const node of mutation.addedNodes) {
      if (node.nodeType !== Node.ELEMENT_NODE) continue;
      const id = node.id || (node.firstElementChild && node.firstElementChild.id);
      const matchId = node.id;
      if (matchId && mounters[matchId] && !node.dataset.svelteMounted) {
        mounters[matchId](node);
        node.dataset.svelteMounted = 'true';
      }
      if (node.querySelectorAll) {
        for (const [id, mounter] of Object.entries(mounters)) {
          const inner = node.querySelector(`#${id}`);
          if (inner && !inner.dataset.svelteMounted) {
            mounter(inner);
            inner.dataset.svelteMounted = 'true';
          }
        }
      }
    }
  }
});
observer.observe(document.body, { childList: true, subtree: true });

// Custom Cursor Logic with trailing physics
const cursor = document.querySelector('.custom-cursor');
let mouseX = 0;
let mouseY = 0;
let cursorX = 0;
let cursorY = 0;

if (cursor) {
  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  const animate = () => {
    cursorX += (mouseX - cursorX) * 0.15;
    cursorY += (mouseY - cursorY) * 0.15;
    cursor.style.transform = `translate(${cursorX - 10}px, ${cursorY - 10}px)`;
    requestAnimationFrame(animate);
  };
  animate();

  const interactives = 'a, button, select, .p-card';
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(interactives)) {
      cursor.style.width = '60px';
      cursor.style.height = '60px';
      cursor.style.backgroundColor = 'var(--accent)';
      cursor.style.opacity = '0.3';
    }
  });

  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(interactives)) {
      cursor.style.width = '20px';
      cursor.style.height = '20px';
      cursor.style.backgroundColor = 'var(--accent)';
      cursor.style.opacity = '1';
    }
  });
}
