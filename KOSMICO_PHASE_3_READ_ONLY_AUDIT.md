# KOSMICO SEO — PHASE 3 READ-ONLY AUDIT REPORT

**Audit Scope:** `BlogPosting` Structured Data, Internal Linking, `BreadcrumbList` Schema, and Author Information  
**Mode:** Strict Read-Only Investigation (zero source, config, database, or asset files modified; nothing deployed)  
**Date:** December 14, 2026  

---

## 1. Executive Summary

| Audit Area | Status | Key Findings |
| :--- | :--- | :--- |
| **1. `BlogPosting` Structured Data (`datePublished` / `dateModified`)** | **FAIL** | All **62** blog posts hardcode identical `datePublished` (`2026-10-15T08:00:00+05:30`) and `dateModified` (`2026-10-16T10:00:00+05:30`) in [BlogPostPage.tsx](file:///d:/Kosmico/Kosmico_Wellness_Web/frontend/src/pages/BlogPostPage.tsx#L435-L436), ignoring each post's actual `date` field (`21` distinct dates from `October 12, 2026` to `December 14, 2026`). **0 / 62** posts have a `modifiedDate` field. Schema is also CSR-only (absent from prerendered HTML). |
| **2. Internal Linking** | **FAIL** | **57 / 62 (91.9%)** blog posts contain **zero** contextual internal links in their body copy. Only `5` posts (`newBlogsDec14.ts`) contain body links, and none link directly to `/products/*` or `/comparisons/:slug` detail pages. `relatedPosts` in [BlogPostPage.tsx](file:///d:/Kosmico/Kosmico_Wellness_Web/frontend/src/pages/BlogPostPage.tsx#L420-L422) is hardcoded to `.slice(0, 2)`, starving **59 / 62** posts of related-article links. |
| **3. `BreadcrumbList` Schema** | **FAIL** | **0** pages across the entire site emit `BreadcrumbList` JSON-LD. Visual breadcrumbs exist on [BlogPostPage.tsx](file:///d:/Kosmico/Kosmico_Wellness_Web/frontend/src/pages/BlogPostPage.tsx#L503-L512) without structured data, and `ProductDetails.tsx` / `ComparisonsPage.tsx` / `Shop.tsx` / `BlogListPage.tsx` lack `BreadcrumbList` JSON-LD entirely. |
| **4. Author Information & Avatars** | **FAIL** | **2 author avatar files are missing on disk** (`chef-meera-kapoor.jpg` affecting 2 posts, `dr-rohan-mehta.jpg` affecting 1 post). Multiple distinct authors reuse identical photos (`dr-anita-deshmukh.jpg`, `author-clinical-team.jpg`, `author-ritu-verma.jpg`, `author-amit-kumar.jpg`), team bylines are typed as `Person` instead of `Organization`, and no author profile pages or author `url` properties exist. |

---

## 2. Findings by Category

### 2.1 `BlogPosting` Structured Data (`datePublished` & `dateModified`)

- **Current Implementation:**
  - In [BlogPostPage.tsx](file:///d:/Kosmico/Kosmico_Wellness_Web/frontend/src/pages/BlogPostPage.tsx#L429-L452), `articleSchema` hardcodes:
    - `datePublished: '2026-10-15T08:00:00+05:30'`
    - `dateModified: '2026-10-16T10:00:00+05:30'`
  - This affects **all 62 blog URLs** (`/blog/<slug>`).
  - Additionally, [prerender-seo.js](file:///d:/Kosmico/Kosmico_Wellness_Web/frontend/scripts/prerender-seo.js) does not inject `BlogPosting` (or `FAQPage`) JSON-LD into the static HTML shells; it is injected only after React hydration via `<SEO schema={pageSchemas} />`.
- **Actual Date Sources in Project Data:**
  - Every `BlogPost` object across all 11 data files (`newBlogsDec14.ts`, `newBlogsDec10.ts`, `newBlogsDec04.ts`, `newBlogsDec02.ts`, `newBlogsNov28.ts`, `newBlogsNov17.ts`, `newBlogsNov02.ts`, `newBlogsOct29.ts`, `newBlogsOct26.ts`, `newBlogsOct24.ts`, `blogsData.ts`) has an explicit human-readable `date` string (`21` distinct dates spanning `October 12, 2026` through `December 14, 2026`).
  - However, the `BlogPost` interface in [blogsData.ts](file:///d:/Kosmico/Kosmico_Wellness_Web/frontend/src/data/blogsData.ts#L61-L85) has **no `modifiedDate` or `updatedAt` field** (`0 / 62` posts define one).
  - Therefore, `post.date` is the **only verified publication date source** in the codebase. Setting `dateModified` to `2026-10-16` for posts published in November/December 2026 creates an impossible chronology (`dateModified` earlier than visible `post.date`).
- **Recommended Fix:**
  1. Add an optional `modifiedDate?: string` field to `BlogPost` in [blogsData.ts](file:///d:/Kosmico/Kosmico_Wellness_Web/frontend/src/data/blogsData.ts#L61-L85) (only populated when content is genuinely updated).
  2. Parse `post.date` into ISO 8601 (`YYYY-MM-DDT08:00:00+05:30`) in [BlogPostPage.tsx](file:///d:/Kosmico/Kosmico_Wellness_Web/frontend/src/pages/BlogPostPage.tsx#L435-L436) for `datePublished`, and set `dateModified` to parsed `post.modifiedDate || post.date` (never an invented or older hardcoded date).
  3. Optionally inject `BlogPosting` + `FAQPage` JSON-LD into prerendered blog HTML shells in [prerender-seo.js](file:///d:/Kosmico/Kosmico_Wellness_Web/frontend/scripts/prerender-seo.js) so crawlers see structured data without waiting for JS execution.

---

### 2.2 Internal Linking Audit (All 62 Blog Posts)

- **Current Implementation:**
  - **Contextual body links:** `BlogPostPage.tsx` (`renderTextWithLinks`) supports `[anchor](/path)` markdown links, but **57 of 62** blog posts have **0** contextual internal links in their English or Hinglish content:
    - `newBlogsDec14.ts`: `5 / 5` posts have links (linking to `/shop`, `/care`, `/what-is-monk-fruit`, `/comparisons`, and `/blog/sweet-monk-10ml-drops-1-drop-equals-1-teaspoon-guide`, but **0** direct links to `/products/kosmico-classic-monk-fruit-sweetener-10ml`, `/products/sweet-monk-monk-fruit-sweetener-250gm`, or `/comparisons/:slug`).
    - `newBlogsDec10.ts`: `0 / 5` posts have body links.
    - `newBlogsDec04.ts`: `0 / 5` posts have body links.
    - `newBlogsDec02.ts`: `0 / 5` posts have body links.
    - `newBlogsNov28.ts`: `0 / 5` posts have body links.
    - `newBlogsNov17.ts`: `0 / 5` posts have body links.
    - `newBlogsNov02.ts`: `0 / 5` posts have body links.
    - `newBlogsOct29.ts`: `0 / 5` posts have body links.
    - `newBlogsOct26.ts`: `0 / 5` posts have body links.
    - `newBlogsOct24.ts`: `0 / 6` posts have body links.
    - `blogsData.ts`: `0 / 11` inline posts have body links.
  - **`relatedPosts` logic ([BlogPostPage.tsx](file:///d:/Kosmico/Kosmico_Wellness_Web/frontend/src/pages/BlogPostPage.tsx#L420-L422)):**
    - `BLOG_POSTS.filter((p) => p.id !== post.id).slice(0, 2)` always returns the same first 2–3 posts from `NEW_BLOGS_DEC_14`, regardless of the current post's `category` (`Diabetes Care`: 16, `Healthy Recipes`: 18, `Natural Sweeteners`: 14, `Keto & Weight Loss`: 14) or `tags`.
    - **59 of 62** blog posts receive **zero** `relatedPosts` internal links.
- **Recommended Fix & Linking Opportunities:**
  1. Replace `.slice(0, 2)` in [BlogPostPage.tsx](file:///d:/Kosmico/Kosmico_Wellness_Web/frontend/src/pages/BlogPostPage.tsx#L420-L422) with relevance-scored selection (matching `category` + overlapping `tags`, plus deterministic rotation/fallback so every post receives relevant incoming links, showing 3–4 related articles).
  2. Add 2–4 contextual `[anchor](/path)` links per article across all **57** unlinked posts (and refine the 5 `newBlogsDec14.ts` posts) targeting:
     - **Product pages:** `/products/kosmico-classic-monk-fruit-sweetener-10ml` (10ml liquid drops articles, chai/coffee/travel/office) and `/products/sweet-monk-monk-fruit-sweetener-250gm` (powder/baking/mithai articles in `newBlogsDec04.ts` and recipe posts).
     - **Comparison detail pages:** `/comparisons/stevia`, `/comparisons/jaggery`, `/comparisons/erythritol`, `/comparisons/white-sugar`, `/comparisons/honey`, `/comparisons/sucralose`, `/comparisons/sugar-free-aspartame`, `/comparisons/brown-sugar`, `/comparisons/coconut-sugar`, `/comparisons/xylitol`, `/comparisons/dates`, `/comparisons/agave-nectar` (matching each article's topic).
     - **Sibling cluster blogs & core hubs:** `/what-is-monk-fruit`, `/how-it-works`, `/benefits`, `/ingredients`, `/care`, `/shop`.

---

### 2.3 Breadcrumb Schema (`BreadcrumbList` JSON-LD)

- **Current Implementation:**
  - `Select-String` across `frontend/src/**/*.tsx` confirmed **0** `BreadcrumbList` JSON-LD implementations anywhere in the codebase.
  - [BlogPostPage.tsx](file:///d:/Kosmico/Kosmico_Wellness_Web/frontend/src/pages/BlogPostPage.tsx#L503-L512) renders a visual `<nav aria-label="Breadcrumb">` (`Home > Blog > {currentTitle}`) without JSON-LD.
  - [ProductDetails.tsx](file:///d:/Kosmico/Kosmico_Wellness_Web/frontend/src/pages/ProductDetails.tsx#L274-L280), [ComparisonsPage.tsx](file:///d:/Kosmico/Kosmico_Wellness_Web/frontend/src/pages/ComparisonsPage.tsx), [Shop.tsx](file:///d:/Kosmico/Kosmico_Wellness_Web/frontend/src/pages/Shop.tsx), and [BlogListPage.tsx](file:///d:/Kosmico/Kosmico_Wellness_Web/frontend/src/pages/BlogListPage.tsx) have no `BreadcrumbList` JSON-LD.
- **Recommended Fix:**
  - Add a `BreadcrumbList` schema builder (e.g. in `SEO.tsx` or page components) and include it in `pageSchemas` on:
    - All 62 blog posts: `Home (/) -> Blog (/blog) -> {post.title} (/blog/${post.slug})`
    - All product pages: `Home (/) -> Shop (/shop) -> {product.name} (/products/${canonicalSlug})`
    - All 12 comparison detail pages: `Home (/) -> Comparisons (/comparisons) -> Sweet Monk vs {item.name} (/comparisons/${item.slug})`
    - Top-level hubs (`/shop`, `/blog`, `/comparisons`, `/about`, `/faq`, `/what-is-monk-fruit`, `/how-it-works`, `/benefits`, `/ingredients`): `Home (/) -> {Page Name}`.

---

### 2.4 Author Information & Missing Avatar Assets

- **Missing Avatar Files on Disk (Confirmed Broken Images):**
  1. `/assets/blogs/chef-meera-kapoor.jpg` — **MISSING** on disk (`frontend/public/assets/blogs/chef-meera-kapoor.jpg` does not exist).
     - Affected file: [newBlogsDec04.ts](file:///d:/Kosmico/Kosmico_Wellness_Web/frontend/src/data/newBlogsDec04.ts)
     - Affected URLs:
       - `https://www.kosmicowellness.com/blog/sugar-free-indian-mithai-with-monk-fruit-powder`
       - `https://www.kosmicowellness.com/blog/sugar-free-baking-guide-india-monk-fruit-powder`
  2. `/assets/blogs/dr-rohan-mehta.jpg` — **MISSING** on disk (`frontend/public/assets/blogs/dr-rohan-mehta.jpg` does not exist).
     - Affected file: [newBlogsDec04.ts](file:///d:/Kosmico/Kosmico_Wellness_Web/frontend/src/data/newBlogsDec04.ts)
     - Affected URL:
       - `https://www.kosmicowellness.com/blog/monk-fruit-powder-vs-liquid-drops-which-to-choose`
- **Additional Author Quality & Schema Issues:**
  - **Shared/mismatched avatars:** `Chef Meera Kapoor` (in `newBlogsDec02.ts`), `Rohan Kulkarni`, and `Dr. Meher Kapoor` reuse `/assets/blogs/dr-anita-deshmukh.jpg`; `Dr. Ritu Verma` and `Chef Neha Sharma` reuse `/assets/blogs/author-ritu-verma.jpg`; `Dr. Vikram Patel` reuses `/assets/blogs/author-amit-kumar.jpg`; `Dr. Neha Sharma, MD`, `Aman Verma, CSCS`, `Dr. Priya Singhania, MS (OB-GYN)`, `Chef Tarun & Kosmico Culinary Team`, and `Chef Raghav & Clinical Nutrition Team` reuse `/assets/blogs/author-clinical-team.jpg`.
  - **Duplicate avatar assets for same person:** `dr-anita-deshmukh.jpg` (`590.4 KB`) and `author-anita-deshmukh.jpg` (`19.8 KB`) both exist and are used inconsistently.
  - **Schema `@type` mismatch:** [BlogPostPage.tsx](file:///d:/Kosmico/Kosmico_Wellness_Web/frontend/src/pages/BlogPostPage.tsx#L438-L442) sets `'@type': 'Person'` for organizational/team bylines (`Kosmico Clinical Team`, `Chef Raghav & Clinical Nutrition Team`, `Chef Tarun & Kosmico Culinary Team`) instead of `'Organization'`.
  - **No author `url` or profile pages:** `BlogPosting.author` lacks a `url` property pointing to `/about` or dedicated author bio sections/pages (important for YMYL health/diabetes E-E-A-T).

---

## 3. Risks & Dependencies

1. **Date Accuracy Risk:** Inventing `dateModified` values would violate Google structured data guidelines; `dateModified` must strictly reflect `post.modifiedDate || post.date` until real editorial timestamps are tracked.
2. **E-E-A-T / YMYL Risk:** Diabetes and clinical nutrition articles with missing avatar images, recycled photos across different named doctors/chefs, and `Person` schema on team names weaken trust signals.
3. **CSR-Only Schema Risk:** Keeping `BlogPosting` and `BreadcrumbList` only in React `<SEO />` requires Googlebot to execute JS before seeing schema; adding them to `prerender-seo.js` eliminates that dependency.
4. **Data-Only Content Edits:** Adding contextual links to 57 blog files touches large TypeScript data files; care must be taken not to alter `slug` values or break existing escaping/formatting.

---

## 4. Prioritized Implementation Plan (For Phase 3 Execution)

1. **Priority 1 (Critical — Broken Assets & Hardcoded Dates):**
   - Supply or map valid avatar images for `/assets/blogs/chef-meera-kapoor.jpg` and `/assets/blogs/dr-rohan-mehta.jpg` (and standardize `dr-anita-deshmukh.jpg` vs `author-anita-deshmukh.jpg`).
   - Update [BlogPostPage.tsx](file:///d:/Kosmico/Kosmico_Wellness_Web/frontend/src/pages/BlogPostPage.tsx#L429-L452) to derive `datePublished` from `post.date` (ISO 8601 `+05:30`), set `dateModified` to `post.modifiedDate || post.date`, and use `'Organization'` for team bylines.
2. **Priority 2 (High — `BreadcrumbList` Schema & Relevance-Based `relatedPosts`):**
   - Add `BreadcrumbList` JSON-LD to `BlogPostPage.tsx`, `ProductDetails.tsx`, `ComparisonsPage.tsx`, `Shop.tsx`, and `BlogListPage.tsx` (and prerendered shells in `prerender-seo.js`).
   - Replace `BLOG_POSTS.filter(...).slice(0, 2)` in `BlogPostPage.tsx` with category + tag similarity scoring so all 62 posts participate in internal linking.
3. **Priority 3 (Medium — Contextual Body Links Across 57 Blogs + Author E-E-A-T):**
   - Add 2–4 contextual internal links (`/products/...`, `/comparisons/...`, related `/blog/...`) to all 57 unlinked blog posts and add specific product/comparison links to the 5 `newBlogsDec14.ts` posts.
   - Add `url` to `BlogPosting.author` (linking to `/about` or author profiles) and deduplicate/assign distinct avatars where needed.
