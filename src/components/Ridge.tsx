const FAR_PATH =
  'M0 120 L0 65 L90 25 L190 58 L300 18 L420 62 L540 12 L670 55 L790 20 L920 60 L1050 22 L1200 58 L1200 120 Z'

const NEAR_PATH =
  'M0 120 L0 80 L60 40 L110 75 L170 25 L230 70 L290 35 L350 80 L410 30 L470 72 L530 20 L590 68 L650 38 L710 78 L770 28 L830 70 L890 42 L950 76 L1010 32 L1070 74 L1130 45 L1200 70 L1200 120 Z'

export function Ridge({ far = false }: { far?: boolean }) {
  return (
    <svg
      className={`ridge ${far ? 'ridge-far' : 'ridge-near'}`}
      viewBox="0 0 1200 120"
      preserveAspectRatio="none"
      aria-hidden
    >
      <path d={far ? FAR_PATH : NEAR_PATH} fill={far ? 'var(--ridge-far)' : 'var(--ridge)'} />
    </svg>
  )
}
