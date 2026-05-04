import { mount } from 'svelte';
import { createActor } from 'xstate';
import { siteMachine } from '$state/site.machine';
import { browser } from '$lib/shims';
import Hero from '@components/Hero.svelte';
import Works from '@components/Works.svelte';
import BottomToolbar from '@components/BottomToolbar.svelte';
import AsciiDonut from '@components/AsciiDonut.svelte';
import WorksLedger from '@components/WorksLedger.svelte';

// Initialize XState site machine
const siteActor = createActor(siteMachine);
siteActor.start();

const supersetData = window.__SUPERSET_DATA__ || {};

// Hydrate XState
siteActor.send({ type: 'HYDRATED' });

if (browser) {
  window.addEventListener('resize', () => {
    siteActor.send({
      type: 'RESIZE',
      width: window.innerWidth,
      height: window.innerHeight,
    });
  });
}

// Mount Hero if placeholder exists
const heroTarget = document.getElementById('svelte-hero');
if (heroTarget) {
  mount(Hero, {
    target: heroTarget,
    props: { data: supersetData },
  });
}

// Mount Works (playground grid) if placeholder exists
const worksTarget = document.getElementById('svelte-works');
if (worksTarget) {
  mount(Works, {
    target: worksTarget,
    props: { works: supersetData.works || [] },
  });
}

// Mount BottomToolbar
const toolbarTarget = document.getElementById('svelte-toolbar');
if (toolbarTarget) {
  mount(BottomToolbar, {
    target: toolbarTarget,
    props: {},
  });
}

// Mount AsciiDonut if placeholder exists
const donutTarget = document.getElementById('svelte-donut');
if (donutTarget) {
  mount(AsciiDonut, {
    target: donutTarget,
    props: {},
  });
}

// Mount WorksLedger (colored table) if placeholder exists
const worksLedgerTarget = document.getElementById('svelte-works-ledger');
if (worksLedgerTarget) {
  mount(WorksLedger, {
    target: worksLedgerTarget,
    props: {
      works: supersetData.works || [],
    },
  });
}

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
