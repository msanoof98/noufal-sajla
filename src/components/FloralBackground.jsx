import React from 'react'

export default function FloralBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {/* Top Left Realistic Watercolor Botanical Corner */}
      <div className="absolute -top-2 -left-2 w-28 sm:w-64 md:w-80 lg:w-96 origin-top-left animate-sway-slow">
        <img
          src="/images/floral-corner.png"
          alt=""
          className="w-full h-auto object-contain opacity-90 select-none"
          loading="eager"
          decoding="async"
        />
      </div>

      {/* Top Right Mirrored Realistic Watercolor Botanical Corner (wrapper handles sway so scale-x-[-1] is never overwritten) */}
      <div className="absolute -top-2 -right-2 w-28 sm:w-64 md:w-80 lg:w-96 origin-top-right animate-sway-reverse">
        <img
          src="/images/floral-corner.png"
          alt=""
          className="w-full h-auto object-contain opacity-90 scale-x-[-1] select-none"
          loading="eager"
          decoding="async"
        />
      </div>
    </div>
  )
}
