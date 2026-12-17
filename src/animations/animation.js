// Reusable Motion (Framer Motion) animations.
// Usage: <motion.div {...inView} variants={fadeUp()} />

import { useEffect } from 'react'
import { animate, useMotionValue, useReducedMotion, useTransform } from 'motion/react'

const EASE = [0.22, 1, 0.36, 1]

// ---------- Triggers: decide WHEN the variants run ----------
export const onLoad = { initial: 'hidden', animate: 'visible' }

export const inView = {
  initial: 'hidden',
  whileInView: 'visible',
  viewport: { once: true, amount: 0.2 },
}

// ---------- Variants: decide HOW the element appears ----------
const reveal = (from, to, delay, duration) => ({
  hidden: { opacity: 0, ...from },
  visible: { opacity: 1, ...to, transition: { duration, delay, ease: EASE } },
})

export const fadeIn = (delay = 0, duration = 0.6) =>
  reveal({}, {}, delay, duration)

export const fadeUp = (delay = 0, duration = 0.6) =>
  reveal({ y: 40 }, { y: 0 }, delay, duration)

export const fadeDown = (delay = 0, duration = 0.6) =>
  reveal({ y: -40 }, { y: 0 }, delay, duration)

export const slideLeft = (delay = 0, duration = 0.6) =>
  reveal({ x: -60 }, { x: 0 }, delay, duration)

export const slideRight = (delay = 0, duration = 0.6) =>
  reveal({ x: 60 }, { x: 0 }, delay, duration)

export const scaleIn = (delay = 0, duration = 0.5) =>
  reveal({ scale: 0.85 }, { scale: 1 }, delay, duration)

export const blurIn = (delay = 0, duration = 0.7) =>
  reveal({ filter: 'blur(12px)' }, { filter: 'blur(0px)' }, delay, duration)

// Put on the parent; children with variants then appear one after another.
export const stagger = (gap = 0.12, delay = 0) => ({
  hidden: {},
  visible: { transition: { staggerChildren: gap, delayChildren: delay } },
})

// ---------- Interactions: spread directly on the element ----------
export const hoverLift = {
  whileHover: { y: -6 },
  transition: { duration: 0.25, ease: EASE },
}

export const hoverScale = {
  whileHover: { scale: 1.04 },
  whileTap: { scale: 0.97 },
  transition: { type: 'spring', stiffness: 300, damping: 20 },
}

// ---------- Open / close: for menus and accordions ----------
// Usage: <motion.div {...collapse(isOpen)} className="overflow-hidden" />
export const collapse = (isOpen) => ({
  initial: false,
  animate: { height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 },
  transition: { duration: 0.3, ease: EASE },
})

// ---------- Data: elements that follow a changing number ----------
// Usage: <motion.div {...growTo(40)} />  (width in percent)
export const growTo = (percent) => ({
  initial: { width: 0 },
  animate: { width: `${percent}%` },
  transition: { duration: 0.6, ease: EASE },
})

// Returns text that counts to `value`. Usage: <motion.span>{text}</motion.span>
export const useCountUp = (value, format, duration = 0.6, delay = 0) => {
  const reduceMotion = useReducedMotion()
  const number = useMotionValue(0)

  useEffect(() => {
    const options = reduceMotion ? { duration: 0 } : { duration, delay, ease: EASE }
    const controls = animate(number, value, options)
    return () => controls.stop()
  }, [number, value, duration, delay, reduceMotion])

  return useTransform(number, format)
}
