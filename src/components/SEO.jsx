import { useEffect } from 'react'
import { productPrice, useCurrency } from '../currency.js'
import { isUnavailableInCurrency } from '../data/products.js'

const SITE_URL = 'https://austenitesupplements.uk'

const pageMeta = {
  '/': {
    title: 'Austenite Supplements | Applied Nutrition Sri Lanka',
    description: 'Shop authentic UK-imported Applied Nutrition supplements in Sri Lanka from Austenite Supplements, including creatine, protein, pre-workout, vitamins and wellness products.',
  },
  '/shop': {
    title: 'Shop Applied Nutrition Supplements | Austenite Sri Lanka',
    description: 'Browse authentic Applied Nutrition creatine, protein, pre-workout, vitamins and wellness supplements, imported from the UK and available through Austenite Supplements in Sri Lanka.',
  },
  '/about': {
    title: 'About Austenite Supplements | Applied Nutrition Sri Lanka',
    description: 'Learn how Austenite Supplements provides genuine UK-imported Applied Nutrition sports nutrition to athletes and health-conscious customers in Sri Lanka.',
  },
  '/contact': {
    title: 'Contact Austenite Supplements',
    description: 'Contact Austenite Supplements for product advice, flavour availability, stock questions and delivery information.',
  },
  '/privacy': {
    title: 'Privacy Policy | Austenite Supplements',
    description: 'Read the Austenite Supplements privacy policy and learn how enquiries and order information are handled.',
  },
  '/cart': {
    title: 'Your Cart | Austenite Supplements',
    description: 'Review your Austenite Supplements order before sending your delivery details on WhatsApp.',
    noindex: true,
  },
}

function setMeta(name, content) {
  let tag = document.head.querySelector(`meta[name="${name}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.name = name
    document.head.appendChild(tag)
  }
  tag.content = content
}

function setProperty(property, content) {
  let tag = document.head.querySelector(`meta[property="${property}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute('property', property)
    document.head.appendChild(tag)
  }
  tag.content = content
}

export default function SEO({ pathname, products = [] }) {
  const { code } = useCurrency()
  useEffect(() => {
    const path = pathname === '/' ? '/' : pathname.replace(/\/$/, '')
    const productId = path.startsWith('/shop/') ? path.slice('/shop/'.length) : null
    const product = productId ? products.find((item) => item.id === productId) : null
    const meta = product ? { title: `${product.name} ${product.size} | Austenite Supplements`, description: product.desc } : productId ? { title: 'Product not found | Austenite Supplements', description: 'Browse our range of supplements.', noindex: true } : pageMeta[path] || pageMeta['/']
    const canonical = SITE_URL + (path === '/' ? '/' : path)

    document.title = meta.title
    setMeta('description', meta.description)
    setMeta('robots', meta.noindex ? 'noindex, nofollow' : 'index, follow')
    setProperty('og:title', meta.title)
    setProperty('og:description', meta.description)
    setProperty('og:type', product ? 'product' : 'website')
    setProperty('og:image', product ? `${SITE_URL}${product.img}` : `${SITE_URL}/logo.png`)
    setProperty('og:url', canonical)
    setProperty('og:site_name', 'Austenite Supplements')
    setProperty('twitter:card', 'summary')

    let link = document.head.querySelector('link[rel="canonical"]')
    if (!link) {
      link = document.createElement('link')
      link.rel = 'canonical'
      document.head.appendChild(link)
    }
    link.href = canonical

    const existing = document.getElementById('seo-jsonld')
    if (existing) existing.remove()
    const script = document.createElement('script')
    script.id = 'seo-jsonld'
    script.type = 'application/ld+json'
    const structuredData = product ? {
      '@context': 'https://schema.org',
      '@type': 'Product',
      '@id': canonical,
      name: product.name,
      image: [`${SITE_URL}${product.img}`],
      description: product.desc,
      category: product.cat,
      brand: { '@type': 'Brand', name: 'Applied Nutrition' },
      offers: {
        '@type': 'Offer',
        url: canonical,
        priceCurrency: code,
        price: String(productPrice(product, code)),
        availability: `https://schema.org/${isUnavailableInCurrency(product, code) || (product.outOfStock && !(code === 'GBP' && product.id === 'critical-whey')) ? 'OutOfStock' : product.soon ? 'PreOrder' : 'InStock'}`,
      },
    } : path === '/shop' ? {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      itemListElement: products.map((item, index) => ({
        '@type': 'ListItem', position: index + 1, url: `${SITE_URL}/shop/${item.id}`,
      })),
    } : {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'Austenite Supplements',
      url: SITE_URL,
    }
    script.textContent = JSON.stringify(structuredData)
    document.head.appendChild(script)
  }, [pathname, products, code])

  return null
}

export { SITE_URL }
