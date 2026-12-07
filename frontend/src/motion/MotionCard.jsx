import React from 'react'
import useCardTilt from './useCardTilt'
import useScrollReveal from './useScrollReveal'

export default function MotionCard({ className, surfaceClassName = '', index = 0, children }) {
  const card = useScrollReveal()
  const tilt = useCardTilt(card)

  return (
    <article className={`motion-card ${className}`} ref={card} style={{ '--reveal-delay': `${(index % 3) * 55}ms` }} {...tilt}>
      <div className={`motion-card-surface ${surfaceClassName}`}>
        {children}
      </div>
    </article>
  )
}
