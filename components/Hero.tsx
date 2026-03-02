'use client'

import { useEffect, useState } from 'react'
import { ArrowRight, Download } from 'lucide-react'

interface HeroProps {
  onWaitlist: () => void
}

export default function Hero({ onWaitlist: _onWaitlist }: HeroProps) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => { setMounted(true) }, [])

  return (
    <section
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{ background: '#08080f' }}
    >
      <Background />

      <div className="relative z-10 max-w-[1280px] mx-auto px-6 w-full pt-24 pb-16">
        <div className="grid lg:grid-cols-[420px_1fr] gap-10 xl:gap-16 items-center">

          {/* ── Left: Copy ─────────────────────────────────────── */}
          <div
            className="flex flex-col"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.7s ease-out, transform 0.7s ease-out',
            }}
          >
            {/* Eyebrow */}
            <div className="flex items-center gap-2.5 mb-8">
              <span className="relative flex h-[7px] w-[7px]">
                <span
                  className="absolute inline-flex h-full w-full animate-ping rounded-full"
                  style={{ background: '#94e2d5', opacity: 0.5, animationDuration: '2.4s' }}
                />
                <span className="relative inline-flex h-[7px] w-[7px] rounded-full" style={{ background: '#94e2d5' }} />
              </span>
              <span style={{
                fontSize: '11px', letterSpacing: '0.13em', textTransform: 'uppercase',
                fontWeight: 500, color: '#6c7086',
                fontFamily: '"SF Pro Text", -apple-system, sans-serif',
              }}>
                For Kubernetes
              </span>
            </div>

            {/* Headline */}
            <h1
              style={{
                fontSize: 'clamp(2.4rem, 4.2vw, 3.6rem)',
                fontWeight: 700,
                lineHeight: 1.06,
                letterSpacing: '-0.035em',
                fontFamily: '"SF Pro Display", -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif',
                marginBottom: '22px',
              }}
            >
              <span style={{ color: '#cdd6f4', display: 'block' }}>One-click</span>
              <span style={{ display: 'block' }}>
                <span style={{
                  background: 'linear-gradient(118deg, #cba6f7 0%, #b4befe 45%, #89b4fa 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  filter: 'drop-shadow(0 0 22px rgba(203,166,247,0.26))',
                }}>
                  Infrastructure
                </span>
              </span>
              <span style={{ color: '#cdd6f4', display: 'block' }}>IDE.</span>
            </h1>

            {/* Sub-copy */}
            <p style={{
              fontSize: '15px', lineHeight: 1.65,
              color: '#7f849c', maxWidth: '370px', marginBottom: '34px',
              fontFamily: '"SF Pro Text", -apple-system, sans-serif',
            }}>
              Add Helm charts and manifests in one click. Visualize your
              microservice topology as a live graph. Manage the full cluster
              without leaving a single native IDE.
            </p>

            {/* CTAs */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '30px' }}>
              <PrimaryButton
                onClick={() => document.getElementById('download')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <Download size={13} strokeWidth={2.5} />
                Download
              </PrimaryButton>
              <GhostButton
                onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
              >
                See how it works
                <ArrowRight size={13} strokeWidth={2} />
              </GhostButton>
            </div>

            {/* Platform row */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              {['macOS', 'Windows', 'Linux'].map((p, i) => (
                <span key={p} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{
                    fontSize: '11px', fontWeight: 500, color: '#45475a',
                    fontFamily: '"SF Pro Text", -apple-system, sans-serif',
                  }}>
                    {p}
                  </span>
                  {i < 2 && <span style={{ width: 1, height: 10, background: '#313244', display: 'block' }} />}
                </span>
              ))}
              <span style={{ width: 1, height: 10, background: '#313244', display: 'block' }} />
              <span style={{ fontSize: '11px', color: '#313244', fontFamily: '"SF Pro Text", -apple-system, sans-serif' }}>
                Built with Tauri
              </span>
            </div>
          </div>

          {/* ── Right: App Mock ─────────────────────────────────── */}
          <div
            style={{
              position: 'relative',
              opacity: mounted ? 1 : 0,
              transform: mounted ? 'translateY(0)' : 'translateY(28px)',
              transition: 'opacity 1s ease-out 0.18s, transform 1s ease-out 0.18s',
            }}
          >
            <div aria-hidden="true" style={{
              position: 'absolute', inset: '-60px -40px',
              background: 'radial-gradient(ellipse 60% 50% at 52% 48%, rgba(116,199,236,0.065) 0%, rgba(137,180,250,0.035) 45%, transparent 70%)',
              pointerEvents: 'none', zIndex: 0,
            }} />

            <div style={{ position: 'relative', zIndex: 1, animation: 'heroFloat 5.5s ease-in-out infinite' }}>
              <style>{`
                @keyframes heroFloat { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-7px)} }
                @keyframes nodeAppear { from{opacity:0;transform:scale(0.9) translateY(4px)} to{opacity:1;transform:scale(1) translateY(0)} }
                @keyframes edgePulse { 0%,100%{opacity:0.28} 50%{opacity:0.58} }
                @keyframes statusPulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
                @keyframes logIn { from{opacity:0;transform:translateY(3px)} to{opacity:1;transform:translateY(0)} }
              `}</style>
              <AppMockWindow />
            </div>

            <div aria-hidden="true" style={{
              position: 'absolute', left: '6%', right: '6%', bottom: -28, height: 30,
              background: 'radial-gradient(ellipse 80% 100% at 50% 0%, rgba(137,180,250,0.10) 0%, transparent 80%)',
              filter: 'blur(10px)', pointerEvents: 'none',
            }} />
          </div>
        </div>
      </div>

      <div aria-hidden="true" style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: 100,
        background: 'linear-gradient(to top, #08080f, transparent)',
        pointerEvents: 'none', zIndex: 10,
      }} />
    </section>
  )
}

/* ── Background ────────────────────────────────────────────────── */
function Background() {
  return (
    <div aria-hidden="true" style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: '#08080f' }} />
      <div style={{ position: 'absolute', top: '-15%', left: '-10%', width: '55%', height: '70%', background: 'radial-gradient(ellipse at center, rgba(203,166,247,0.028) 0%, transparent 65%)' }} />
      <div style={{ position: 'absolute', top: 0, right: '-5%', width: '70%', height: '80%', background: 'radial-gradient(ellipse 55% 65% at 72% 35%, rgba(116,199,236,0.042) 0%, transparent 60%)' }} />
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.028 }}>
        <filter id="hero-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="4" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#hero-grain)" />
      </svg>
      <div style={{ position: 'absolute', left: 0, right: 0, top: '70%', height: 1, background: 'linear-gradient(to right, transparent, rgba(205,214,244,0.032) 25%, rgba(205,214,244,0.032) 75%, transparent)' }} />
    </div>
  )
}

/* ── Buttons ───────────────────────────────────────────────────── */
function PrimaryButton({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) {
  const [hov, setHov] = useState(false)
  return (
    <button onClick={onClick} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 7,
        padding: '10px 20px', borderRadius: 10, border: 'none', cursor: 'pointer', outline: 'none',
        fontFamily: '"SF Pro Text", -apple-system, sans-serif', fontSize: 13, fontWeight: 600, letterSpacing: '-0.015em',
        background: 'linear-gradient(180deg, #bac2de 0%, #89b4fa 100%)', color: '#0d0d1a',
        boxShadow: hov
          ? '0 0 0 1px rgba(180,190,254,0.45), 0 6px 28px rgba(137,180,250,0.42), inset 0 1px 0 rgba(255,255,255,0.3)'
          : '0 0 0 1px rgba(180,190,254,0.25), 0 2px 14px rgba(137,180,250,0.22), inset 0 1px 0 rgba(255,255,255,0.22)',
        transform: hov ? 'translateY(-1.5px)' : 'translateY(0)',
        transition: 'box-shadow 0.2s ease, transform 0.2s ease',
      }}>
      {children}
    </button>
  )
}

function GhostButton({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) {
  const [hov, setHov] = useState(false)
  return (
    <button onClick={onClick} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 7,
        padding: '9px 16px', borderRadius: 10, cursor: 'pointer', outline: 'none',
        fontFamily: '"SF Pro Text", -apple-system, sans-serif', fontSize: 13, fontWeight: 500, letterSpacing: '-0.015em',
        background: hov ? 'rgba(205,214,244,0.04)' : 'transparent', color: hov ? '#bac2de' : '#7f849c',
        border: hov ? '1px solid rgba(205,214,244,0.18)' : '1px solid rgba(205,214,244,0.09)',
        transition: 'all 0.18s ease',
      }}>
      {children}
    </button>
  )
}

/* ══════════════════════════════════════════════════════════════════
   APP MOCK WINDOW
══════════════════════════════════════════════════════════════════ */
function AppMockWindow() {
  return (
    <div style={{
      borderRadius: 12, overflow: 'hidden', background: '#13131f',
      boxShadow: '0 0 0 1px rgba(255,255,255,0.07), 0 2px 4px rgba(0,0,0,0.8), 0 12px 40px rgba(0,0,0,0.75), 0 32px 80px rgba(0,0,0,0.55)',
      fontFamily: '"SF Pro Text", -apple-system, sans-serif', userSelect: 'none',
    }} aria-hidden="true">
      <TitleBar />
      <div style={{ display: 'flex', height: 320 }}>
        <ExplorerPanel />
        <MainContent />
        <PropertiesPanel />
      </div>
      <BottomPanel />
    </div>
  )
}

function TitleBar() {
  return (
    <div style={{
      height: 36, background: 'linear-gradient(180deg, #1c1c2e 0%, #171726 100%)',
      borderBottom: '1px solid rgba(255,255,255,0.05)',
      display: 'flex', alignItems: 'center', padding: '0 12px', gap: 10,
    }}>
      <div style={{ display: 'flex', gap: 5 }}>
        {[{ bg: '#ff5f57', g: 'rgba(255,95,87,0.55)' }, { bg: '#febc2e', g: 'rgba(254,188,46,0.5)' }, { bg: '#28c840', g: 'rgba(40,200,64,0.5)' }].map((c, i) => (
          <span key={i} style={{ width: 10, height: 10, borderRadius: '50%', background: c.bg, boxShadow: `0 0 5px ${c.g}`, display: 'block', opacity: 0.85 }} />
        ))}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <span style={{ width: 14, height: 14, borderRadius: 3, background: 'linear-gradient(135deg, #cba6f7, #89b4fa)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 8, fontWeight: 700, color: '#11111b', letterSpacing: '-0.02em' }}>E</span>
        <span style={{ fontSize: 11, fontWeight: 600, color: '#cdd6f4', letterSpacing: '-0.01em' }}>ENDFIELD</span>
        <span style={{ fontSize: 11, color: '#585b70' }}>infra</span>
        <span style={{ fontSize: 11, color: '#45475a' }}>View</span>
      </div>
      <div style={{ marginLeft: 'auto', fontSize: 9, color: '#313244', fontFamily: '"SF Mono", monospace', letterSpacing: '0.04em' }}>alpha</div>
    </div>
  )
}

const FILE_TREE = [
  { name: 'apps', depth: 0, type: 'folder', open: true },
  { name: 'backend', depth: 1, type: 'folder', open: true },
  { name: 'deployment.yaml', depth: 2, type: 'file' },
  { name: 'service.yaml', depth: 2, type: 'file' },
  { name: 'frontend', depth: 1, type: 'folder', open: false },
  { name: 'deployment.yaml', depth: 2, type: 'file' },
  { name: 'service.yaml', depth: 2, type: 'file' },
  { name: 'databases', depth: 0, type: 'folder', open: true },
  { name: 'postgres', depth: 1, type: 'folder', open: true },
  { name: 'postgres-secret.yaml', depth: 2, type: 'file' },
  { name: 'postgres-service.yaml', depth: 2, type: 'file' },
  { name: 'postgres-statefulset.yaml', depth: 2, type: 'file' },
  { name: 'infra', depth: 0, type: 'folder', open: true },
  { name: 'ingress-nginx', depth: 1, type: 'folder', open: false },
  { name: 'namespace.yaml', depth: 1, type: 'file', active: true },
] as const

function ExplorerPanel() {
  return (
    <div style={{ width: 186, flexShrink: 0, background: '#0f0f1c', borderRight: '1px solid rgba(255,255,255,0.045)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div style={{ height: 32, borderBottom: '1px solid rgba(255,255,255,0.04)', display: 'flex' }}>
        {['FIELDS', 'FILES'].map((t, i) => (
          <div key={t} style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, fontWeight: 600, letterSpacing: '0.08em', color: i === 1 ? '#cdd6f4' : '#313244', borderBottom: i === 1 ? '1px solid #89b4fa' : '1px solid transparent', marginBottom: -1 }}>{t}</div>
        ))}
      </div>
      <div style={{ margin: '6px 8px', padding: '3px 7px', borderRadius: 6, background: '#161626', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', gap: 5 }}>
        <svg width="8" height="8" viewBox="0 0 10 10" fill="none"><circle cx="4" cy="4" r="3" stroke="#585b70" strokeWidth="1.3" /><line x1="6.5" y1="6.5" x2="9" y2="9" stroke="#585b70" strokeWidth="1.3" strokeLinecap="round" /></svg>
        <span style={{ fontSize: 9, color: '#313244' }}>Search files...</span>
      </div>
      <div style={{ flex: 1, overflow: 'hidden', padding: '2px 0' }}>
        {FILE_TREE.map((item, idx) => (
          <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 4, padding: `2px 8px 2px ${8 + item.depth * 12}px`, background: (item as any).active ? 'rgba(180,190,254,0.10)' : 'transparent', borderLeft: (item as any).active ? '1px solid rgba(137,180,250,0.4)' : '1px solid transparent' }}>
            {item.type === 'folder' ? (
              <>
                <svg width="7" height="7" viewBox="0 0 7 7" fill="none" style={{ flexShrink: 0, marginRight: 1, opacity: 0.45 }}><path d={(item as any).open ? 'M1 2.5L3.5 5L6 2.5' : 'M2.5 1L5 3.5L2.5 6'} stroke="#9399b2" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                <svg width="9" height="9" viewBox="0 0 9 9" fill="none" style={{ flexShrink: 0 }}><rect x="0.5" y="2" width="8" height="6.5" rx="1" fill="#45475a" opacity="0.5" /><rect x="0.5" y="1" width="3.5" height="2" rx="0.5" fill="#45475a" opacity="0.5" /></svg>
                <span style={{ fontSize: 9.5, color: '#7f849c' }}>{item.name}</span>
              </>
            ) : (
              <>
                <span style={{ width: 9, flexShrink: 0 }} />
                <svg width="8" height="9" viewBox="0 0 8 9" fill="none" style={{ flexShrink: 0 }}><rect x="0.5" y="0.5" width="7" height="8" rx="1" fill="#313244" /><line x1="2" y1="3" x2="6" y2="3" stroke="#585b70" strokeWidth="0.8" /><line x1="2" y1="4.5" x2="6" y2="4.5" stroke="#585b70" strokeWidth="0.8" /><line x1="2" y1="6" x2="4.5" y2="6" stroke="#585b70" strokeWidth="0.8" /></svg>
                <span style={{ fontSize: 9.5, color: (item as any).active ? '#89b4fa' : '#45475a' }}>{item.name}</span>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

function MainContent() {
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div style={{ height: 32, background: '#11111e', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', padding: '0 6px', gap: 2 }}>
        <MockTab icon="folder" label="Explorer" />
        <MockTab icon="schema" label="Schema" active />
        <span style={{ fontSize: 14, color: '#45475a', paddingLeft: 4, cursor: 'pointer', lineHeight: 1 }}>+</span>
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 5 }}>
          <button style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '3px 8px', borderRadius: 5, background: 'rgba(137,180,250,0.1)', border: '1px solid rgba(137,180,250,0.25)', fontSize: 9, fontWeight: 600, color: '#89b4fa', cursor: 'pointer' }}>+ Add Field</button>
          <button style={{ padding: '3px 7px', borderRadius: 5, background: 'transparent', border: '1px solid rgba(255,255,255,0.07)', fontSize: 9, color: '#585b70', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 3 }}>
            <svg width="8" height="8" viewBox="0 0 8 8" fill="none"><path d="M1 3V1H3M5 1H7V3M7 5V7H5M3 7H1V5" stroke="#585b70" strokeWidth="1.1" strokeLinecap="round" /></svg>
            Fit
          </button>
          <span style={{ fontSize: 9, color: '#313244', fontFamily: '"SF Mono", monospace' }}>92%</span>
        </div>
      </div>
      <GraphCanvas />
    </div>
  )
}

function MockTab({ label, icon, active }: { label: string; icon: string; active?: boolean }) {
  return (
    <div style={{ height: 24, padding: '0 8px', display: 'flex', alignItems: 'center', gap: 4, borderRadius: 5, background: active ? 'rgba(205,214,244,0.07)' : 'transparent', border: active ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent' }}>
      {icon === 'folder' && <svg width="9" height="9" viewBox="0 0 9 9" fill="none"><rect x="0.5" y="2" width="8" height="6.5" rx="1" fill="#585b70" opacity="0.6" /><rect x="0.5" y="1" width="3.5" height="2" rx="0.5" fill="#585b70" opacity="0.6" /></svg>}
      {icon === 'schema' && <svg width="9" height="9" viewBox="0 0 10 10" fill="none"><circle cx="5" cy="3" r="1.5" fill="#89b4fa" opacity="0.8" /><circle cx="2.5" cy="7.5" r="1.2" fill="#a6e3a1" opacity="0.7" /><circle cx="7.5" cy="7.5" r="1.2" fill="#fab387" opacity="0.7" /><line x1="5" y1="4.5" x2="2.5" y2="6.3" stroke="#45475a" strokeWidth="0.9" /><line x1="5" y1="4.5" x2="7.5" y2="6.3" stroke="#45475a" strokeWidth="0.9" /></svg>}
      <span style={{ fontSize: 10, color: active ? '#cdd6f4' : '#45475a', fontWeight: active ? 500 : 400 }}>{label}</span>
      {active && <span style={{ marginLeft: 2, fontSize: 10, color: '#313244', lineHeight: 1 }}>×</span>}
    </div>
  )
}

function GraphCanvas() {
  return (
    <div style={{ flex: 1, position: 'relative', overflow: 'hidden', background: '#0e0e1b' }}>
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.065 }}>
        <defs><pattern id="gdots2" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="0.9" fill="#9399b2" /></pattern></defs>
        <rect width="100%" height="100%" fill="url(#gdots2)" />
      </svg>
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible' }}>
        <defs>
          <style>{`.ce1{animation:edgePulse 3.2s ease-in-out infinite}.ce2{animation:edgePulse 3.2s ease-in-out .55s infinite}.ce3{animation:edgePulse 3.2s ease-in-out 1.1s infinite}`}</style>
          <marker id="carr" markerWidth="5" markerHeight="5" refX="4" refY="2" orient="auto"><path d="M0,0.5 L4,2 L0,3.5" fill="none" stroke="#45475a" strokeWidth="0.8" /></marker>
        </defs>
        <line className="ce1" x1="198" y1="120" x2="296" y2="90" stroke="#45475a" strokeWidth="1.1" strokeDasharray="4 3" markerEnd="url(#carr)" />
        <line className="ce2" x1="198" y1="140" x2="296" y2="178" stroke="#45475a" strokeWidth="1.1" strokeDasharray="4 3" markerEnd="url(#carr)" />
        <line className="ce3" x1="428" y1="90" x2="494" y2="90" stroke="#45475a" strokeWidth="1.1" strokeDasharray="4 3" markerEnd="url(#carr)" />
        <text x="192" y="106" fontSize="7" fill="#585b70" fontFamily='"SF Mono", monospace'>api.localhost :8080</text>
        <text x="224" y="168" fontSize="7" fill="#585b70" fontFamily='"SF Mono", monospace'>:3000</text>
      </svg>
      <GraphNode x={50} y={94} name="ingress-nginx" badge="HelmRelease" badgeColor="#cba6f7" iconColor="#cba6f7" iconType="helm" ns="infra-ingress-nginx" status="#585b70" delay={0} extra="⚙" />
      <GraphNode x={296} y={54} name="backend" badge="Deployment" badgeColor="#a6e3a1" iconColor="#a6e3a1" iconType="service" ns="apps" status="#a6e3a1" delay={0.28} count="+1" topTag="DB" />
      <GraphNode x={494} y={54} name="postgres" badge="StatefulSet" badgeColor="#74c7ec" iconColor="#74c7ec" iconType="database" ns="apps" status="#585b70" delay={0.56} count="+1" topTag="DB" />
      <GraphNode x={296} y={164} name="frontend" badge="Deployment" badgeColor="#a6e3a1" iconColor="#a6e3a1" iconType="service" ns="apps" status="#a6e3a1" delay={0.42} count="+5" />
    </div>
  )
}

function GraphNode({ x, y, name, badge, badgeColor, iconColor, iconType, ns, status, delay, count, topTag, extra }: {
  x: number; y: number; name: string; badge: string; badgeColor: string
  iconColor: string; iconType: 'helm' | 'service' | 'database'
  ns: string; status: string; delay: number
  count?: string; topTag?: string; extra?: string
}) {
  const r = parseInt(badgeColor.slice(1, 3), 16)
  const g = parseInt(badgeColor.slice(3, 5), 16)
  const b = parseInt(badgeColor.slice(5, 7), 16)
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: 130, padding: '8px 9px 7px', borderRadius: 8, background: '#171728', border: '1px solid rgba(255,255,255,0.09)', boxShadow: '0 2px 10px rgba(0,0,0,0.45)', animation: `nodeAppear 0.5s cubic-bezier(0.16,1,0.3,1) ${delay}s both` }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 5, marginBottom: 5 }}>
        <span style={{ width: 18, height: 18, borderRadius: 4, flexShrink: 0, background: `${iconColor}1a`, border: `1px solid ${iconColor}30`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {iconType === 'helm' && <svg width="9" height="9" viewBox="0 0 10 10" fill="none"><circle cx="5" cy="5" r="4" fill="none" stroke={iconColor} strokeWidth="1" /><path d="M3 5h4M5 3v4" stroke={iconColor} strokeWidth="1" strokeLinecap="round" /></svg>}
          {iconType === 'service' && <svg width="9" height="9" viewBox="0 0 10 10" fill="none"><circle cx="3" cy="3" r="1.2" fill={iconColor} /><circle cx="7" cy="3" r="1.2" fill={iconColor} /><circle cx="3" cy="7" r="1.2" fill={iconColor} /><circle cx="7" cy="7" r="1.2" fill={iconColor} /><rect x="2" y="2" width="6" height="6" rx="0.5" fill="none" stroke={iconColor} strokeWidth="0.7" /></svg>}
          {iconType === 'database' && <svg width="9" height="9" viewBox="0 0 10 10" fill="none"><ellipse cx="5" cy="3" rx="3.5" ry="1.5" fill="none" stroke={iconColor} strokeWidth="0.9" /><path d="M1.5 3v4c0 .83 1.57 1.5 3.5 1.5S8.5 7.83 8.5 7V3" fill="none" stroke={iconColor} strokeWidth="0.9" /><path d="M1.5 5.5c0 .83 1.57 1.5 3.5 1.5S8.5 6.33 8.5 5.5" fill="none" stroke={iconColor} strokeWidth="0.9" /></svg>}
        </span>
        <div style={{ flex: 1, minWidth: 0 }}><div style={{ fontSize: 10, fontWeight: 600, color: '#cdd6f4', letterSpacing: '-0.01em', lineHeight: 1.2 }}>{name}</div></div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 3, flexShrink: 0 }}>
          {topTag && <span style={{ fontSize: 7, fontWeight: 600, color: '#585b70', padding: '1px 3px', borderRadius: 2, background: '#313244', border: '1px solid rgba(255,255,255,0.06)' }}>{topTag}</span>}
          <span style={{ width: 5, height: 5, borderRadius: '50%', background: status, boxShadow: status !== '#585b70' ? `0 0 5px ${status}` : 'none', animation: status !== '#585b70' ? 'statusPulse 2.5s ease-in-out infinite' : 'none' }} />
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 4 }}>
        <span style={{ padding: '1px 5px', borderRadius: 3, fontSize: 8, fontWeight: 500, color: badgeColor, background: `rgba(${r},${g},${b},0.12)`, border: `1px solid rgba(${r},${g},${b},0.25)` }}>{badge}</span>
        {count && <span style={{ fontSize: 8, color: '#585b70' }}>{count}</span>}
        {extra && <span style={{ fontSize: 8, color: '#585b70', marginLeft: 2 }}>{extra}</span>}
      </div>
      <div style={{ fontSize: 8, color: '#45475a' }}>{ns}</div>
    </div>
  )
}

function PropertiesPanel() {
  return (
    <div style={{ width: 150, flexShrink: 0, background: '#0f0f1c', borderLeft: '1px solid rgba(255,255,255,0.045)', display: 'flex', flexDirection: 'column' }}>
      <div style={{ height: 32, borderBottom: '1px solid rgba(255,255,255,0.04)', display: 'flex', alignItems: 'center', padding: '0 8px', gap: 5 }}>
        <svg width="9" height="9" viewBox="0 0 10 10" fill="none"><line x1="2" y1="3" x2="8" y2="3" stroke="#585b70" strokeWidth="1.1" /><line x1="2" y1="5" x2="8" y2="5" stroke="#585b70" strokeWidth="1.1" /><line x1="2" y1="7" x2="6" y2="7" stroke="#585b70" strokeWidth="1.1" /></svg>
        <span style={{ fontSize: 10, color: '#7f849c', fontWeight: 500 }}>Properties</span>
        <span style={{ marginLeft: 'auto', fontSize: 10, color: '#313244', cursor: 'pointer' }}>×</span>
        <span style={{ fontSize: 11, color: '#313244', marginLeft: 2, cursor: 'pointer' }}>+</span>
      </div>
      <div style={{ padding: '8px 0', flex: 1 }}>
        <div style={{ padding: '0 8px 8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 2 }}>
            <svg width="8" height="9" viewBox="0 0 8 9" fill="none"><rect x="0.5" y="0.5" width="7" height="8" rx="1" fill="#313244" /><line x1="2" y1="3" x2="6" y2="3" stroke="#585b70" strokeWidth="0.8" /><line x1="2" y1="4.5" x2="6" y2="4.5" stroke="#585b70" strokeWidth="0.8" /></svg>
            <span style={{ fontSize: 9, fontWeight: 600, color: '#cdd6f4' }}>namespace.yaml</span>
          </div>
          <span style={{ fontSize: 8, color: '#585b70', paddingLeft: 13, display: 'block' }}>File</span>
        </div>
        <div style={{ padding: '3px 8px', fontSize: 8, fontWeight: 600, letterSpacing: '0.09em', color: '#45475a', textTransform: 'uppercase' }}>LOCATION</div>
        <div style={{ padding: '2px 8px 6px' }}>
          <span style={{ fontSize: 7.5, color: '#7f849c', fontFamily: '"SF Mono", monospace', wordBreak: 'break-all', display: 'block', lineHeight: 1.4, marginBottom: 5 }}>…infra/namespace.yaml</span>
          <button style={{ width: '100%', padding: '3px 0', borderRadius: 5, background: 'transparent', border: '1px solid rgba(255,255,255,0.07)', fontSize: 8, color: '#7f849c', cursor: 'pointer' }}>Open File</button>
        </div>
        <div style={{ padding: '3px 8px', fontSize: 8, fontWeight: 600, letterSpacing: '0.09em', color: '#45475a', textTransform: 'uppercase' }}>FILE</div>
        <div style={{ padding: '2px 8px' }}>
          <span style={{ fontSize: 8, color: '#45475a', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: 2 }}>NAME</span>
          <span style={{ fontSize: 8.5, color: '#7f849c' }}>namespace.yaml</span>
        </div>
      </div>
    </div>
  )
}

function BottomPanel() {
  return (
    <div style={{ height: 90, background: '#11111e', borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column' }}>
      <div style={{ height: 28, borderBottom: '1px solid rgba(255,255,255,0.04)', display: 'flex', alignItems: 'center', padding: '0 8px', gap: 2 }}>
        {[{ label: 'Cluster Diff', active: false }, { label: 'Logs', active: true }].map(tab => (
          <div key={tab.label} style={{ height: 24, padding: '0 7px', display: 'flex', alignItems: 'center', gap: 4, borderRadius: 4, background: tab.active ? 'rgba(205,214,244,0.05)' : 'transparent' }}>
            {tab.label === 'Logs'
              ? <svg width="8" height="8" viewBox="0 0 10 10" fill="none"><polyline points="1,8 4,4 6,6 9,2" fill="none" stroke="#a6e3a1" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              : <svg width="8" height="8" viewBox="0 0 10 10" fill="none"><circle cx="5" cy="5" r="4" fill="none" stroke="#585b70" strokeWidth="0.9" /><path d="M3.5 3.5h3M3.5 5h3M3.5 6.5h2" stroke="#585b70" strokeWidth="0.9" strokeLinecap="round" /></svg>}
            <span style={{ fontSize: 9, color: tab.active ? '#cdd6f4' : '#45475a', fontWeight: tab.active ? 500 : 400 }}>{tab.label}</span>
            <span style={{ fontSize: 9, color: '#313244' }}>×</span>
          </div>
        ))}
        <span style={{ fontSize: 14, color: '#313244', paddingLeft: 4, cursor: 'pointer', lineHeight: 1 }}>+</span>
      </div>
      <div style={{ height: 24, borderBottom: '1px solid rgba(255,255,255,0.03)', display: 'flex', alignItems: 'center', padding: '0 8px', gap: 5 }}>
        <div style={{ padding: '2px 7px', borderRadius: 5, background: '#161626', border: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', gap: 3, fontSize: 8.5, color: '#7f849c', fontFamily: '"SF Mono", monospace' }}>
          backend-5b56cf8c0b-l721p
          <svg width="7" height="7" viewBox="0 0 7 7" fill="none"><path d="M1.5 2.5L3.5 4.5L5.5 2.5" stroke="#585b70" strokeWidth="1" strokeLinecap="round" /></svg>
        </div>
        {[{ l: 'all', c: '#cdd6f4', w: 600 }, { l: 'INFO', c: '#89b4fa', w: 400 }, { l: 'WARN', c: '#f9e2af', w: 400 }, { l: 'ERROR', c: '#f38ba8', w: 400 }, { l: 'DEBUG', c: '#585b70', w: 400 }].map(f => (
          <span key={f.l} style={{ fontSize: 8, color: f.c, fontWeight: f.w }}>{f.l}</span>
        ))}
        <div style={{ marginLeft: 4, padding: '1px 6px', borderRadius: 5, background: '#161626', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', gap: 3, width: 80 }}>
          <svg width="7" height="7" viewBox="0 0 10 10" fill="none"><circle cx="4" cy="4" r="3" stroke="#313244" strokeWidth="1.2" /><line x1="6.5" y1="6.5" x2="9" y2="9" stroke="#313244" strokeWidth="1.2" strokeLinecap="round" /></svg>
          <span style={{ fontSize: 8, color: '#252535' }}>filter logs...</span>
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontSize: 8, color: '#45475a' }}>1 lines</span>
          <span style={{ padding: '1px 6px', borderRadius: 4, fontSize: 8, fontWeight: 600, background: 'rgba(166,227,161,0.08)', border: '1px solid rgba(166,227,161,0.22)', color: '#a6e3a1', display: 'flex', alignItems: 'center', gap: 3 }}>
            <span style={{ width: 4, height: 4, borderRadius: '50%', background: '#a6e3a1', animation: 'statusPulse 1.8s ease-in-out infinite' }} />
            Live
          </span>
        </div>
      </div>
      <div style={{ flex: 1, padding: '5px 8px', fontFamily: '"SF Mono", "JetBrains Mono", monospace', fontSize: 8, lineHeight: 1.6, animation: 'logIn 0.5s ease-out 0.8s both' }}>
        <span style={{ color: '#45475a' }}>12:49:20.32</span>{' '}
        <span style={{ color: '#89b4fa', fontWeight: 600 }}>INFO</span>{' '}
        <span style={{ color: '#6c7086' }}>{'{"time":"2026-02-27T12:49:20.321493059Z","level":"INFO","prefix":"-","file":"http.go","line":"20","message":"Star'}</span>
        <br />
        <span style={{ color: '#6c7086', paddingLeft: 52 }}>{'ting api server on port:8080"}'}</span>
      </div>
    </div>
  )
}
