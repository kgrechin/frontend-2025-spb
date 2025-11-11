import { useMemo } from 'react'

export function useUsersAuthFormValidation(state, isRegister) {
  const isValid = useMemo(() => {
    return isRegister
      ? Object.values(state).every((v) => !!v)
      : state.username && state.password
  }, [state, isRegister])

  return { isValid }
}
