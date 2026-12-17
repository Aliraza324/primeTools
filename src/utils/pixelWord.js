// Turns the brand name into a grid of small squares, like the ones leaving the logo.
const FONT = '"Poppins", system-ui, sans-serif'
const SAMPLES = 4 // pixels read per square, in each direction

const WIDE = [['Prime', 'ToolPro']]
const STACKED = [['Prime', ''], ['', 'ToolPro']]

// The logo's loose squares, above the last letters: [from right, above baseline, size] in em.
const LOOSE = [
  [0.4, 0.66, 0.07],
  [0.25, 0.72, 0.09],
  [0.23, 0.87, 0.06],
  [0.1, 0.85, 0.1],
]

export const loadWordFont = () => document.fonts.load(`700 100px ${FONT}`, 'PrimeToolPro')

// Returns [{ x, y, size, tone }] in CSS pixels, sitting on the bottom edge. Tone: blue, white or sky.
export const buildWord = (width, height) => {
  const lines = width < 640 ? STACKED : WIDE
  const cell = Math.max(4, Math.round(width / (lines === WIDE ? 230 : 110)))
  const ratio = SAMPLES / cell

  const canvas = document.createElement('canvas')
  canvas.width = Math.ceil(width * ratio)
  canvas.height = Math.ceil(height * ratio)
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  const setFont = (size) => (ctx.font = `700 ${size}px ${FONT}`)

  setFont(100)
  const widest = Math.max(...lines.map((line) => ctx.measureText(line.join('')).width))
  const fontSize = (100 * canvas.width) / widest
  setFont(fontSize)

  const baseline = canvas.height - fontSize * 0.03
  lines.forEach(([blue, white], index) => {
    const y = baseline - (lines.length - 1 - index) * fontSize * 0.86
    ctx.fillStyle = '#00f'
    ctx.fillText(blue, 0, y)
    ctx.fillStyle = '#f00'
    ctx.fillText(white, ctx.measureText(blue).width, y)
  })

  const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height)
  const dots = []
  for (let top = 0; top + SAMPLES <= canvas.height; top += SAMPLES) {
    for (let left = 0; left + SAMPLES <= canvas.width; left += SAMPLES) {
      let red = 0
      let covered = 0
      for (let i = 0; i < SAMPLES * SAMPLES; i++) {
        const at = ((top + Math.floor(i / SAMPLES)) * canvas.width + left + (i % SAMPLES)) * 4
        red += data[at]
        covered += data[at + 3]
      }
      const coverage = covered / (255 * SAMPLES * SAMPLES)
      if (coverage < 0.2) continue
      dots.push({
        x: (left + SAMPLES / 2) / ratio,
        y: (top + SAMPLES / 2) / ratio,
        // Partly covered squares shrink, which keeps the letter curves smooth.
        size: (cell - Math.max(0.75, cell * 0.14)) * Math.sqrt(coverage),
        tone: red * 2 > covered ? 'white' : 'blue',
      })
    }
  }

  const em = fontSize / ratio
  LOOSE.forEach(([right, up, size]) =>
    dots.push({ x: width - right * em, y: baseline / ratio - up * em, size: size * em, tone: 'sky' }),
  )
  return dots
}
