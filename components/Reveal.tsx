'use client'

import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'
import { EASE_OUT, REVEAL_DURATION, STAGGER } from '@/lib/motion'

type Props = {
  children: ReactNode
  className?: string
  /** Position in a group; adds index × STAGGER of delay. */
  index?: number
  /** Extra delay in seconds (e.g. after the hero headline). */
  delay?: number
  as?: 'div' | 'li' | 'section' | 'header' | 'article'
}

/**
 * Scroll reveal: fades in and rises 24px once, when 15% of the element is on screen.
 * Reduced motion: opacity only, no movement.
 */
export default function Reveal({ children, className, index = 0, delay = 0, as = 'div' }: Props) {
  const reduce = useReducedMotion()
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: reduce ? 0.3 : REVEAL_DURATION, ease: EASE_OUT, delay: delay + index * STAGGER }}
    >
      {children}
    </Tag>
  )
}
