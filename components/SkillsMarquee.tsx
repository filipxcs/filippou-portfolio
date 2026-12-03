'use client'

import { useState } from 'react'
import ScrollVelocity from '@/components/ScrollVelocity'

/**
 * Skills ticker. Moving content that runs over 5s needs a way to pause it (WCAG 2.2.2):
 * a Pause/Play button, plus it eases to a stop on hover and while it has keyboard focus.
 * With prefers-reduced-motion it does not move at all (handled in ScrollVelocity).
 * The ticker text is decorative (aria-hidden); the same skills are listed in the Skills section.
 */
export default function SkillsMarquee({ items }: { items: string[] }) {
  const [userPaused, setUserPaused] = useState(false)
  const [focused, setFocused] = useState(false)

  return (
    <div
      className="relative border-y border-line bg-ink pb-14 pt-6 text-paper md:pb-16 md:pt-8"
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    >
      <div aria-hidden="true" className="overflow-hidden">
        <ScrollVelocity
          texts={[items.join('  ·  ')]}
          velocity={40}
          numCopies={3}
          pauseOnHover
          paused={userPaused || focused}
          fontSize="clamp(1.75rem, 1rem + 3vw, 3.5rem)"
          fontWeight={400}
          scrollerStyle={{ letterSpacing: '-0.04em' }}
        />
      </div>
      <button
        type="button"
        onClick={() => setUserPaused((p) => !p)}
        aria-pressed={userPaused}
        className="btn btn-on-dark absolute bottom-2 right-2 !min-h-9 bg-ink !px-3 text-xs md:bottom-3 md:right-4"
      >
        {userPaused ? 'Play' : 'Pause'}
        <span className="sr-only"> skills ticker</span>
      </button>
    </div>
  )
}
