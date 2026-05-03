import { mount } from 'svelte';
import Hero from '@components/Hero.svelte';
import Works from '@components/Works.svelte';

// Mount Hero if placeholder exists
const heroTarget = document.getElementById('svelte-hero');
const supersetData = window.__SUPERSET_DATA__ || {};

if (heroTarget) {
  mount(Hero, {
    target: heroTarget,
    props: { data: supersetData }
  });
}

// Mount Works if placeholder exists
const worksTarget = document.getElementById('svelte-works');
if (worksTarget) {
  mount(Works, {
    target: worksTarget,
    props: { works: supersetData.works || [] }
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
    // Smooth trailing
    cursorX += (mouseX - cursorX) * 0.15;
    cursorY += (mouseY - cursorY) * 0.15;
    
    cursor.style.transform = `translate(${cursorX - 10}px, ${cursorY - 10}px)`;
    
    requestAnimationFrame(animate);
  };
  animate();

  // Scale on interactive elements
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
