// Small arrow made of dots, shown inside buttons.
const DOTS = [
  [3, 8], [6, 8], [9, 8], [12, 8],
  [9, 5], [9, 11], [6, 2], [6, 14],
]

function DotArrow() {
  return (
    <span className="dot-arrow" aria-hidden="true">
      <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor">
        {DOTS.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="1.1" />
        ))}
      </svg>
    </span>
  )
}

export default DotArrow