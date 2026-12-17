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

// ---------- Canvas: squares that gather into a shape and scatter around the cursor ----------
// `build(width, height)` returns the squares at rest, `reach` is the cursor radius (share of width).
export const usePixelScatter = (canvasRef, build, reach = 0.07) => {
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const color = (name) => getComputedStyle(canvas).getPropertyValue(`--color-${name}`)
    let [dots, fills, pointer] = [[], {}, null]
    let visible = false
    let started = false
    let frame = 0

    const draw = () => {
      ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight)
      const paths = { blue: new Path2D(), white: new Path2D(), sky: new Path2D() }
      dots.forEach(({ x, y, dx, dy, size, tone }) => {
        const path = paths[Math.abs(dx) + Math.abs(dy) > 6 ? 'sky' : tone]
        path.roundRect(x + dx - size / 2, y + dy - size / 2, size, size, size * 0.16)
      })
      Object.entries(paths).forEach(([tone, path]) => {
        ctx.fillStyle = fills[tone]
        ctx.fill(path)
      })
    }

    const tick = () => {
      const radius = Math.max(60, canvas.clientWidth * reach)
      let moving = false
      dots.forEach((dot) => {
        let pushX = dot.dx * -0.035
        let pushY = dot.dy * -0.035
        if (pointer) {
          const fromX = dot.x + dot.dx - pointer.x
          const fromY = dot.y + dot.dy - pointer.y
          const distance = Math.hypot(fromX, fromY) || 1
          const force = Math.max(0, 1 - distance / radius) * 4 * dot.drift
          pushX += (fromX / distance) * force
          pushY += (fromY / distance) * force
        }
        dot.vx = (dot.vx + pushX) * 0.84
        dot.vy = (dot.vy + pushY) * 0.84
        dot.dx += dot.vx
        dot.dy += dot.vy
        if (Math.hypot(dot.vx, dot.vy) + Math.hypot(pushX, pushY) > 0.01) moving = true
      })
      draw()
      frame = moving && visible ? requestAnimationFrame(tick) : 0
    }
    const wake = () => {
      if (!frame && visible && !reduceMotion) frame = requestAnimationFrame(tick)
    }

    const layout = () => {
      const { clientWidth: width, clientHeight: height } = canvas
      const scale = Math.min(window.devicePixelRatio, 2)
      canvas.width = width * scale
      canvas.height = height * scale
      ctx.scale(scale, scale)
      const gradient = ctx.createLinearGradient(0, 0, 0, height)
      gradient.addColorStop(0.2, color('sky'))
      gradient.addColorStop(1, color('brand'))
      fills = { blue: gradient, white: '#fff', sky: color('sky') }

      const scatter = started || reduceMotion ? 0 : width * 0.08
      dots = build(width, height).map((dot) => ({
        ...dot, vx: 0, vy: 0,
        dx: (Math.random() - 0.5) * scatter,
        dy: (Math.random() - 0.7) * scatter,
        drift: 0.5 + Math.random(),
      }))
      draw()
      wake()
    }

    const point = (next) => {
      pointer = next
      wake()
    }
    // Listens on the whole section, because text and cards can cover the canvas.
    const area = canvas.closest('section') ?? canvas
    const move = ({ clientX, clientY }) => {
      const { left, top } = canvas.getBoundingClientRect()
      point({ x: clientX - left, y: clientY - top })
    }
    const leave = () => point(null)
    const resize = new ResizeObserver(layout)
    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      started ||= visible
      wake()
    }, { threshold: 0.35 })

    resize.observe(canvas)
    watch.observe(canvas)
    area.addEventListener('pointermove', move)
    const exits = ['pointerleave', 'pointercancel']
    exits.forEach((name) => area.addEventListener(name, leave))
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      watch.disconnect()
      area.removeEventListener('pointermove', move)
      exits.forEach((name) => area.removeEventListener(name, leave))
    }
  }, [canvasRef, build, reach, reduceMotion])
}
