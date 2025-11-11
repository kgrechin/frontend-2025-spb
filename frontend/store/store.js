import { useSyncExternalStore } from 'react'

export function useStore(init) {
  let state, listeners = new Set()

  const getState = () => state

  const setState = (value) => {
    const nextState = typeof value === 'function'
      ? value(state)
      : value

    if (Object.is(nextState, state)) {
      return
    }

    state = { ...state, ...nextState }
    listeners.forEach((listener) => listener())
  }

  state = init(setState, getState)

  return (selector) => useSyncExternalStore(
    (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    () => selector(state),
  )
}
