import { useStore } from '../store'
import { usersApiClient } from '../../api/users'

export const useUsersStore = useStore((setState) => ({
  currentUser: null,

  createUser: async (body) => {
    const response = await usersApiClient.createUser(body)
    setState((state) => ({
      currentUser: {
        ...state.currentUser,
        ...response,
      },
    }))
    return response
  },

  authUser: async (body) => {
    const response = await usersApiClient.authUser(body)
    setState((state) => ({
      currentUser: {
        ...state.currentUser,
        ...response,
      },
    }))
    return response
  },
}))
