<script lang="ts">
  import { onMount, onDestroy } from "svelte";
  import * as d3 from "d3-force";

  export let links: { source: string; target: string }[] = [];

  let canvas: HTMLCanvasElement;
  let ctx: CanvasRenderingContext2D;
  let animationId: number;

  const nodes: { id: string; x: number; y: number; vx: number; vy: number }[] = [];
  const nodeMap = new Map<string, typeof nodes[0]>();
  let simulation: d3.Simulation<any, any>;

  onMount(() => {
    ctx = canvas.getContext("2d")!;
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const nodeIds = new Set<string>();
    links.forEach((l) => {
      nodeIds.add(l.source);
      nodeIds.add(l.target);
    });

    nodeIds.forEach((id) => {
      const n = {
        id,
        x: rect.width / 2 + (Math.random() - 0.5) * 200,
        y: rect.height / 2 + (Math.random() - 0.5) * 200,
        vx: 0,
        vy: 0,
      };
      nodes.push(n);
      nodeMap.set(id, n);
    });

    simulation = d3
      .forceSimulation(nodes)
      .force(
        "link",
        d3.forceLink(
          links.map((l) => ({
            source: nodeMap.get(l.source) || l.source,
            target: nodeMap.get(l.target) || l.target,
          })),
        ).distance(60),
      )
      .force("charge", d3.forceManyBody().strength(-120))
      .force("center", d3.forceCenter(rect.width / 2, rect.height / 2))
      .force("collision", d3.forceCollide(20));

    function render() {
      ctx.clearRect(0, 0, rect.width, rect.height);

      // Links
      links.forEach((l) => {
        const s = nodeMap.get(l.source);
        const t = nodeMap.get(l.target);
        if (!s || !t) return;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(t.x, t.y);
        ctx.strokeStyle = "var(--border)";
        ctx.lineWidth = 1;
        ctx.globalAlpha = 0.4;
        ctx.stroke();
      });

      // Nodes
      ctx.globalAlpha = 1;
      nodes.forEach((n) => {
        ctx.beginPath();
        ctx.arc(n.x, n.y, 6, 0, Math.PI * 2);
        ctx.fillStyle = "var(--accent)";
        ctx.fill();

        ctx.font = "10px JetBrains Mono";
        ctx.fillStyle = "var(--text-secondary)";
        ctx.textAlign = "center";
        ctx.fillText(n.id, n.x, n.y - 10);
      });

      animationId = requestAnimationFrame(render);
    }

    simulation.on("tick", () => {
      // d3-force updates node positions automatically
    });

    render();

    const onResize = () => {
      const r = canvas.getBoundingClientRect();
      canvas.width = r.width * dpr;
      canvas.height = r.height * dpr;
      ctx.scale(dpr, dpr);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(animationId);
      simulation.stop();
      window.removeEventListener("resize", onResize);
    };
  });
</script>

<canvas bind:this={canvas} class="graph-canvas"></canvas>

<style>
  .graph-canvas {
    width: 100%;
    height: 300px;
    border-radius: var(--radius-md);
    background: var(--surface);
    border: 1px solid var(--border);
  }
</style>
