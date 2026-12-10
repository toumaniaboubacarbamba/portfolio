import { ImageResponse } from 'next/og'

export const alt = 'Toumani — Développeur Backend & Mobile'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '0 80px',
        background: 'linear-gradient(180deg, #05080f 0%, #0b1220 55%, #14213a 100%)',
        color: '#e6ecf5',
        position: 'relative',
      }}
    >
      <div style={{ display: 'flex', fontSize: 28, color: '#f2c46d', letterSpacing: 4 }}>
        ALT 4 200 m - SOMMET
      </div>
      <div style={{ display: 'flex', fontSize: 120, fontWeight: 700, marginTop: 24 }}>Toumani</div>
      <div style={{ display: 'flex', fontSize: 44, color: '#8fa0b8', marginTop: 8 }}>
        Développeur backend et mobile
      </div>

      <svg
        width="1200"
        height="160"
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        style={{ position: 'absolute', left: 0, bottom: 0 }}
      >
        <path
          d="M0 120 L0 80 L60 40 L110 75 L170 25 L230 70 L290 35 L350 80 L410 30 L470 72 L530 20 L590 68 L650 38 L710 78 L770 28 L830 70 L890 42 L950 76 L1010 32 L1070 74 L1130 45 L1200 70 L1200 120 Z"
          fill="#16233a"
        />
      </svg>
    </div>,
    { ...size },
  )
}
