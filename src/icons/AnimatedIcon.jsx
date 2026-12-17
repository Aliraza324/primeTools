import { useEffect, useRef } from 'react'

const PARENT = '[data-icon-parent], section, header, footer'

// Animates the icon when the cursor enters its parent section, not the icon.
// Add data-icon-parent to any element (e.g. a card) to make it the trigger.
const AnimatedIcon = ({ icon: Icon, className, ...props }) => {
  const wrapperRef = useRef(null)
  const iconRef = useRef(null)

  useEffect(() => {
    const parent = wrapperRef.current.closest(PARENT)
    if (!parent) return

    const start = () => iconRef.current?.startAnimation()
    const stop = () => iconRef.current?.stopAnimation()

    parent.addEventListener('mouseenter', start)
    parent.addEventListener('mouseleave', stop)
    return () => {
      parent.removeEventListener('mouseenter', start)
      parent.removeEventListener('mouseleave', stop)
    }
  }, [])

  return (
    <span ref={wrapperRef} className="inline-flex" aria-hidden="true">
      <Icon ref={iconRef} className={className} {...props} />
    </span>
  )
}

export default AnimatedIcon
