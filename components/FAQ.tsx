'use client'

import { useState, useEffect, useRef } from 'react'
import { ChevronRight, Terminal, Zap, Shield, Package, Network, Map, DollarSign } from 'lucide-react'
import '../styles/faq.css'

interface FAQItem {
  id: string
  topic: string
  topicIcon: React.ReactNode
  status: 'stable' | 'beta' | 'active' | 'planned'
  q: string
  bullets: string[]
  hint: string
}

const FAQ_DATA: FAQItem[] = [
  {
    id: 'what',
    topic: 'Overview',
    topicIcon: <Terminal size={11} />,
    status: 'stable',
    q: 'What exactly is Endfield?',
    bullets: [
      'Desktop IDE for Kubernetes — graph view, YAML editor, add-on marketplace',
      'Built on Tauri; communicates directly with your local kubeconfig',
      'Supports minikube, kind, Docker Desktop, and any remote cluster',
      'No cloud relay. No telemetry. Everything stays on your machine',
    ],
    hint: 'think: kubectl + k9s + Helm UI, unified',
  },
  {
    id: 'cluster',
    topic: 'Deploy',
    topicIcon: <Zap size={11} />,
    status: 'active',
    q: 'Do I need an existing Kubernetes cluster?',
    bullets: [
      'No. minikube or kind works out of the box — one-command local setup',
      'Point at remote cluster later using existing kubeconfig contexts',
      'Cluster switching is in the UI; no config file edits required',
    ],
    hint: 'local-first → promote to prod when ready',
  },
  {
    id: 'helm',
    topic: 'Helm',
    topicIcon: <Package size={11} />,
    status: 'stable',
    q: 'Is Helm required to use add-ons?',
    bullets: [
      'Helm runs under the hood — you never write or maintain charts',
      'All add-on operations surface through a clean, typed UI',
      'Raw manifests (kubectl apply) are also fully supported',
    ],
    hint: 'chart versions are pinned per workspace to avoid drift',
  },
  {
    id: 'credentials',
    topic: 'Security',
    topicIcon: <Shield size={11} />,
    status: 'stable',
    q: 'How does Endfield access my cluster credentials?',
    bullets: [
      'Reads ~/.kube/config — same file kubectl and k9s use',
      'Credentials never leave your machine; zero cloud relay',
      'No auth tokens stored by Endfield; kubeconfig is the single source of truth',
    ],
    hint: 'security audit: network traffic is local-only by design',
  },
  {
    id: 'graph',
    topic: 'Graph',
    topicIcon: <Network size={11} />,
    status: 'beta',
    q: 'How does the graph view work?',
    bullets: [
      'Queries the cluster API server to resolve Deployments, Services, Ingresses, and CRDs',
      'Edges inferred from label selectors and owner references',
      'Namespace-scoped or cluster-wide; real-time reconciliation loop',
    ],
    hint: 'graph edges update on resource change events (~2s delay)',
  },
  {
    id: 'roadmap',
    topic: 'Roadmap',
    topicIcon: <Map size={11} />,
    status: 'planned',
    q: "What's on the roadmap?",
    bullets: [
      'Multi-cluster switching with per-context workspaces',
      'Built-in terminal (exec into pods, port-forward)',
      'Helm release diffing + rollback UI',
      'Plugin system for custom add-on registries',
    ],
    hint: 'early access subscribers shape priority order',
  },
  {
    id: 'pricing',
    topic: 'Pricing',
    topicIcon: <DollarSign size={11} />,
    status: 'planned',
    q: "What's the pricing model?",
    bullets: [
      'Free tier planned for individual developers',
      'Team tier for shared workspaces and cluster access controls',
      'Exact pricing TBD — waitlist subscribers get early-access rate',
    ],
    hint: 'no surprise seats-based billing planned',
  },
]

const STATUS_CONFIG = {
  stable: { color: '#a6e3a1', bg: 'rgba(166,227,161,0.10)', label: 'stable' },
  beta: { color: '#f9e2af', bg: 'rgba(249,226,175,0.10)', label: 'beta' },
  active: { color: '#89b4fa', bg: 'rgba(137,180,250,0.10)', label: 'active' },
  planned: { color: '#cba6f7', bg: 'rgba(203,166,247,0.10)', label: 'planned' },
}

// Static — identical on server and client, no Math.random
const IDLE_LINES = [
  'system: ready',
  'awaiting: faq.select',
  `index: loaded  entries=${FAQ_DATA.length}`,
]

export default function FAQ() {
  const [open, setOpen] = useState<string | null>(null)
  const [eventLines, setEventLines] = useState<string[]>(IDLE_LINES)
  const [systemVisible, setSystemVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setSystemVisible(true) },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const handleToggle = (id: string) => {
    const next = open === id ? null : id
    setOpen(next)
    if (!next) {
      setEventLines(IDLE_LINES)
      return
    }
    const item = FAQ_DATA.find(f => f.id === next)!
    // Math.random only called inside a click handler — purely client-side, safe
    const latency = 24 + Math.floor(Math.random() * 22)
    setEventLines([
      `event: faq.opened  topic=${item.topic.toLowerCase()}`,
      `event: answer.rendered  id=${item.id}`,
      `latency: ${latency}ms`,
    ])
  }

  return (
    <section id="faq" ref={sectionRef} style={{ position: 'relative', padding: '0 0 100px' }}>
      <div className="faq-top-fade" />

      <div
        className={`faq-section${systemVisible ? ' faq-section--visible' : ''}`}
        style={{ maxWidth: 1120, margin: '0 auto', padding: '80px 24px 0' }}
      >
        {/* Header */}
        <div style={{ marginBottom: 44 }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 5,
            padding: '3px 10px', borderRadius: 99,
            border: '1px solid rgba(205,214,244,0.10)',
            background: 'rgba(17,17,27,0.60)',
            fontFamily: 'var(--font-mono)', fontSize: 10.5,
            letterSpacing: '0.06em', color: 'rgba(163,174,208,0.55)',
            marginBottom: 16,
          }}>
            <span style={{ color: 'rgba(203,166,247,0.6)' }}>ENDFIELD</span>
            <span style={{ color: 'rgba(205,214,244,0.18)' }}>/</span>
            <span>docs</span>
            <span style={{ color: 'rgba(205,214,244,0.18)' }}>/</span>
            <span style={{ color: 'rgba(137,180,250,0.7)' }}>faq</span>
          </div>
          <h2 style={{
            fontSize: 'clamp(24px, 3vw, 34px)', fontWeight: 700,
            letterSpacing: '-0.035em', color: 'var(--text-primary)',
            lineHeight: 1.1, marginBottom: 8,
          }}>
            Knowledge Base
          </h2>
          <p style={{
            fontFamily: 'var(--font-mono)', fontSize: 12,
            color: 'rgba(163,174,208,0.42)', letterSpacing: '0.01em',
          }}>
            spec: endfield.io/faq · rev 1.0 · {FAQ_DATA.length} entries indexed
          </p>
        </div>

        {/* Two-column layout */}
        <div className="faq-grid" style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>

          {/* LEFT: accordion */}
          <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
            {FAQ_DATA.map((item) => {
              const isOpen = open === item.id
              const sc = STATUS_CONFIG[item.status]
              return (
                <div
                  key={item.id}
                  className={`faq-row${isOpen ? ' faq-row--open' : ''}`}
                  style={{
                    background: isOpen ? 'rgba(30,30,46,0.72)' : 'rgba(17,17,27,0.55)',
                    border: `1px solid ${isOpen ? 'rgba(203,166,247,0.14)' : 'rgba(205,214,244,0.06)'}`,
                    boxShadow: isOpen
                      ? 'inset 0 1px 0 rgba(205,214,244,0.06), 0 4px 20px rgba(0,0,0,0.28)'
                      : 'inset 0 1px 0 rgba(205,214,244,0.03)',
                  }}
                >
                  <button
                    onClick={() => handleToggle(item.id)}
                    aria-expanded={isOpen}
                    style={{
                      width: '100%', display: 'flex', alignItems: 'center', gap: 10,
                      padding: '13px 16px', background: 'transparent',
                      border: 'none', cursor: 'pointer', textAlign: 'left',
                    }}
                  >
                    <span style={{
                      fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 700,
                      color: isOpen ? '#cba6f7' : 'rgba(203,166,247,0.35)',
                      letterSpacing: '0.05em', flexShrink: 0, transition: 'color 0.15s ease',
                    }}>Q</span>

                    <span style={{
                      flex: 1, fontSize: 13.5, fontWeight: 500, letterSpacing: '-0.018em',
                      color: isOpen ? 'rgba(205,214,244,0.95)' : 'rgba(163,174,208,0.75)',
                      transition: 'color 0.15s ease', lineHeight: 1.4,
                    }}>
                      {item.q}
                    </span>

                    <span style={{
                      display: 'inline-flex', alignItems: 'center', gap: 4,
                      padding: '2px 8px', borderRadius: 99,
                      background: sc.bg, border: `1px solid ${sc.color}28`,
                      fontFamily: 'var(--font-mono)', fontSize: 9.5, fontWeight: 600,
                      letterSpacing: '0.06em', color: sc.color, flexShrink: 0,
                    }}>
                      <span style={{
                        width: 4, height: 4, borderRadius: '50%',
                        background: sc.color, boxShadow: `0 0 4px ${sc.color}`, display: 'block',
                      }} />
                      {sc.label}
                    </span>

                    <ChevronRight size={13} style={{
                      color: 'rgba(163,174,208,0.30)', flexShrink: 0,
                      transform: isOpen ? 'rotate(90deg)' : 'rotate(0deg)',
                      transition: 'transform 0.2s cubic-bezier(0.22,1,0.36,1)',
                    }} />
                  </button>

                  <div className={`faq-answer${isOpen ? ' faq-answer--open' : ''}`}>
                    <div className="faq-answer-inner">
                      <div style={{
                        margin: '0 14px 14px', padding: '14px 16px', borderRadius: 8,
                        background: 'rgba(8,8,15,0.55)',
                        border: '1px solid rgba(205,214,244,0.05)',
                        boxShadow: 'inset 0 1px 0 rgba(205,214,244,0.03)',
                        opacity: isOpen ? 1 : 0,
                        transform: isOpen ? 'translateY(0)' : 'translateY(-4px)',
                        transition: 'opacity 0.18s ease 0.04s, transform 0.18s ease 0.04s',
                      }}>
                        <div style={{
                          fontFamily: 'var(--font-mono)', fontSize: 9.5,
                          color: 'rgba(137,180,250,0.45)', letterSpacing: '0.07em',
                          marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6,
                        }}>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: 'rgba(163,174,208,0.35)' }}>
                            {item.topicIcon}
                          </span>
                          spec · {item.topic.toLowerCase()}
                          <span style={{ marginLeft: 'auto', color: 'rgba(163,174,208,0.22)', fontSize: 9 }}>
                            id:{item.id}
                          </span>
                        </div>

                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 5 }}>
                          {item.bullets.map((b, bi) => (
                            <li key={bi} style={{
                              display: 'flex', gap: 9,
                              fontFamily: 'var(--font-mono)', fontSize: 12,
                              color: 'rgba(163,174,208,0.72)', lineHeight: 1.55,
                            }}>
                              <span style={{ color: 'rgba(137,180,250,0.35)', flexShrink: 0, marginTop: 1 }}>›</span>
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>

                        <div style={{
                          marginTop: 11, paddingTop: 9,
                          borderTop: '1px solid rgba(205,214,244,0.05)',
                          fontFamily: 'var(--font-mono)', fontSize: 10.5,
                          color: 'rgba(163,174,208,0.35)', display: 'flex', gap: 5,
                        }}>
                          <span style={{ color: 'rgba(203,166,247,0.40)' }}>hint:</span>
                          <span>{item.hint}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* RIGHT: System Bus */}
          <div className="faq-right-col sys-panel" style={{
            width: 220, flexShrink: 0, padding: '16px 14px',
            position: 'sticky', top: 88,
          }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 6,
              marginBottom: 14, paddingBottom: 10,
              borderBottom: '1px solid rgba(205,214,244,0.06)',
            }}>
              <div style={{
                width: 6, height: 6, borderRadius: '50%',
                background: '#a6e3a1', boxShadow: '0 0 6px rgba(166,227,161,0.7)',
              }} />
              <span style={{
                fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 700,
                letterSpacing: '0.09em', color: 'rgba(163,174,208,0.50)',
              }}>SYSTEM BUS</span>
              <span style={{ marginLeft: 'auto', fontFamily: 'var(--font-mono)', fontSize: 9, color: 'rgba(163,174,208,0.22)' }}>v1.0</span>
            </div>

            <div style={{ marginBottom: 14 }}>
              <div style={{
                fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.08em',
                color: 'rgba(163,174,208,0.28)', marginBottom: 6, paddingLeft: 10,
              }}>CHANNELS</div>
              {FAQ_DATA.map((item) => (
                <div
                  key={item.id}
                  className={`sys-topic${open === item.id ? ' sys-topic--active' : ''}`}
                  onClick={() => handleToggle(item.id)}
                >
                  <span className="sys-dot" />
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, opacity: 0.7 }}>
                    {item.topicIcon}
                  </span>
                  {item.topic}
                </div>
              ))}
            </div>

            <div style={{ paddingTop: 10, borderTop: '1px solid rgba(205,214,244,0.05)' }}>
              <div style={{
                fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.08em',
                color: 'rgba(163,174,208,0.28)', marginBottom: 7,
              }}>EVENT LOG</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                {eventLines.map((line, i) => (
                  <div key={i} className={`event-line${i === 0 && open ? ' event-line--highlight' : ''}`}>
                    {line}
                  </div>
                ))}
              </div>
            </div>

            <div style={{
              marginTop: 14, paddingTop: 10,
              borderTop: '1px solid rgba(205,214,244,0.05)',
              display: 'flex', alignItems: 'center', gap: 5,
            }}>
              <div style={{
                width: 5, height: 5, borderRadius: '50%',
                background: '#89b4fa', boxShadow: '0 0 5px rgba(137,180,250,0.6)',
              }} />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, color: 'rgba(137,180,250,0.45)' }}>
                index ready · {FAQ_DATA.length} entries
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
