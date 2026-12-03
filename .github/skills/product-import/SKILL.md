---
name: product-import
description: Import a supplement product from a supplied product URL into this store's product catalog, including price, product copy, image handling, and background removal.
---

# Product import workflow

Use this workflow whenever the user supplies a product link and asks to add it to the store.

## Files and catalog conventions

- Product data belongs in `src/data/products.js`.
- Product images belong in `public/products/` and are referenced as `/products/<filename>`.
- Preserve the existing object shape: `id`, `name`, `cat`, `price`, `gbp` when known, `size`, `flavours`, `img`, and `desc`.
- Add or update the matching entry in `details` with accurate `desc`, `about`, `highlights`, `use`, `who`, and an optional `tip`.
- Use an existing product ID when the product is already present instead of creating a duplicate.
- Use the user's explicitly supplied local price for `price`; do not overwrite it with a source-site currency conversion.

## Extraction and verification

1. Open the supplied URL and extract the product title, brand, category, pack size, servings, flavours, ingredient/benefit claims, usage directions, and source image URL.
2. If the page is unavailable or rate-limited, use the product label/image and any accessible metadata, and avoid inventing dosage or nutrition facts.
3. Check the existing catalog and image directory before adding files.
4. Keep health copy factual and conservative. Do not turn supplement claims into medical advice.

## Image handling

1. Download the clearest product image into `public/products/` using a stable, descriptive filename.
2. Remove the background so the final image is a transparent PNG or WebP with the product retained and no unnecessary shadow or surrounding objects.
3. Verify the output has an alpha channel and transparent corners before referencing it in the catalog.
4. If the existing local image is already a clean transparent cutout, reuse it rather than replacing it.

## Final checks

- Confirm the image path exists and matches the catalog entry.
- Confirm the requested local price is present.
- Confirm pack-size text and highlights agree with the label/source.
- Run the smallest relevant build or validation command after editing.
