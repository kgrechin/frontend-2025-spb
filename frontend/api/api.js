import { globalBus, useAuth } from '../utils'

export function createApiClient(baseUrl) {
  const _fetch = async (url, init) => {
    try {
      const { setBearer, getBearer } = useAuth()

      globalBus.emit('fetch:start', {
        url: `${baseUrl}${url}`,
        payload: { ...init },
      })

      const response = await fetch(`${baseUrl}${url}`, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': getBearer(),
        },
        ...init,
      })

      const contentType = response.headers.get('content-type')
      if (!contentType?.includes('application/json')) {
        throw new Error(`Unexpected content type: ${contentType}`)
      }

      const json = await response.json()
      if (!response.ok) {
        throw new Error(json.message || `HTTP ${response.status}`)
      }

      const bearer = response.headers.get('Authorization')
      if (bearer) {
        setBearer(bearer)
      }

      globalBus.emit('fetch:finish', {
        url: `${baseUrl}${url}`,
        payload: { ...json },
      })

      return json
    } catch (error) {
      globalBus.emit('fetch:error', {
        url: `${baseUrl}${url}`,
        payload: { ...error },
      })
      throw error
    }
  }

  return {
    get: (url) => _fetch(url, {
      method: 'GET',
    }),
    post: (url, body = {}) => _fetch(url, {
      method: 'POST',
      body,
    }),
  }
}
