import { useRef } from 'react'
import { usePixelScatter } from '../../animations/animation'
import { buildPanel } from '../../utils/pixelPanel'

// Fills its nearest positioned parent: the receipt area on phones, the right half on desktop.
const HeroPixels = () => {
  const canvasRef = useRef(null)
  usePixelScatter(canvasRef, buildPanel, 0.16)

  return (
    <div aria-hidden="true" className="absolute inset-0 lg:left-1/2">
      <canvas ref={canvasRef} className="absolute inset-0 size-full" />
    </div>
  )
}

export default HeroPixels
