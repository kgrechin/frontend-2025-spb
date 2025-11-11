import { router } from './router'
import { mock } from './mocks'

export function init() {
  const originalFetch = window.fetch
  window.fetch = (input, init) => {
    if (typeof input === 'string' && init) {
      for (const route of router) {
        if (route.test(input, init)) {
          return route.view(input, init)
        }
      }
    }
    return originalFetch(input, init)
  }
  window.mock = async () => {
    console.log('mock:start')
    await mock()
    console.log('mock:finish')
  }
}
