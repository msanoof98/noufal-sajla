import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

export default function HeroSection() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  useEffect(() => {
    // Wedding Reception: Sunday, December 27, 2026, 4:00 PM IST
    const targetDate = new Date('2026-12-27T16:00:00+05:30').getTime()

    const updateCountdown = () => {
      const now = new Date().getTime()
      const difference = targetDate - now

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        })
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
      }
    }

    updateCountdown()
    const timer = setInterval(updateCountdown, 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="relative min-h-[100dvh] flex flex-col items-center justify-between px-4 sm:px-8 pt-10 sm:pt-14 pb-10 sm:pb-12 overflow-hidden">
      {/* Top Bismillah & Quranic Blessing */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex flex-col items-center text-center max-w-2xl mx-auto"
      >
        <p
          className="font-arabic text-xl sm:text-2xl md:text-3xl text-[#9E782F] tracking-wide leading-relaxed"
          dir="rtl"
          lang="ar"
        >
          بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
        </p>

        <div className="mt-2.5 sm:mt-3 px-2 sm:px-4">
          <p
            className="font-arabic text-base sm:text-lg text-[#112A24] leading-loose"
            dir="rtl"
            lang="ar"
          >
            « وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً »
          </p>
          <p className="font-serif italic text-sm sm:text-base text-[#3B524B] mt-1 leading-relaxed max-w-xl mx-auto">
            “And of His signs is that He created for you mates from among yourselves, that you may dwell in tranquility with them; and He placed between you affection and mercy.” (Surah Ar-Rum 30:21)
          </p>
        </div>
      </motion.div>

      {/* Monumental Centered Couple Display with Realistic Botanical Crest */}
      <div className="relative z-10 w-full max-w-5xl mx-auto text-center flex flex-col items-center my-4 sm:my-6">
        <motion.img
          src="/images/floral-garland.jpg"
          alt="Watercolor garden roses and eucalyptus garland"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 0.95, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="w-56 sm:w-72 md:w-80 h-auto mix-blend-multiply -mb-2 sm:-mb-3 pointer-events-none select-none"
        />

        <div className="overflow-hidden py-1 px-2">
          <motion.h1
            initial={{ y: '105%' }}
            animate={{ y: 0 }}
            transition={{
              delay: 0.3,
              duration: 0.9,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="font-serif font-light text-4xl sm:text-6xl md:text-7xl lg:text-[5.25rem] text-[#112A24] tracking-[-0.025em] leading-[1.08] pb-1"
          >
            Noufal A{' '}
            <span className="font-serif italic font-normal text-[#B56E66] px-1">
              &amp;
            </span>{' '}
            Sajla Fathima J
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.7 }}
          className="mt-3 sm:mt-4 font-sans text-sm sm:text-base text-[#3B524B] max-w-xl mx-auto leading-relaxed"
        >
          With gratitude to Allah, join us for our wedding reception on Sunday, December 27, 2026, from 4:00 PM to 7:00 PM at EK Nayanar Convention Centre.
        </motion.p>

        {/* Clean Typographic Date & Hijri Line */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.7 }}
          className="mt-4 sm:mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm sm:text-base font-sans text-[#112A24] font-medium"
        >
          <span className="text-[#9E5D55]">18 Rajab 1448 AH</span>
          <span className="text-[#C59F52]">•</span>
          <span>Sunday, December 27, 2026</span>
          <span className="text-[#C59F52]">•</span>
          <span>4:00 PM to 7:00 PM</span>
        </motion.div>

        {/* Tabular-Nums Countdown */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.7 }}
          className="mt-5 sm:mt-6 pt-5 border-t border-[#C59F52]/30 flex items-center justify-center gap-6 sm:gap-10 tabular-nums-timer"
        >
          <div className="flex flex-col items-center">
            <span className="font-serif text-2xl sm:text-3xl font-medium text-[#112A24]">
              {timeLeft.days}
            </span>
            <span className="font-sans text-xs sm:text-sm text-[#3B524B]">Days</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="font-serif text-2xl sm:text-3xl font-medium text-[#112A24]">
              {String(timeLeft.hours).padStart(2, '0')}
            </span>
            <span className="font-sans text-xs sm:text-sm text-[#3B524B]">Hours</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="font-serif text-2xl sm:text-3xl font-medium text-[#112A24]">
              {String(timeLeft.minutes).padStart(2, '0')}
            </span>
            <span className="font-sans text-xs sm:text-sm text-[#3B524B]">Minutes</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="font-serif text-2xl sm:text-3xl font-medium text-[#9E5D55]">
              {String(timeLeft.seconds).padStart(2, '0')}
            </span>
            <span className="font-sans text-xs sm:text-sm text-[#3B524B]">Seconds</span>
          </div>
        </motion.div>
      </div>

      {/* Primary Hero Action */}
      <motion.a
        href="#reception"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.75, duration: 0.7 }}
        className="relative z-10 inline-flex items-center gap-2 py-3 px-7 rounded-full bg-[#112A24] text-[#FAF6EE] text-sm font-medium hover:bg-[#1B3F36] active:scale-[0.98] transition-colors duration-200 shadow-md cursor-pointer"
        aria-label="View reception details and directions"
      >
        <span>View Reception &amp; Directions</span>
        <ChevronDown className="w-4 h-4 text-[#C59F52]" />
      </motion.a>
    </section>
  )
}
