import { useEffect, useRef } from 'react'

let observer

export default function useScrollReveal() {
  const ref = useRef(null)

  useEffect(() => {
    const element = ref.current
    if (!element || !('IntersectionObserver' in window) || element.dataset.reveal === 'visible') return

    observer ??= new IntersectionObserver((entries, currentObserver) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.dataset.reveal = 'visible'
          currentObserver.unobserve(entry.target)
        } else if (entry.rootBounds && entry.boundingClientRect.bottom <= entry.rootBounds.top) {
          // Content already passed (for example, on history restoration) stays visible.
          delete entry.target.dataset.reveal
          currentObserver.unobserve(entry.target)
        } else {
          entry.target.dataset.reveal = 'pending'
        }
      }
    }, { rootMargin: '0px 0px -20px' })

    observer.observe(element)
    return () => observer.unobserve(element)
  }, [])

  return ref
}
