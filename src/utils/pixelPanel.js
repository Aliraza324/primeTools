// A panel of squares that breaks apart towards its open edges, like the gear in the logo.

// Same "random" number for the same square, so a resize doesn't reshuffle the panel.
const noise = (column, row) => {
  const value = Math.sin(column * 127.1 + row * 311.7) * 43758.5453
  return value - Math.floor(value)
}

// Opens to the left and bottom on desktop, to the top and bottom when stacked under the text.
export const buildPanel = (width, height) => {
  const isDesktop = window.matchMedia('(min-width: 64rem)').matches
  const cell = isDesktop ? 28 : 20
  const dots = []

  // Counted from the top right corner, so the panel always fills the solid edges.
  for (let row = 0; row * cell < height; row++) {
    for (let column = 0; column * cell < width; column++) {
      const x = width - (column + 0.5) * cell
      const y = (row + 0.5) * cell
      const start = isDesktop ? x / (width * 0.42) : y / (height * 0.3)
      const end = (height - y) / (height * 0.22)
      const random = noise(column, row)
      const solid = Math.min(start, end, 1) * 1.5 - random * 0.8
      if (solid < 0.12) continue
      dots.push({
        x,
        y,
        size: (cell - 2) * Math.min(1, solid),
        tone: solid < 0.6 && random > 0.35 ? 'sky' : 'blue',
      })
    }
  }
  return dots
}
