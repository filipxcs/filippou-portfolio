import type { CSSProperties } from 'react'

/**
 * Word-by-word text entrance. Adapted from React Bits "BlurText" (reactbits.dev, MIT).
 *
 * Site change: the original drove each word with Motion from an inline `opacity: 0` start state,
 * so the text was hidden in the server HTML until hydration, and it animated `filter: blur()`.
 * This version renders every word visible in the HTML and runs a CSS keyframe entrance
 * (`.word-in` in app/globals.css: opacity + translateY only, opacity-only under reduced motion).
 * CSS animations start at first paint and run on the compositor, so the hero does not wait for JS.
 * Only the effect this site uses is kept; the unused effects and triggers were removed.
 */
type BlurTextProps = {
  /** Element to render, so headings keep their semantics. */
  as?: 'p' | 'h1' | 'h2' | 'span'
  text: string
  className?: string
  /** Stagger between words, in ms (30–80ms band). */
  delay?: number
  /** Delay before the first word, in ms. */
  startDelay?: number
}

const BlurText = ({ as: Tag = 'p', text, className = '', delay = 60, startDelay = 0 }: BlurTextProps) => {
  const words = text.split(' ')
  return (
    <Tag className={`flex flex-wrap ${className}`}>
      <span className="sr-only">{text}</span>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          aria-hidden="true"
          className="word-in inline-block"
          style={{ animationDelay: `${startDelay + i * delay}ms` } as CSSProperties}
        >
          {i < words.length - 1 ? `${word} ` : word}
        </span>
      ))}
    </Tag>
  )
}

export default BlurText
