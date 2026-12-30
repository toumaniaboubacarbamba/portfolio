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
        padding: '0 80px 90px',
        background: 'linear-gradient(180deg, #161829 0%, #3d2a42 42%, #9e4d45 74%, #e58d52 100%)',
        color: '#f7f1e8',
        position: 'relative',
      }}
    >
      {/* Soleil couchant derrière la Dent de Man */}
      <div
        style={{
          position: 'absolute',
          right: 220,
          bottom: 135,
          width: 170,
          height: 170,
          borderRadius: '50%',
          background: 'radial-gradient(circle, #fff0c8 0%, #f49342 58%, #d95834 100%)',
          boxShadow: '0 0 80px 28px rgba(244, 147, 66, 0.45)',
        }}
      />

      <div style={{ display: 'flex', fontSize: 26, color: '#f5c27a', letterSpacing: 4 }}>
        7°24′N 7°33′W · ALT 1 189 m · MONT TONKPI
      </div>
      <div style={{ display: 'flex', fontSize: 118, fontWeight: 700, marginTop: 20 }}>Toumani</div>
      <div style={{ display: 'flex', fontSize: 42, color: '#e9d8cc', marginTop: 8 }}>
        Développeur backend &amp; mobile
      </div>

      {/* Silhouette des 18 montagnes & de la Dent de Man */}
      <svg
        width="1200"
        height="210"
        viewBox="0 0 1200 180"
        preserveAspectRatio="none"
        style={{ position: 'absolute', left: 0, bottom: 0 }}
      >
        <path
          d="M0 180 L0 112 C 70 86, 130 72, 200 92 C 270 112, 330 62, 420 56 C 500 50, 560 95, 640 88 C 720 80, 770 42, 860 52 C 940 60, 1010 88, 1090 74 C 1140 65, 1175 78, 1200 90 L1200 180 Z"
          fill="#6e4b52"
        />
        <path
          d="M0 180 L0 132 C 85 108, 165 92, 255 118 C 335 140, 415 86, 510 100 C 590 112, 665 130, 745 106 C 785 94, 818 66, 848 16 C 854 7, 864 10, 869 22 L 880 48 C 888 46, 897 36, 906 28 C 914 22, 922 28, 928 42 C 948 84, 988 106, 1050 96 C 1110 86, 1160 102, 1200 118 L1200 180 Z"
          fill="#2d4c3e"
        />
        <path
          d="M0 180 L0 148 C 110 124, 210 134, 320 150 C 430 164, 540 126, 660 138 C 775 150, 875 128, 995 144 C 1080 155, 1145 138, 1200 146 L1200 180 Z"
          fill="#152b23"
        />
      </svg>
    </div>,
    { ...size },
  )
}
