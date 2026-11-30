import React, { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Calendar, Clock, MapPin, Navigation, CalendarPlus, ExternalLink } from 'lucide-react'

function MagneticButton({ children, href, onClick, className = '' }) {
  const buttonRef = useRef(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    if (!buttonRef.current) return
    const { left, top, width, height } = buttonRef.current.getBoundingClientRect()
    const centerX = left + width / 2
    const centerY = top + height / 2
    const distanceX = (e.clientX - centerX) * 0.2
    const distanceY = (e.clientY - centerY) * 0.2
    setPosition({ x: distanceX, y: distanceY })
  }

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 })
  }

  return (
    <motion.a
      ref={buttonRef}
      href={href}
      target={href ? '_blank' : undefined}
      rel={href ? 'noopener noreferrer' : undefined}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
      className={`relative inline-flex items-center justify-center cursor-pointer transition-colors duration-200 ${className}`}
    >
      {children}
    </motion.a>
  )
}

export default function CeremonyCard() {
  const cardRef = useRef(null)
  const [foilPos, setFoilPos] = useState({ x: 50, y: 50, opacity: 0 })

  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x, { stiffness: 200, damping: 20 })
  const mouseYSpring = useSpring(y, { stiffness: 200, damping: 20 })

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['5deg', '-5deg'])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-5deg', '5deg'])

  const handleMouseMove = (e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top

    x.set(mouseX / width - 0.5)
    y.set(mouseY / height - 0.5)

    setFoilPos({
      x: (mouseX / width) * 100,
      y: (mouseY / height) * 100,
      opacity: 0.55,
    })
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
    setFoilPos((prev) => ({ ...prev, opacity: 0 }))
  }

  // Sunday, December 27, 2026, 4:00 PM to 7:00 PM IST (+05:30)
  // UTC: 10:30 AM to 1:30 PM -> 20261227T103000Z / 20261227T133000Z
  const googleCalendarUrl = () => {
    const title = encodeURIComponent('Noufal A & Sajla Fathima J - Wedding Reception')
    const details = encodeURIComponent(
      'Wedding Reception of Noufal A & Sajla Fathima J at EK Nayanar Convention Centre (18 Rajab 1448 AH), 4:00 PM to 7:00 PM IST. Directions: https://maps.app.goo.gl/KfpSJi7Y27tkv2RG6'
    )
    const location = encodeURIComponent('EK Nayanar Convention Centre')
    const start = '20261227T103000Z'
    const end = '20261227T133000Z'
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${start}/${end}&details=${details}&location=${location}`
  }

  return (
    <section id="reception" className="relative py-14 sm:py-24 px-4 sm:px-6 max-w-4xl mx-auto [perspective:1200px]">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="glass-reception-card rounded-[32px] sm:rounded-[48px] p-7 sm:p-14 md:p-16 text-center relative overflow-hidden"
      >
        {/* Dynamic Champagne Glare */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300 z-20"
          style={{
            opacity: foilPos.opacity,
            background: `radial-gradient(circle 340px at ${foilPos.x}% ${foilPos.y}%, rgba(197, 159, 82, 0.24) 0%, rgba(255, 253, 248, 0.16) 35%, transparent 70%)`,
          }}
        />

        {/* Top Wedding Dua */}
        <div className="space-y-3 mb-10 pb-8 border-b border-[#C59F52]/25 relative z-10 [transform:translateZ(20px)]">
          <h2 className="font-serif text-2xl sm:text-3xl text-[#112A24] font-normal tracking-tight">
            Wedding Reception
          </h2>

          <p
            className="font-arabic text-2xl sm:text-3xl md:text-4xl text-[#A68036] leading-relaxed pt-1"
            dir="rtl"
            lang="ar"
          >
            بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ
          </p>

          <p className="font-serif italic text-base text-[#3B524B] max-w-lg mx-auto leading-relaxed">
            “May Allah bless you, shower His blessings upon you, and unite you both in goodness.”
          </p>
        </div>

        {/* Reception Details Grid with 1px Hairlines (No Nested Card Boxes) */}
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#C59F52]/25 mb-10 sm:mb-12 relative z-10 [transform:translateZ(28px)]">
          {/* Date */}
          <div className="flex flex-col items-center py-6 md:py-2 md:px-6">
            <Calendar className="w-5 h-5 text-[#A68036] mb-3" />
            <span className="font-sans text-sm text-[#5C706A] font-medium">
              Date
            </span>
            <h3 className="font-serif text-2xl text-[#112A24] font-medium mt-1">
              Sunday
            </h3>
            <p className="font-sans text-sm sm:text-base text-[#112A24] mt-1">
              December 27, 2026
            </p>
            <span className="text-sm text-[#7F5F22] font-arabic mt-1" lang="ar">
              ١٨ رجب ١٤٤٨ هـ
            </span>
          </div>

          {/* Time */}
          <div className="flex flex-col items-center py-6 md:py-2 md:px-6">
            <Clock className="w-5 h-5 text-[#A68036] mb-3" />
            <span className="font-sans text-sm text-[#5C706A] font-medium">
              Time
            </span>
            <h3 className="font-serif text-2xl text-[#112A24] font-medium mt-1">
              4:00 PM to 7:00 PM
            </h3>
            <p className="font-sans text-sm sm:text-base text-[#3B524B] mt-1">
              Evening Reception
            </p>
            <span className="text-sm text-[#7F5F22] mt-1 font-sans">
              Insha&apos;Allah
            </span>
          </div>

          {/* Venue */}
          <div className="flex flex-col items-center py-6 md:py-2 md:px-6">
            <MapPin className="w-5 h-5 text-[#A68036] mb-3" />
            <span className="font-sans text-sm text-[#5C706A] font-medium">
              Venue
            </span>
            <h3 className="font-serif text-2xl text-[#112A24] font-medium mt-1 leading-snug">
              EK Nayanar Convention Centre
            </h3>
            <p className="font-sans text-sm sm:text-base text-[#3B524B] mt-1">
              Reception Hall
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-lg mx-auto relative z-10 [transform:translateZ(36px)]">
          <MagneticButton
            href="https://maps.app.goo.gl/KfpSJi7Y27tkv2RG6"
            className="w-full sm:flex-1 min-h-[50px] py-3.5 px-7 rounded-full bg-[#112A24] text-[#FAF6EE] text-sm font-medium hover:bg-[#1B3F36] shadow-lg shadow-[#112A24]/15 group gap-2.5"
          >
            <Navigation className="w-4 h-4 text-[#C59F52] group-hover:rotate-12 transition-transform duration-200" />
            <span>Get Directions</span>
          </MagneticButton>

          <a
            href={googleCalendarUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:flex-1 min-h-[50px] py-3.5 px-7 rounded-full border border-[#112A24]/25 bg-[#FFFDF8] text-[#112A24] text-sm font-medium hover:bg-[#F2ECE0] transition-colors duration-200 flex items-center justify-center gap-2.5 group cursor-pointer"
          >
            <CalendarPlus className="w-4 h-4 text-[#A68036]" />
            <span>Add to Calendar</span>
            <ExternalLink className="w-3.5 h-3.5 text-[#5C706A]" />
          </a>
        </div>
      </motion.div>
    </section>
  )
}
