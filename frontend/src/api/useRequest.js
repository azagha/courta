import { useEffect, useState } from 'react'

// A stable loader identifies the current resource, including any route filters.
export default function useRequest(load) {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    async function run() {
      try {
        const data = await load(controller.signal)
        if (!controller.signal.aborted) setResult({ load, attempt, data })
      } catch (error) {
        if (!controller.signal.aborted) setResult({ load, attempt, error })
      }
    }

    run()
    return () => controller.abort()
  }, [load, attempt])

  const current = result?.load === load && result?.attempt === attempt ? result : null
  return {
    data: current?.data,
    error: current?.error,
    loading: !current,
    retry: () => setAttempt((previous) => previous + 1),
  }
}
