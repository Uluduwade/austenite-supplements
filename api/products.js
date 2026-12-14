import { sql } from '@vercel/postgres'
import { requireAdmin } from './admin.js'

async function ensureTable() {
  await sql`CREATE TABLE IF NOT EXISTS product_overrides (
    id TEXT PRIMARY KEY,
    enabled BOOLEAN NOT NULL DEFAULT TRUE,
    lkr_enabled BOOLEAN NOT NULL DEFAULT TRUE,
    gbp_enabled BOOLEAN NOT NULL DEFAULT TRUE,
    lkr_price NUMERIC,
    gbp_price NUMERIC,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`
}

export default async function handler(request, response) {
  if (!process.env.POSTGRES_URL) return response.status(503).json({ error: 'POSTGRES_URL is not configured' })
  try {
    await ensureTable()
    if (request.method === 'GET') {
      const { rows } = await sql`SELECT id, enabled, lkr_enabled, gbp_enabled, lkr_price, gbp_price FROM product_overrides ORDER BY id`
      return response.status(200).json(rows)
    }
    if (!requireAdmin(request, response)) return
    if (request.method === 'PUT') {
      const body = request.body || {}
      if (!body.id || typeof body.enabled !== 'boolean' || typeof body.lkrEnabled !== 'boolean' || typeof body.gbpEnabled !== 'boolean') {
        return response.status(400).json({ error: 'Invalid product settings' })
      }
      await sql`INSERT INTO product_overrides (id, enabled, lkr_enabled, gbp_enabled, lkr_price, gbp_price, updated_at)
        VALUES (${body.id}, ${body.enabled}, ${body.lkrEnabled}, ${body.gbpEnabled}, ${body.lkrPrice ?? null}, ${body.gbpPrice ?? null}, NOW())
        ON CONFLICT (id) DO UPDATE SET enabled = EXCLUDED.enabled, lkr_enabled = EXCLUDED.lkr_enabled,
        gbp_enabled = EXCLUDED.gbp_enabled, lkr_price = EXCLUDED.lkr_price, gbp_price = EXCLUDED.gbp_price, updated_at = NOW()`
      return response.status(200).json({ ok: true })
    }
    return response.status(405).json({ error: 'Method not allowed' })
  } catch (error) {
    console.error('Product administration failed', error)
    return response.status(500).json({ error: 'Product administration failed' })
  }
}
