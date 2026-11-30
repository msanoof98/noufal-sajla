import React, { useState, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import InitialLoader from './components/InitialLoader'
import FloatingNav from './components/FloatingNav'
import HeroSection from './components/HeroSection'
import CeremonyCard from './components/CeremonyCard'
import FloralBackground from './components/FloralBackground'
import Footer from './components/Footer'

export default function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="relative min-h-screen bg-reception-ambient text-[#112A24] font-sans antialiased overflow-x-hidden selection:bg-[#E7D8B6] selection:text-[#0B1D18]">
      <AnimatePresence mode="wait">
        {isLoading && <InitialLoader key="loader" onDismiss={() => setIsLoading(false)} />}
      </AnimatePresence>

      <FloralBackground />

      <div className="relative z-10">
        <FloatingNav />
        <main>
          <HeroSection />
          <CeremonyCard />
        </main>
        <Footer />
      </div>
    </div>
  )
}
