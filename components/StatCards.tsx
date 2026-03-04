import { Package, Network, Terminal, FileCode } from 'lucide-react'
import { STAT_CARDS } from '@/lib/data'

const ICONS: Record<string, React.ComponentType<{ size?: number | string; style?: React.CSSProperties }>> = {
  'package': Package,
  'network': Network,
  'terminal': Terminal,
  'file-code': FileCode,
}

export default function StatCards() {
  return (
    <section style={{ maxWidth: 1200, margin: '0 auto', padding: '20px 28px 32px' }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: 12,
      }} className="md:grid-cols-4">
        {STAT_CARDS.map((card, i) => {
          const Icon = ICONS[card.icon] ?? Package
          return (
            <div key={card.label} style={{
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-default)',
              borderRadius: 10,
              padding: '16px 18px',
              display: 'flex', alignItems: 'center', gap: 12,
              transition: 'all 0.18s ease',
              animationDelay: `${i * 0.07}s`,
              cursor: 'default',
            }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLElement
                el.style.borderColor = `${card.color}35`
                el.style.background = `${card.color}08`
                el.style.transform = 'translateY(-1px)'
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLElement
                el.style.borderColor = 'var(--border-default)'
                el.style.background = 'var(--bg-surface)'
                el.style.transform = 'none'
              }}
            >
              <span style={{
                width: 36, height: 36, borderRadius: 9, flexShrink: 0,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: `${card.color}15`,
                border: `1px solid ${card.color}28`,
              }}>
                <Icon size={15} style={{ color: card.color }} />
              </span>
              <div>
                <p style={{ fontSize: 13.5, fontWeight: 550, color: 'var(--text-primary)', lineHeight: 1.2 }}>
                  {card.label}
                </p>
                <p style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 2 }}>
                  {card.detail}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
