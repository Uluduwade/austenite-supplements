import { useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import ProductModal from '../components/ProductModal.jsx'
import ProductGrid from '../components/ProductGrid.jsx'
import { products, CATEGORIES } from '../data/products.js'
import { productPrice, useCurrency } from '../currency.js'
export default function Shop() {
  const { code } = useCurrency()
  const { id } = useParams()
  const navigate = useNavigate()
  const selected = id && products.find((p) => p.id === id)
  const selectedProduct = selected && code === 'GBP' && selected.id === 'critical-whey' ? { ...selected, outOfStock: false } : selected
  const [params, setParams] = useSearchParams()
  const [cat, setCat] = useState(() => (CATEGORIES.includes(params.get('cat')) ? params.get('cat') : 'All'))
  const [sort, setSort] = useState('default')
  const q = (params.get('q') || '').trim().toLowerCase()
  let items = products.filter((p) => {
    if (p.id === 'creatine-effervescent-tropical' && code !== 'GBP') return false
    if (p.id === 'abe-shaker-700ml' && code !== 'GBP') return false
    if (code === 'GBP' && p.cat === 'Protein' && p.id !== 'critical-whey') return false
    return cat === 'All' || p.cat === cat
  })
  if (code === 'GBP') {
    items = items.map((p) => p.id === 'critical-whey' ? { ...p, outOfStock: false } : p)
  }
  if (q) items = items.filter((p) => [p.name, p.cat, p.size, p.desc, ...p.flavours].join(' ').toLowerCase().includes(q))
  if (sort === 'price') items = [...items].sort((a, b) => productPrice(a, code) - productPrice(b, code))
  if (sort === 'name') items = [...items].sort((a, b) => a.name.localeCompare(b.name))
  return (
    <section className="sec">
      <h1>Shop Supplements</h1>
      <div className="bar">
        <div className="chips">{CATEGORIES.map((c) => <button key={c} className={'chip' + (c === cat ? ' on' : '')} onClick={() => setCat(c)}>{c}</button>)}</div>
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort">
          <option value="default">Featured</option>
          <option value="name">Name</option>
          <option value="price">Price</option>
        </select>
      </div>
      {q && (
        <p className="muted">
          {items.length} {items.length === 1 ? 'result' : 'results'} for "{params.get('q').trim()}"{' '}
          <button className="chip" onClick={() => setParams({})}>Clear search</button>
        </p>
      )}
      <ProductGrid items={items} />
      {id && !selectedProduct && <p role="status">Product not found.</p>}
      {selectedProduct && <ProductModal key={selectedProduct.id} p={selectedProduct} onClose={() => navigate(`/shop${window.location.search}`, { replace: true })} />}
    </section>
  )
}
