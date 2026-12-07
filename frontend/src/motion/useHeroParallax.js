import { useEffect, useRef } from 'react'

export default function useHeroParallax() {
  const photo = useRef(null)

  useEffect(() => {
    const image = photo.current
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)')
    let frame = 0
    let previousOffset
    let offset = 0

    function updateOffset() {
      frame = 0
      if (offset === previousOffset) return
      previousOffset = offset
      image.style.setProperty('--hero-offset', `${offset}px`)
    }

    function onScroll() {
      offset = Math.round(Math.min(14, Math.max(0, window.scrollY * 0.09)))
      if (!frame && offset !== previousOffset) frame = requestAnimationFrame(updateOffset)
    }

    function stop() {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
      frame = 0
    }

    function syncPreference() {
      stop()
      if (!motion.matches) return
      onScroll()
      window.addEventListener('scroll', onScroll, { passive: true })
    }

    syncPreference()
    motion.addEventListener('change', syncPreference)
    return () => {
      stop()
      motion.removeEventListener('change', syncPreference)
    }
  }, [])

  return photo
}
