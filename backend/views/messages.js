import { generateUUID, JsonResponse } from '../core'
import { ChatsStateManager, MessagesStateManager, UsersStateManager } from '../states'

const chatsStateManager = ChatsStateManager()
const usersStateManager = UsersStateManager()
const messagesStateManager = MessagesStateManager()

export function messagesCreateView(_input, init, params) {
  try {
    const currentUser = params.user
    const { chat: chatID, message } = init.body

    if (!message || typeof message !== 'string') {
      return JsonResponse({ message: 'Incorrect message' }, 400)
    }

    const chatsState = chatsStateManager.get()
    if (!(chatID in chatsState)) {
      return JsonResponse({ message: 'Chat not exists' }, 400)
    }

    const chat = chatsState[chatID]
    if (currentUser.username !== chat.creator && currentUser.username !== chat.participant) {
      return JsonResponse({ message: 'User is not chat member' }, 400)
    }

    const messagesState = messagesStateManager.get()
    const usersState = usersStateManager.get()
    const uuid = generateUUID()
    const date = Date.now()

    messagesState[uuid] = {
      id: uuid,
      chat: chatID,
      text: message,
      createdAt: date,
      updatedAt: date,
      creator: currentUser.username,
    }
    messagesStateManager.set(messagesState)

    chatsState[chat.id].lastMessage = uuid
    chatsState[chat.id].updatedAt = date
    chatsStateManager.set(chatsState)

    return JsonResponse({
      ...messagesState[uuid],
      creator: usersState[currentUser.username],
    }, 200)
  } catch (error) {
    return JsonResponse({ message: error.message }, 400)
  }
}

export function messagesListView(_input, _init, params) {
  try {
    const chatID = params.chat
    const currentUser = params.user

    const chatsState = chatsStateManager.get()
    if (!(chatID in chatsState)) {
      return JsonResponse({ message: 'Chat not exists' }, 400)
    }

    const chat = chatsState[chatID]
    if (currentUser.username !== chat.creator && currentUser.username !== chat.participant) {
      return JsonResponse({ message: 'User is not chat member' }, 400)
    }

    const usersState = usersStateManager.get()
    const messagesState = messagesStateManager.get()

    const messages = Object.values(messagesState)
      .filter((message) => message.chat === chatID)
      .map((message) => ({ ...message, creator: usersState[message.creator] }))
      .sort((a, b) => a.updatedAt - b.updatedAt)

    return JsonResponse(messages, 200)
  } catch (error) {
    return JsonResponse({ message: error.message }, 400)
  }
}
