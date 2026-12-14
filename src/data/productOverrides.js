export function applyProductOverrides(products, overrides, currencyCode) {
  const map = new Map((overrides || []).map((item) => [item.id, item]))
  return products.filter((product) => {
    const override = map.get(product.id)
    return !override || (override.enabled && (currencyCode === 'LKR' ? override.lkr_enabled : override.gbp_enabled))
  }).map((product) => {
    const override = map.get(product.id)
    if (!override) return product
    return {
      ...product,
      price: override.lkr_price == null ? product.price : Number(override.lkr_price),
      gbp: override.gbp_price == null ? product.gbp : Number(override.gbp_price),
    }
  })
}

export async function fetchProductOverrides() {
  try {
    const response = await fetch('/api/products')
    if (!response.ok) return []
    return await response.json()
  } catch (error) {
    console.warn('Could not load product settings; using the local catalog.', error)
    return []
  }
}
