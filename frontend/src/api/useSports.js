import { useEffect, useState } from 'react'
import { cachedSports, loadSports } from './sports'

export default function useSports(id) {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState(null)

  useEffect(() => {
    let active = true

    loadSports(id).then(
      (data) => { if (active) setResult({ id, attempt, data }) },
      (error) => { if (active) setResult({ id, attempt, error }) },
    )

    // The shared request can finish for the next route even if this consumer unmounts.
    return () => { active = false }
  }, [id, attempt])

  const current = result?.id === id && result?.attempt === attempt ? result : null
  const data = current?.data ?? cachedSports(id)
  return {
    data,
    error: data === undefined ? current?.error : undefined,
    loading: data === undefined && !current?.error,
    retry: () => setAttempt((previous) => previous + 1),
  }
}
