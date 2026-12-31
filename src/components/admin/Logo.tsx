import React from 'react'

const DENT_PATH =
  'M0 44 L0 31 C 14 24, 28 22, 42 28 C 54 33, 66 20, 78 7 C 81 4, 85 5, 87 9 L 91 18 C 94 17, 98 13, 102 11 C 105 9, 108 11, 110 16 C 116 26, 126 30, 140 27 L 140 44 Z'

export function HawkeyeLogo() {
  return (
    <div className="hawkeye-logo">
      <div className="hawkeye-logo__mark" aria-hidden>
        <svg viewBox="0 0 140 44" preserveAspectRatio="none">
          <path d={DENT_PATH} fill="currentColor" />
        </svg>
      </div>
      <div className="hawkeye-logo__text">
        <span className="hawkeye-logo__name">HAWKEYE</span>
        <span className="hawkeye-logo__sub">MAN · 7°24′N 7°33′W · TONKPI</span>
      </div>
    </div>
  )
}
