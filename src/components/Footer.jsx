import React, { useState } from 'react'
import confetti from 'canvas-confetti'
import { Share2, Check, Moon, Sparkles } from 'lucide-react'

export default function Footer() {
  const [copied, setCopied] = useState(false)
  const [blessed, setBlessed] = useState(false)

  const triggerBotanicalConfetti = () => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    confetti({
      particleCount: 55,
      spread: 68,
      origin: { y: 0.78 },
      colors: ['#C59F52', '#112A24', '#C48F84', '#E7D8B6'],
    })
  }

  const handleSendBlessings = () => {
    setBlessed(true)
    triggerBotanicalConfetti()
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Noufal A & Sajla Fathima J - Wedding Reception Invitation',
        text: 'You are cordially invited to celebrate the Wedding Reception of Noufal A & Sajla Fathima J on Sunday, December 27, 2026, from 4:00 PM to 7:00 PM at EK Nayanar Convention Centre.',
        url: window.location.href,
      }).catch(() => {})
    } else {
      navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      triggerBotanicalConfetti()
      setTimeout(() => setCopied(false), 2500)
    }
  }

  return (
    <footer className="relative py-16 px-6 border-t border-[#C59F52]/25 text-center bg-[#F2ECE0]/60 backdrop-blur-md">
      <div className="max-w-3xl mx-auto flex flex-col items-center">
        <img
          src="/images/floral-garland.jpg"
          alt=""
          className="w-44 sm:w-56 h-auto mix-blend-multiply opacity-90 mb-4 pointer-events-none select-none"
        />

        <h3 className="font-serif text-3xl sm:text-4xl text-[#112A24] font-light">
          Noufal A <span className="text-[#B56E66] italic font-serif">&amp;</span> Sajla Fathima J
        </h3>

        <p className="font-sans text-sm text-[#3B524B] mt-2.5">
          18 Rajab 1448 AH • Sunday, December 27, 2026 • 4:00 PM to 7:00 PM • EK Nayanar Convention Centre
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={handleSendBlessings}
            className={`inline-flex items-center gap-2 py-3 px-7 rounded-full text-sm font-medium transition-colors duration-200 cursor-pointer active:scale-[0.98] ${
              blessed
                ? 'bg-[#112A24] text-[#FAF6EE] shadow-md'
                : 'border border-[#B56E66]/50 bg-[#FFFDF8] text-[#112A24] hover:bg-[#F7EED7]/60'
            }`}
          >
            {blessed ? (
              <>
                <Check className="w-4 h-4 text-[#C59F52]" />
                <span>JazakAllahu Khayran for your duas</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-[#B56E66]" />
                <span>Send Duas &amp; Blessings</span>
              </>
            )}
          </button>

          <button
            onClick={handleShare}
            className="inline-flex items-center gap-2 py-3 px-7 rounded-full border border-[#C59F52]/45 hover:border-[#C59F52] text-sm font-medium text-[#112A24] transition-colors duration-200 bg-[#FFFDF8] hover:bg-[#FAF6EE] active:scale-[0.98] cursor-pointer shadow-sm"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-[#9E782F]" />
                <span>Invitation Link Copied</span>
              </>
            ) : (
              <>
                <Share2 className="w-4 h-4 text-[#9E782F]" />
                <span>Share Invitation</span>
              </>
            )}
          </button>
        </div>

        <div className="mt-12 pt-6 border-t border-[#C59F52]/20 w-full flex flex-col sm:flex-row items-center justify-between text-xs sm:text-sm text-[#5C706A]">
          <span>With Prayers &amp; Gratitude</span>
          <span className="mt-2 sm:mt-0 flex items-center gap-1.5 text-[#9E5D55] font-medium">
            <Moon className="w-3.5 h-3.5 text-[#C59F52]" />
            Barakallahu Lakuma
          </span>
        </div>
      </div>
    </footer>
  )
}
