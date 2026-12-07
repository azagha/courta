import { useEffect, useRef } from 'react'

const tiltQuery = '(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)'
let tiltPreference

export default function useCardTilt(card) {
  const frame = useRef(0)

  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  function resetTilt() {
    cancelAnimationFrame(frame.current)
    frame.current = 0
    card.current?.style.removeProperty('--tilt-x')
    card.current?.style.removeProperty('--tilt-y')
  }

  function updateTilt(event) {
    if (event.pointerType === 'touch') return
    tiltPreference ??= window.matchMedia(tiltQuery)
    if (!tiltPreference.matches) return

    const { currentTarget, clientX, clientY } = event
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => {
      const { left, top, width, height } = currentTarget.getBoundingClientRect()
      if (!width || !height) return

      const x = (clientX - left) / width - 0.5
      const y = (clientY - top) / height - 0.5
      currentTarget.style.setProperty('--tilt-x', `${-y * 8}deg`)
      currentTarget.style.setProperty('--tilt-y', `${x * 8}deg`)
    })
  }

  return { onPointerMove: updateTilt, onPointerLeave: resetTilt, onPointerCancel: resetTilt }
}
