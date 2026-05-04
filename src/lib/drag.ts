/**
 * Svelte Drag Action — make any element draggable via pointer events
 * Ported from stussysenik/portfolio-forever (drag.ts)
 */

interface DragState {
  dragging: boolean;
  startX: number;
  startY: number;
  posX: number;
  posY: number;
  startMouseX: number;
  startMouseY: number;
}

export function makeDraggable(node: HTMLElement) {
  const state: DragState = {
    dragging: false,
    startX: 0,
    startY: 0,
    posX: 0,
    posY: 0,
    startMouseX: 0,
    startMouseY: 0,
  };

  function handlePointerDown(e: PointerEvent) {
    state.dragging = true;
    state.startMouseX = e.clientX;
    state.startMouseY = e.clientY;
    state.startX = state.posX;
    state.startY = state.posY;
    node.setPointerCapture(e.pointerId);
    node.style.cursor = "grabbing";
    node.style.zIndex = "100";
    node.style.userSelect = "none";
    node.style.touchAction = "none";
  }

  function handlePointerMove(e: PointerEvent) {
    if (!state.dragging) return;
    const dx = e.clientX - state.startMouseX;
    const dy = e.clientY - state.startMouseY;
    state.posX = state.startX + dx;
    state.posY = state.startY + dy;
    node.style.transform = `translate(${state.posX}px, ${state.posY}px)`;
  }

  function handlePointerUp(e: PointerEvent) {
    if (!state.dragging) return;
    state.dragging = false;
    node.releasePointerCapture(e.pointerId);
    node.style.cursor = "grab";
    node.style.zIndex = "50";
    node.style.userSelect = "";
    node.style.touchAction = "";
  }

  node.style.cursor = "grab";
  node.style.touchAction = "none";

  node.addEventListener("pointerdown", handlePointerDown);
  node.addEventListener("pointermove", handlePointerMove);
  node.addEventListener("pointerup", handlePointerUp);
  node.addEventListener("pointercancel", handlePointerUp);

  return {
    destroy() {
      node.removeEventListener("pointerdown", handlePointerDown);
      node.removeEventListener("pointermove", handlePointerMove);
      node.removeEventListener("pointerup", handlePointerUp);
      node.removeEventListener("pointercancel", handlePointerUp);
    },
  };
}
