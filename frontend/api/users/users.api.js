import { createApiClient } from '../api'

const api = createApiClient('/api/users')

export const usersApiClient = {
  createUser: (body) => api.post('/create', body),
  authUser: (body) => api.post('/auth', body),
}
