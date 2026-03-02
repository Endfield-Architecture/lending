'use client'

import { useEffect } from 'react'
import { X, Sparkles } from 'lucide-react'
import Button from './Button'

interface Props {
  open: boolean
  onClose: () => void
}

export default function ComingSoonModal({ open, onClose }: Props) {
  useEffect(() => {
    if (!open) return
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handler)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handler)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Coming soon"
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div
        className="relative glass rounded-2xl p-8 max-w-sm w-full text-center
          shadow-[0_24px_64px_rgba(0,0,0,0.7),0_0_0_1px_rgba(205,214,244,0.06)]
          animate-fade-up"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[var(--text-muted)] hover:text-[var(--text-primary)]
            transition-colors rounded-lg p-1 focus-visible:ring-2 focus-visible:ring-[var(--ctp-lavender)]"
          aria-label="Close"
        >
          <X size={16} />
        </button>

        <div className="flex justify-center mb-4">
          <span className="flex items-center justify-center w-12 h-12 rounded-2xl
            bg-[var(--ctp-mauve)] bg-opacity-15 border border-[var(--ctp-mauve)] border-opacity-25">
            <Sparkles size={22} style={{ color: 'var(--ctp-mauve)' }} />
          </span>
        </div>

        <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-1">Coming soon</h2>
        <p className="text-sm text-[var(--text-muted)] leading-relaxed mb-6">
          Endfield is in private development. Join the waitlist and we'll reach out
          when early access opens.
        </p>

        <input
          type="email"
          placeholder="your@email.com"
          className="w-full px-3 py-2 rounded-lg text-sm mb-3
            bg-[var(--bg-elevated)] border border-[var(--border-default)]
            text-[var(--text-primary)] placeholder:text-[var(--text-subtle)]
            focus:outline-none focus:border-[var(--ctp-mauve)]
            transition-colors"
        />

        <Button variant="primary" size="md" className="w-full justify-center" disabled>
          Notify me — coming soon
        </Button>

        <p className="text-xs text-[var(--text-subtle)] mt-3">No spam. Unsubscribe anytime.</p>
      </div>
    </div>
  )
}
