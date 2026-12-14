import { clearAdminCookie } from './admin.js'

export default function handler(request, response) {
  clearAdminCookie(response)
  return response.status(200).json({ ok: true })
}
