import { users } from './users'

export async function mock() {
  const jsons = []
  for (const user of users) {
    const response = await fetch('/api/users/create', {
      method: 'POST',
      body: user,
      headers: {
        'Content-Type': 'application/json',
      }
    })
    const json = await response.json()
    if (response.ok) {
      jsons.push(json)
      console.log('create user: ', json.username)
    }
  }

  for (const creator of jsons) {
    for (const participant of users) {
      const response = await fetch('/api/chats/create', {
        method: 'POST',
        body: {
          participant: participant.username,
          message: `Привет! ${participant.firstName}`,
        },
        headers: {
          'Content-Type': 'application/json',
          'Authorization': creator.bearer,
        }
      })
      const json = await response.json()
      if (response.ok) {
        console.log(`create chat ${json.id} for: `, creator.username, participant.username)
      }
    }
  }
}
