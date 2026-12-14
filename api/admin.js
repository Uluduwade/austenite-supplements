import crypto from 'node:crypto'

const cookieName = 'austenite_admin'

function token(password) {
  return crypto.createHmac('sha256', password).update('austenite-admin').digest('hex')
}

function isAuthenticated(request) {
  const password = process.env.ADMIN_PASSWORD
  if (!password) return false
  const cookies = request.headers.cookie || ''
  const current = cookies.split(';').map((value) => value.trim()).find((value) => value.startsWith(`${cookieName}=`))
  return current?.slice(cookieName.length + 1) === token(password)
}

export function requireAdmin(request, response) {
  if (!isAuthenticated(request)) {
    response.status(401).json({ error: 'Authentication required' })
    return false
  }
  return true
}

export function setAdminCookie(response) {
  response.setHeader('Set-Cookie', `${cookieName}=${token(process.env.ADMIN_PASSWORD)}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=86400`)
}

export function clearAdminCookie(response) {
  response.setHeader('Set-Cookie', `${cookieName}=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0`)
}
