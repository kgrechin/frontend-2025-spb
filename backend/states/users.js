import { JsonStateManager } from '../core'

export function UsersStateManager() {
  return JsonStateManager('states:users')
}

export function UsersAuthStateManager() {
  return JsonStateManager('states:users-auth')
}
