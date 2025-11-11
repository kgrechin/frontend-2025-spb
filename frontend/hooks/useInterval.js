import { useEffect, useRef } from 'react'

export function useInterval(callback, delay, immediate = false) {
  const savedCallback = useRef()

  useEffect(() => {
    savedCallback.current = callback
  }, [callback])

  useEffect(() => {
    if (delay === null || delay === undefined) {
      return
    }

    if (immediate) {
      savedCallback.current?.()
    }

    const tick = () => savedCallback.current?.()
    const id = setInterval(tick, delay)

    return () => clearInterval(id)
  }, [delay, immediate])
}
