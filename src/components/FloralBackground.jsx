import React from 'react'

export default function FloralBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {/* Top Left Realistic Watercolor Botanical Corner */}
      <img
        src="/images/floral-corner.jpg"
        alt=""
        className="absolute -top-2 -left-2 w-40 sm:w-64 md:w-80 lg:w-96 h-auto object-contain mix-blend-multiply opacity-85 origin-top-left animate-sway-slow select-none"
        loading="eager"
        decoding="async"
      />

      {/* Top Right Mirrored Realistic Watercolor Botanical Corner */}
      <img
        src="/images/floral-corner.jpg"
        alt=""
        className="absolute -top-2 -right-2 w-40 sm:w-64 md:w-80 lg:w-96 h-auto object-contain mix-blend-multiply opacity-85 origin-top-right -scale-x-100 animate-sway-reverse select-none"
        loading="eager"
        decoding="async"
      />
    </div>
  )
}
