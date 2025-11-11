import { JsonResponse, generateAvatar, generateBearer } from '../core'
import { UsersAuthStateManager, UsersStateManager } from '../states'

const usersStateManager = UsersStateManager()
const usersAuthStateManager = UsersAuthStateManager()

export function usersCreateView(_input, init) {
  try {
    const { password, username, firstName, lastName } = init.body
    if (!password || typeof password !== 'string') {
      return JsonResponse({ message: 'Incorrect password' }, 400)
    }

    if (!firstName || typeof firstName !== 'string') {
      return JsonResponse({ message: 'Incorrect firstName' }, 400)
    }

    const usersState = usersStateManager.get()
    if (username in usersState) {
      return JsonResponse({ message: 'User already exists' }, 400)
    }

    usersState[username] = {
      firstName,
      lastName,
      username,
      avatar: generateAvatar(firstName, lastName || '')
    }

    const bearer = generateBearer()
    const usersAuthState = usersAuthStateManager.get()

    usersAuthState[username] = { bearer, password }
    usersAuthState[bearer] = { username, password }

    usersStateManager.set(usersState)
    usersAuthStateManager.set(usersAuthState)

    return JsonResponse({ ...usersState[username], bearer }, 201, { Authorization: bearer })
  } catch (error) {
    return JsonResponse({ message: error.message }, 400)
  }
}

export function usersAuthView(_input, init) {
  try {
    const { Authorization: headersBearer } = init.headers
    const { password, username: bodyUsername } = init.body

    const usersAuthState = usersAuthStateManager.get()
    const username = headersBearer in usersAuthState
      ? usersAuthState[headersBearer].username
      : bodyUsername

    if (!(headersBearer in usersAuthState)) {
      if (!(username in usersAuthState)) {
        return JsonResponse({ message: 'User not exists' }, 400)
      }

      if (password !== usersAuthState[username].password) {
        return JsonResponse({ message: 'Incorrect password' }, 400)
      }
    }
    const usersState = usersStateManager.get()

    return JsonResponse({
      ...usersState[username],
      bearer: usersAuthState[username].bearer,
    }, 200, { Authorization: usersAuthState[username].bearer })
  } catch (error) {
    return JsonResponse({ message: error.message }, 400)
  }
}
