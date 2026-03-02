'use client'

import { useState, useEffect } from 'react'
import { Sun, Moon, Menu, X } from 'lucide-react'
import Button from './ui/Button'

interface NavbarProps {
  theme: 'dark' | 'light'
  onToggleTheme: () => void
  onWaitlist: () => void
}

const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Download', href: '#download' },
  { label: 'FAQ', href: '#faq' },
]

export default function Navbar({ theme, onToggleTheme, onWaitlist }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <header
      className={`
        fixed top-0 left-0 right-0 z-50
        transition-all duration-300
        ${scrolled
          ? 'glass border-b border-[var(--border-subtle)] shadow-[var(--shadow-sm)]'
          : 'bg-transparent'
        }
      `}
    >
      <div className="max-w-6xl mx-auto px-5 h-14 flex items-center justify-between gap-6">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 no-underline group" aria-label="Endfield home">
          {/* Logo mark */}
          <span className="flex items-center justify-center w-7 h-7 rounded-lg
            bg-[var(--ctp-mauve)] bg-opacity-20 border border-[var(--ctp-mauve)] border-opacity-30
            group-hover:border-opacity-60 transition-all">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <circle cx="7" cy="4" r="2.5" fill="var(--ctp-mauve)" />
              <circle cx="3" cy="10" r="2" fill="var(--ctp-blue)" />
              <circle cx="11" cy="10" r="2" fill="var(--ctp-teal)" />
              <line x1="7" y1="4" x2="3" y2="10" stroke="var(--ctp-surface2)" strokeWidth="1" />
              <line x1="7" y1="4" x2="11" y2="10" stroke="var(--ctp-surface2)" strokeWidth="1" />
            </svg>
          </span>
          <span className="text-sm font-semibold tracking-tight text-[var(--text-primary)]">
            Endfield
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
          {NAV_LINKS.map(link => (
            <a
              key={link.href}
              href={link.href}
              className="px-3 py-1.5 text-sm text-[var(--text-muted)] hover:text-[var(--text-primary)]
                rounded-lg hover:bg-[var(--bg-elevated)] transition-all duration-150"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Theme toggle */}
          <button
            onClick={onToggleTheme}
            className="w-8 h-8 flex items-center justify-center rounded-lg
              text-[var(--text-muted)] hover:text-[var(--text-primary)]
              hover:bg-[var(--bg-elevated)] transition-all duration-150"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark'
              ? <Sun size={14} />
              : <Moon size={14} />
            }
          </button>

          <Button
            variant="outline"
            size="sm"
            onClick={onWaitlist}
            className="hidden md:inline-flex"
          >
            Join waitlist
          </Button>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden w-8 h-8 flex items-center justify-center rounded-lg
              text-[var(--text-muted)] hover:text-[var(--text-primary)]
              hover:bg-[var(--bg-elevated)] transition-all"
            onClick={() => setMobileOpen(v => !v)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden glass border-t border-[var(--border-subtle)] px-5 pb-4 pt-2">
          {NAV_LINKS.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 text-sm text-[var(--text-muted)] hover:text-[var(--text-primary)]
                rounded-lg hover:bg-[var(--bg-elevated)] transition-all"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 border-t border-[var(--border-subtle)] mt-2">
            <Button variant="outline" size="sm" onClick={() => { setMobileOpen(false); onWaitlist() }} className="w-full justify-center">
              Join waitlist
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
