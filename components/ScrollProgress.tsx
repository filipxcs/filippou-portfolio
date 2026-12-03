'use client'

import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react'

/** Thin reading-progress bar (scaleX only). Hidden with reduced motion. */
export default function ScrollProgress() {
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 })
  if (reduce) return null
  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-accent"
      style={{ scaleX }}
    />
  )
}
