export function JsonStateManager(name) {
  return {
    get: () => {
      const state = localStorage.getItem(name) ?? '{}'
      return JSON.parse(state)
    },
    set: (value) => {
      localStorage.setItem(name, JSON.stringify(value))
    },
  }
}
