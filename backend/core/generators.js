export function generateUUID() {
  return crypto.randomUUID()
}

export function generateBearer() {
  return crypto.randomUUID()
}

export function generateAvatar(a, b) {
  const name = `${a}${b ? `+${b}` : ''}`
  return `https://ui-avatars.com/api/?name=${name}&background=random&size=256`
}
