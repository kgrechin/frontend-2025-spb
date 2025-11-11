import { useStore } from '../store'
import { chatsApiClient } from '../../api/chats'

export const useChatsStore = useStore((setState, getState) => ({
  chats: [],

  getChat: (id) => {
    const { chats } = getState()
    return chats.find((chat) => id === chat.id)
  },

  createChat: async (body) => {
    const response = await chatsApiClient.createChat(body)
    setState((state) => ({
      chats: [
        ...state.chats,
        ...response,
      ],
    }))
    return response
  },

  getChatsList: async () => {
    const response = await chatsApiClient.getChatsList()
    setState(() => ({
      chats: [...response],
    }))
    return response
  },
}))
