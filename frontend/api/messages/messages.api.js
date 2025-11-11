import { createApiClient } from '../api'

const api = createApiClient('/api/messages')

export const messagesApiClient = {
  createMessage: (body) => api.post('/create', body),
  getMessagesList: (chatID) => api.get(`/list?chat=${chatID}`),
}
