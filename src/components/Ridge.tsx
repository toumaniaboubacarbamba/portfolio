type Layer = 'far' | 'mid' | 'near'

const PATHS: Record<Layer, string> = {
  // Chaîne lointaine des 18 montagnes dans la brume
  far: 'M0 180 L0 112 C 70 86, 130 72, 200 92 C 270 112, 330 62, 420 56 C 500 50, 560 95, 640 88 C 720 80, 770 42, 860 52 C 940 60, 1010 88, 1090 74 C 1140 65, 1175 78, 1200 90 L1200 180 Z',
  // Plan intermédiaire avec la double cime granitique de la Dent de Man
  mid: 'M0 180 L0 132 C 85 108, 165 92, 255 118 C 335 140, 415 86, 510 100 C 590 112, 665 130, 745 106 C 785 94, 818 66, 848 16 C 854 7, 864 10, 869 22 L 880 48 C 888 46, 897 36, 906 28 C 914 22, 922 28, 928 42 C 948 84, 988 106, 1050 96 C 1110 86, 1160 102, 1200 118 L1200 180 Z',
  // Collines boisées de la cuvette de Man
  near: 'M0 180 L0 148 C 110 124, 210 134, 320 150 C 430 164, 540 126, 660 138 C 775 150, 875 128, 995 144 C 1080 155, 1145 138, 1200 146 L1200 180 Z',
}

const FILLS: Record<Layer, string> = {
  far: 'var(--ridge-far)',
  mid: 'var(--ridge-mid)',
  near: 'var(--ridge)',
}

export function Ridge({ layer = 'near' }: { layer?: Layer }) {
  return (
    <svg
      className={`ridge ridge-${layer}`}
      viewBox="0 0 1200 180"
      preserveAspectRatio="none"
      aria-hidden
    >
      <path d={PATHS[layer]} fill={FILLS[layer]} />
    </svg>
  )
}
