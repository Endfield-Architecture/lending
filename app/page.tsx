'use client'

import { useState, useEffect } from 'react'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import FeatureGrid from '@/components/FeatureGrid'
import DownloadSection from '@/components/DownloadSection'
import FAQ from '@/components/FAQ'
import Footer from '@/components/Footer'
import ComingSoonModal from '@/components/ui/ComingSoonModal'
import EndfieldEffects from '@/components/EndfieldEffects'
import GlobalBackdrop from '@/components/GlobalBackdrop'
import SectionTransition from '@/components/SectionTransition'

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

  const toggleTheme = () => setTheme(t => (t === 'dark' ? 'light' : 'dark'))
  const openWaitlist = () => setModalOpen(true)

  return (
    <>
      {/* Single fixed background layer — sits beneath everything */}
      <GlobalBackdrop />

      {/* Page canvas — transparent so GlobalBackdrop shows through */}
      <div
        style={{
          position: 'relative',
          zIndex: 5,
          minHeight: '100svh',
          background: 'transparent',
        }}
      >
        <EndfieldEffects />
        <Navbar theme={theme} onToggleTheme={toggleTheme} onWaitlist={openWaitlist} />

        <main>
          {/* Hero — particles clipped inside, bottom fade built into Hero */}
          <Hero onWaitlist={openWaitlist} />

          {/* Hero → Features */}
          <SectionTransition variant="hero-to-features" label="endfield / modules" />

          {/* Features — transparent background */}
          <FeatureGrid />

          {/* Features → Download */}
          <SectionTransition variant="features-to-download" label="endfield / releases" />

          {/* Download */}
          <DownloadSection />

          {/* Download → FAQ */}
          <SectionTransition variant="download-to-faq" label="endfield / docs" />

          {/* FAQ */}
          <FAQ />

          {/* FAQ → Footer */}
          <SectionTransition variant="faq-to-footer" />
        </main>

        <Footer />
      </div>

      <ComingSoonModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  )
}
