'use client'

import { useRef, useEffect, useState } from 'react'
import { Puzzle, Network, FileCode, Terminal, Box, Rocket } from 'lucide-react'
import { FEATURES } from '@/lib/data'

/* ─── Icon map ────────────────────────────────────────────────────── */
const ICONS: Record<string, React.FC<{ size?: number; strokeWidth?: number }>> = {
  'puzzle': Puzzle,
  'network': Network,
  'file-code': FileCode,
  'terminal': Terminal,
  'box': Box,
  'rocket': Rocket,
}

/* ─── Module registry metadata ────────────────────────────────────── */
type StatusKey = 'active' | 'live' | 'stable' | 'beta'

const MODULE_META: Record<string, { label: string; status: StatusKey; version: string }> = {
  'addons': { label: 'CORE', status: 'stable', version: 'v1.4.2' },
  'graph': { label: 'RUNTIME', status: 'live', version: 'v2.1.0' },
  'yaml': { label: 'CORE', status: 'active', version: 'v1.9.1' },
  'logs': { label: 'LIVE', status: 'live', version: 'v1.2.8' },
  'namespaces': { label: 'SYSTEM', status: 'stable', version: 'v1.0.5' },
  'production': { label: 'RUNTIME', status: 'beta', version: 'v0.8.0' },
}

const STATUS_COLOR: Record<StatusKey, string> = {
  active: '#a6e3a1',
  live: '#89dceb',
  stable: '#94e2d5',
  beta: '#fab387',
}

/* ─── Connection topology: dependency graph between modules ──────── */
const CONNECTIONS: [string, string][] = [
  ['addons', 'graph'],
  ['addons', 'yaml'],
  ['graph', 'namespaces'],
  ['yaml', 'logs'],
  ['namespaces', 'production'],
  ['logs', 'production'],
]

/* ─── Layout order: 3×2 horizontal grid ─────────────────────────── */
const ROW_1 = ['addons', 'graph', 'yaml']
const ROW_2 = ['logs', 'namespaces', 'production']

/* ─── System bus entries shown in header ────────────────────────── */
const BUS_ENTRIES: { label: string; status: StatusKey }[] = [
  { label: 'api-server', status: 'live' },
  { label: 'scheduler', status: 'active' },
  { label: 'etcd', status: 'stable' },
  { label: 'ctrl-manager', status: 'live' },
  { label: 'kubelet', status: 'stable' },
]

/* ══════════════════════════════════════════════════════════════════ */
export default function FeatureGrid() {
  const row1 = FEATURES
    .filter(f => ROW_1.includes(f.id))
    .sort((a, b) => ROW_1.indexOf(a.id) - ROW_1.indexOf(b.id))
  const row2 = FEATURES
    .filter(f => ROW_2.includes(f.id))
    .sort((a, b) => ROW_2.indexOf(a.id) - ROW_2.indexOf(b.id))

  const cardRefs = useRef<Record<string, HTMLElement | null>>({})
  const gridRef = useRef<HTMLDivElement>(null)
  const [lines, setLines] = useState<
    { d: string; key: string }[]
  >([])

  useEffect(() => {
    function compute() {
      if (!gridRef.current) return
      const gridRect = gridRef.current.getBoundingClientRect()
      const next: { d: string; key: string }[] = []

      for (const [fromId, toId] of CONNECTIONS) {
        const fromEl = cardRefs.current[fromId]
        const toEl = cardRefs.current[toId]
        if (!fromEl || !toEl) continue

        const fr = fromEl.getBoundingClientRect()
        const tr = toEl.getBoundingClientRect()

        const x1 = fr.left + fr.width / 2 - gridRect.left
        const y1 = fr.top + fr.height - gridRect.top
        const x2 = tr.left + tr.width / 2 - gridRect.left
        const y2 = tr.top - gridRect.top

        const isStraight = Math.abs(x1 - x2) < 6
        const cpY = (y1 + y2) / 2
        const d = isStraight
          ? `M ${x1} ${y1} L ${x2} ${y2}`
          : `M ${x1} ${y1} C ${x1} ${cpY}, ${x2} ${cpY}, ${x2} ${y2}`

        next.push({ d, key: `${fromId}-${toId}` })
      }
      setLines(next)
    }

    compute()
    const ro = new ResizeObserver(compute)
    if (gridRef.current) ro.observe(gridRef.current)
    window.addEventListener('resize', compute)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', compute)
    }
  }, [])

  return (
    <section id="features" style={{ position: 'relative' }}>

      {/* Depth-2 background layer */}
      <div aria-hidden style={{
        position: 'absolute',
        inset: 0,
        background: [
          'linear-gradient(180deg,',
          '  rgba(0,0,0,0) 0%,',
          '  rgba(0,0,10,0.36) 6%,',
          '  rgba(0,0,10,0.36) 94%,',
          '  rgba(0,0,0,0) 100%)',
        ].join(''),
        pointerEvents: 'none',
        zIndex: 0,
      }} />

      {/* Denser dot grid — creates depth-2 feel vs hero */}
      <div aria-hidden style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'radial-gradient(circle, rgba(205,214,244,0.036) 1px, transparent 1px)',
        backgroundSize: '20px 20px',
        pointerEvents: 'none',
        zIndex: 0,
      }} />

      <div style={{
        maxWidth: 1200,
        margin: '0 auto',
        padding: '88px 28px 80px',
        position: 'relative',
        zIndex: 1,
      }}>

        {/* ══ HEADER — left: titles, right: system bus ══ */}
        <div className="reveal" style={{
          display: 'grid',
          gridTemplateColumns: '1fr auto',
          alignItems: 'start',
          gap: 48,
          marginBottom: 60,
          paddingBottom: 32,
          borderBottom: '1px solid var(--border-subtle)',
        }}>

          {/* Left */}
          <div>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 6, marginBottom: 22,
            }}>
              {['endfield', 'system', 'modules'].map((seg, i, arr) => (
                <span key={seg} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 10,
                    letterSpacing: '0.14em',
                    color: i === arr.length - 1 ? 'rgba(180,190,254,0.65)' : 'var(--text-subtle)',
                  }}>
                    {seg}
                  </span>
                  {i < arr.length - 1 && (
                    <span style={{ color: 'var(--border-strong)', fontSize: 11, lineHeight: 1 }}>/</span>
                  )}
                </span>
              ))}
            </div>

            <h2 style={{
              fontSize: 'clamp(22px, 2.6vw, 30px)',
              fontWeight: 700,
              letterSpacing: '-0.03em',
              lineHeight: 1.08,
              color: 'var(--text-primary)',
              marginBottom: 16,
            }}>
              Control plane capabilities
            </h2>

            <p style={{
              fontSize: 13,
              color: 'var(--text-subtle)',
              lineHeight: 1.75,
              fontFamily: 'var(--font-mono)',
              letterSpacing: '0.01em',
              maxWidth: 380,
            }}>
              Runtime modules for infrastructure orchestration.<br />
              Each component is independently addressable.
            </p>
          </div>

          {/* Right: system bus */}
          <SystemBus />
        </div>

        {/* ══ MODULE GRID ══ */}
        <div ref={gridRef} style={{ position: 'relative' }}>

          {/* SVG connection lines */}
          <svg
            aria-hidden
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              pointerEvents: 'none',
              zIndex: 0,
              overflow: 'visible',
            }}
          >
            {lines.map(l => (
              <path
                key={l.key}
                d={l.d}
                stroke="rgba(180,190,254,0.07)"
                strokeWidth="1"
                fill="none"
                strokeDasharray="3 7"
              />
            ))}
          </svg>

          {/* Row 1 */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
          }}>
            {row1.map((feat, i) => (
              <ModuleCard
                key={feat.id}
                feat={feat}
                meta={MODULE_META[feat.id]}
                statusColor={STATUS_COLOR[MODULE_META[feat.id].status]}
                delay={i * 0.07}
                position={{ row: 0, col: i, totalCols: 3, totalRows: 2 }}
                cardRef={el => { cardRefs.current[feat.id] = el }}
              />
            ))}
          </div>

          {/* Row 2 */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
          }}>
            {row2.map((feat, i) => (
              <ModuleCard
                key={feat.id}
                feat={feat}
                meta={MODULE_META[feat.id]}
                statusColor={STATUS_COLOR[MODULE_META[feat.id].status]}
                delay={0.21 + i * 0.07}
                position={{ row: 1, col: i, totalCols: 3, totalRows: 2 }}
                cardRef={el => { cardRefs.current[feat.id] = el }}
              />
            ))}
          </div>
        </div>

        {/* ══ FOOTER STATUS RAIL ══ */}
        <div className="reveal" style={{
          marginTop: 0,
          borderTop: '1px solid var(--border-subtle)',
          paddingTop: 16,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 12,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <span style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 9.5,
              color: 'var(--text-subtle)',
              letterSpacing: '0.12em',
            }}>
              6 MODULES REGISTERED
            </span>
            <span style={{ width: 1, height: 10, background: 'var(--border-default)' }} />
            <span style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 9.5,
              color: 'var(--text-subtle)',
              letterSpacing: '0.10em',
            }}>
              RUNTIME v0.1.0-alpha
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            {(Object.keys(STATUS_COLOR) as StatusKey[]).map(s => (
              <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <span style={{
                  width: 5, height: 5, borderRadius: '50%',
                  background: STATUS_COLOR[s],
                  boxShadow: `0 0 4px ${STATUS_COLOR[s]}50`,
                }} />
                <span style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 9,
                  color: 'var(--text-subtle)',
                  letterSpacing: '0.10em',
                  textTransform: 'uppercase',
                }}>
                  {s}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════════════
   SYSTEM BUS WIDGET
══════════════════════════════════════════════════════════════════ */
function SystemBus() {
  return (
    <div style={{
      background: 'rgba(17,17,27,0.72)',
      border: '1px solid var(--border-default)',
      borderRadius: 8,
      padding: '14px 16px',
      minWidth: 210,
      flexShrink: 0,
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 12,
        paddingBottom: 10,
        borderBottom: '1px solid var(--border-subtle)',
      }}>
        <span style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 9.5,
          letterSpacing: '0.12em',
          color: 'var(--text-subtle)',
        }}>
          SYSTEM BUS
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <span style={{
            width: 5, height: 5, borderRadius: '50%',
            background: '#a6e3a1',
            boxShadow: '0 0 4px #a6e3a170',
          }} />
          <span style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 9,
            color: '#a6e3a1',
            letterSpacing: '0.10em',
          }}>
            RUNNING
          </span>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {BUS_ENTRIES.map((entry, i) => (
          <div key={entry.label} style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <span style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 9.5,
                color: 'var(--text-subtle)',
                opacity: 0.4,
                minWidth: 16,
              }}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <span style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 10.5,
                color: 'var(--ctp-subtext0)',
                letterSpacing: '0.01em',
              }}>
                {entry.label}
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <span style={{
                width: 4, height: 4, borderRadius: '50%',
                background: STATUS_COLOR[entry.status],
                flexShrink: 0,
              }} />
              <span style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 9,
                color: STATUS_COLOR[entry.status],
                letterSpacing: '0.08em',
                opacity: 0.75,
              }}>
                {entry.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════════════════════════════
   MODULE CARD
══════════════════════════════════════════════════════════════════ */
type Position = { row: number; col: number; totalCols: number; totalRows: number }

function ModuleCard({
  feat, meta, statusColor, delay, position, cardRef,
}: {
  feat: any
  meta: { label: string; status: StatusKey; version: string }
  statusColor: string
  delay: number
  position: Position
  cardRef: (el: HTMLElement | null) => void
}) {
  const Icon = ICONS[feat.icon] ?? Puzzle
  const { row, col, totalCols, totalRows } = position

  const tl = row === 0 && col === 0
  const tr = row === 0 && col === totalCols - 1
  const bl = row === totalRows - 1 && col === 0
  const br = row === totalRows - 1 && col === totalCols - 1
  const borderRadius = `${tl ? 8 : 0}px ${tr ? 8 : 0}px ${br ? 8 : 0}px ${bl ? 8 : 0}px`

  return (
    <article
      ref={cardRef as any}
      className="reveal"
      style={{
        background: 'rgba(24,24,37,0.52)',
        border: '1px solid var(--border-default)',
        borderRadius,
        padding: '24px 22px 20px',
        position: 'relative',
        overflow: 'hidden',
        transition: 'border-color 0.18s ease, background 0.18s ease, transform 0.18s cubic-bezier(0.22,1,0.36,1)',
        animationDelay: `${delay}s`,
        cursor: 'default',
        zIndex: 1,
        marginTop: row > 0 ? -1 : 0,
        marginLeft: col > 0 ? -1 : 0,
      }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLElement
        el.style.borderColor = 'var(--border-strong)'
        el.style.background = 'rgba(49,50,68,0.48)'
        el.style.transform = 'translateY(-2px)'
        el.style.zIndex = '2'
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLElement
        el.style.borderColor = 'var(--border-default)'
        el.style.background = 'rgba(24,24,37,0.52)'
        el.style.transform = 'translateY(0)'
        el.style.zIndex = '1'
      }}
    >
      {/* Graph-paper texture */}
      <div aria-hidden style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: [
          'linear-gradient(rgba(205,214,244,0.022) 1px, transparent 1px)',
          'linear-gradient(90deg, rgba(205,214,244,0.022) 1px, transparent 1px)',
        ].join(', '),
        backgroundSize: '36px 36px',
        pointerEvents: 'none',
      }} />

      {/* Top accent line — per-module color */}
      <div aria-hidden style={{
        position: 'absolute',
        top: 0, left: 0, right: 0,
        height: 1,
        background: `linear-gradient(90deg,
          transparent 0%,
          ${feat.color}28 35%,
          ${feat.color}14 65%,
          transparent 100%)`,
        pointerEvents: 'none',
      }} />

      {/* Header row */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 18,
        position: 'relative',
        zIndex: 1,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
          <span style={{
            width: 6, height: 6, borderRadius: '50%',
            background: statusColor,
            flexShrink: 0,
          }} />
          <span style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 9.5,
            letterSpacing: '0.14em',
            color: 'var(--text-subtle)',
            textTransform: 'uppercase',
          }}>
            {meta.label}
          </span>
        </div>

        <span style={{
          width: 30, height: 30, borderRadius: 6,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: 'rgba(17,17,27,0.8)',
          border: '1px solid var(--border-default)',
        }}>
          <Icon size={13} strokeWidth={1.5} style={{ color: feat.color, opacity: 0.85 }} />
        </span>
      </div>

      {/* Title */}
      <h3 style={{
        fontSize: 14.5,
        fontWeight: 600,
        letterSpacing: '-0.022em',
        color: 'var(--text-primary)',
        marginBottom: 8,
        lineHeight: 1.2,
        position: 'relative',
        zIndex: 1,
      }}>
        {feat.title}
      </h3>

      {/* Description — 2-line cap */}
      <p style={{
        fontSize: 12.5,
        color: 'var(--text-muted)',
        lineHeight: 1.65,
        position: 'relative',
        zIndex: 1,
        letterSpacing: '0.004em',
        display: '-webkit-box',
        WebkitLineClamp: 2,
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
      }}>
        {feat.description}
      </p>

      {/* Footer rail */}
      <div style={{
        marginTop: 18,
        paddingTop: 12,
        borderTop: '1px solid var(--border-subtle)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'relative',
        zIndex: 1,
      }}>
        <span style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 9.5,
          color: 'var(--text-subtle)',
          letterSpacing: '0.07em',
          opacity: 0.55,
        }}>
          {feat.id}
        </span>
        <span style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 9.5,
          color: 'var(--text-subtle)',
          letterSpacing: '0.06em',
          opacity: 0.4,
        }}>
          {meta.version}
        </span>
      </div>
    </article>
  )
}
