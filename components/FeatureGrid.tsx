import { Puzzle, Network, FileCode, Terminal, Box, Rocket } from 'lucide-react'
import { FEATURES } from '@/lib/data'

const ICONS: Record<string, React.FC<{ size?: number }>> = {
  'puzzle':    Puzzle,
  'network':   Network,
  'file-code': FileCode,
  'terminal':  Terminal,
  'box':       Box,
  'rocket':    Rocket,
}

export default function FeatureGrid() {
  return (
    <section id="features" className="max-w-6xl mx-auto px-5 py-20">
      {/* Header */}
      <div className="text-center mb-14">
        <span className="inline-block px-3 py-1 rounded-full text-xs
          border border-[var(--border-strong)] text-[var(--text-muted)]
          bg-[var(--bg-surface)] mb-4">
          What's inside
        </span>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[var(--text-primary)] mb-3">
          Everything your infra needs
        </h2>
        <p className="text-base text-[var(--text-muted)] max-w-md mx-auto">
          A complete toolkit for Kubernetes, designed to remove the friction between
          your intent and your infrastructure.
        </p>
      </div>

      {/* Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {FEATURES.map((feature, i) => {
          const Icon = ICONS[feature.icon] ?? Puzzle
          return (
            <article
              key={feature.id}
              className="card p-6 relative overflow-hidden group"
              style={{ animationDelay: `${i * 0.06}s` }}
            >
              {/* Accent glow */}
              <div
                className="absolute top-0 right-0 w-28 h-28 rounded-full opacity-[0.06]
                  blur-3xl pointer-events-none group-hover:opacity-[0.12] transition-opacity"
                style={{ background: feature.color }}
                aria-hidden="true"
              />

              <div className="flex items-start justify-between mb-4">
                <span
                  className="flex items-center justify-center w-10 h-10 rounded-xl border"
                  style={{
                    background: `${feature.color}18`,
                    borderColor: `${feature.color}35`,
                  }}
                >
                  <Icon size={18} style={{ color: feature.color }} />
                </span>
                {feature.tag && (
                  <span
                    className="px-2 py-0.5 rounded-full text-[10px] font-medium border"
                    style={{
                      color: feature.color,
                      borderColor: `${feature.color}30`,
                      background: `${feature.color}10`,
                    }}
                  >
                    {feature.tag}
                  </span>
                )}
              </div>

              <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-2">
                {feature.title}
              </h3>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                {feature.description}
              </p>
            </article>
          )
        })}
      </div>
    </section>
  )
}
