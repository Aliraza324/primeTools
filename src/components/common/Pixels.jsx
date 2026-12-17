// The loose squares from the logo, used as a decoration. Colour comes from text-*.
const SQUARES = [
  [0, 96, 72],
  [88, 48, 56],
  [88, 120, 88],
  [160, 0, 40],
  [192, 72, 104],
]

const Pixels = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 296 208"
    fill="currentColor"
    className={`pointer-events-none absolute w-72 ${className}`}
  >
    {SQUARES.map(([x, y, size]) => (
      <rect key={`${x}-${y}`} x={x} y={y} width={size} height={size} rx="6" />
    ))}
  </svg>
)

export default Pixels
