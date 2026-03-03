'use client'

import { useEffect, useRef, useState } from 'react'

// ─── Sub-components ───────────────────────────────────────────────────────────

type PillVariant = 'active' | 'stable' | 'beta' | 'planned' | 'ready'

const PILL_STYLES: Record<PillVariant, { bg: string; text: string; dot: string }> = {
  active: { bg: 'rgba(166,227,161,0.08)', text: 'rgba(166,227,161,0.85)', dot: '#a6e3a1' },
  stable: { bg: 'rgba(137,180,250,0.08)', text: 'rgba(137,180,250,0.80)', dot: '#89b4fa' },
  beta: { bg: 'rgba(249,226,175,0.08)', text: 'rgba(249,226,175,0.75)', dot: '#f9e2af' },
  planned: { bg: 'rgba(108,112,134,0.10)', text: 'rgba(108,112,134,0.70)', dot: '#6c7086' },
  ready: { bg: 'rgba(148,226,213,0.08)', text: 'rgba(148,226,213,0.80)', dot: '#94e2d5' },
}

function StatusPill({ label, variant }: { label: string; variant: PillVariant }) {
  const s = PILL_STYLES[variant]
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      padding: '2px 8px', borderRadius: 5,
      fontFamily: 'var(--font-mono)', fontSize: 10.5, fontWeight: 500,
      letterSpacing: '0.04em',
      background: s.bg, color: s.text,
      border: `1px solid ${s.dot}22`,
    }}>
      <span style={{
        width: 5, height: 5, borderRadius: '50%',
        background: s.dot,
        boxShadow: `0 0 5px ${s.dot}99`,
        flexShrink: 0,
      }} />
      {label}
    </span>
  )
}

interface ChannelItem {
  label: string
  href: string
  status: PillVariant
}

function ChannelLink({ item }: { item: ChannelItem }) {
  const [hovered, setHovered] = useState(false)
  return (
    <a
      href={item.href}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '5px 9px', borderRadius: 6,
        textDecoration: 'none', cursor: 'pointer',
        transition: 'background 0.14s ease, box-shadow 0.14s ease',
        background: hovered ? 'rgba(205,214,244,0.04)' : 'transparent',
        boxShadow: hovered
          ? 'inset 0 0 0 1px rgba(180,190,254,0.14), inset 1px 0 0 rgba(137,180,250,0.22)'
          : 'none',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{
          width: 4, height: 4, borderRadius: '50%',
          background: PILL_STYLES[item.status].dot,
          flexShrink: 0, opacity: 0.7,
          boxShadow: hovered ? `0 0 5px ${PILL_STYLES[item.status].dot}` : 'none',
          transition: 'box-shadow 0.14s ease',
        }} />
        <span style={{
          fontFamily: 'var(--font-mono)', fontSize: 11.5,
          color: hovered ? 'rgba(205,214,244,0.88)' : 'rgba(163,174,208,0.60)',
          letterSpacing: '0.012em',
          transition: 'color 0.14s ease',
        }}>
          # {item.label.toLowerCase().replace(/ /g, '-')}
        </span>
      </div>
      <StatusPill label={item.status} variant={item.status} />
    </a>
  )
}

// ─── Main Footer ──────────────────────────────────────────────────────────────

const CHANNELS: ChannelItem[] = [
  { label: 'Overview', href: '#', status: 'stable' },
  { label: 'Features', href: '#features', status: 'stable' },
  { label: 'Download', href: '#download', status: 'beta' },
  { label: 'Docs', href: '#', status: 'planned' },
  { label: 'GitHub', href: '#', status: 'active' },
  { label: 'Roadmap', href: '#', status: 'planned' },
  { label: 'Pricing', href: '#', status: 'planned' },
]

const STATUS_ROWS: { label: string; state: string; variant: PillVariant }[] = [
  { label: 'cluster bridge', state: 'ready', variant: 'ready' },
  { label: 'graph engine', state: 'active', variant: 'active' },
  { label: 'yaml apply', state: 'stable', variant: 'stable' },
  { label: 'addons', state: 'beta', variant: 'beta' },
]

const META_ROWS = [
  ['build', 'v0.1.0-alpha'],
  ['runtime', 'tauri 2.x'],
  ['arch', 'universal'],
  ['commit', 'a3f9c12'],
]

export default function Footer() {
  const scanRef = useRef<HTMLDivElement>(null)
  const [ts, setTs] = useState('')
  const [latency, setLatency] = useState('--ms')

  useEffect(() => {
    setTs(new Date().toISOString().slice(0, 19).replace('T', ' '))
    setLatency(`${24 + Math.floor(Math.random() * 18)}ms`)
  }, [])

  // Slow scanline animation
  useEffect(() => {
    let raf: number
    let pos = -10
    const el = scanRef.current
    if (!el) return
    const tick = () => {
      pos = (pos + 0.12) % 110
      el.style.top = `${pos}%`
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <footer style={{ position: 'relative', marginTop: 0 }}>

      {/* Bottom black fade */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: 120,
        background: 'linear-gradient(to bottom, transparent 0%, #04040a 100%)',
        pointerEvents: 'none', zIndex: 10,
      }} />

      {/* Top separator — bright lens edge */}
      <div style={{
        height: 1,
        background: 'linear-gradient(90deg, transparent 0%, rgba(137,180,250,0.18) 20%, rgba(180,190,254,0.28) 50%, rgba(137,180,250,0.18) 80%, transparent 100%)',
      }} />

      {/* Main footer glass body */}
      <div style={{
        position: 'relative', overflow: 'hidden',
        background: [
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.88' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.018'/%3E%3C/svg%3E\")",
          'radial-gradient(ellipse 90% 60% at 50% 0%, rgba(137,180,250,0.03) 0%, transparent 55%)',
          'rgba(8, 8, 15, 0.92)',
        ].join(', '),
        backgroundSize: '200px 200px, 100% 100%, 100% 100%',
        backdropFilter: 'blur(24px) saturate(1.3)',
        WebkitBackdropFilter: 'blur(24px) saturate(1.3)',
        borderTop: '1px solid rgba(205,214,244,0.04)',
        boxShadow: [
          'inset 0 1px 0 rgba(180,190,254,0.07)',
          'inset 0 -1px 0 rgba(0,0,20,0.60)',
        ].join(', '),
      }}>

        {/* Slow scanline */}
        <div
          ref={scanRef}
          style={{
            position: 'absolute', left: 0, right: 0,
            height: 1,
            background: 'linear-gradient(90deg, transparent 0%, rgba(137,180,250,0.025) 30%, rgba(180,190,254,0.03) 50%, rgba(137,180,250,0.025) 70%, transparent 100%)',
            pointerEvents: 'none', zIndex: 0,
          }}
        />

        <div style={{
          maxWidth: 1140, margin: '0 auto',
          padding: '48px 28px 72px',
          display: 'grid',
          gridTemplateColumns: 'minmax(0,1.2fr) minmax(0,1fr) minmax(0,1.1fr)',
          gap: 40,
          position: 'relative', zIndex: 1,
        }}
          className="footer-grid"
        >

          {/* ── LEFT: Brand + build meta ─────────────────────────── */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

            {/* Brand row */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                {/* Logo mark */}
                <div style={{
                  width: 30, height: 30, borderRadius: 8, flexShrink: 0,
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.09)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.09), 0 2px 8px rgba(0,0,0,0.40)',
                }}>
                  <svg width="15" height="15" viewBox="0 0 14 14" fill="none">
                    <circle cx="7" cy="3.8" r="2.2" fill="rgba(203,166,247,0.9)" />
                    <circle cx="2.8" cy="10.2" r="1.6" fill="rgba(137,180,250,0.8)" />
                    <circle cx="11.2" cy="10.2" r="1.6" fill="rgba(148,226,213,0.8)" />
                    <line x1="7" y1="3.8" x2="2.8" y2="10.2" stroke="rgba(205,214,244,0.18)" strokeWidth="0.8" />
                    <line x1="7" y1="3.8" x2="11.2" y2="10.2" stroke="rgba(205,214,244,0.18)" strokeWidth="0.8" />
                    <line x1="2.8" y1="10.2" x2="11.2" y2="10.2" stroke="rgba(205,214,244,0.10)" strokeWidth="0.6" />
                  </svg>
                </div>

                <span style={{
                  fontFamily: 'var(--font-sans)', fontSize: 14.5, fontWeight: 640,
                  letterSpacing: '-0.028em', color: 'rgba(210,220,248,0.92)',
                }}>Endfield</span>

                <span style={{
                  padding: '2px 7px', borderRadius: 4,
                  fontFamily: 'var(--font-mono)', fontSize: 9, fontWeight: 600,
                  letterSpacing: '0.10em',
                  background: 'rgba(203,166,247,0.08)',
                  border: '1px solid rgba(203,166,247,0.18)',
                  color: 'rgba(203,166,247,0.72)',
                }}>ALPHA</span>
              </div>

              <p style={{
                fontFamily: 'var(--font-sans)', fontSize: 12.5,
                color: 'rgba(127,132,156,0.72)',
                letterSpacing: '-0.01em', lineHeight: 1.5,
              }}>
                Infra IDE for Kubernetes — Built with Tauri
              </p>
            </div>

            {/* Build meta card */}
            <div style={{
              borderRadius: 9,
              background: 'rgba(17,17,27,0.60)',
              border: '1px solid rgba(205,214,244,0.06)',
              boxShadow: 'inset 0 1px 0 rgba(205,214,244,0.05), inset 0 -1px 0 rgba(0,0,20,0.22)',
              overflow: 'hidden',
            }}>
              {/* Card header */}
              <div style={{
                padding: '6px 12px',
                borderBottom: '1px solid rgba(205,214,244,0.05)',
                display: 'flex', alignItems: 'center', gap: 6,
              }}>
                <span style={{
                  fontFamily: 'var(--font-mono)', fontSize: 9.5,
                  letterSpacing: '0.09em', fontWeight: 600,
                  color: 'rgba(108,112,134,0.70)',
                }}>BUILD META</span>
                <span style={{
                  width: 4, height: 4, borderRadius: '50%',
                  background: '#a6e3a1', boxShadow: '0 0 4px #a6e3a199',
                  marginLeft: 'auto',
                }} />
              </div>
              {/* Meta rows */}
              <div style={{ padding: '8px 12px', display: 'flex', flexDirection: 'column', gap: 4 }}>
                {META_ROWS.map(([key, val]) => (
                  <div key={key} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{
                      fontFamily: 'var(--font-mono)', fontSize: 10.5,
                      color: 'rgba(108,112,134,0.55)', letterSpacing: '0.02em',
                      width: 50, flexShrink: 0,
                    }}>{key}</span>
                    <span style={{
                      fontFamily: 'var(--font-mono)', fontSize: 10.5,
                      color: 'rgba(163,174,208,0.72)', letterSpacing: '0.02em',
                    }}>{val}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Copyright */}
            <p style={{
              fontFamily: 'var(--font-mono)', fontSize: 10.5,
              color: 'rgba(88,91,112,0.60)', letterSpacing: '0.02em', marginTop: 4,
            }}>
              © {new Date().getFullYear()} Endfield · All rights reserved
            </p>
          </div>

          {/* ── MIDDLE: Channels ─────────────────────────────────── */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 8,
              marginBottom: 12,
            }}>
              <span style={{
                fontFamily: 'var(--font-mono)', fontSize: 9.5,
                letterSpacing: '0.09em', fontWeight: 600,
                color: 'rgba(108,112,134,0.65)',
              }}>CHANNELS</span>
              <div style={{
                flex: 1, height: 1,
                background: 'linear-gradient(90deg, rgba(205,214,244,0.08) 0%, transparent 100%)',
              }} />
            </div>
            {CHANNELS.map(item => (
              <ChannelLink key={item.label} item={item} />
            ))}
          </div>

          {/* ── RIGHT: System status ──────────────────────────────── */}
          <div>
            {/* Glass status card */}
            <div style={{
              borderRadius: 10,
              background: [
                'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(137,180,250,0.04) 0%, transparent 55%)',
                'rgba(14,14,24,0.78)',
              ].join(', '),
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              border: '1px solid rgba(205,214,244,0.07)',
              boxShadow: [
                'inset 0 1.5px 0 rgba(180,190,254,0.12)',
                'inset 0 -1px 0 rgba(0,0,28,0.45)',
                'inset 1px 0 0 rgba(180,190,254,0.04)',
                'inset -1px 0 0 rgba(180,190,254,0.04)',
                '0 4px 24px rgba(0,0,0,0.38)',
                '0 0 0 1px rgba(50,60,140,0.06)',
              ].join(', '),
              overflow: 'hidden',
            }}>
              {/* Card title bar */}
              <div style={{
                padding: '9px 14px',
                borderBottom: '1px solid rgba(205,214,244,0.06)',
                display: 'flex', alignItems: 'center', gap: 8,
                background: 'rgba(255,255,255,0.015)',
              }}>
                <span style={{
                  fontFamily: 'var(--font-mono)', fontSize: 9.5,
                  letterSpacing: '0.10em', fontWeight: 600,
                  color: 'rgba(137,180,250,0.70)',
                }}>SYSTEM STATUS</span>
                <div style={{ flex: 1 }} />
                {/* Window dots */}
                {['#f38ba8', '#f9e2af', '#a6e3a1'].map((c, i) => (
                  <div key={i} style={{ width: 6, height: 6, borderRadius: '50%', background: c, opacity: 0.55 }} />
                ))}
              </div>

              {/* Status rows */}
              <div style={{ padding: '10px 14px', display: 'flex', flexDirection: 'column', gap: 6 }}>
                {STATUS_ROWS.map(row => (
                  <div key={row.label} style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10,
                    padding: '4px 0',
                    borderBottom: '1px solid rgba(205,214,244,0.035)',
                  }}>
                    <span style={{
                      fontFamily: 'var(--font-mono)', fontSize: 10.5,
                      color: 'rgba(127,132,156,0.72)', letterSpacing: '0.01em',
                      whiteSpace: 'nowrap',
                    }}>
                      {row.label}
                    </span>
                    <StatusPill label={row.state} variant={row.variant} />
                  </div>
                ))}
              </div>

              {/* Event log */}
              <div style={{
                padding: '8px 14px 12px',
                borderTop: '1px solid rgba(205,214,244,0.04)',
                display: 'flex', flexDirection: 'column', gap: 3,
              }}>
                <div style={{
                  fontFamily: 'var(--font-mono)', fontSize: 9,
                  letterSpacing: '0.08em', fontWeight: 600,
                  color: 'rgba(88,91,112,0.55)',
                  marginBottom: 4,
                }}>EVENT LOG</div>
                {[
                  { prefix: 'event', value: 'footer_rendered', accent: false },
                  { prefix: 'latency', value: latency, accent: true },
                  { prefix: 'index', value: 'ready', accent: false },
                  { prefix: 'ts', value: ts, accent: false },
                ].map((line, i) => (
                  <div key={i} style={{
                    fontFamily: 'var(--font-mono)', fontSize: 10,
                    lineHeight: 1.55, whiteSpace: 'nowrap',
                    overflow: 'hidden', textOverflow: 'ellipsis',
                    color: line.accent ? 'rgba(137,180,250,0.60)' : 'rgba(88,91,112,0.55)',
                  }}>
                    <span style={{ color: 'rgba(108,112,134,0.40)' }}>{'>_'} </span>
                    <span style={{ color: 'rgba(108,112,134,0.52)' }}>{line.prefix}</span>
                    <span style={{ color: 'rgba(88,91,112,0.40)' }}>: </span>
                    {line.value}
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Responsive styles */}
      <style>{`
        @media (max-width: 860px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 580px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
            padding-left: 20px !important;
            padding-right: 20px !important;
          }
        }
      `}</style>
    </footer>
  )
}
