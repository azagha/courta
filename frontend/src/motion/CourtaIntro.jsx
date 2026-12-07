import React, { useLayoutEffect, useRef } from 'react'
import { createPortal } from 'react-dom'

const introKey = 'courta.introSeen'
const reducedMotion = '(prefers-reduced-motion: reduce)'

// Claim the intro when it starts so a refresh during playback still skips it.
export function claimIntro() {
  if (window.matchMedia(reducedMotion).matches) return false

  try {
    if (sessionStorage.getItem(introKey) === '1') return false
    sessionStorage.setItem(introKey, '1')
    return true
  } catch {
    return false
  }
}

export default function CourtaIntro({ onComplete }) {
  const overlay = useRef(null)

  useLayoutEffect(() => {
    const element = overlay.current
    const motion = window.matchMedia(reducedMotion)
    const syncVisibility = () => {
      element.toggleAttribute('data-intro-paused', document.hidden)
    }
    const syncPreference = () => {
      if (motion.matches) onComplete()
    }

    syncVisibility()
    syncPreference()
    // Keep the site usable if the browser or an override has disabled this animation.
    if (!getComputedStyle(element).animationName.split(', ').includes('intro-exit')) onComplete()

    document.addEventListener('visibilitychange', syncVisibility)
    motion.addEventListener('change', syncPreference)
    return () => {
      document.removeEventListener('visibilitychange', syncVisibility)
      motion.removeEventListener('change', syncPreference)
    }
  }, [onComplete])

  return createPortal(
    <div className="courta-intro" ref={overlay} aria-hidden="true" onAnimationEnd={(event) => {
      if (event.target === event.currentTarget && event.animationName === 'intro-exit') onComplete()
    }}>
      <div className="intro-stage">
        <svg className="intro-court" viewBox="0 0 640 244" focusable="false">
          <path className="intro-baselines" pathLength="1" d="M320 65H470L566 220H74L170 65Z" />
          <path className="intro-service-lines" pathLength="1" d="M320 92V173M151 95H489M107 166H533" />
          <path className="intro-net" pathLength="1" d="M124 137H516" />
          <g className="intro-ball-travel">
            <circle className="intro-ball" cx="88" cy="125" r="7" />
          </g>
        </svg>
        <div className="intro-wordmark-window"><p className="wordmark intro-wordmark">COURTA</p></div>
        <p className="intro-tagline">Own your game.</p>
      </div>
    </div>,
    document.body,
  )
}
