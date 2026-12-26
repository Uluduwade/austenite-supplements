// Placeholder product art, replaced by a real photo when product.img is set.
const tone = { Protein: 0, Performance: 1, Wellness: 2, 'Fat Burners': 3, Accessories: 4 }
export default function Tub({ p, big, loading }) {
  if (p.img) {
    const match = p.img.match(/^\/products\/([^/]+)\.(png|webp|jpe?g)$/i)
    const responsiveBase = match && `/product-images/${match[1]}-${match[2]}`
    return <img className={'pimg' + (big ? ' big' : '')} src={p.img} srcSet={responsiveBase ? `${responsiveBase}-400.webp 400w, ${responsiveBase}-720.webp 720w` : undefined} sizes={big ? '(max-width: 820px) 260px, 340px' : '(max-width: 480px) 150px, 230px'} alt={p.name} itemProp="image" loading={loading || (big ? 'eager' : 'lazy')} decoding="async" />
  }
  return (
    <div className={'tub t' + tone[p.cat] + (big ? ' big' : '')}>
      <div className="lid" />
      <div className="body"><small>APPLIED NUTRITION</small><b>{p.name}</b><i /><small>{p.size}</small></div>
    </div>
  )
}
