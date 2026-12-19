import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import ProductGrid from '../components/ProductGrid.jsx'
import Tub from '../components/Tub.jsx'
import { Dumbbell, Zap, Leaf, Flame, ShoppingBag, ShieldCheck, Plane, MessageCircle, BadgeCheck, MousePointerClick, PackageCheck, TreePine, Gift, Snowflake } from 'lucide-react'
import { products } from '../data/products.js'
import { useCurrency } from '../currency.js'

const goals = [
  ['Protein', 'Build and recover', Dumbbell],
  ['Performance', 'Power and endurance', Zap],
  ['Wellness', 'Daily health staples', Leaf],
  ['Fat Burners', 'Support your cut', Flame],
  ['Accessories', 'Gear up for training', ShoppingBag],
]
const perks = [
  [ShieldCheck, 'Authentic only', 'Sealed Applied Nutrition, nothing relabelled.'],
  // [Plane, 'Direct UK import', 'Straight from the UK to Sri Lanka.'],
  [BadgeCheck, 'Elite formulas', 'No fillers, just premium formulations.'],
  [MessageCircle, 'Real support', 'A person replies within 24 hours.'],
]
const steps = [
  [MousePointerClick, 'Pick your product', 'Browse the shop and choose a flavour and size.'],
  [MessageCircle, 'Order on WhatsApp', 'One tap sends your order to us with every detail.'],
  [PackageCheck, 'Get it delivered', 'We confirm, pack it and ship it to your door.'],
]
const hero = products.filter((p) => ['iso-xp', 'critical-whey', 'creatine-50', 'unflavoured-250', 'shilajit', 'collagen'].includes(p.id))
function Count({ to, suffix = '' }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    let i = 0
    const t = setInterval(() => { i += Math.ceil(to / 40); if (i >= to) { i = to; clearInterval(t) } setN(i) }, 30)
    return () => clearInterval(t)
  }, [to])
  return <b>{n}{suffix}</b>
}
export default function Home() {
  const [i, setI] = useState(0)
  const { code } = useCurrency()
  useEffect(() => { const t = setInterval(() => setI((x) => (x + 1) % hero.length), 3000); return () => clearInterval(t) }, [])
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <h1>Authentic Applied Nutrition Supplements{code === 'LKR' ? ' in Sri Lanka' : ''}</h1>
          <p className="lead">Austenite Supplements makes genuine, UK Applied Nutrition creatine, protein, pre-workout and wellness supplements available in Sri Lanka. Train harder, recover faster.</p>
          <div className="row"><Link className="btn" to="/shop">Shop now</Link><Link className="btn ghost" to="/about">About us</Link></div>
        </div>
        <div className="hero-art">
          {hero.map((p, n) => (
            n === i
              ? <Link to="/shop" key={p.id} className="slide on">
                  <Tub p={p} big loading="eager" /><span>{p.name}</span>
                </Link>
              : <div key={p.id} className="slide" aria-hidden="true">
                  <Tub p={p} loading="lazy" /><span>{p.name}</span>
                </div>
          ))}
          <div className="dots">{hero.map((p, n) => <button key={p.id} className={n === i ? 'on' : ''} onClick={() => setI(n)} aria-label={'Show ' + p.name} />)}</div>
        </div>
      </section>
      <div className="marquee"><div>{[...products, ...products].map((p, n) => <span key={n}>{p.name}</span>)}</div></div>
      {code === 'LKR' && (
        <section className="sec seasonal-offers" aria-labelledby="seasonal-offers-title">
          <div className="seasonal-decor" aria-hidden="true">
            <TreePine className="seasonal-tree" strokeWidth={1} />
            <Gift className="seasonal-gift" strokeWidth={1} />
            <Snowflake className="seasonal-snowflake" strokeWidth={1} />
          </div>
          <div className="seasonal-offers-inner">
            <div className="seasonal-offers-heading">
              <p className="seasonal-kicker">A little something for the season</p>
              <h2 id="seasonal-offers-title">Seasonal offers</h2>
              <p>Stock up on your favourites for less this festive season.</p>
            </div>
            <ProductGrid items={products.filter((p) => ['bodyfuel-creatine-gummies', 'unflavoured-250'].includes(p.id))} />
          </div>
        </section>
      )}
      <section className="sec">
        <p className="section-kicker">Shop by goal</p>
        <h2>Find your fuel</h2>
        <div className="goals">
          {goals.map(([cat, sub, Icon]) => (
            <Link key={cat} to={'/shop?cat=' + encodeURIComponent(cat)} className="goal">
              <span className="goal-icon"><Icon size={26} aria-hidden="true" /></span>
              <h3>{cat}</h3><p>{sub}</p>
              <span className="goal-go" aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      </section>
      <section className="sec">
        <h2>Best sellers</h2>
        <ProductGrid items={products
          .filter((p) => ['creatine-50', 'critical-whey', 'abe', 'unflavoured-250', 'critical-mass'].includes(p.id))
          .map((p) => code === 'GBP' && p.id === 'critical-whey' ? { ...p, outOfStock: false } : p)} />
        <Link className="btn ghost more" to="/shop">View all products</Link>
      </section>
      <section className="sec">
        <p className="section-kicker">Accessories</p>
        <h2>Train equipped</h2>
        <ProductGrid items={products.filter((p) => p.cat === 'Accessories' && (code === 'GBP' || p.id !== 'abe-shaker-700ml'))} />
        <Link className="btn ghost more" to="/shop?cat=Accessories">Shop accessories</Link>
      </section>
      <section className="sec">
        <p className="section-kicker">Why Austenite</p>
        <h2>Built on trust</h2>
        <div className="perks">
          {perks.map(([Icon, t, d]) => (
            <div key={t} className="perk"><Icon size={28} aria-hidden="true" /><h3>{t}</h3><p>{d}</p></div>
          ))}
        </div>
      </section>
      <section className="sec">
        <p className="section-kicker">How it works</p>
        <h2>Order in three steps</h2>
        <ol className="steps">
          {steps.map(([Icon, t, d], n) => (
            <li key={t}><span className="step-n">{n + 1}</span><Icon size={26} aria-hidden="true" /><h3>{t}</h3><p>{d}</p></li>
          ))}
        </ol>
      </section>
      <section className="stats">
        <div><Count to={100} suffix="%" /><p>Original, UK imported</p></div>
        <div><Count to={products.length} /><p>Products in stock</p></div>
        <div><Count to={24} suffix="h" /><p>Order replies</p></div>
      </section>
    </>
  )
}
