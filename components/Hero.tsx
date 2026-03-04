'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowRight, GitBranch, Activity, Layers } from 'lucide-react'

interface HeroProps {
  onWaitlist: () => void
}

// ── Topology canvas ──────────────────────────────────────────────────────────
function TopologyCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current!
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    let raf = 0
    let W = 0, H = 0

    // Fixed topology — positioned as % of canvas
    const NODES = [
      { id: 0, xr: 0.50, yr: 0.44, label: 'api-gateway', type: 'gateway', color: '#cba6f7' },
      { id: 1, xr: 0.30, yr: 0.30, label: 'auth-service', type: 'service', color: '#89b4fa' },
      { id: 2, xr: 0.70, yr: 0.30, label: 'user-service', type: 'service', color: '#89b4fa' },
      { id: 3, xr: 0.22, yr: 0.56, label: 'redis', type: 'store', color: '#f38ba8' },
      { id: 4, xr: 0.50, yr: 0.62, label: 'postgres', type: 'store', color: '#74c7ec' },
      { id: 5, xr: 0.78, yr: 0.56, label: 'kafka', type: 'broker', color: '#f9e2af' },
      { id: 6, xr: 0.38, yr: 0.74, label: 'worker', type: 'service', color: '#89b4fa' },
      { id: 7, xr: 0.62, yr: 0.74, label: 'notifier', type: 'service', color: '#89b4fa' },
    ]

    const EDGES = [
      [0, 1], [0, 2], [0, 4],
      [1, 3], [1, 4],
      [2, 4], [2, 5],
      [5, 6], [5, 7],
      [4, 6], [4, 7],
    ]

    // Animated pulses
    type Pulse = { edge: number[]; t: number; speed: number }
    const pulses: Pulse[] = EDGES.map(e => ({
      edge: e, t: Math.random(), speed: 0.003 + Math.random() * 0.004,
    }))

    let tick = 0

    function resize() {
      const dpr = Math.min(devicePixelRatio, 2)
      W = canvas.offsetWidth
      H = canvas.offsetHeight
      canvas.width = W * dpr
      canvas.height = H * dpr
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.scale(dpr, dpr)
    }

    function getPos(n: typeof NODES[0]) {
      return { x: n.xr * W, y: n.yr * H }
    }

    function draw() {
      ctx.clearRect(0, 0, W, H)
      tick++

      // Draw edges
      EDGES.forEach(([ai, bi]) => {
        const a = getPos(NODES[ai]), b = getPos(NODES[bi])
        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(b.x, b.y)
        ctx.strokeStyle = 'rgba(205,214,244,0.055)'
        ctx.lineWidth = 1
        ctx.stroke()
      })

      // Draw pulse dots
      pulses.forEach(p => {
        p.t = (p.t + p.speed) % 1
        const [ai, bi] = p.edge
        const a = getPos(NODES[ai]), b = getPos(NODES[bi])
        const px = a.x + (b.x - a.x) * p.t
        const py = a.y + (b.y - a.y) * p.t
        const c = NODES[ai].color
        ctx.beginPath()
        ctx.arc(px, py, 1.8, 0, Math.PI * 2)
        ctx.fillStyle = c
        ctx.globalAlpha = 0.7
        ctx.fill()
        ctx.globalAlpha = 1

        // trailing glow
        const gr = ctx.createRadialGradient(px, py, 0, px, py, 10)
        gr.addColorStop(0, c.replace(')', ',0.15)').replace('rgb', 'rgba'))
        gr.addColorStop(1, 'rgba(0,0,0,0)')
        ctx.beginPath()
        ctx.arc(px, py, 10, 0, Math.PI * 2)
        ctx.fillStyle = gr
        ctx.fill()
      })

      // Draw nodes
      NODES.forEach(n => {
        const { x, y } = getPos(n)
        const pulse = Math.sin(tick * 0.02 + n.id) * 0.12 + 0.88
        const r = n.type === 'gateway' ? 7 : 5

        // outer ring / glow
        const gr = ctx.createRadialGradient(x, y, 0, x, y, r * 4)
        gr.addColorStop(0, n.color + '22')
        gr.addColorStop(1, 'rgba(0,0,0,0)')
        ctx.beginPath()
        ctx.arc(x, y, r * 4 * pulse, 0, Math.PI * 2)
        ctx.fillStyle = gr
        ctx.fill()

        // core
        ctx.beginPath()
        ctx.arc(x, y, r, 0, Math.PI * 2)
        ctx.fillStyle = n.color + 'cc'
        ctx.fill()

        // ring
        ctx.beginPath()
        ctx.arc(x, y, r + 3, 0, Math.PI * 2)
        ctx.strokeStyle = n.color + '33'
        ctx.lineWidth = 1
        ctx.stroke()
      })

      raf = requestAnimationFrame(draw)
    }

    resize()
    draw()
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        opacity: 0.55,
        pointerEvents: 'none',
      }}
    />
  )
}

// ── Floating status strip ────────────────────────────────────────────────────
function StatusStrip() {
  const [tick, setTick] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setTick(t => t + 1), 2400)
    return () => clearInterval(id)
  }, [])

  const events = [
    { label: 'postgres', status: 'Running', color: '#a6e3a1' },
    { label: 'api-gateway', status: '3/3 ready', color: '#a6e3a1' },
    { label: 'kafka', status: 'Pending', color: '#f9e2af' },
    { label: 'auth-service', status: 'Running', color: '#a6e3a1' },
  ]

  const current = events[tick % events.length]

  return (
    <div style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      padding: '5px 12px 5px 8px',
      borderRadius: 8,
      background: 'rgba(17,17,27,0.7)',
      border: '1px solid rgba(205,214,244,0.08)',
      backdropFilter: 'blur(10px)',
    }}>
      <span style={{
        width: 6, height: 6, borderRadius: '50%',
        background: current.color,
        boxShadow: `0 0 6px ${current.color}`,
        flexShrink: 0,
      }} />
      <span style={{
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: 10.5,
        color: 'rgba(205,214,244,0.45)',
        letterSpacing: '0.02em',
      }}>
        <span style={{ color: 'rgba(205,214,244,0.7)' }}>{current.label}</span>
        {' · '}
        <span style={{ color: current.color }}>{current.status}</span>
      </span>
    </div>
  )
}

// ── Graph node card (floating UI element) ────────────────────────────────────
function FloatingCard({
  title, subtitle, color, delay = 0,
}: {
  title: string; subtitle: string; color: string; delay?: number;
}) {
  return (
    <div style={{
      padding: '8px 11px',
      borderRadius: 8,
      background: 'rgba(17,17,27,0.82)',
      border: `1px solid ${color}22`,
      backdropFilter: 'blur(12px)',
      animation: `cardFloat 0.6s cubic-bezier(0.16,1,0.3,1) ${delay}s both`,
      boxShadow: `0 4px 20px rgba(0,0,0,0.5), 0 0 0 1px ${color}18`,
      minWidth: 110,
      zIndex: 10,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 3 }}>
        <span style={{
          width: 5, height: 5, borderRadius: '50%',
          background: color, boxShadow: `0 0 5px ${color}`,
          flexShrink: 0,
        }} />
        <span style={{ fontSize: 10, fontWeight: 600, color: 'rgba(205,214,244,0.85)', letterSpacing: '-0.01em' }}>
          {title}
        </span>
      </div>
      <div style={{
        fontSize: 9, color: color, fontFamily: '"JetBrains Mono", monospace',
        letterSpacing: '0.03em',
      }}>
        {subtitle}
      </div>
    </div>
  )
}

// ── Main Hero ────────────────────────────────────────────────────────────────
export default function Hero({ onWaitlist }: HeroProps) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => { setMounted(true) }, [])

  return (
    <section style={{
      position: 'relative',
      minHeight: '100svh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      background: 'transparent',
      paddingTop: 80,
    }}>

      {/* ── Keyframes injected inline ── */}
      <style>{`
        @keyframes cardFloat {
          from { opacity: 0; transform: translateY(12px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes heroTextUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes scanLine {
          0%   { transform: translateY(-100%); opacity: 0; }
          10%  { opacity: 1; }
          90%  { opacity: 1; }
          100% { transform: translateY(400%); opacity: 0; }
        }
        @keyframes gridFadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes pulseRing {
          0%   { transform: translate(-50%, -50%) scale(0.96); opacity: 0.5; }
          100% { transform: translate(-50%, -50%) scale(1.06); opacity: 0; }
        }
      `}</style>

      {/* ── Deep background grid ── */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0,
        backgroundImage: `
          linear-gradient(rgba(205,214,244,0.025) 1px, transparent 1px),
          linear-gradient(90deg, rgba(205,214,244,0.025) 1px, transparent 1px)
        `,
        backgroundSize: '52px 52px',
        animation: 'gridFadeIn 2s ease 0.3s both',
        maskImage: 'radial-gradient(ellipse 80% 70% at 50% 40%, black 30%, transparent 80%)',
        WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 50% 40%, black 30%, transparent 80%)',
      }} />

      {/* ── Ambient radials ── */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none',
        background: `
          radial-gradient(ellipse 55% 40% at 50% 35%, rgba(203,166,247,0.07) 0%, transparent 60%),
          radial-gradient(ellipse 40% 30% at 20% 60%, rgba(137,180,250,0.05) 0%, transparent 55%),
          radial-gradient(ellipse 40% 30% at 80% 60%, rgba(148,226,213,0.04) 0%, transparent 55%)
        `,
      }} />

      {/* ── Topology canvas ── */}
      <div
        className="hero-canvas-wrap"
        style={{
          position: 'absolute', inset: 0, zIndex: 1,
          opacity: mounted ? 1 : 0,
          transition: 'opacity 1.5s ease 0.5s',
        }}>
        <TopologyCanvas />
      </div>

      {/* ── Floating UI cards — full-viewport layer ── */}
      {mounted && (
        <div style={{ position: 'absolute', inset: 0, zIndex: 12, pointerEvents: 'none' }}>
          {/* Left side */}
          <div style={{ position: 'absolute', left: '4%', top: '38%' }}>
            <FloatingCard title="api-gateway" subtitle="Deployment · 3/3" color="#cba6f7" delay={0.8} />
          </div>
          <div style={{ position: 'absolute', left: '3%', top: '58%' }}>
            <FloatingCard title="kafka" subtitle="Broker · pending" color="#f9e2af" delay={1.2} />
          </div>
          {/* Right side */}
          <div style={{ position: 'absolute', right: '4%', top: '36%' }}>
            <FloatingCard title="postgres" subtitle="StatefulSet · healthy" color="#74c7ec" delay={1.0} />
          </div>
          <div style={{ position: 'absolute', right: '3%', top: '56%' }}>
            <FloatingCard title="auth-service" subtitle="Deployment · 2/2" color="#89b4fa" delay={0.9} />
          </div>
        </div>
      )}

      {/* ── Center content ── */}
      <div style={{
        position: 'relative', zIndex: 20,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', textAlign: 'center',
        padding: '0 24px',
        maxWidth: 680,
        width: '100%',
      }}>

        {/* Status pill */}
        <div style={{
          marginBottom: 36,
          opacity: mounted ? 1 : 0,
          transform: mounted ? 'translateY(0)' : 'translateY(12px)',
          transition: 'all 0.6s cubic-bezier(0.16,1,0.3,1) 0.1s',
        }}>
          <StatusStrip />
        </div>

        {/* Headline */}
        <h1 style={{
          marginBottom: 24,
          opacity: mounted ? 1 : 0,
          animation: mounted ? 'heroTextUp 0.8s cubic-bezier(0.16,1,0.3,1) 0.2s both' : 'none',
        }}>
          {/* Line 1 — small eyebrow */}
          <span style={{
            display: 'block',
            fontFamily: '"JetBrains Mono", monospace',
            fontSize: 'clamp(10px, 1.2vw, 12px)',
            fontWeight: 400,
            letterSpacing: '0.22em',
            color: 'rgba(203,166,247,0.55)',
            textTransform: 'uppercase',
            marginBottom: 16,
          }}>
            Infra IDE for Kubernetes
          </span>

          {/* Line 2 — primary */}
          <span style={{
            display: 'block',
            fontFamily: '"Space Grotesk", -apple-system, sans-serif',
            fontSize: 'clamp(42px, 6vw, 74px)',
            fontWeight: 700,
            letterSpacing: '-0.045em',
            lineHeight: 0.95,
            color: 'rgba(205,214,244,0.95)',
          }}>
            Your infrastructure
          </span>

          {/* Line 3 — accent */}
          <span style={{
            display: 'block',
            fontFamily: '"Space Grotesk", -apple-system, sans-serif',
            fontSize: 'clamp(42px, 6vw, 74px)',
            fontWeight: 700,
            letterSpacing: '-0.045em',
            lineHeight: 0.95,
            background: 'linear-gradient(92deg, rgba(203,166,247,0.9) 0%, rgba(180,190,254,0.85) 45%, rgba(137,180,250,0.8) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            marginBottom: 6,
          }}>
            is a graph.
          </span>

          {/* Line 4 — secondary weight */}
          <span style={{
            display: 'block',
            fontFamily: '"Space Grotesk", -apple-system, sans-serif',
            fontSize: 'clamp(16px, 2vw, 22px)',
            fontWeight: 400,
            letterSpacing: '-0.025em',
            lineHeight: 1.4,
            color: 'rgba(127,132,156,0.75)',
            marginTop: 20,
          }}>
            Model it. Visualize it. Control it.
          </span>
        </h1>

        {/* Body */}
        <p style={{
          fontSize: 'clamp(13.5px, 1.4vw, 15px)',
          lineHeight: 1.75,
          color: 'rgba(127,132,156,0.65)',
          maxWidth: 480,
          marginBottom: 40,
          fontFamily: '"Space Grotesk", -apple-system, sans-serif',
          opacity: mounted ? 1 : 0,
          animation: mounted ? 'heroTextUp 0.8s cubic-bezier(0.16,1,0.3,1) 0.35s both' : 'none',
        }}>
          Endfield renders your Kubernetes clusters as interactive topology graphs.
          Deploy Helm add-ons, edit manifests live, and navigate every service,
          namespace, and dependency — from a single native IDE.
        </p>

        {/* CTAs */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          flexWrap: 'wrap', justifyContent: 'center',
          opacity: mounted ? 1 : 0,
          animation: mounted ? 'heroTextUp 0.8s cubic-bezier(0.16,1,0.3,1) 0.48s both' : 'none',
        }}>
          <PrimaryAction onClick={onWaitlist}>
            Request early access
          </PrimaryAction>
          <SecondaryAction
            onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
          >
            See the architecture
            <ArrowRight size={13} strokeWidth={1.8} />
          </SecondaryAction>
        </div>

        {/* Meta line */}
        <div style={{
          marginTop: 40,
          display: 'flex', alignItems: 'center', gap: 20,
          opacity: mounted ? 0.5 : 0,
          animation: mounted ? 'heroTextUp 0.8s cubic-bezier(0.16,1,0.3,1) 0.6s both' : 'none',
        }}>
          {[
            { icon: <GitBranch size={10} />, label: 'kubeconfig-native' },
            { icon: <Layers size={10} />, label: 'Helm + manifests' },
            { icon: <Activity size={10} />, label: 'Live topology' },
          ].map((item, i) => (
            <span key={i} style={{
              display: 'flex', alignItems: 'center', gap: 5,
              fontFamily: '"JetBrains Mono", monospace',
              fontSize: 10,
              color: 'rgba(127,132,156,0.6)',
              letterSpacing: '0.04em',
            }}>
              <span style={{ color: 'rgba(203,166,247,0.5)' }}>{item.icon}</span>
              {item.label}
            </span>
          ))}
        </div>
      </div>

      {/* ── Bottom fade — tall gradient dissolves hero into page grid ── */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: 280,
        background: 'linear-gradient(to bottom, transparent 0%, rgba(8,8,15,0.55) 40%, rgba(8,8,15,0.88) 70%, #08080f 100%)',
        zIndex: 15, pointerEvents: 'none',
      }} />
    </section>
  )
}

// ── Button components ────────────────────────────────────────────────────────
function PrimaryAction({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) {
  const [hover, setHover] = useState(false)
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        position: 'relative',
        padding: '10px 22px',
        borderRadius: 10,
        fontSize: 13.5,
        fontWeight: 600,
        letterSpacing: '-0.015em',
        fontFamily: '"Space Grotesk", -apple-system, sans-serif',
        cursor: 'pointer',
        border: 'none',
        color: 'rgba(205,214,244,0.95)',
        background: hover
          ? 'linear-gradient(145deg, rgba(160,120,230,0.30), rgba(110,85,195,0.22), rgba(130,100,215,0.26))'
          : 'linear-gradient(145deg, rgba(140,100,220,0.22), rgba(95,70,185,0.14), rgba(115,88,205,0.18))',
        boxShadow: hover
          ? 'inset 0 1px 0 rgba(255,255,255,0.18), 0 0 0 1px rgba(160,130,255,0.22), 0 6px 24px rgba(80,40,180,0.40)'
          : 'inset 0 1px 0 rgba(255,255,255,0.12), 0 0 0 1px rgba(140,115,240,0.16), 0 3px 12px rgba(60,20,140,0.30)',
        transform: hover ? 'translateY(-2px)' : 'none',
        transition: 'all 0.18s cubic-bezier(0.34,1.56,0.64,1)',
        overflow: 'hidden',
      }}
    >
      {/* inner highlight */}
      <span style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(180deg, rgba(255,255,255,0.08) 0%, transparent 40%)',
        borderRadius: 'inherit', pointerEvents: 'none',
      }} />
      <span style={{ position: 'relative', zIndex: 1 }}>{children}</span>
    </button>
  )
}

function SecondaryAction({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) {
  const [hover, setHover] = useState(false)
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 7,
        padding: '10px 18px',
        borderRadius: 10,
        fontSize: 13.5,
        fontWeight: 500,
        letterSpacing: '-0.015em',
        fontFamily: '"Space Grotesk", -apple-system, sans-serif',
        cursor: 'pointer',
        border: `1px solid ${hover ? 'rgba(205,214,244,0.14)' : 'rgba(205,214,244,0.08)'}`,
        color: hover ? 'rgba(205,214,244,0.75)' : 'rgba(127,132,156,0.7)',
        background: hover ? 'rgba(205,214,244,0.04)' : 'transparent',
        transform: hover ? 'translateY(-1px)' : 'none',
        transition: 'all 0.18s ease',
      }}
    >
      {children}
    </button>
  )
}
