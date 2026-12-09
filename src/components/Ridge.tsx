export function Ridge({ far = false }: { far?: boolean }) {
  return (
    <svg
      className={`ridge ${far ? 'ridge-far' : 'ridge-near'}`}
      viewBox="0 0 1200 120"
      preserveAspectRatio="none"
      aria-hidden
    ></svg>
  )
}
