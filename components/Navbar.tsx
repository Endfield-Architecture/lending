'use client'

import { Sun, Moon } from 'lucide-react'
import '@/styles/dock-navbar.css'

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
  return (
    <header className="dock-bar">

      {/* Logo — left-anchored */}
      <a href="#" className="dock-logo">
        <span className="dock-logo-mark">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <circle cx="7" cy="4" r="2.5" fill="#cba6f7" />
            <circle cx="3" cy="10" r="1.8" fill="#89b4fa" />
            <circle cx="11" cy="10" r="1.8" fill="#94e2d5" />
            <line x1="7" y1="4" x2="3" y2="10" stroke="rgba(205,214,244,0.22)" strokeWidth="1" />
            <line x1="7" y1="4" x2="11" y2="10" stroke="rgba(205,214,244,0.22)" strokeWidth="1" />
          </svg>
        </span>
        <span className="dock-logo-name">Endfield</span>
      </a>

      {/* Nav links — absolutely centered in the bar */}
      <nav className="dock-nav-group">
        {NAV_LINKS.map(link => (
          <a key={link.href} href={link.href} className="dock-nav-link">
            {link.label}
          </a>
        ))}
      </nav>

      {/* Spacer pushes right group to the far end */}
      <span className="dock-spacer" />

      {/* Right group: theme toggle + CTA */}
      <div className="dock-right-group">
        <span className="dock-divider" />

        <button onClick={onToggleTheme} className="dock-icon-btn" aria-label="Toggle theme">
          {theme === 'dark' ? <Sun size={13} /> : <Moon size={13} />}
        </button>

        <button onClick={onWaitlist} className="dock-cta">
          Join waitlist
        </button>
      </div>

    </header>
  )
}
