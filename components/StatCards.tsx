import { Package, Network, Terminal, FileCode } from 'lucide-react'
import { STAT_CARDS } from '@/lib/data'

const ICONS: Record<string, React.FC<{ size?: number }>> = {
  'package':   Package,
  'network':   Network,
  'terminal':  Terminal,
  'file-code': FileCode,
}

export default function StatCards() {
  return (
    <section className="max-w-6xl mx-auto px-5 py-12">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {STAT_CARDS.map((card, i) => {
          const Icon = ICONS[card.icon] ?? Package
          return (
            <div
              key={card.label}
              className="card p-5 flex flex-col gap-3"
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <span
                className="flex items-center justify-center w-9 h-9 rounded-xl border"
                style={{
                  background: `${card.color}18`,
                  borderColor: `${card.color}30`,
                }}
              >
                <Icon size={16} style={{ color: card.color }} />
              </span>
              <div>
                <p className="text-sm font-semibold text-[var(--text-primary)]">{card.label}</p>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">{card.detail}</p>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
