import React, { useState } from 'react'
import { Share2, Check, Moon } from 'lucide-react'

export default function Footer() {
  const [copied, setCopied] = useState(false)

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
      setTimeout(() => setCopied(false), 2500)
    }
  }

  return (
    <footer className="relative py-16 px-6 border-t border-[#C59F52]/25 text-center bg-[#F2ECE0]/60 backdrop-blur-md">
      <div className="max-w-3xl mx-auto flex flex-col items-center">
        <h3 className="font-serif text-3xl sm:text-4xl text-[#112A24] font-light">
          Noufal A <span className="text-[#C59F52] italic font-serif">&amp;</span> Sajla Fathima J
        </h3>

        <p className="font-sans text-sm text-[#3B524B] mt-2.5">
          18 Rajab 1448 AH • Sunday, December 27, 2026 • 4:00 PM to 7:00 PM • EK Nayanar Convention Centre
        </p>

        <button
          onClick={handleShare}
          className="mt-6 inline-flex items-center gap-2 py-3 px-7 rounded-full border border-[#C59F52]/45 hover:border-[#C59F52] text-sm font-medium text-[#112A24] transition-colors duration-200 bg-[#FFFDF8] hover:bg-[#FAF6EE] cursor-pointer shadow-sm"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-[#A68036]" />
              <span>Invitation Link Copied</span>
            </>
          ) : (
            <>
              <Share2 className="w-4 h-4 text-[#A68036]" />
              <span>Share Invitation</span>
            </>
          )}
        </button>

        <div className="mt-12 pt-6 border-t border-[#C59F52]/20 w-full flex flex-col sm:flex-row items-center justify-between text-xs sm:text-sm text-[#5C706A]">
          <span>With Prayers &amp; Gratitude</span>
          <span className="mt-2 sm:mt-0 flex items-center gap-1.5 text-[#7F5F22] font-medium">
            <Moon className="w-3.5 h-3.5 text-[#C59F52]" />
            Barakallahu Lakuma
          </span>
        </div>
      </div>
    </footer>
  )
}
