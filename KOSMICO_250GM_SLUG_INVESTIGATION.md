# Kosmico Wellness — 250gm Product Slug Investigation Report

**Date:** 2026-12-14  
**Scope:** Strict Read-Only Investigation (No MongoDB writes, no source/config edits, no deployments)  
**Target Product:** `Sweet Monk (Monk Fruit Sweetener 250gm)`

---

## 1. Executive Summary

The 250gm product page (`/products/sweet-monk-monk-fruit-sweetener-250gm`) fails after React hydration and falls back to the homepage canonical URL (`https://www.kosmicowellness.com/`) because the live MongoDB document for this product stores a malformed `slug` with a trailing quote and comma:

- **Current live `slug`:** `sweet-monk-monk-fruit-sweetener-250gm",`
- **Expected clean `slug`:** `sweet-monk-monk-fruit-sweetener-250gm`

When the static prerendered page at `/products/sweet-monk-monk-fruit-sweetener-250gm` hydrates, `useProduct(slug)` performs a strict equality check (`p.slug === slug`) against the API product list. Because `"sweet-monk-monk-fruit-sweetener-250gm\"," !== "sweet-monk-monk-fruit-sweetener-250gm"`, the lookup fails, `ProductDetails` renders `"Product not found"` without `<SEO />`, and the canonical tag reverts to `https://www.kosmicowellness.com/`.

All transactional systems (orders, carts, Razorpay, Shiprocket, wishlists, reviews) reference the product by its MongoDB `_id` (`6adc9077de3aec6f00384ed5`), not by `slug`. Updating the `slug` in MongoDB (plus flushing the Redis product cache) is safe and non-breaking for commerce operations. A lightweight backward-compatible redirect for the malformed URL is recommended because live `ProductCard` links on `/` and `/shop` currently navigate to `/products/sweet-monk-monk-fruit-sweetener-250gm",`.

---

## 2. Exact Product Document & MongoDB `_id`

Verified directly from `GET https://api.kosmicowellness.com/api/products` and `GET https://api.kosmicowellness.com/api/products/6adc9077de3aec6f00384ed5`:

| Field | Live Value |
| :--- | :--- |
| **`_id` / `id`** | `6adc9077de3aec6f00384ed5` |
| **`name`** | `Sweet Monk (Monk Fruit Sweetener 250gm)` |
| **`slug` (current)** | `sweet-monk-monk-fruit-sweetener-250gm",` |
| **`category`** | `Supplements` |
| **`price` / `originalPrice`** | `499` / `499` |
| **`stock` / `countInStock`** | `100` |
| **`visibility`** | `true` |
| **`createdAt`** | `2026-10-24T11:03:19.895Z` |
| **`updatedAt`** | `2026-12-14T08:18:25.220Z` |
| **`__v`** | `4` |

*(Note: The trailing `",` likely originated from copying a JSON/CSV string value when creating or editing the product in MongoDB/admin.)*

---

## 3. End-to-End Trace of `slug` Usage

### 3.1 Live API Responses
- `GET https://api.kosmicowellness.com/api/products` (`200 OK`): Returns 2 products; the 250gm record has `"slug": "sweet-monk-monk-fruit-sweetener-250gm\","`.
- `GET https://api.kosmicowellness.com/api/products/user/list` (`200 OK`): Returns the same malformed `slug`.
- `GET https://api.kosmicowellness.com/api/products/bestsellers` (`200 OK`): Returns the same malformed `slug`.
- `GET https://api.kosmicowellness.com/api/products/6adc9077de3aec6f00384ed5` (`200 OK`): Lookup by ObjectId succeeds and returns the same malformed `slug`.
- `GET https://api.kosmicowellness.com/api/products/sweet-monk-monk-fruit-sweetener-250gm` (`500 Internal Server Error`): Direct slug lookup on the live API server currently fails with HTTP 500.

### 3.2 Backend Codebase
- **`backend/models/Product.js` (lines 11–17):** Defines `slug` as `{ type: String, required: true, unique: true, trim: true, lowercase: true }`. It does **not** enforce a URL-safe character regex, allowing `"` and `,` to be saved.
- **`backend/controllers/productController.js` (lines 16–32):** `getProductBySlug` checks if `req.params.slug` matches `/^[0-9a-fA-F]{24}$/` (ObjectId); otherwise calls `productService.getProductBySlug(slug)`.
- **`backend/repositories/ProductRepository.js` (lines 112–114):** `findBySlug(slug)` performs an exact query: `this.model.findOne({ slug, isActive: true }).populate('category')`.
- **`backend/services/productService.js` (lines 5–26, 40–44):** Caches product lists under `product:list:*` (TTL `300s`) and single-slug lookups under `product:slug:${slug}` (TTL `900s`) via `backend/services/cacheService.js` (Redis).
- **`backend/services/reviewService.js` (lines 21–31, 98) & `backend/services/wishlistService.js` (lines 15–24):** Only fall back to `slug` if `productId` is not a valid MongoDB ObjectId.

### 3.3 Frontend Product Links & Routing
- **`frontend/src/pages/Shop.tsx` (line 177)** and **`frontend/src/features/home/ProductShowcase.tsx` (line 39):** Pass `slug: product.slug || product._id || product.id` to `<ProductCard />`.
- **`frontend/src/components/ui/ProductCard.tsx` (line 188):** Builds `const productUrl = \`/products/${product.slug || product.id || (product as any)._id}\`;`. Consequently, clicking the 250gm card on `/` or `/shop` currently navigates to `/products/sweet-monk-monk-fruit-sweetener-250gm",` (URL-encoded as `%22,`).
- **`frontend/src/pages/Wishlist.tsx` (lines 113, 123, 133):** Builds `<Link to={\`/products/${prodSlug}\`}>` using `product.slug || prodId`.
- **`frontend/src/pages/Cart.tsx` (lines 66, 79):** Builds `<Link to={\`/products/${productSlug}\`}>` using `prod.slug || 'kosmico-classic-monk-fruit-sweetener-10ml'`.
- **`frontend/src/App.tsx` (lines 185–189):** Routes `/products/:slug` to `<ProductDetails />` (and already includes a `<Navigate>` redirect from `/products/kosmico-classic-monk-fruit-sweetener-10g` to `/products/kosmico-classic-monk-fruit-sweetener-10ml`).

### 3.4 Frontend Product Hydration & SEO Metadata
- **`frontend/src/hooks/useProducts.ts` (lines 70–114):** `useProduct(slug)` avoids calling `/api/products/${slug}` for non-ObjectIds (to prevent the backend 500 error) and instead searches `/products/bestsellers` and `/products/user/list` using:
  ```ts
  product = list.find((p: any) => p.slug === slug || p._id === slug || p.id === slug);
  ```
  When visiting `/products/sweet-monk-monk-fruit-sweetener-250gm`, strict equality fails against `"sweet-monk-monk-fruit-sweetener-250gm\","`, throwing `Error('Product not found')`.
- **`frontend/src/pages/ProductDetails.tsx` (lines 50–59, 209, 268):** Renders `"Product not found"` without `<SEO />`, causing `document.head` canonical URL to revert/remain at `https://www.kosmicowellness.com/`.

### 3.5 Prerender Script & Sitemap
- **`frontend/scripts/prerender-seo.js` (lines 191, 271–276, 298):** `FALLBACK_PRODUCTS` defines `'sweet-monk-monk-fruit-sweetener-250gm'`, and `sanitizeSlugForPath(p.slug)` strips trailing `[",<>:|?*\\/\s]+` from API slugs. Static HTML is therefore generated cleanly at `frontend/dist/products/sweet-monk-monk-fruit-sweetener-250gm/index.html` with self-referencing canonical `https://www.kosmicowellness.com/products/sweet-monk-monk-fruit-sweetener-250gm`.
- **`frontend/public/sitemap.xml` (lines 18–23):** Currently lists only `/products/kosmico-classic-monk-fruit-sweetener-10ml`. The 250gm product URL is not yet in `sitemap.xml` (tracked for Phase 2).

---

## 4. Dependency Check: Orders, Cart, Analytics & Other Records

| System / Record | References `product.slug`? | Actual Identifier Used | Impact of Slug Update |
| :--- | :--- | :--- | :--- |
| **Orders (`backend/models/Order.js`, `DraftOrder.js`)** | **No** | `product` (`ObjectId` `6adc9077de3aec6f00384ed5`), `name`, `price`, `qty` snapshots | **None.** `paymentController.js:445` selects `slug` in a query but does not return or store it. |
| **Cart (`backend/models/Cart.js`, `cartController.js`, `kosmico_cart_v1`)** | **No** (UI link only) | `product` (`ObjectId`) in MongoDB; `productId` (`_id`) in `localStorage` | **None** on cart add/update/checkout. `Cart.tsx` links to `/products/${prod.slug}` will automatically become clean on next fetch. |
| **Checkout / Razorpay / Shiprocket** | **No** | `productId` (`_id`), order `items`, `amount` | **None.** |
| **Wishlist (`backend/models/Wishlist.js`)** | **No** (UI link only) | `items: [ObjectId]` (`ref: 'Product'`) | **None** on wishlist state. `Wishlist.tsx` links will become clean. |
| **Reviews (`backend/models/Review.js`)** | **No** | `product: ObjectId` (`ref: 'Product'`) | **None.** |
| **Analytics (`@vercel/analytics/react`)** | **Indirect (page URLs only)** | `window.location.pathname` | Clean URLs will be tracked under `/products/sweet-monk-monk-fruit-sweetener-250gm` instead of `%22,`. |

---

## 5. Safest Correction Strategy

1. **Primary Data Fix (MongoDB + Redis Cache):**
   Update the `slug` field on document `_id: ObjectId("6adc9077de3aec6f00384ed5")` from `"sweet-monk-monk-fruit-sweetener-250gm\","` to `"sweet-monk-monk-fruit-sweetener-250gm"`, then clear Redis cache keys `product:list:*` and `product:slug:sweet-monk-monk-fruit-sweetener-250gm",` (or wait up to 5–15 minutes for TTL expiry; flushing immediately is preferred).
2. **Schema & Frontend Hardening (Follow-up code safety):**
   - Add a `match: /^[a-z0-9]+(?:-[a-z0-9]+)*$/` validator (or pre-validate sanitizer) on `slug` in `backend/models/Product.js` so punctuation cannot be saved in future edits.
   - Add `/products/sweet-monk-monk-fruit-sweetener-250gm` to `frontend/public/sitemap.xml` during Phase 2.

---

## 6. URL Breakage Assessment & Redirect Recommendation

- **Will updating the slug break app functionality?**  
  **No.** Cart, checkout, OTP, Razorpay, Shiprocket, orders, reviews, and wishlists all key on MongoDB `_id` (`6adc9077de3aec6f00384ed5`).
- **Could updating the slug break existing product URLs?**  
  **Partially, for the old dirty URL.** Until now, clicking the 250gm card on `/` or `/shop` sent users to `/products/sweet-monk-monk-fruit-sweetener-250gm",` (encoded as `%22,`). Once the DB slug is cleaned, any bookmarked, shared, or cached link containing the trailing `",` or `%22,` will no longer match `p.slug === slug` and will show `"Product not found"`.
- **Is a backward-compatible redirect required?**  
  **Yes — recommended.** Adding a route redirect in `frontend/src/App.tsx` (matching the existing `10g` → `10ml` `<Navigate>` pattern) or normalizing trailing punctuation in `ProductDetails.tsx` / `vercel.json` ensures zero broken links for anyone holding the old malformed URL.

---

## 7. Exact Before/After Values & Safe Migration Plan

### Exact Before / After Values

**MongoDB `products` collection (`_id: ObjectId("6adc9077de3aec6f00384ed5")`)**
- **Before:**
  ```json
  {
    "_id": "6adc9077de3aec6f00384ed5",
    "name": "Sweet Monk (Monk Fruit Sweetener 250gm)",
    "slug": "sweet-monk-monk-fruit-sweetener-250gm\","
  }
  ```
- **After:**
  ```json
  {
    "_id": "6adc9077de3aec6f00384ed5",
    "name": "Sweet Monk (Monk Fruit Sweetener 250gm)",
    "slug": "sweet-monk-monk-fruit-sweetener-250gm"
  }
  ```

### Safe Migration Plan

1. **Pre-check & Backup:**
   - Query and save the current document for `_id: ObjectId("6adc9077de3aec6f00384ed5")` and confirm no other document already owns `slug: "sweet-monk-monk-fruit-sweetener-250gm"` (unique index check).
2. **Update MongoDB Document:**
   ```js
   db.products.updateOne(
     { _id: ObjectId("6adc9077de3aec6f00384ed5"), slug: 'sweet-monk-monk-fruit-sweetener-250gm",' },
     { $set: { slug: "sweet-monk-monk-fruit-sweetener-250gm" } }
   );
   ```
3. **Invalidate Redis Product Cache:**
   - Delete `product:list:*` and `product:slug:sweet-monk-monk-fruit-sweetener-250gm",` (or restart the API service if Redis is unavailable/local) so `/api/products/user/list` and `/api/products/bestsellers` immediately serve the clean slug.
4. **Verify Live API:**
   - Confirm `GET https://api.kosmicowellness.com/api/products` and `GET https://api.kosmicowellness.com/api/products/user/list` return `"slug": "sweet-monk-monk-fruit-sweetener-250gm"`.
5. **Deploy Backward-Compatible Redirect & Sitemap Update (Frontend):**
   - Add `<Route>` redirects in `frontend/src/App.tsx` (or `vercel.json` 301 redirects) for `/products/sweet-monk-monk-fruit-sweetener-250gm%22,` and `/products/sweet-monk-monk-fruit-sweetener-250gm",` → `/products/sweet-monk-monk-fruit-sweetener-250gm`.
   - Re-run Phase 1 hydration verification on `/products/sweet-monk-monk-fruit-sweetener-250gm` to confirm `h1`, product UI, and `canonical === "https://www.kosmicowellness.com/products/sweet-monk-monk-fruit-sweetener-250gm"`.
6. **Rollback Plan (if ever needed):**
   - Restore `slug` to `'sweet-monk-monk-fruit-sweetener-250gm",'` on `_id: ObjectId("6adc9077de3aec6f00384ed5")` and clear `product:list:*` cache.
