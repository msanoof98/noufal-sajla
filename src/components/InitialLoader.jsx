import React from 'react'
import { motion } from 'framer-motion'

export default function InitialLoader({ onDismiss }) {
  return (
    <motion.div
      key="initial-loader"
      initial={{ y: 0 }}
      exit={{
        y: '-100%',
        transition: {
          duration: 0.65,
          ease: [0.76, 0, 0.24, 1],
        },
      }}
      onClick={onDismiss}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FAF6EE] select-none overflow-hidden cursor-pointer"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.88 }}
        animate={{ opacity: 0.75, scale: 1.12 }}
        transition={{ duration: 0.85, ease: 'easeOut' }}
        className="absolute w-80 h-80 sm:w-[28rem] sm:h-[28rem] rounded-full bg-gradient-to-tr from-[#E8CFC9]/45 via-[#F7EED7]/70 to-transparent blur-2xl pointer-events-none"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1.0 }}
        transition={{
          duration: 0.75,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative flex flex-col items-center justify-center px-10 py-10 sm:px-16 sm:py-12 border border-[#C59F52]/45 rounded-[36px] bg-[#FFFDF8]/92 backdrop-blur-md shadow-xl"
      >
        <div
          className="font-arabic text-xl sm:text-2xl text-[#9E782F] mb-3 tracking-wide text-center"
          dir="rtl"
          lang="ar"
        >
          بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
        </div>

        <div className="text-center my-1">
          <div className="font-serif text-5xl sm:text-7xl font-light tracking-[0.12em] text-[#112A24] pl-1">
            N <span className="text-[#C59F52] font-normal italic font-serif text-4xl sm:text-6xl">&amp;</span> S
          </div>

          <div className="mt-3 font-sans text-sm text-[#9E5D55] font-medium tracking-wide">
            Wedding Reception
          </div>
        </div>

        <img
          src="/images/floral-garland.jpg"
          alt=""
          className="w-40 sm:w-48 h-auto mt-2 mix-blend-multiply opacity-90 pointer-events-none"
        />
      </motion.div>

      <div className="absolute bottom-8 font-sans text-sm text-[#3B524B] text-center font-medium">
        <span className="text-[#9E5D55]">18 Rajab 1448 AH</span>
        <span className="mx-2 text-[#C59F52]">•</span>
        <span>27 December 2026</span>
      </div>
    </motion.div>
  )
}
