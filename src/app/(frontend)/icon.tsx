import { ImageResponse } from 'next/og'

export const size = { width: 32, height: 32 }
export const contentType = 'image/png'

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#1f4d3a',
        color: '#f2c46d',
        fontSize: 22,
        fontWeight: 700,
        borderRadius: 6,
      }}
    >
      T
    </div>,
    { ...size },
  )
}
