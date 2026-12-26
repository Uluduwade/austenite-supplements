import { useNavigate } from 'react-router-dom'
import ProductCard from './ProductCard.jsx'

export default function ProductGrid({ items }) {
  const navigate = useNavigate()
  if (!items.length) return <p className="muted empty">No products match. Try a different word or clear the filter.</p>
  return <div className="grid">{items.map((p) => <ProductCard key={p.id} p={p} onOpen={() => navigate(`/shop/${p.id}`)} />)}</div>
}
