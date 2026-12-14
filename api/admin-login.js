import { setAdminCookie } from './admin.js'

export default function handler(request, response) {
  if (request.method !== 'POST') return response.status(405).json({ error: 'Method not allowed' })
  if (!process.env.ADMIN_PASSWORD) return response.status(503).json({ error: 'Admin password is not configured' })
  if (request.body?.password !== process.env.ADMIN_PASSWORD) return response.status(401).json({ error: 'Invalid password' })
  setAdminCookie(response)
  return response.status(200).json({ ok: true })
}
