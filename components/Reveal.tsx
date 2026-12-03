'use client'

import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from 'react'
import { STAGGER } from '@/lib/motion'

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
 * The server HTML is visible as-is: the hidden start state only applies under `html.js`
 * (set by an inline script in app/layout.tsx), so the page reads fine without JavaScript.
 * Styles live in app/globals.css ([data-reveal]); reduced motion there = opacity only.
 */
export default function Reveal({ children, className, index = 0, delay = 0, as = 'div' }: Props) {
  const Tag = as as ElementType
  const ref = useRef<HTMLElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      data-reveal={shown ? 'in' : ''}
      className={className}
      style={{ '--reveal-delay': `${delay + index * STAGGER}s` } as CSSProperties}
    >
      {children}
    </Tag>
  )
}
