import { createApiClient } from '../api'

const api = createApiClient('/api/chats')

export const chatsApiClient = {
  createChat: (body) => api.post('/create', body),
  getChatsList: () => api.get('/list'),
}
