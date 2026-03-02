// lib/endfieldEffects.ts
// Pure logic for the Endfield landing page effects.
// No top-level DOM access — all functions receive DOM refs as arguments.

export interface Node {
  x: number;
  y: number;
  tx: number;
  ty: number;
  vx: number;
  vy: number;
  cluster: number;
  isOrange: boolean;
  r: number;
  pulse: number;
  speed: number;
}

export interface Edge {
  a: number;
  b: number;
  t: number;
  speed: number;
}

const N = 90;

export function createNodes(): Node[] {
  return Array.from({ length: N }, (_, i) => ({
    x: Math.random(),
    y: Math.random(),
    tx: Math.random(),
    ty: Math.random(),
    vx: 0,
    vy: 0,
    cluster: i % 6,
    isOrange: Math.random() > 0.72,
    r: 1.4 + Math.random() * 2.2,
    pulse: Math.random() * Math.PI * 2,
    speed: 0.018 + Math.random() * 0.014,
  }));
}

export function createEdges(nodes: Node[]): Edge[] {
  const edges: Edge[] = [];
  for (let i = 0; i < N; i++) {
    const k = 2 + Math.floor(Math.random() * 3);
    for (let j = 0; j < k; j++) {
      const b = (i + 1 + Math.floor(Math.random() * 7)) % N;
      edges.push({ a: i, b, t: Math.random(), speed: 0.003 + Math.random() * 0.005 });
    }
  }
  return edges;
}

function lerp(a: number, b: number, t: number) { return a + (b - a) * t; }
function clamp(v: number, lo: number, hi: number) { return Math.max(lo, Math.min(hi, v)); }

export function updateTargets(nodes: Node[], scroll: number, H: number) {
  const sp = clamp(scroll / (document.documentElement.scrollHeight - H), 0, 1);
  const CX = [0.18, 0.82, 0.5, 0.18, 0.82, 0.5];
  const CY = [0.25, 0.25, 0.5, 0.75, 0.75, 0.42];
  nodes.forEach((n, i) => {
    const cx = CX[n.cluster] + Math.sin(i * 2.4) * 0.1;
    const cy = CY[n.cluster] + Math.cos(i * 1.6) * 0.1;
    const spiral_r = 0.06 + (i / N) * 0.42;
    const spiral_a = (i / N) * Math.PI * 8;
    const stx = 0.5 + Math.cos(spiral_a) * spiral_r;
    const sty = 0.5 + Math.sin(spiral_a) * spiral_r;
    n.tx = clamp(lerp(cx, stx, sp), 0.03, 0.97);
    n.ty = clamp(lerp(cy, sty, sp), 0.03, 0.97);
  });
}

export function updateNodes(nodes: Node[], mouse: { x: number; y: number }, W: number, H: number) {
  const mx = mouse.x / W;
  const my = mouse.y / H;
  nodes.forEach((n) => {
    const dx = n.x - mx;
    const dy = n.y - my;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < 0.18) {
      const f = ((0.18 - dist) / 0.18) * 0.006;
      n.tx = clamp(n.tx + dx * f * 10, 0.03, 0.97);
      n.ty = clamp(n.ty + dy * f * 10, 0.03, 0.97);
    }
    n.vx += (n.tx - n.x) * 0.05;
    n.vy += (n.ty - n.y) * 0.05;
    n.vx *= 0.8;
    n.vy *= 0.8;
    n.x += n.vx;
    n.y += n.vy;
    n.pulse += n.speed;
  });
}

export function drawParticles(
  ctx: CanvasRenderingContext2D,
  nodes: Node[],
  edges: Edge[],
  W: number,
  H: number,
) {
  ctx.clearRect(0, 0, W, H);

  // Edges
  edges.forEach((e) => {
    e.t = (e.t + e.speed) % 1;
    const a = nodes[e.a];
    const b = nodes[e.b];
    const ax = a.x * W, ay = a.y * H;
    const bx = b.x * W, by = b.y * H;
    const len = Math.hypot(bx - ax, by - ay);
    if (len > W * 0.52) return;

    const sameCluster = a.cluster === b.cluster;
    const [cr, cg, cb] = sameCluster ? [255, 77, 0] : [242, 240, 235];
    const alpha = sameCluster ? 0.12 : 0.05;

    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.lineTo(bx, by);
    ctx.strokeStyle = `rgba(${cr},${cg},${cb},${alpha})`;
    ctx.lineWidth = 0.6;
    ctx.stroke();

    const sx = ax + (bx - ax) * e.t;
    const sy = ay + (by - ay) * e.t;
    ctx.beginPath();
    ctx.arc(sx, sy, 1.2, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${cr},${cg},${cb},0.8)`;
    ctx.fill();
  });

  // Nodes
  nodes.forEach((n) => {
    const px = n.x * W, py = n.y * H;
    const pf = Math.sin(n.pulse) * 0.35 + 0.65;
    const r = n.r * pf;
    const [cr, cg, cb] = n.isOrange ? [255, 77, 0] : [242, 240, 235];

    const glowR = r * 7;
    const grd = ctx.createRadialGradient(px, py, 0, px, py, glowR);
    grd.addColorStop(0, `rgba(${cr},${cg},${cb},${n.isOrange ? 0.18 : 0.06})`);
    grd.addColorStop(1, `rgba(${cr},${cg},${cb},0)`);
    ctx.beginPath();
    ctx.arc(px, py, glowR, 0, Math.PI * 2);
    ctx.fillStyle = grd;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(px, py, r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${cr},${cg},${cb},${0.55 + pf * 0.45})`;
    ctx.fill();

    if (n.isOrange) {
      ctx.beginPath();
      ctx.arc(px, py, r * 2.8, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(255,77,0,0.18)`;
      ctx.lineWidth = 0.5;
      ctx.stroke();
    }
  });
}

export function drawMinimap(
  mctx: CanvasRenderingContext2D,
  nodes: Node[],
  edges: Edge[],
) {
  const mw = 100, mh = 60;
  mctx.clearRect(0, 0, mw, mh);

  edges.forEach((e) => {
    const a = nodes[e.a], b = nodes[e.b];
    if (Math.hypot(b.x - a.x, b.y - a.y) > 0.55) return;
    mctx.beginPath();
    mctx.moveTo(a.x * mw, a.y * mh);
    mctx.lineTo(b.x * mw, b.y * mh);
    mctx.strokeStyle =
      a.cluster === b.cluster ? 'rgba(255,77,0,0.2)' : 'rgba(242,240,235,0.1)';
    mctx.lineWidth = 0.4;
    mctx.stroke();
  });

  nodes.forEach((n) => {
    mctx.beginPath();
    mctx.arc(n.x * mw, n.y * mh, 1, 0, Math.PI * 2);
    mctx.fillStyle = n.isOrange ? 'rgba(255,77,0,0.9)' : 'rgba(242,240,235,0.4)';
    mctx.fill();
  });

  const vt = (window.scrollY / document.documentElement.scrollHeight) * mh;
  const vh = (window.innerHeight / document.documentElement.scrollHeight) * mh;
  mctx.strokeStyle = 'rgba(255,77,0,0.4)';
  mctx.lineWidth = 0.5;
  mctx.strokeRect(0, vt, mw, vh);
}
