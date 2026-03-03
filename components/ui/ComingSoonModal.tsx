'use client'

import { useEffect, useRef } from 'react'
import { X, Sparkles } from 'lucide-react'

interface Props {
  open: boolean
  onClose: () => void
}

export default function ComingSoonModal({ open, onClose }: Props) {
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!open) return
    const h = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', h)
    document.body.style.overflow = 'hidden'
    setTimeout(() => inputRef.current?.focus(), 120)
    return () => {
      document.removeEventListener('keydown', h)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div role="dialog" aria-modal="true" style={{
      position: 'fixed', inset: 0, zIndex: 9999,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 20,
    }}>
      {/* Backdrop */}
      <div onClick={onClose} aria-hidden style={{
        position: 'absolute', inset: 0,
        background: 'rgba(0,0,0,0.65)',
        backdropFilter: 'blur(6px)',
      }} />

      {/* Panel */}
      <div style={{
        position: 'relative',
        width: '100%', maxWidth: 400,
        background: 'rgba(24,24,37,0.96)',
        border: '1px solid rgba(205,214,244,0.1)',
        borderRadius: 18,
        padding: '32px 28px 28px',
        textAlign: 'center',
        boxShadow: '0 24px 80px rgba(0,0,0,0.7), 0 0 0 1px rgba(205,214,244,0.06)',
        animation: 'fadeUp 0.3s cubic-bezier(0.22,1,0.36,1)',
      }}>
        {/* Close */}
        <button onClick={onClose} style={{
          position: 'absolute', top: 14, right: 14,
          width: 28, height: 28, borderRadius: 7,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: 'transparent', border: '1px solid var(--border-default)',
          color: 'var(--text-muted)', cursor: 'pointer',
          transition: 'all 0.15s ease',
        }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-strong)' }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-default)' }}
          aria-label="Close">
          <X size={13} />
        </button>

        {/* Icon */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 20 }}>
          <span style={{
            width: 52, height: 52, borderRadius: 14,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'rgba(203,166,247,0.1)',
            border: '1px solid rgba(203,166,247,0.22)',
            boxShadow: '0 0 24px rgba(203,166,247,0.1)',
          }}>
            <Sparkles size={22} style={{ color: '#cba6f7' }} />
          </span>
        </div>

        <h2 style={{
          fontSize: 20, fontWeight: 700, letterSpacing: '-0.02em',
          color: 'var(--text-primary)', marginBottom: 8,
        }}>
          Early access
        </h2>
        <p style={{
          fontSize: 13.5, color: 'var(--text-muted)',
          lineHeight: 1.65, marginBottom: 24, maxWidth: 300, margin: '0 auto 24px',
        }}>
          Endfield is in private development. Join the waitlist and we'll reach
          out when early access opens.
        </p>

        {/* Email input */}
        <input
          ref={inputRef}
          type="email"
          placeholder="your@email.com"
          style={{
            width: '100%', padding: '10px 14px',
            borderRadius: 9, fontSize: 13.5,
            background: 'var(--bg-elevated)',
            border: '1px solid var(--border-default)',
            color: 'var(--text-primary)', outline: 'none',
            transition: 'border-color 0.15s ease',
            marginBottom: 10, fontFamily: 'var(--font-sans)',
          }}
          onFocus={e => { (e.target as HTMLElement).style.borderColor = 'rgba(203,166,247,0.45)' }}
          onBlur={e => { (e.target as HTMLElement).style.borderColor = 'var(--border-default)' }}
        />

        <button disabled style={{
          width: '100%', padding: '11px', borderRadius: 9,
          fontSize: 13.5, fontWeight: 600, cursor: 'not-allowed',
          background: 'rgba(203,166,247,0.12)',
          border: '1px solid rgba(203,166,247,0.22)',
          color: 'rgba(203,166,247,0.55)',
          marginBottom: 10,
        }}>
          Notify me — coming soon
        </button>

        <p style={{ fontSize: 11.5, color: 'var(--text-subtle)' }}>
          No spam. Unsubscribe anytime.
        </p>
      </div>
    </div>
  )
}
