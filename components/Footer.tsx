import { Github, BookOpen, ExternalLink } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)]">
      <div className="max-w-6xl mx-auto px-5 py-10 flex flex-col md:flex-row
        items-center justify-between gap-6">

        {/* Left: logo + copyright */}
        <div className="flex flex-col items-center md:items-start gap-1">
          <div className="flex items-center gap-2">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <circle cx="7" cy="4" r="2.5" fill="var(--ctp-mauve)" />
              <circle cx="3" cy="10" r="2" fill="var(--ctp-blue)" />
              <circle cx="11" cy="10" r="2" fill="var(--ctp-teal)" />
              <line x1="7" y1="4" x2="3" y2="10" stroke="var(--ctp-surface2)" strokeWidth="1" />
              <line x1="7" y1="4" x2="11" y2="10" stroke="var(--ctp-surface2)" strokeWidth="1" />
            </svg>
            <span className="text-sm font-semibold text-[var(--text-primary)]">Endfield</span>
          </div>
          <p className="text-xs text-[var(--text-subtle)]">
            Infra IDE for Kubernetes · Built with Tauri
          </p>
          <p className="text-xs text-[var(--text-subtle)]">
            © {new Date().getFullYear()} Endfield. All rights reserved.
          </p>
        </div>

        {/* Right: links */}
        <nav aria-label="Footer navigation" className="flex items-center gap-4">
          <a
            href="#"
            className="flex items-center gap-1.5 text-xs text-[var(--text-muted)]
              hover:text-[var(--text-primary)] transition-colors"
            aria-label="GitHub (placeholder)"
          >
            <Github size={13} />
            GitHub
            <ExternalLink size={10} className="opacity-50" />
          </a>
          <a
            href="#"
            className="flex items-center gap-1.5 text-xs text-[var(--text-muted)]
              hover:text-[var(--text-primary)] transition-colors"
            aria-label="Docs (placeholder)"
          >
            <BookOpen size={13} />
            Docs
            <ExternalLink size={10} className="opacity-50" />
          </a>
        </nav>
      </div>
    </footer>
  )
}
