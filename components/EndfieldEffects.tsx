'use client'

import { useEffect, useRef } from 'react'

export default function EndfieldEffects() {
  const progRef = useRef<HTMLDivElement>(null)

  // Scroll reveal for .reveal elements
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('.reveal')
    if (!els.length) return
    const io = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.08 }
    )
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  // Scroll progress bar
  useEffect(() => {
    const onScroll = () => {
      if (!progRef.current) return
      const maxS = document.documentElement.scrollHeight - innerHeight
      progRef.current.style.width = (maxS > 0 ? scrollY / maxS : 0) * 100 + '%'
    }
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div ref={progRef} style={{
      position: 'fixed', top: 0, left: 0, height: 2, width: '0%',
      background: 'linear-gradient(90deg, #cba6f7, #89b4fa, #94e2d5)',
      zIndex: 9999, transition: 'width 0.08s linear', pointerEvents: 'none',
      boxShadow: '0 0 10px rgba(203,166,247,0.5), 0 0 4px rgba(203,166,247,0.8)',
    }} />
  )
}
