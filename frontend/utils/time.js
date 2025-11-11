export function formatTimestamp(timestamp, withTime) {
  const date = new Date(timestamp)
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())

  const isToday = date >= today

  const hours = date.getHours().toString().padStart(2, '0')
  const minutes = date.getMinutes().toString().padStart(2, '0')
  const hoursAndMins = `${hours}:${minutes}`

  if (isToday) {
    return hoursAndMins
  }

  const day = date.getDate().toString().padStart(2, '0')
  const month = (date.getMonth() + 1).toString().padStart(2, '0')
  const year = date.getFullYear().toString().slice(-2)

  return withTime
    ? `${day}.${month}.${year} ${hoursAndMins}`
    : `${day}.${month}.${year}`
}
