import { generateUUID, JsonResponse } from '../core'
import { ChatsStateManager, UsersStateManager, MessagesStateManager } from '../states'

const usersStateManager = UsersStateManager()
const chatsStateManager = ChatsStateManager()
const messagesStateManager = MessagesStateManager()

export function chatsCreateView(_input, init, params) {
  try {
    const currentUser = params.user
    const usersState = usersStateManager.get()
    const { message, participant } = init.body

    if (participant === currentUser.username || !(participant in usersState)) {
      return JsonResponse({ message: 'Incorrect participant' }, 400)
    }

    if (!message || typeof message !== 'string') {
      return JsonResponse({ message: 'Incorrect message' }, 400)
    }

    const chatsState = chatsStateManager.get()
    if (Object.values(chatsState).some((chat) => (
      chat.creator === currentUser.username && chat.participant === participant ||
      chat.creator === participant && chat.participant === currentUser.username
    ))) {
      return JsonResponse({ message: 'Chat already exists' }, 400)
    }

    const date = Date.now()
    const chatID = generateUUID()
    const messageID = generateUUID()
    const messagesState = messagesStateManager.get()

    chatsState[chatID] = {
      id: chatID,
      participant,
      createdAt: date,
      updatedAt: date,
      lastMessage: messageID,
      creator: currentUser.username,
    }
    chatsStateManager.set(chatsState)

    messagesState[messageID] = {
      id: messageID,
      chat: chatID,
      text: message,
      createdAt: date,
      updatedAt: date,
      creator: currentUser.username,
    }
    messagesStateManager.set(messagesState)

    const chat = chatsState[chatID]
    const participantForCurrentUser = chat.creator === currentUser.username
      ? usersState[chat.creator]
      : usersState[chat.participant]

    return JsonResponse({
      ...chat,
      creator: usersState[currentUser.username],
      participant: usersState[participant],
      lastMessage: messagesState[messageID],
      avatar: participantForCurrentUser.avatar,
      title: `${participantForCurrentUser.firstName} ${participantForCurrentUser.lastName}`.trim(),
    }, 201)
  } catch (error) {
    return JsonResponse({ message: error.message }, 400)
  }
}

export function chatsListView(_input, _init, params) {
  try {
    const currentUser = params.user
    const chatsState = chatsStateManager.get()
    const usersState = usersStateManager.get()
    const messagesState = messagesStateManager.get()

    const chats = Object.values(chatsState)
      .filter((chat) => (
        chat.creator === currentUser.username || chat.participant === currentUser.username
      ))
      .map((chat) => {
        const participantForCurrentUser = chat.creator === currentUser.username
          ? usersState[chat.participant]
          : usersState[chat.creator]

        return {
          ...chat,
          creator: usersState[chat.creator],
          participant: usersState[chat.participant],
          lastMessage: messagesState[chat.lastMessage],
          avatar: participantForCurrentUser.avatar,
          title: `${participantForCurrentUser.firstName} ${participantForCurrentUser.lastName}`.trim()
        }
      })
      .sort((a, b) => b.updatedAt - a.updatedAt)

    return JsonResponse(chats, 200)
  } catch (error) {
    return JsonResponse({ message: error.message }, 400)
  }
}
