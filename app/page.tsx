'use client'

import { useState, useEffect } from 'react'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import StatCards from '@/components/StatCards'
import FeatureGrid from '@/components/FeatureGrid'
import DownloadSection from '@/components/DownloadSection'
import FAQ from '@/components/FAQ'
import Footer from '@/components/Footer'
import ComingSoonModal from '@/components/ui/ComingSoonModal'
import EndfieldEffects from '@/components/EndfieldEffects'

export default function LandingPage() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  const [modalOpen, setModalOpen] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    setTheme(mq.matches ? 'dark' : 'light')
    const handler = (e: MediaQueryListEvent) => setTheme(e.matches ? 'dark' : 'light')
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('light', theme === 'light')
  }, [theme])

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark')
  const openWaitlist = () => setModalOpen(true)

  return (
    <div className="mesh-bg min-h-screen">
      {/* Particle canvas + minimap + progress bar поверх всего */}
      <EndfieldEffects />

      <Navbar theme={theme} onToggleTheme={toggleTheme} onWaitlist={openWaitlist} />
      <main>
        <Hero onWaitlist={openWaitlist} />
        <StatCards />
        <FeatureGrid />
        <DownloadSection />
        <FAQ />
      </main>
      <Footer />
      <ComingSoonModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  )
}
