import React from 'react'

/**
 * GlobalBackdrop — rendered once, fixed behind everything.
 * Provides: base gradient + noise grain + dot grid + faint speckles.
 * All sections sit on top with transparent backgrounds.
 */
export default function GlobalBackdrop() {
  return (
    <>
      {/* ── 1. Base gradient — deep navy to near-black ── */}
      <div
        aria-hidden
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 0,
          background: `
            radial-gradient(ellipse 110% 60% at 50% -5%,  rgba(30,20,60,0.55)   0%, transparent 55%),
            radial-gradient(ellipse 80%  50% at 15% 40%,  rgba(20,18,50,0.30)   0%, transparent 60%),
            radial-gradient(ellipse 80%  50% at 85% 60%,  rgba(15,20,50,0.25)   0%, transparent 60%),
            radial-gradient(ellipse 60%  40% at 50% 90%,  rgba(8,8,20,0.50)     0%, transparent 70%),
            #08080f
          `,
          pointerEvents: 'none',
        }}
      />

      {/* ── 2. Noise grain — low-opacity fractal noise for tactile texture ── */}
      <div
        aria-hidden
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 1,
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.80' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23n)' opacity='0.030'/%3E%3C/svg%3E")`,
          backgroundSize: '220px 220px',
          pointerEvents: 'none',
          mixBlendMode: 'screen',
        }}
      />

      {/* ── 3. Dot grid — very faint 28px lattice ── */}
      <div
        aria-hidden
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 2,
          backgroundImage: 'radial-gradient(circle, rgba(205,214,244,0.048) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage: 'radial-gradient(ellipse 100% 100% at 50% 0%, black 30%, rgba(0,0,0,0.4) 70%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 100% 100% at 50% 0%, black 30%, rgba(0,0,0,0.4) 70%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* ── 4. Speckle layer — static star-like scatter ── */}
      <div
        aria-hidden
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 3,
          backgroundImage: `
            radial-gradient(circle 1px at 12% 18%, rgba(180,190,254,0.25) 0%, transparent 100%),
            radial-gradient(circle 1px at 34% 8%,  rgba(137,180,250,0.20) 0%, transparent 100%),
            radial-gradient(circle 1px at 67% 14%, rgba(203,166,247,0.22) 0%, transparent 100%),
            radial-gradient(circle 1px at 88% 22%, rgba(148,226,213,0.18) 0%, transparent 100%),
            radial-gradient(circle 1px at 7%  55%, rgba(180,190,254,0.14) 0%, transparent 100%),
            radial-gradient(circle 1px at 92% 48%, rgba(137,180,250,0.14) 0%, transparent 100%),
            radial-gradient(circle 1px at 22% 78%, rgba(203,166,247,0.12) 0%, transparent 100%),
            radial-gradient(circle 1px at 78% 82%, rgba(148,226,213,0.10) 0%, transparent 100%),
            radial-gradient(circle 1px at 50% 92%, rgba(180,190,254,0.10) 0%, transparent 100%),
            radial-gradient(circle 0.5px at 44% 35%, rgba(205,214,244,0.18) 0%, transparent 100%),
            radial-gradient(circle 0.5px at 58% 62%, rgba(205,214,244,0.14) 0%, transparent 100%),
            radial-gradient(circle 0.5px at 29% 45%, rgba(205,214,244,0.12) 0%, transparent 100%)
          `,
          pointerEvents: 'none',
          opacity: 0.7,
        }}
      />
    </>
  )
}
