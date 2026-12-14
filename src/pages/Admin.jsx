import { useEffect, useState } from 'react'
import { products } from '../data/products.js'

const defaults = (product) => ({ id: product.id, enabled: true, lkrEnabled: true, gbpEnabled: true, lkrPrice: product.price, gbpPrice: product.gbp ?? '' })

export default function Admin() {
  const [password, setPassword] = useState('')
  const [loggedIn, setLoggedIn] = useState(false)
  const [rows, setRows] = useState(() => products.map(defaults))
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const load = async () => {
    const response = await fetch('/api/products')
    if (!response.ok) throw new Error((await response.json()).error || 'Could not load products')
    const saved = await response.json()
    const map = new Map(saved.map((row) => [row.id, row]))
    setRows(products.map((product) => ({ ...defaults(product), ...(map.get(product.id) || {}), lkrEnabled: map.get(product.id)?.lkr_enabled ?? true, gbpEnabled: map.get(product.id)?.gbp_enabled ?? true, lkrPrice: map.get(product.id)?.lkr_price ?? product.price, gbpPrice: map.get(product.id)?.gbp_price ?? product.gbp ?? '' })))
    setLoggedIn(true)
  }

  useEffect(() => { load().catch(() => {}) }, [])
  const login = async (event) => {
    event.preventDefault(); setMessage('')
    const response = await fetch('/api/admin-login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password }) })
    if (!response.ok) return setMessage((await response.json()).error || 'Login failed')
    setPassword(''); await load()
  }
  const save = async (row) => {
    setLoading(true); setMessage('')
    const response = await fetch('/api/products', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(row) })
    setLoading(false); setMessage(response.ok ? `${row.id} saved` : ((await response.json()).error || 'Save failed'))
  }
  if (!loggedIn) return <section className="sec admin"><h1>Manage products</h1><form className="form admin-login" onSubmit={login}><label>Password<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoFocus /></label><button className="btn">Sign in</button>{message && <p role="alert">{message}</p>}</form></section>
  return <section className="sec admin"><div className="admin-head"><div><h1>Manage products</h1><p className="muted">Availability and prices are stored in the database.</p></div><button className="btn ghost" onClick={async () => { await fetch('/api/admin-logout', { method: 'POST' }); setLoggedIn(false) }}>Sign out</button></div>{message && <p role="status">{message}</p>}<div className="admin-table">{rows.map((row, index) => <div className="admin-row" key={row.id}><strong>{row.id}</strong><label><input type="checkbox" checked={row.enabled} onChange={(e) => setRows((items) => items.map((item, i) => i === index ? { ...item, enabled: e.target.checked } : item))} /> Visible</label><label><input type="checkbox" checked={row.lkrEnabled} onChange={(e) => setRows((items) => items.map((item, i) => i === index ? { ...item, lkrEnabled: e.target.checked } : item))} /> LKR</label><label><input type="checkbox" checked={row.gbpEnabled} onChange={(e) => setRows((items) => items.map((item, i) => i === index ? { ...item, gbpEnabled: e.target.checked } : item))} /> GBP</label><label>LKR<input type="number" min="0" value={row.lkrPrice} onChange={(e) => setRows((items) => items.map((item, i) => i === index ? { ...item, lkrPrice: e.target.value } : item))} /></label><label>GBP<input type="number" min="0" step="0.01" value={row.gbpPrice} onChange={(e) => setRows((items) => items.map((item, i) => i === index ? { ...item, gbpPrice: e.target.value } : item))} /></label><button className="btn" disabled={loading} onClick={() => save(row)}>Save</button></div>)}</div></section>
}
