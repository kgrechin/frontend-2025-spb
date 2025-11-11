import { JsonResponse } from '../core'
import { UsersAuthStateManager, UsersStateManager } from '../states'

export function authMiddleware(view, input, init, params) {
  const bearer = (init.headers ?? {}).Authorization
  const usersAuthState = UsersAuthStateManager().get()

  if (!(bearer in usersAuthState)) {
    return JsonResponse({ message: 'Unauthorized' }, 401)
  }

  const usersState = UsersStateManager().get()

  return view(input, init, {
    user: usersState[usersAuthState[bearer].username],
    ...(params ?? {}),
  })
}
