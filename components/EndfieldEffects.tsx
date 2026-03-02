'use client';

import { useEffect, useRef } from 'react';

// ─── Types ────────────────────────────────────────────────────────────────────

interface Node {
  x: number; y: number;
  tx: number; ty: number;
  vx: number; vy: number;
  cluster: number;
  isMauve: boolean; // Catppuccin mauve accent instead of orange
  r: number;
  pulse: number;
  speed: number;
}

interface Edge {
  a: number; b: number;
  t: number;
  speed: number;
}

// ─── Constants ────────────────────────────────────────────────────────────────

const N = 90;

// Catppuccin Mocha palette
const MAUVE = { r: 203, g: 166, b: 247 }; // #cba6f7
const BLUE = { r: 137, g: 180, b: 250 }; // #89b4fa
const SUBTLE = { r: 69, g: 71, b: 90 }; // #45475a

function createNodes(): Node[] {
  return Array.from({ length: N }, (_, i) => ({
    x: Math.random(), y: Math.random(),
    tx: Math.random(), ty: Math.random(),
    vx: 0, vy: 0,
    cluster: i % 6,
    isMauve: Math.random() > 0.65,
    r: 1.2 + Math.random() * 2.0,
    pulse: Math.random() * Math.PI * 2,
    speed: 0.016 + Math.random() * 0.012,
  }));
}

function createEdges(): Edge[] {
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

// ─── Component ────────────────────────────────────────────────────────────────

export default function EndfieldEffects() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const miniRef = useRef<HTMLCanvasElement>(null);
  const progRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const miniCanvas = miniRef.current;
    if (!canvas || !miniCanvas) return;

    const ctx = canvas.getContext('2d')!;
    const mctx = miniCanvas.getContext('2d')!;
    let W = 0, H = 0, dpr = 1;
    let rafId = 0;
    const mouse = { x: -9999, y: -9999 };
    const nodes = createNodes();
    const edges = createEdges();

    // ── resize ──────────────────────────────────────────────────────────────
    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width = W + 'px';
      canvas.style.height = H + 'px';
      ctx.scale(dpr, dpr);
      miniCanvas.width = 100;
      miniCanvas.height = 60;
    }

    // ── update targets (scroll → spiral transition) ──────────────────────────
    function updateTargets() {
      const scrollH = document.documentElement.scrollHeight - H;
      const sp = scrollH > 0 ? clamp(window.scrollY / scrollH, 0, 1) : 0;
      const CX = [0.18, 0.82, 0.5, 0.18, 0.82, 0.5];
      const CY = [0.25, 0.25, 0.5, 0.75, 0.75, 0.42];
      nodes.forEach((n, i) => {
        const cx = CX[n.cluster] + Math.sin(i * 2.4) * 0.1;
        const cy = CY[n.cluster] + Math.cos(i * 1.6) * 0.1;
        const spiral_r = 0.06 + (i / N) * 0.42;
        const spiral_a = (i / N) * Math.PI * 8;
        n.tx = clamp(lerp(cx, 0.5 + Math.cos(spiral_a) * spiral_r, sp), 0.03, 0.97);
        n.ty = clamp(lerp(cy, 0.5 + Math.sin(spiral_a) * spiral_r, sp), 0.03, 0.97);
      });
    }

    // ── update positions ─────────────────────────────────────────────────────
    function updateNodes() {
      const mx = mouse.x / W;
      const my = mouse.y / H;
      nodes.forEach(n => {
        const dx = n.x - mx, dy = n.y - my;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 0.18) {
          const f = ((0.18 - dist) / 0.18) * 0.006;
          n.tx = clamp(n.tx + dx * f * 10, 0.03, 0.97);
          n.ty = clamp(n.ty + dy * f * 10, 0.03, 0.97);
        }
        n.vx += (n.tx - n.x) * 0.05;
        n.vy += (n.ty - n.y) * 0.05;
        n.vx *= 0.8; n.vy *= 0.8;
        n.x += n.vx; n.y += n.vy;
        n.pulse += n.speed;
      });
    }

    // ── draw main canvas ─────────────────────────────────────────────────────
    function draw() {
      ctx.clearRect(0, 0, W, H);

      // Edges
      edges.forEach(e => {
        e.t = (e.t + e.speed) % 1;
        const a = nodes[e.a], b = nodes[e.b];
        const ax = a.x * W, ay = a.y * H;
        const bx = b.x * W, by = b.y * H;
        if (Math.hypot(bx - ax, by - ay) > W * 0.52) return;

        const sameCluster = a.cluster === b.cluster;
        const c = sameCluster ? MAUVE : BLUE;
        const alpha = sameCluster ? 0.10 : 0.04;

        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(bx, by);
        ctx.strokeStyle = `rgba(${c.r},${c.g},${c.b},${alpha})`;
        ctx.lineWidth = 0.6;
        ctx.stroke();

        // signal dot
        const sx = ax + (bx - ax) * e.t;
        const sy = ay + (by - ay) * e.t;
        ctx.beginPath();
        ctx.arc(sx, sy, 1.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${c.r},${c.g},${c.b},0.7)`;
        ctx.fill();
      });

      // Nodes
      nodes.forEach(n => {
        const px = n.x * W, py = n.y * H;
        const pf = Math.sin(n.pulse) * 0.35 + 0.65;
        const r = n.r * pf;
        const c = n.isMauve ? MAUVE : BLUE;

        // glow
        const glowR = r * 7;
        const grd = ctx.createRadialGradient(px, py, 0, px, py, glowR);
        grd.addColorStop(0, `rgba(${c.r},${c.g},${c.b},${n.isMauve ? 0.15 : 0.08})`);
        grd.addColorStop(1, `rgba(${c.r},${c.g},${c.b},0)`);
        ctx.beginPath();
        ctx.arc(px, py, glowR, 0, Math.PI * 2);
        ctx.fillStyle = grd;
        ctx.fill();

        // core
        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${c.r},${c.g},${c.b},${0.5 + pf * 0.45})`;
        ctx.fill();

        // outer ring on mauve nodes
        if (n.isMauve) {
          ctx.beginPath();
          ctx.arc(px, py, r * 2.8, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${MAUVE.r},${MAUVE.g},${MAUVE.b},0.15)`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      });
    }

    // ── minimap ───────────────────────────────────────────────────────────────
    function drawMini() {
      const mw = 100, mh = 60;
      mctx.clearRect(0, 0, mw, mh);

      edges.forEach(e => {
        const a = nodes[e.a], b = nodes[e.b];
        if (Math.hypot(b.x - a.x, b.y - a.y) > 0.55) return;
        mctx.beginPath();
        mctx.moveTo(a.x * mw, a.y * mh);
        mctx.lineTo(b.x * mw, b.y * mh);
        mctx.strokeStyle = a.cluster === b.cluster
          ? `rgba(${MAUVE.r},${MAUVE.g},${MAUVE.b},0.25)`
          : `rgba(${BLUE.r},${BLUE.g},${BLUE.b},0.12)`;
        mctx.lineWidth = 0.4;
        mctx.stroke();
      });

      nodes.forEach(n => {
        mctx.beginPath();
        mctx.arc(n.x * mw, n.y * mh, 1, 0, Math.PI * 2);
        mctx.fillStyle = n.isMauve
          ? `rgba(${MAUVE.r},${MAUVE.g},${MAUVE.b},0.9)`
          : `rgba(${BLUE.r},${BLUE.g},${BLUE.b},0.5)`;
        mctx.fill();
      });

      // viewport indicator
      const vt = (window.scrollY / document.documentElement.scrollHeight) * mh;
      const vh = (window.innerHeight / document.documentElement.scrollHeight) * mh;
      mctx.strokeStyle = `rgba(${MAUVE.r},${MAUVE.g},${MAUVE.b},0.45)`;
      mctx.lineWidth = 0.5;
      mctx.strokeRect(0, vt, mw, vh);
    }

    // ── tick ──────────────────────────────────────────────────────────────────
    function tick() {
      // progress bar
      if (progRef.current) {
        const maxS = document.documentElement.scrollHeight - window.innerHeight;
        const sp = maxS > 0 ? window.scrollY / maxS : 0;
        progRef.current.style.width = (sp * 100) + '%';
      }

      updateTargets();
      updateNodes();
      draw();
      drawMini();
      rafId = requestAnimationFrame(tick);
    }

    const onMouseMove = (e: MouseEvent) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    const onResize = () => resize();

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('resize', onResize);
    resize();
    tick();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  // ── Scroll reveal via IntersectionObserver ─────────────────────────────────
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('.ef-reveal');
    if (!els.length) return;
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('ef-reveal-on'); });
    }, { threshold: 0.1 });
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <>
      {/* Progress bar */}
      <div
        ref={progRef}
        style={{
          position: 'fixed',
          top: 0, left: 0,
          height: '1px',
          width: '0%',
          background: 'linear-gradient(to right, #cba6f7, #89b4fa)',
          zIndex: 9999,
          transition: 'width 0.08s linear',
          boxShadow: '0 0 8px rgba(203,166,247,0.6)',
          pointerEvents: 'none',
        }}
      />

      {/* Particle canvas — fixed, behind everything */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />

      {/* Minimap */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          bottom: 28, right: 36,
          width: 100, height: 60,
          border: '1px solid rgba(203,166,247,0.18)',
          background: 'rgba(17,17,27,0.92)',
          backdropFilter: 'blur(12px)',
          zIndex: 100,
          overflow: 'hidden',
        }}
      >
        <canvas ref={miniRef} style={{ width: '100%', height: '100%' }} />
        <span style={{
          position: 'absolute', bottom: 3, left: 5,
          fontFamily: '"SF Mono", "JetBrains Mono", monospace',
          fontSize: 7,
          color: 'rgba(203,166,247,0.4)',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
        }}>
          TOPO
        </span>
      </div>
    </>
  );
}
