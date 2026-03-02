import React from 'react'

interface CardProps {
  children: React.ReactNode
  className?: string
  hoverable?: boolean
  glass?: boolean
}

export default function Card({ children, className = '', hoverable = true, glass = false }: CardProps) {
  return (
    <div
      className={`
        ${glass ? 'glass' : 'card'}
        ${hoverable ? 'cursor-default' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  )
}
