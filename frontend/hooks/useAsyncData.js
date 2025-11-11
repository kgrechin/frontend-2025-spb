import { useState, useCallback } from 'react'

export function useAsyncData(asyncFn, dependencies = []) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const execute = useCallback(async (...args) => {
    setLoading(true)
    setError(null)
    try {
      const result = await asyncFn(...args)
      setData(result)
      return result
    } catch (error) {
      setError(error)
    } finally {
      setLoading(false)
    }

    return { data, loading, error }
  }, dependencies)

  return { data, loading, error, execute }
}
