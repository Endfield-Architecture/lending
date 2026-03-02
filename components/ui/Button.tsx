import React from 'react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
}

const variantStyles: Record<string, string> = {
  primary: `
    bg-[var(--ctp-mauve)] text-[var(--ctp-crust)] font-semibold
    hover:brightness-110 active:scale-[0.98]
    shadow-[0_2px_12px_rgba(203,166,247,0.25)]
    hover:shadow-[0_4px_20px_rgba(203,166,247,0.35)]
  `,
  secondary: `
    bg-[var(--bg-elevated)] text-[var(--text-primary)]
    border border-[var(--border-default)]
    hover:border-[var(--border-strong)] hover:bg-[var(--ctp-surface1)]
    active:scale-[0.98]
  `,
  ghost: `
    text-[var(--text-muted)] hover:text-[var(--text-primary)]
    hover:bg-[var(--bg-elevated)]
    active:scale-[0.98]
  `,
  outline: `
    bg-transparent text-[var(--text-primary)] font-medium
    border border-[var(--border-strong)]
    hover:border-[var(--ctp-mauve)] hover:text-[var(--ctp-mauve)]
    active:scale-[0.98]
  `,
}

const sizeStyles: Record<string, string> = {
  sm:  'px-3 py-1.5 text-xs rounded-lg',
  md:  'px-4 py-2 text-sm rounded-[10px]',
  lg:  'px-6 py-2.5 text-sm rounded-xl',
}

export default function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`
        inline-flex items-center gap-2 transition-all duration-150 ease-out
        focus-visible:ring-2 focus-visible:ring-[var(--ctp-lavender)] focus-visible:ring-offset-2
        focus-visible:ring-offset-[var(--bg-app)]
        disabled:opacity-40 disabled:cursor-not-allowed disabled:pointer-events-none
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  )
}
