# Austenite Supplements
npm install && npm run dev   (build: npm run build)
Edit contact details in src/config.js and products in src/data/products.js.
Add photos: put files in /public/images and set img: '/images/name.jpg' on a product.
On Vercel, visitors detected in Sri Lanka are shown LKR unless they have selected a currency manually; visitors elsewhere default to GBP.

## Product management
Create a Vercel Postgres database and set `POSTGRES_URL` plus a strong `ADMIN_PASSWORD` in the Vercel project environment variables. The private management panel is at `/manage` (it is intentionally not linked in the public navigation). It supports product visibility, LKR/GBP availability, and per-currency prices. If the database is not configured, the storefront falls back to the local catalog.
