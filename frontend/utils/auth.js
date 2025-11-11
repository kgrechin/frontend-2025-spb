export function useAuth() {
  const getBearer = () => {
    return window.sessionStorage.getItem('bearer') ?? ''
  }

  const setBearer = (bearer) => {
    window.sessionStorage.setItem('bearer', bearer)
  }

  const clearBearer = () => {
    window.sessionStorage.removeItem('bearer')
  }

  const logout = () => {
    clearBearer()
    window.location.reload()
  }

  return { getBearer, setBearer, clearBearer, logout }
}
