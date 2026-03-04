'use client'

import { useState, useEffect, useRef } from 'react'
import { Monitor, Apple, Terminal, Download, Shield, ChevronRight } from 'lucide-react'
import { PLATFORMS } from '@/lib/data'

const ICONS: Record<string, React.ComponentType<{ size?: number | string; style?: React.CSSProperties }>> = {
  'apple': Apple,
  'monitor': Monitor,
  'terminal': Terminal,
}

// ── Segmented OS selector ────────────────────────────────────────────────────
function OSSelector({
  platforms,
  active,
  onSelect,
}: {
  platforms: typeof PLATFORMS
  active: string
  onSelect: (id: string) => void
}) {
  return (
    <div style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 1,
      padding: '3px',
      borderRadius: 11,
      background: 'rgba(17,17,27,0.7)',
      border: '1px solid rgba(205,214,244,0.07)',
      backdropFilter: 'blur(12px)',
      boxShadow:
        'inset 0 1px 0 rgba(255,255,255,0.04), inset 0 -1px 0 rgba(0,0,0,0.3), 0 2px 12px rgba(0,0,0,0.4)',
    }}>
      {platforms.map(p => {
        const Icon = ICONS[p.icon] ?? Monitor
        const isActive = active === p.id
        return (
          <button
            key={p.id}
            onClick={() => onSelect(p.id)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              padding: '6px 14px',
              borderRadius: 8,
              fontSize: 12.5,
              fontWeight: isActive ? 550 : 440,
              fontFamily: '"Space Grotesk", -apple-system, sans-serif',
              letterSpacing: '-0.01em',
              cursor: 'pointer',
              border: 'none',
              transition: 'all 0.16s ease',
              color: isActive ? 'rgba(205,214,244,0.90)' : 'rgba(127,132,156,0.6)',
              background: isActive
                ? 'rgba(255,255,255,0.06)'
                : 'transparent',
              boxShadow: isActive
                ? 'inset 0 1px 0 rgba(255,255,255,0.09), inset 0 -1px 0 rgba(0,0,0,0.18), 0 1px 4px rgba(0,0,0,0.3)'
                : 'none',
            }}
          >
            <Icon size={12} style={{ opacity: isActive ? 0.8 : 0.45 }} />
            {p.name}
          </button>
        )
      })}
    </div>
  )
}

// ── Runtime module panel ─────────────────────────────────────────────────────
function RuntimePanel({
  platform,
  focused,
}: {
  platform: typeof PLATFORMS[0]
  focused: boolean
}) {
  const [hover, setHover] = useState(false)
  const Icon = ICONS[platform.icon] ?? Monitor

  // focused state amplifies the hover-like appearance, hover adds another layer on top
  const isElevated = focused || hover

  return (
    <div
      style={{
        position: 'relative',
        borderRadius: 14,
        overflow: 'hidden',
        background: 'rgba(17,17,27,0.72)',
        backdropFilter: 'blur(24px)',
        // Border brightens slightly when focused
        border: `1px solid ${hover
          ? 'rgba(205,214,244,0.13)'
          : focused
            ? 'rgba(205,214,244,0.10)'
            : 'rgba(205,214,244,0.07)'
          }`,
        // Shadow intensifies and panel lifts when focused
        boxShadow: hover
          ? 'inset 0 1px 0 rgba(255,255,255,0.10), inset 0 -1px 0 rgba(0,0,0,0.5), 0 4px 24px rgba(0,0,0,0.55), 0 1px 4px rgba(0,0,0,0.4), 0 0 32px rgba(180,190,254,0.04)'
          : focused
            ? 'inset 0 1px 0 rgba(255,255,255,0.08), inset 0 -1px 0 rgba(0,0,0,0.5), 0 6px 28px rgba(0,0,0,0.52), 0 2px 8px rgba(0,0,0,0.38), 0 0 24px rgba(180,190,254,0.035)'
            : 'inset 0 1px 0 rgba(255,255,255,0.05), inset 0 -1px 0 rgba(0,0,0,0.5), 0 2px 16px rgba(0,0,0,0.45)',
        // Subtle elevation lift when focused
        transform: isElevated ? 'translateY(-2px)' : 'translateY(0)',
        transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {/* Top specular edge */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0,
        height: 1,
        background: focused
          ? 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.11) 20%, rgba(255,255,255,0.16) 50%, rgba(255,255,255,0.11) 80%, transparent 100%)'
          : 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.08) 20%, rgba(255,255,255,0.12) 50%, rgba(255,255,255,0.08) 80%, transparent 100%)',
        pointerEvents: 'none',
        zIndex: 2,
        transition: 'opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
      }} />

      {/* Very soft internal glow — only visible when focused */}
      <div style={{
        position: 'absolute',
        inset: 0,
        borderRadius: 14,
        background: 'radial-gradient(ellipse 70% 40% at 50% 0%, rgba(180,190,254,0.028) 0%, transparent 70%)',
        pointerEvents: 'none',
        zIndex: 1,
        opacity: focused ? 1 : 0,
        transition: 'opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
      }} />

      {/* Inner depth layer */}
      <div style={{
        position: 'absolute',
        inset: 1,
        borderRadius: 13,
        background: 'linear-gradient(180deg, rgba(255,255,255,0.025) 0%, transparent 30%)',
        pointerEvents: 'none',
        zIndex: 1,
      }} />

      <div style={{ position: 'relative', zIndex: 3, padding: '28px 28px 24px' }}>

        {/* Header row */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14, marginBottom: 24 }}>
          {/* OS icon */}
          <div style={{
            width: 46,
            height: 46,
            borderRadius: 10,
            flexShrink: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(30,30,46,0.6)',
            border: '1px solid rgba(205,214,244,0.08)',
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06), 0 2px 8px rgba(0,0,0,0.3)',
          }}>
            <Icon size={20} style={{ color: 'rgba(180,190,254,0.55)' }} />
          </div>

          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              <span style={{
                fontSize: 15,
                fontWeight: 620,
                letterSpacing: '-0.022em',
                color: 'rgba(205,214,244,0.90)',
                fontFamily: '"Space Grotesk", -apple-system, sans-serif',
              }}>
                {platform.name}
              </span>
              <span style={{
                padding: '1px 6px',
                borderRadius: 4,
                fontSize: 9.5,
                fontWeight: 500,
                fontFamily: '"JetBrains Mono", monospace',
                letterSpacing: '0.06em',
                background: 'rgba(203,166,247,0.07)',
                border: '1px solid rgba(203,166,247,0.14)',
                color: 'rgba(203,166,247,0.55)',
              }}>
                PENDING
              </span>
            </div>
            {/* Arch line */}
            <div style={{
              fontFamily: '"JetBrains Mono", monospace',
              fontSize: 11,
              color: 'rgba(127,132,156,0.5)',
              letterSpacing: '0.02em',
            }}>
              {platform.arch.join(' · ')} · <span style={{ color: 'rgba(137,180,250,0.45)' }}>{platform.fileExt}</span>
            </div>
          </div>
        </div>

        {/* Hairline divider */}
        <div style={{
          height: 1,
          background: 'linear-gradient(90deg, transparent 0%, rgba(205,214,244,0.06) 30%, rgba(205,214,244,0.06) 70%, transparent 100%)',
          marginBottom: 20,
        }} />

        {/* Download action */}
        <button disabled style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '10px 14px',
          borderRadius: 9,
          border: '1px solid rgba(205,214,244,0.07)',
          background: 'rgba(30,30,46,0.5)',
          color: 'rgba(127,132,156,0.45)',
          cursor: 'not-allowed',
          fontSize: 13,
          fontWeight: 500,
          fontFamily: '"Space Grotesk", -apple-system, sans-serif',
          letterSpacing: '-0.01em',
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.04)',
          marginBottom: 20,
          transition: 'all 0.16s ease',
        }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
            <Download size={13} style={{ opacity: 0.4 }} />
            Download for {platform.name}
          </span>
          <span style={{
            fontSize: 10.5,
            fontFamily: '"JetBrains Mono", monospace',
            color: 'rgba(127,132,156,0.35)',
            letterSpacing: '0.04em',
          }}>
            soon
          </span>
        </button>

        {/* Checksum block */}
        <div style={{
          borderRadius: 8,
          border: '1px solid rgba(205,214,244,0.055)',
          background: 'rgba(8,8,15,0.45)',
          overflow: 'hidden',
        }}>
          {/* Block header */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '7px 12px',
            borderBottom: '1px solid rgba(205,214,244,0.04)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <Shield size={10} style={{ color: 'rgba(148,226,213,0.45)' }} />
              <span style={{
                fontSize: 10.5,
                fontWeight: 500,
                color: 'rgba(148,226,213,0.5)',
                fontFamily: '"JetBrains Mono", monospace',
                letterSpacing: '0.04em',
              }}>
                integrity
              </span>
            </div>
            <span style={{
              fontSize: 9.5,
              color: 'rgba(127,132,156,0.3)',
              fontFamily: '"JetBrains Mono", monospace',
              letterSpacing: '0.04em',
            }}>
              sha256
            </span>
          </div>

          {/* Terminal snippet */}
          <div style={{
            padding: '10px 12px',
            fontFamily: '"JetBrains Mono", monospace',
            fontSize: 10.5,
            lineHeight: 1.8,
            color: 'rgba(127,132,156,0.45)',
          }}>
            <span style={{ color: 'rgba(108,112,134,0.5)' }}># available at release</span><br />
            <span style={{ color: 'rgba(148,226,213,0.45)' }}>sha256sum</span>
            {' '}
            <span style={{ color: 'rgba(137,180,250,0.45)' }}>
              endfield-{'{' + 'version' + '}'}
            </span>
            <span style={{ color: 'rgba(116,199,236,0.45)' }}>{platform.fileExt}</span>
          </div>
        </div>

        {/* Footer note */}
        <p style={{
          marginTop: 14,
          fontSize: 11,
          color: 'rgba(108,112,134,0.45)',
          fontFamily: '"JetBrains Mono", monospace',
          letterSpacing: '0.02em',
          lineHeight: 1.6,
        }}>
          <span style={{ color: 'rgba(148,226,213,0.35)' }}>tauri</span>
          {' · '}
          <span style={{ color: 'rgba(137,180,250,0.35)' }}>rust</span>
          {' · '}
          no electron — minimal attack surface
        </p>
      </div>
    </div>
  )
}

// ── Connection line (visual connector from Features) ─────────────────────────
function ConnectorLine() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 0,
      marginBottom: 0,
      opacity: 0.4,
    }}>
      <div style={{
        width: 1,
        height: 48,
        background: 'linear-gradient(180deg, transparent 0%, rgba(203,166,247,0.25) 40%, rgba(180,190,254,0.2) 100%)',
      }} />
      <div style={{
        width: 5,
        height: 5,
        borderRadius: '50%',
        background: 'rgba(180,190,254,0.35)',
        boxShadow: '0 0 6px rgba(180,190,254,0.2)',
      }} />
    </div>
  )
}

// ── Main export ──────────────────────────────────────────────────────────────
export default function DownloadSection() {
  const [active, setActive] = useState('macos')
  const [focused, setFocused] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  const platform = PLATFORMS.find(p => p.id === active)!

  // Scroll-based focus: trigger when Download section is 30% into viewport
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setFocused(entry.isIntersecting)
      },
      {
        // Fire when 30% of section is visible
        threshold: 0.15,
        // Start triggering slightly before full entry for smoother feel
        rootMargin: '0px 0px -10% 0px',
      }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      {/*
        Background attenuation overlay — covers everything above this section.
        When Download is focused, a very subtle dark veil settles over the
        upper page content, quieting the visual noise of the control plane.
        Positioned fixed so it covers the full viewport above, fading out at
        the bottom so it doesn't bleed into the Download section itself.
      */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          // Covers top ~60% of viewport — attenuates Hero + Features
          height: '65vh',
          background: 'linear-gradient(180deg, rgba(0,0,4,0.18) 0%, rgba(0,0,4,0.10) 55%, transparent 100%)',
          pointerEvents: 'none',
          zIndex: 0,
          // Desaturation via filter — extremely subtle, just takes the edge off
          backdropFilter: focused ? 'saturate(0.88) brightness(0.93)' : 'saturate(1) brightness(1)',
          WebkitBackdropFilter: focused ? 'saturate(0.88) brightness(0.93)' : 'saturate(1) brightness(1)',
          opacity: focused ? 1 : 0,
          transition: 'opacity 550ms cubic-bezier(0.16, 1, 0.3, 1), backdrop-filter 550ms cubic-bezier(0.16, 1, 0.3, 1)',
          willChange: 'opacity',
        }}
      />

      <section
        ref={sectionRef}
        id="download"
        style={{
          position: 'relative',
          background: 'linear-gradient(180deg, transparent 0%, rgba(8,8,15,0.15) 15%, rgba(8,8,15,0.0) 40%, transparent 100%)',
        }}
      >
        {/* Top gradient mask — dissolves section edge */}
        <div style={{
          position: 'absolute',
          top: 0, left: 0, right: 0,
          height: 120,
          background: 'linear-gradient(180deg, rgba(8,8,15,0.25) 0%, transparent 100%)',
          pointerEvents: 'none',
          zIndex: 1,
        }} />

        <div style={{
          position: 'relative',
          zIndex: 2,
          maxWidth: 1200,
          margin: '0 auto',
          padding: '0 28px 100px',
        }}>

          {/* ── Connector from above ── */}
          <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 20, marginBottom: 40 }}>
            <ConnectorLine />
          </div>

          {/* ── Section label + headline ── */}
          <div className="reveal" style={{ textAlign: 'center', marginBottom: 40 }}>

            {/* System path label */}
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              marginBottom: 20,
            }}>
              <span style={{
                fontFamily: '"JetBrains Mono", monospace',
                fontSize: 10,
                color: 'rgba(108,112,134,0.5)',
                letterSpacing: '0.08em',
              }}>
                endfield
              </span>
              <ChevronRight size={9} style={{ color: 'rgba(108,112,134,0.35)' }} />
              <span style={{
                fontFamily: '"JetBrains Mono", monospace',
                fontSize: 10,
                // Slightly more visible when focused — release node is active
                color: focused ? 'rgba(180,190,254,0.60)' : 'rgba(180,190,254,0.45)',
                letterSpacing: '0.08em',
                transition: 'color 500ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}>
                releases
              </span>
            </div>

            <h2 style={{
              fontSize: 'clamp(24px, 3vw, 36px)',
              fontWeight: 700,
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
              color: 'rgba(205,214,244,0.85)',
              fontFamily: '"Space Grotesk", -apple-system, sans-serif',
              marginBottom: 10,
            }}>
              Native on every platform
            </h2>
            <p style={{
              fontSize: 13.5,
              color: 'rgba(127,132,156,0.55)',
              fontFamily: '"Space Grotesk", -apple-system, sans-serif',
              letterSpacing: '-0.01em',
            }}>
              Built with Tauri — small footprint, native performance.
            </p>
          </div>

          {/* ── OS Selector ── */}
          <div className="reveal" style={{
            display: 'flex',
            justifyContent: 'center',
            marginBottom: 24,
          }}>
            <OSSelector
              platforms={PLATFORMS}
              active={active}
              onSelect={setActive}
            />
          </div>

          {/* ── Runtime panel ── */}
          <div className="reveal" style={{ maxWidth: 440, margin: '0 auto' }}>
            {PLATFORMS.map(p => (
              <div
                key={p.id}
                hidden={active !== p.id}
                style={{ display: active === p.id ? 'block' : 'none' }}
              >
                <RuntimePanel platform={p} focused={focused} />
              </div>
            ))}
          </div>

          {/* ── Bottom connector node ── */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            marginTop: 48,
            opacity: 0.25,
          }}>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 0,
            }}>
              <div style={{
                width: 5,
                height: 5,
                borderRadius: '50%',
                background: 'rgba(127,132,156,0.4)',
              }} />
              <div style={{
                width: 1,
                height: 40,
                background: 'linear-gradient(180deg, rgba(127,132,156,0.2) 0%, transparent 100%)',
              }} />
            </div>
          </div>

        </div>
      </section>
    </>
  )
}
