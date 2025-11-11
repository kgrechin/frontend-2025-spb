import { useStore } from '../store'
import { messagesApiClient } from '../../api/messages'

export const useMessagesStore = useStore((setState) => ({
  messages: {},

  createMessage: async (body) => {
    const response = await messagesApiClient.createMessage(body)
    setState((state) => ({
      messages: {
        ...state.messages,
        [body.chat]: [
          ...state.messages[body.chat],
          { ...response },
        ],
      }
    }))
    return response
  },

  getMessagesList: async (chatID) => {
    const response = await messagesApiClient.getMessagesList(chatID)
    setState((state) => ({
      messages: {
        ...state.messages,
        [chatID]: [...response],
      }
    }))
    return response
  },
}))
