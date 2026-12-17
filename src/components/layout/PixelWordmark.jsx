import { useEffect, useRef, useState } from 'react'
import { usePixelScatter } from '../../animations/animation'
import { buildWord, loadWordFont } from '../../utils/pixelWord'

const Word = () => {
  const canvasRef = useRef(null)
  usePixelScatter(canvasRef, buildWord)
  return <canvas ref={canvasRef} className="absolute inset-0 size-full" />
}

// The brand name built from the logo's squares. Decorative: the logo above already names the site.
const PixelWordmark = () => {
  const [hasFont, setHasFont] = useState(false)

  useEffect(() => {
    const show = () => setHasFont(true)
    loadWordFont().then(show, show)
  }, [])

  return (
    <div aria-hidden="true" className="mx-auto max-w-[120rem] px-4 sm:px-8">
      <div className="relative aspect-[2/1] sm:aspect-[6/1]">{hasFont && <Word />}</div>
    </div>
  )
}

export default PixelWordmark
