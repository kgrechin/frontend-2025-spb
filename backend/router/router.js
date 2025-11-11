import {
  usersCreateView,
  usersAuthView,
  chatsCreateView,
  chatsListView,
  messagesCreateView,
  messagesListView,
} from '../views'

import {
  authMiddleware
} from '../middlewares'

export const router = [
  {
    test: (input, init) => /^\/?api\/users\/create\/?$/.test(input) && init.method === 'POST',
    view: async (input, init) => usersCreateView(input, init),
  },
  {
    test: (input, init) => /^\/?api\/users\/auth\/?$/.test(input) && init.method === 'POST',
    view: async (input, init) => usersAuthView(input, init),
  },
  {
    test: (input, init) => /^\/?api\/chats\/create\/?$/.test(input) && init.method === 'POST',
    view: async (input, init) => authMiddleware(chatsCreateView, input, init),
  },
  {
    test: (input, init) => /^\/?api\/chats\/list\/?$/.test(input) && init.method === 'GET',
    view: async (input, init) => authMiddleware(chatsListView, input, init),
  },
  {
    test: (input, init) => /^\/?api\/messages\/create\/?$/.test(input) && init.method === 'POST',
    view: async (input, init) => authMiddleware(messagesCreateView, input, init),
  },
  {
    test: (input, init) => /^\/?api\/messages\/list\/?\?chat=(.+)$/.test(input) && init.method === 'GET',
    view: async (input, init) => {
      const chat = input.match(/^\/?api\/messages\/list\/?\?chat=(.+)$/)[1]
      return authMiddleware(messagesListView, input, init, { chat })
    }
  },
]
