'use client'

import { useState } from 'react'
import { Monitor, Apple, Terminal, Download, Shield, Info } from 'lucide-react'
import Button from './ui/Button'
import { PLATFORMS } from '@/lib/data'

const ICONS: Record<string, React.FC<{ size?: number; className?: string }>> = {
  'apple':    Apple,
  'monitor':  Monitor,
  'terminal': Terminal,
}

export default function DownloadSection() {
  const [active, setActive] = useState('macos')
  const platform = PLATFORMS.find(p => p.id === active)!

  return (
    <section id="download" className="max-w-6xl mx-auto px-5 py-20">
      {/* Header */}
      <div className="text-center mb-12">
        <span className="inline-block px-3 py-1 rounded-full text-xs
          border border-[var(--border-strong)] text-[var(--text-muted)]
          bg-[var(--bg-surface)] mb-4">
          Download
        </span>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[var(--text-primary)] mb-3">
          Native on every platform
        </h2>
        <p className="text-sm text-[var(--text-muted)]">
          Built with Tauri for a small footprint and native performance.
        </p>
      </div>

      {/* Platform tabs */}
      <div
        role="tablist"
        aria-label="Operating system"
        className="flex justify-center gap-2 mb-8"
      >
        {PLATFORMS.map(p => {
          const Icon = ICONS[p.icon] ?? Monitor
          const isActive = active === p.id
          return (
            <button
              key={p.id}
              role="tab"
              aria-selected={isActive}
              aria-controls={`tab-panel-${p.id}`}
              onClick={() => setActive(p.id)}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-xl text-sm transition-all duration-150
                ${isActive
                  ? 'bg-[var(--bg-elevated)] border border-[var(--border-strong)] text-[var(--text-primary)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)]'
                }
              `}
            >
              <Icon size={14} />
              {p.name}
            </button>
          )
        })}
      </div>

      {/* Active platform panel */}
      {PLATFORMS.map(p => {
        const Icon = ICONS[p.icon] ?? Monitor
        return (
          <div
            key={p.id}
            id={`tab-panel-${p.id}`}
            role="tabpanel"
            aria-label={p.name}
            hidden={active !== p.id}
            className="max-w-xl mx-auto"
          >
            <div className="card p-8 text-center">
              {/* OS icon */}
              <div className="flex justify-center mb-5">
                <span className="flex items-center justify-center w-16 h-16 rounded-2xl
                  bg-[var(--bg-elevated)] border border-[var(--border-strong)]">
                  <Icon size={28} style={{ color: 'var(--text-muted)' }} />
                </span>
              </div>

              <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-1">{p.name}</h3>
              <p className="text-sm text-[var(--text-muted)] mb-2">{p.description}</p>
              <p className="text-xs text-[var(--text-subtle)] mb-6">
                {p.arch.join(' · ')} &nbsp;·&nbsp; {p.fileExt}
              </p>

              {/* Download button — disabled / coming soon */}
              <Button
                variant="primary"
                size="lg"
                className="w-full justify-center mb-2"
                disabled
                aria-disabled="true"
              >
                <Download size={14} />
                Download for {p.name}
              </Button>
              <p className="text-xs text-[var(--text-subtle)]">
                Coming soon — join the waitlist for early access
              </p>
            </div>
          </div>
        )
      })}

      {/* Verify integrity */}
      <div className="max-w-xl mx-auto mt-6">
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-3">
            <Shield size={14} style={{ color: 'var(--ctp-teal)' }} />
            <span className="text-xs font-semibold text-[var(--text-primary)]">Verify integrity</span>
          </div>
          <p className="text-xs text-[var(--text-muted)] mb-3 leading-relaxed">
            All release binaries are code-signed and checksums published alongside each release.
            Verify the SHA-256 hash after download.
          </p>
          <div className="rounded-lg px-3 py-2.5 font-mono text-[10px] text-[var(--text-subtle)]
            bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
            <span className="text-[var(--ctp-overlay0)]"># Checksum will be available at release</span>
            <br />
            <span className="text-[var(--text-muted)]">sha256sum</span>{' '}
            <span className="text-[var(--ctp-sapphire)]">endfield-{'{version}'}{platform.fileExt}</span>
          </div>
          <div className="flex items-start gap-2 mt-3">
            <Info size={12} className="mt-0.5 shrink-0" style={{ color: 'var(--ctp-overlay1)' }} />
            <p className="text-[11px] text-[var(--text-subtle)]">
              Built with <strong className="text-[var(--text-muted)]">Tauri</strong> — Rust-based backend, minimal attack surface, no Electron overhead.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
