import { writeFileSync } from 'node:fs'
import { products } from '../src/data/products.js'

const base = 'https://austenitesupplements.uk'
const paths = ['/', '/shop', '/about', '/contact', '/privacy', ...products.map((product) => `/shop/${product.id}`)]
const urls = paths.map((path) => `  <url><loc>${base}${path}</loc></url>`).join('\n')
writeFileSync('public/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
