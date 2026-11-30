import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Navigation, CalendarPlus } from 'lucide-react'

export default function FloatingNav() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 180)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.header
          initial={{ y: -60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -60, opacity: 0 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="fixed top-0 left-0 right-0 z-40 py-3 px-4 sm:px-10 flex items-center justify-between bg-[#FAF6EE]/95 backdrop-blur-xl border-b border-[#C59F52]/30 shadow-sm"
        >
          {/* Brand Wordmark */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-8 h-8 rounded-full border border-[#C59F52]/60 bg-[#112A24] flex items-center justify-center font-serif text-sm text-[#F7EED7] transition-colors duration-200 group-hover:bg-[#1A3D35]">
              N&amp;S
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg sm:text-xl text-[#112A24] font-medium tracking-tight group-hover:text-[#7F5F22] transition-colors duration-200">
                Noufal &amp; Sajla
              </span>
              <span className="hidden sm:inline font-sans text-xs text-[#3B524B]">
                27 Dec 2026 • 4:00 PM to 7:00 PM
              </span>
            </div>
          </a>

          {/* Single-Line Actions */}
          <nav className="flex items-center gap-2 sm:gap-4 text-sm font-sans text-[#112A24]">
            <a
              href="https://maps.app.goo.gl/KfpSJi7Y27tkv2RG6"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#7F5F22] transition-colors duration-200 flex items-center gap-1.5 py-2 px-3 rounded-lg hover:bg-[#F2ECE0] whitespace-nowrap"
            >
              <Navigation className="w-3.5 h-3.5 text-[#A68036]" />
              <span>Directions</span>
            </a>
            <a
              href="#reception"
              className="py-2 px-4 sm:px-5 rounded-full bg-[#112A24] text-[#FAF6EE] text-sm font-medium hover:bg-[#1B3F36] transition-colors duration-200 shadow-sm flex items-center gap-1.5 whitespace-nowrap"
            >
              <CalendarPlus className="w-3.5 h-3.5 text-[#C59F52]" />
              <span>Reception Details</span>
            </a>
          </nav>
        </motion.header>
      )}
    </AnimatePresence>
  )
}
