import React from 'react'

type TransitionVariant =
  | 'hero-to-features'
  | 'features-to-download'
  | 'download-to-faq'
  | 'faq-to-footer'

interface SectionTransitionProps {
  variant: TransitionVariant
  label?: string
}

// Hairline divider — full-width gradient from transparent → faint → transparent
function HairlineDivider({ color = 'rgba(180,190,254,0.18)', glow = false }: { color?: string; glow?: boolean }) {
  return (
    <div
      style={{
        height: 1,
        background: `linear-gradient(90deg,
          transparent     0%,
          ${color}        20%,
          ${color.replace(/[\d.]+\)$/, '1)')}  50%,
          ${color}        80%,
          transparent     100%
        )`,
        boxShadow: glow ? `0 0 12px 1px ${color}` : 'none',
        flexShrink: 0,
      }}
    />
  )
}

// Section label chip — monospace, muted, engineering style
function SectionChip({ label }: { label: string }) {
  return (
    <div
      style={{
        position: 'absolute',
        left: '50%',
        top: '50%',
        transform: 'translate(-50%, -50%)',
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        padding: '3px 10px',
        borderRadius: 5,
        background: 'rgba(14,14,26,0.80)',
        border: '1px solid rgba(205,214,244,0.07)',
        boxShadow: 'inset 0 1px 0 rgba(205,214,244,0.05), 0 2px 10px rgba(0,0,0,0.40)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        zIndex: 10,
        pointerEvents: 'none',
        whiteSpace: 'nowrap',
      }}
    >
      <span style={{ width: 4, height: 4, borderRadius: '50%', background: 'rgba(137,180,250,0.55)', flexShrink: 0 }} />
      <span
        style={{
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: 9.5,
          fontWeight: 500,
          letterSpacing: '0.10em',
          color: 'rgba(108,112,134,0.70)',
        }}
      >
        {label}
      </span>
    </div>
  )
}

const VARIANT_CONFIG: Record<
  TransitionVariant,
  {
    height: number
    dividerColor: string
    glowColor: string
    glowOpacity: number
    vignette: boolean
    gridFade: 'in' | 'out' | 'none'
  }
> = {
  'hero-to-features': {
    height: 200,
    dividerColor: 'rgba(180,190,254,0.22)',
    glowColor: 'rgba(203,166,247,0.08)',
    glowOpacity: 0.08,
    vignette: true,
    gridFade: 'in',
  },
  'features-to-download': {
    height: 160,
    dividerColor: 'rgba(137,180,250,0.16)',
    glowColor: 'rgba(137,180,250,0.06)',
    glowOpacity: 0.06,
    vignette: false,
    gridFade: 'none',
  },
  'download-to-faq': {
    height: 160,
    dividerColor: 'rgba(148,226,213,0.14)',
    glowColor: 'rgba(148,226,213,0.05)',
    glowOpacity: 0.05,
    vignette: false,
    gridFade: 'none',
  },
  'faq-to-footer': {
    height: 120,
    dividerColor: 'rgba(137,180,250,0.14)',
    glowColor: 'rgba(137,180,250,0.05)',
    glowOpacity: 0.05,
    vignette: false,
    gridFade: 'none',
  },
}

export default function SectionTransition({ variant, label }: SectionTransitionProps) {
  const c = VARIANT_CONFIG[variant]

  return (
    <div
      style={{
        position: 'relative',
        height: c.height,
        pointerEvents: 'none',
        zIndex: 4,
        flexShrink: 0,
      }}
    >
      {/* Top hairline */}
      <HairlineDivider color={c.dividerColor} glow />

      {/* Primary fade gradient — top → transparent */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `linear-gradient(to bottom,
            rgba(8,8,15,0.40) 0%,
            transparent       40%,
            transparent       60%,
            rgba(8,8,15,0.25) 100%
          )`,
        }}
      />

      {/* Radial purple / blue glow — centered, very subtle */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse 60% 80% at 50% 50%, ${c.glowColor} 0%, transparent 70%)`,
          opacity: c.glowOpacity * 12,
        }}
      />

      {/* Optional side vignette — used after hero to compress the canvas */}
      {c.vignette && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(ellipse 100% 100% at 50% 0%,
              transparent 40%,
              rgba(8,8,15,0.18) 70%,
              rgba(8,8,15,0.40) 100%
            )`,
          }}
        />
      )}

      {/* Grid fade — reinforces dot-grid continuity between sections */}
      {c.gridFade !== 'none' && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'radial-gradient(circle, rgba(205,214,244,0.038) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
            maskImage: c.gridFade === 'in'
              ? 'linear-gradient(to bottom, transparent 0%, black 100%)'
              : 'linear-gradient(to bottom, black 0%, transparent 100%)',
            WebkitMaskImage: c.gridFade === 'in'
              ? 'linear-gradient(to bottom, transparent 0%, black 100%)'
              : 'linear-gradient(to bottom, black 0%, transparent 100%)',
            opacity: 0.5,
          }}
        />
      )}

      {/* Bottom hairline */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
        <HairlineDivider color={c.dividerColor.replace(/[\d.]+\)$/, '0.10)')} />
      </div>

      {/* Section chip label */}
      {label && <SectionChip label={label} />}
    </div>
  )
}
