import { useEffect, useState } from 'react'

interface ApiState<T> {
  data: T | null
  error: unknown
  loading: boolean
}

const LOADING = { data: null, error: null, loading: true }

// `load` must keep the same identity between renders,
// otherwise the effect would fetch again every time.
export function useApi<T>(load: () => Promise<T>) {
  const [state, setState] = useState<ApiState<T>>(LOADING)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let ignore = false

    load()
      .then((data) => {
        if (!ignore) setState({ data, error: null, loading: false })
      })
      .catch((error: unknown) => {
        if (!ignore) setState({ data: null, error, loading: false })
      })

    return () => {
      ignore = true
    }
  }, [load, attempt])

  function retry() {
    setState(LOADING)
    setAttempt((n) => n + 1)
  }

  return { ...state, retry }
}