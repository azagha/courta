import { useEffect, useState } from 'react'
import { getFacilities, getFacility } from './facilities'

export default function useFacilities(id) {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      try {
        const data = await (id === undefined
          ? getFacilities(controller.signal)
          : getFacility(id, controller.signal))
        if (!controller.signal.aborted) setResult({ id, attempt, data })
      } catch (error) {
        if (!controller.signal.aborted) setResult({ id, attempt, error })
      }
    }

    load()
    return () => controller.abort()
  }, [id, attempt])

  const current = result?.id === id && result?.attempt === attempt ? result : null
  return {
    data: current?.data,
    error: current?.error,
    loading: !current,
    retry: () => setAttempt((previous) => previous + 1),
  }
}
