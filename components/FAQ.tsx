'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { FAQ_ITEMS } from '@/lib/data'

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section id="faq" className="max-w-6xl mx-auto px-5 py-20">
      {/* Header */}
      <div className="text-center mb-12">
        <span className="inline-block px-3 py-1 rounded-full text-xs
          border border-[var(--border-strong)] text-[var(--text-muted)]
          bg-[var(--bg-surface)] mb-4">
          FAQ
        </span>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[var(--text-primary)] mb-3">
          Common questions
        </h2>
      </div>

      {/* Accordion */}
      <div className="max-w-2xl mx-auto flex flex-col gap-2">
        {FAQ_ITEMS.map((item, i) => {
          const isOpen = open === i
          return (
            <div
              key={i}
              className="card overflow-hidden"
            >
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left
                  text-sm font-medium text-[var(--text-primary)]
                  hover:bg-[var(--bg-elevated)] transition-colors
                  focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--ctp-lavender)]"
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${i}`}
                id={`faq-question-${i}`}
              >
                {item.q}
                <ChevronDown
                  size={15}
                  className="shrink-0 text-[var(--text-muted)]"
                  style={{
                    transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.25s ease',
                    willChange: 'transform',
                  }}
                />
              </button>

              {/*
                CSS Grid trick — animates grid-template-rows from 0fr to 1fr.
                This is compositor-only, zero layout reflow, silky smooth at 60fps.
                The inner <div> must have NO vertical padding/margin — put it on the <p> instead.
              */}
              <div
                id={`faq-answer-${i}`}
                role="region"
                aria-labelledby={`faq-question-${i}`}
                style={{
                  display: 'grid',
                  gridTemplateRows: isOpen ? '1fr' : '0fr',
                  transition: 'grid-template-rows 0.28s ease',
                  willChange: 'grid-template-rows',
                }}
              >
                {/* This inner wrapper must have overflow:hidden and no padding */}
                <div style={{ overflow: 'hidden' }}>
                  <p
                    className="text-sm text-[var(--text-muted)] leading-relaxed"
                    style={{
                      padding: '0 20px 16px',
                      opacity: isOpen ? 1 : 0,
                      transform: isOpen ? 'translateY(0)' : 'translateY(-4px)',
                      transition: 'opacity 0.22s ease 0.06s, transform 0.22s ease 0.06s',
                      willChange: 'opacity, transform',
                    }}
                  >
                    {item.a}
                  </p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
