import fs from 'fs';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const BASE_URL = 'https://www.kosmicowellness.com';
const API_PRODUCTS_URL = 'https://api.kosmicowellness.com/api/products/user/list?limit=50';
const DIST_DIR = path.resolve(__dirname, '../dist');
const ROOT_DIST_DIR = path.resolve(__dirname, '../../dist');

const MONTHS = {
  january: '01',
  february: '02',
  march: '03',
  april: '04',
  may: '05',
  june: '06',
  july: '07',
  august: '08',
  september: '09',
  october: '10',
  november: '11',
  december: '12',
};

function parseHumanDateToIso(dateStr) {
  if (!dateStr) return null;
  const trimmed = String(dateStr).trim();
  if (/^\d{4}-\d{2}-\d{2}/.test(trimmed)) {
    return trimmed.slice(0, 10);
  }
  const match = trimmed.match(/^([A-Za-z]+)\s+(\d{1,2}),?\s+(\d{4})$/);
  if (!match) return null;
  const month = MONTHS[match[1].toLowerCase()];
  if (!month) return null;
  const day = match[2].padStart(2, '0');
  return `${match[3]}-${month}-${day}`;
}

// Base static page routes with targeted SEO metadata
const STATIC_PAGES = [
  {
    path: '/what-is-monk-fruit',
    lastmod: '2026-11-28',
    changefreq: 'weekly',
    priority: '0.85',
    title: "Monk Fruit — The Story Behind Nature's Sweetness | Kosmico Wellness",
    description: 'Learn the authentic story of Monk Fruit (Luo Han Guo), native to southern China. Discover its history, uses, mogroside sweetness, and Sweet Monk by Kosmico Wellness.',
    keywords: 'monk fruit story, what is monk fruit, luo han guo history, monk fruit sweetener, sweet monk, sweet monk drops, mogrosides sweetness, uses of monk fruit, kosmico wellness',
  },
  {
    path: '/monk-fruit-history',
    canonicalPath: '/what-is-monk-fruit',
    title: 'Where Monk Fruit Comes From — History, Origin & Extraction | Kosmico Wellness',
    description: 'Discover the 1,000-year history of Monk Fruit (Luo Han Guo). Learn where it grows in the misty mountains of Guangxi, how farmers hand-harvest it, and how Kosmico Sweet Monk drops are pure water-extracted.',
    keywords: 'where monk fruit comes from, monk fruit history, luo han guo origin, guangxi china monk fruit, how monk fruit is grown, mogroside extraction, sweet monk fruit history, zero calorie natural sweetener',
  },
  {
    path: '/the-monk-fruit-story',
    canonicalPath: '/what-is-monk-fruit',
    title: 'The Monk Fruit Story — Origin, History & Pure Extraction | Kosmico Wellness',
    description: 'Discover how 13th-century Buddhist monks cultivated the sacred longevity fruit in Guangxi, and how Kosmico brings 100% natural Sweet Monk drops to India.',
    keywords: 'the monk fruit story, monk fruit origin, buddhist monk fruit, pure sweet monk drops, zero calorie history',
  },
  {
    path: '/monk-fruit-story',
    canonicalPath: '/what-is-monk-fruit',
    title: 'Monk Fruit Story — Sacred Longevity Fruit to Sweet Monk | Kosmico Wellness',
    description: 'Explore the journey of Luo Han Guo (Monk Fruit) from the mountains of Guangxi to Kosmico Sweet Monk 100% natural zero-calorie drops.',
    keywords: 'monk fruit story, luo han guo, sweet monk, kosmico wellness',
  },
  {
    path: '/origin',
    canonicalPath: '/what-is-monk-fruit',
    title: 'Origin of Monk Fruit (Luo Han Guo) | Kosmico Wellness',
    description: 'Discover the botanical origin of Monk Fruit (Siraitia grosvenorii) and how Kosmico Wellness extracts pure mogroside sweetness without erythritol.',
    keywords: 'monk fruit origin, siraitia grosvenorii, luo han guo, kosmico wellness',
  },
  {
    path: '/how-it-works',
    lastmod: '2026-10-16',
    changefreq: 'weekly',
    priority: '0.8',
    title: 'How It Works & Lab Test Reports — Sweet Monk | Kosmico Wellness',
    description: 'Learn how to use Sweet Monk monk fruit drops for tea, coffee, cooking, and baking. View verified lab test certificates (COA) and certified pure nutrition facts.',
    keywords: 'how sweet monk works, monk fruit extract drops, zero calorie sweetener india, 100% natural sweet drops, 1 drop equals 1 teaspoon',
  },
  {
    path: '/blog',
    lastmod: '2026-12-10',
    changefreq: 'daily',
    priority: '0.9',
    title: 'Wellness Blog & Natural Sweetener Guides | Kosmico Wellness',
    description: 'Explore evidence-based wellness articles, sweetener comparisons, and daily habits for zero-calorie, 100% natural living.',
    keywords: 'wellness blog, monk fruit guides, zero calorie sweetener articles, 100% natural sweetener, keto diet blog India',
  },
  {
    path: '/shop',
    lastmod: '2026-10-16',
    changefreq: 'daily',
    priority: '0.9',
    title: 'Buy Monk Fruit Sweetener India — Erythritol Free Sweet Monk Drops',
    description: 'Buy zero calorie, 100% natural sweetener India online. 1 drop = 1 teaspoon of sugar — the best sugar substitute for chai, coffee & sweets.',
    keywords: 'monk fruit sweetener india, 100% natural sweetener drops, best sugar substitute for chai, erythritol free monk fruit sweetener, zero calorie natural sweetener india, sweet monk, buy sweet monk drops, sweet monk price in india, keto sweetener India',
  },
  {
    path: '/products',
    changefreq: 'daily',
    priority: '0.9',
    title: 'All Products — Sweet Monk Natural Sweetener Drops & Packs | Kosmico Wellness',
    description: 'Browse all Kosmico Wellness Sweet Monk products: 100% natural monk fruit sweetener drops and packs with zero calories and 1 drop = 1 teaspoon sweetness.',
    keywords: 'sweet monk products, monk fruit sweetener india, buy sweet monk online, zero calorie sweetener drops, kosmico wellness products',
  },
  {
    path: '/comparisons',
    lastmod: '2026-12-09',
    changefreq: 'weekly',
    priority: '0.9',
    title: 'All Sweetener Comparisons | Sweet Monk vs Stevia, Jaggery, Sugar | Kosmico Wellness',
    description: 'Compare Kosmico Sweet Monk (Zero Calories, 100% Natural) against Stevia, Jaggery (Gud), Honey, White Sugar, Brown Sugar, Erythritol, Sucralose, and more.',
    keywords: 'monk fruit vs stevia, monk fruit vs jaggery, monk fruit vs sugar, zero calorie sweetener comparison, kosmico sweet monk comparison',
  },
  {
    path: '/benefits',
    lastmod: '2026-10-16',
    changefreq: 'weekly',
    priority: '0.8',
    title: 'Benefits of Sweet Monk Drops | Zero Calories & 100% Natural',
    description: 'Explore the benefits of Sweet Monk 100% natural monk fruit sweetener drops: zero calories, 100% natural, and 1 drop = 1 teaspoon of sugar.',
    keywords: 'monk fruit benefits, zero calorie sweetener, 100% natural sweetener, 1 drop equals 1 teaspoon, keto sweetener benefits, natural sweetening drops',
  },
  {
    path: '/ingredients',
    lastmod: '2026-10-16',
    changefreq: 'weekly',
    priority: '0.8',
    title: 'Pure Ingredients — 100% Natural Monk Fruit Extract | Kosmico Wellness',
    description: 'Discover the 100% natural ingredients of Sweet Monk: pure Luo Han Guo monk fruit extract, purified water, and Vitamin C. Free from erythritol, sucralose, and artificial additives.',
    keywords: 'sweet monk ingredients, luo han guo extract, mogroside v, natural sweetener ingredients',
  },
  {
    path: '/care',
    lastmod: '2026-10-16',
    changefreq: 'weekly',
    priority: '0.8',
    title: 'Kosmico Care Suite — Smart Wellness & Lifestyle Monitoring',
    description: 'Monitor daily nutrition, hydration, stress, and lifestyle routines with Kosmico Care Suite. Personalized wellness tracking.',
    keywords: 'wellness care plan, smart health suite, nutrition tracking, Kosmico Care, lifestyle tracker, wellness management India',
  },
  {
    path: '/community',
    lastmod: '2026-10-22',
    changefreq: 'daily',
    priority: '0.8',
    title: 'Community Hub — Kosmico Wellness',
    description: "Join India's leading health & wellness community. Share sugar-free recipes, video tutorials, and healthy transformation stories with Sweet Monk.",
    keywords: 'kosmico community, sugar free recipes india, sweet monk reviews, wellness community india',
  },
  {
    path: '/videos',
    changefreq: 'weekly',
    priority: '0.8',
    title: 'Video Gallery — Sweet Monk Recipes & Customer Stories | Kosmico Wellness',
    description: 'Watch real customer stories, zero-sugar chai & coffee recipes, mithai & desserts, and fitness ideas with Sweet Monk 100% Natural Monk Fruit Sweetener Drops.',
    keywords: 'Sweet Monk videos, monk fruit recipes, sugar free mithai video, zero calorie sweetener recipes, Kosmico Wellness video gallery',
  },
  {
    path: '/about',
    lastmod: '2026-10-16',
    changefreq: 'weekly',
    priority: '0.8',
    title: 'About Us — Kosmico Wellness Private Limited | Ayurvedic & Herbal Manufacturer',
    description: 'Learn about Kosmico Wellness Private Limited — a premier Indian Ayurvedic and herbal contract manufacturer partnering with 100+ brands and producing 500+ natural formulations.',
    keywords: 'about Kosmico Wellness, Kosmico Wellness Pvt Ltd, Ayurvedic contract manufacturer India, herbal wellness brand, natural health products',
  },
  {
    path: '/faq',
    lastmod: '2026-10-16',
    changefreq: 'weekly',
    priority: '0.8',
    title: 'Frequently Asked Questions | Kosmico Wellness',
    description: 'Answers to common questions about Sweet Monk monk fruit drops, zero calories, 100% natural purity, taste, baking, and 1 drop = 1 teaspoon usage.',
    keywords: 'sweet monk faq, monk fruit questions, how to use sweet monk drops, erythritol free',
  },
  {
    path: '/contact',
    lastmod: '2026-10-16',
    changefreq: 'monthly',
    priority: '0.7',
    title: 'Contact Kosmico Wellness — Customer Support & WhatsApp Inquiries',
    description: 'Connect with Kosmico Wellness Private Limited. WhatsApp & Phone support: +91-9795223355, Email: support@kosmicowellness.com. Fast response for orders and queries.',
    keywords: 'contact kosmico, customer care sweet monk, kosmico wellness support',
  },
  {
    path: '/privacy-policy',
    lastmod: '2026-10-26',
    changefreq: 'monthly',
    priority: '0.4',
    title: 'Privacy Policy | Kosmico Wellness',
    description: 'Privacy Policy for Kosmico Wellness Private Limited. Learn how we collect, use, and protect your personal information.',
    keywords: 'privacy policy kosmico wellness, data protection kosmico',
  },
  {
    path: '/privacy',
    canonicalPath: '/privacy-policy',
    title: 'Privacy Policy | Kosmico Wellness',
    description: 'Privacy Policy for Kosmico Wellness Private Limited. Learn how we collect, use, and protect your personal information.',
    keywords: 'privacy policy kosmico wellness, data protection kosmico',
  },
  {
    path: '/terms-of-service',
    lastmod: '2026-10-26',
    changefreq: 'monthly',
    priority: '0.4',
    title: 'Terms of Service | Kosmico Wellness',
    description: 'Review the Terms of Service for using Kosmico Wellness website, purchasing Sweet Monk products, and accessing digital wellness services.',
    keywords: 'terms of service kosmico wellness',
  },
  {
    path: '/terms',
    canonicalPath: '/terms-of-service',
    title: 'Terms of Service | Kosmico Wellness',
    description: 'Review the Terms of Service for using Kosmico Wellness website, purchasing Sweet Monk products, and accessing digital wellness services.',
    keywords: 'terms of service kosmico wellness',
  },
  {
    path: '/terms-and-conditions',
    canonicalPath: '/terms-of-service',
    title: 'Terms & Conditions | Kosmico Wellness',
    description: 'Review the Terms and Conditions for using Kosmico Wellness website, purchasing Sweet Monk products, and accessing digital wellness services.',
    keywords: 'terms and conditions kosmico wellness',
  },
  {
    path: '/refund-policy',
    lastmod: '2026-10-26',
    changefreq: 'monthly',
    priority: '0.4',
    title: 'Refund & Return Policy | Kosmico Wellness',
    description: 'Learn about Kosmico Wellness refund, return, and cancellation policies. Simple and transparent process for customer satisfaction.',
    keywords: 'refund policy kosmico wellness, return policy, cancellation policy',
  },
  {
    path: '/refunds',
    canonicalPath: '/refund-policy',
    title: 'Refund & Cancellation Policy | Kosmico Wellness',
    description: 'Learn about Kosmico Wellness refund, return, and cancellation policies. Simple and transparent process for customer satisfaction.',
    keywords: 'refund policy kosmico wellness, cancellation policy',
  },
  {
    path: '/return-policy',
    canonicalPath: '/refund-policy',
    title: 'Return & Refund Policy | Kosmico Wellness',
    description: 'Learn about Kosmico Wellness return, refund, and cancellation policies for Sweet Monk orders.',
    keywords: 'return policy kosmico wellness, refund policy',
  },
];

// Fallback catalog products in case build environment has no external network access
const FALLBACK_PRODUCTS = [
  {
    slug: 'kosmico-classic-monk-fruit-sweetener-10ml',
    name: 'Sweet Monk (Monk Fruit Sweetener 10ml)',
    description: 'Buy Sweet Monk (Monk Fruit Sweetener 10ml) online at Kosmico Wellness. 1 drop = 1 teaspoon of sugar. 100% natural, zero calories & vegan.',
    image: 'https://api.kosmicowellness.com/uploads/image-1796472027714-445440939.jpg',
    lastmod: '2026-12-05',
  },
  {
    slug: 'sweet-monk-monk-fruit-sweetener-250gm',
    name: 'Sweet Monk (Monk Fruit Sweetener 250gm)',
    description: 'Buy Sweet Monk (Monk Fruit Sweetener 250gm) online at Kosmico Wellness. 100% natural, zero calories & vegan.',
    image: 'https://api.kosmicowellness.com/uploads/image-1796903723215-851064055.jpg',
  },
];

function extractQuotedField(block, fieldName) {
  const regex = new RegExp(`${fieldName}:\\s*(['"])((?:\\\\.|(?!\\1).)*)\\1`);
  const match = block.match(regex);
  if (!match) return null;
  return match[2].replace(/\\'/g, "'").replace(/\\"/g, '"');
}

// Helper to extract blog posts from typescript data files safely via regex
function extractBlogsFromFile(filePath) {
  if (!fs.existsSync(filePath)) return [];
  const content = fs.readFileSync(filePath, 'utf8');
  const blogs = [];
  const postBlocks = content.split(/\{\s*id:\s*['"]/);

  for (let i = 1; i < postBlocks.length; i++) {
    const block = postBlocks[i];
    const slug = extractQuotedField(block, 'slug');
    if (!slug) continue;

    const metaTitle = extractQuotedField(block, 'metaTitle');
    const titleField = extractQuotedField(block, 'title');
    const metaDesc = extractQuotedField(block, 'metaDescription');
    const excerpt = extractQuotedField(block, 'excerpt');
    const keywords = extractQuotedField(block, 'keywords');
    const coverImage = extractQuotedField(block, 'coverImage');
    const rawDate = extractQuotedField(block, 'date');
    const lastmod = parseHumanDateToIso(rawDate);

    const title = metaTitle || titleField || 'Kosmico Wellness Blog';
    const description = metaDesc || excerpt || 'Evidence-based wellness guides from Kosmico Wellness.';
    const image = coverImage || '/assets/blogs/blog-sweetmonk-chai.jpg';

    blogs.push({
      path: `/blog/${slug}`,
      title,
      description,
      keywords: keywords || 'sweet monk, monk fruit drops, zero calorie sweetener',
      image,
      ogType: 'article',
      lastmod,
      changefreq: 'weekly',
      priority: '0.85',
    });
  }

  return blogs;
}

// Helper to extract all comparison pages from comparisonsData.ts
function extractComparisonsFromFile(filePath) {
  if (!fs.existsSync(filePath)) return [];
  const content = fs.readFileSync(filePath, 'utf8');
  const comparisons = [];
  const blocks = content.split(/\n\s*\{\s*\n\s*slug:\s*['"]/);

  for (let i = 1; i < blocks.length; i++) {
    const block = blocks[i];
    const slugEnd = block.search(/['"]/);
    if (slugEnd === -1) continue;
    const slug = block.slice(0, slugEnd);

    const name = extractQuotedField(block, 'name') || slug;
    const verdictHeadline = extractQuotedField(block, 'verdictHeadline') || `Compare Sweet Monk vs ${name}.`;
    const giMatch = block.match(/gi:\s*([0-9.]+)/);
    const gi = giMatch ? giMatch[1] : '0';

    comparisons.push({
      path: `/comparisons/${slug}`,
      title: `Sweet Monk vs ${name} — Sweetener Comparison | Kosmico Wellness`,
      description: `${verdictHeadline} Compare Sweet Monk (Zero Calories, 100% Natural) vs ${name} on taste, cooking stability, and calories.`,
      keywords: `sweet monk vs ${name.toLowerCase()}, monk fruit vs ${name.toLowerCase()}, zero calorie sweetener, best sugar substitute india, kosmico sweet monk`,
      ogType: 'website',
      lastmod: '2026-12-09',
      changefreq: 'weekly',
      priority: '0.85',
    });
  }

  return comparisons;
}

function sanitizeSlugForPath(rawSlug) {
  return String(rawSlug || '')
    .trim()
    .replace(/[",<>:|?*\\/\s]+$/g, '')
    .replace(/[<>:"|?*\\]/g, '');
}

async function fetchProductRoutes() {
  const productMap = new Map();

  for (const p of FALLBACK_PRODUCTS) {
    productMap.set(p.slug, p);
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4000);
    const res = await fetch(API_PRODUCTS_URL, { signal: controller.signal });
    clearTimeout(timer);

    if (res.ok) {
      const json = await res.json();
      const list = Array.isArray(json)
        ? json
        : (json?.data?.products ?? (Array.isArray(json?.data) ? json.data : []));

      for (const p of list) {
        const cleanSlug = sanitizeSlugForPath(p.slug);
        if (!cleanSlug) continue;
        const image = (Array.isArray(p.images) && p.images[0]) || p.image || '/kosmico-logo.png';
        const productName = p.name || 'Sweet Monk Product';
        const rawDesc = p.description || '100% natural, zero calories, 1 drop = 1 teaspoon of sugar.';
        const existingFallback = productMap.get(cleanSlug);
        const apiLastmod = parseHumanDateToIso(p.updatedAt);
        productMap.set(cleanSlug, {
          slug: cleanSlug,
          name: productName,
          description: `Buy ${productName} online at Kosmico Wellness. ${rawDesc}`.slice(0, 160),
          image,
          lastmod: apiLastmod || existingFallback?.lastmod || null,
        });
      }
    }
  } catch {
    // Offline or timeout — proceed with fallback product list
  }

  return Array.from(productMap.values()).map((p) => ({
    path: `/products/${p.slug}`,
    title: `${p.name} | Kosmico Wellness`,
    description: p.description,
    keywords: `${p.name}, sweet monk, sweet monk fruit, sweet monk sweetener, sweet monk drops, buy sweet monk online, sweet monk price in india, buy monk fruit sweetener, zero calorie drops, Kosmico Wellness, keto sweetener, pure natural monk fruit`,
    image: p.image,
    ogType: 'product',
    lastmod: p.lastmod || null,
    changefreq: 'daily',
    priority: '0.95',
  }));
}

function escapeHtml(str) {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function upsertMetaTag(html, attrName, attrValue, content) {
  const regex = new RegExp(`<meta\\s+${attrName}=["']${attrValue}["'][^>]*>`, 'i');
  const tag = `<meta ${attrName}="${attrValue}" content="${content}" />`;
  if (regex.test(html)) {
    return html.replace(regex, tag);
  }
  return html.replace('</head>', `  ${tag}\n  </head>`);
}

async function generateStaticPages() {
  const indexHtmlPath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(indexHtmlPath)) {
    console.error(`[SEO-Prerender] index.html not found at ${indexHtmlPath}. Run vite build first.`);
    return;
  }

  let baseHtml = fs.readFileSync(indexHtmlPath, 'utf8');
  // Ensure baseHtml always starts with an empty #root and no stale page-level schema (e.g. when postbuild re-runs)
  baseHtml = baseHtml
    .replace(/<div id=["']root["']>[\s\S]*?<\/div>\s*(?=<\/body>)/i, '<div id="root"></div>\n  ')
    .replace(/<script id=["']kosmico-page-schema-ld["'][^>]*>[\s\S]*?<\/script>\s*/gi, '');
  const dataDir = path.resolve(__dirname, '../src/data');

  // 1. Load all blogs
  const allBlogs = [
    ...extractBlogsFromFile(path.join(dataDir, 'newBlogsDec24.ts')),
    ...extractBlogsFromFile(path.join(dataDir, 'newBlogsDec14.ts')),
    ...extractBlogsFromFile(path.join(dataDir, 'newBlogsDec10.ts')),
    ...extractBlogsFromFile(path.join(dataDir, 'newBlogsDec04.ts')),
    ...extractBlogsFromFile(path.join(dataDir, 'newBlogsDec02.ts')),
    ...extractBlogsFromFile(path.join(dataDir, 'newBlogsNov28.ts')),
    ...extractBlogsFromFile(path.join(dataDir, 'newBlogsNov17.ts')),
    ...extractBlogsFromFile(path.join(dataDir, 'newBlogsNov02.ts')),
    ...extractBlogsFromFile(path.join(dataDir, 'newBlogsOct29.ts')),
    ...extractBlogsFromFile(path.join(dataDir, 'newBlogsOct26.ts')),
    ...extractBlogsFromFile(path.join(dataDir, 'newBlogsOct24.ts')),
    ...extractBlogsFromFile(path.join(dataDir, 'blogsData.ts')),
  ];

  // 2. Load all comparisons
  const allComparisons = extractComparisonsFromFile(path.join(dataDir, 'comparisonsData.ts'));

  // 3. Load all product detail routes
  const allProducts = await fetchProductRoutes();

  // Deduplicate by path
  const seenPaths = new Set();
  const allRoutes = [];

  for (const page of [...STATIC_PAGES, ...allProducts, ...allComparisons, ...allBlogs]) {
    if (!seenPaths.has(page.path)) {
      seenPaths.add(page.path);
      allRoutes.push(page);
    }
  }

  console.log(
    `[SEO-Prerender] Generating static HTML shells for ${allRoutes.length} routes ` +
    `(${STATIC_PAGES.length} static, ${allProducts.length} products, ${allComparisons.length} comparisons, ${allBlogs.length} blog entries deduplicated)...`
  );

  let count = 0;
  for (const route of allRoutes) {
    const canonicalPath = route.canonicalPath || route.path;
    const canonicalUrl = `${BASE_URL}${canonicalPath}`;
    const cleanTitle = escapeHtml(route.title);
    const cleanDesc = escapeHtml(route.description);
    const cleanKeywords = escapeHtml(route.keywords || '');
    const cleanImage = route.image
      ? (route.image.startsWith('http') ? route.image : `${BASE_URL}${route.image}`)
      : `${BASE_URL}/kosmico-logo.png`;
    const ogType = route.ogType || 'website';
    const robotsContent = route.noindex
      ? 'noindex, nofollow'
      : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

    let html = baseHtml;

    // 1. Title
    html = html.replace(/<title>.*?<\/title>/is, `<title>${cleanTitle}</title>`);

    // 2. Primary Meta Tags
    html = upsertMetaTag(html, 'name', 'description', cleanDesc);
    if (cleanKeywords) {
      html = upsertMetaTag(html, 'name', 'keywords', cleanKeywords);
    }
    html = upsertMetaTag(html, 'name', 'robots', robotsContent);

    // 3. Clean out existing canonical tags and inject canonical URL
    html = html.replace(/<link\s+rel=["']canonical["'][^>]*>/gi, '');
    html = html.replace(/<!--\s*Canonical URL[\s\S]*?<\/script>/gi, '');
    const canonicalTag = `<link rel="canonical" id="canonical-url" href="${canonicalUrl}" />\n`;
    html = html.replace('</head>', `  ${canonicalTag}</head>`);

    // 4. Open Graph Meta Tags
    html = upsertMetaTag(html, 'property', 'og:type', ogType);
    html = upsertMetaTag(html, 'property', 'og:title', cleanTitle);
    html = upsertMetaTag(html, 'property', 'og:description', cleanDesc);
    html = upsertMetaTag(html, 'property', 'og:url', canonicalUrl);
    html = upsertMetaTag(html, 'property', 'og:image', cleanImage);

    // 5. Twitter Card Meta Tags
    html = upsertMetaTag(html, 'name', 'twitter:card', 'summary_large_image');
    html = upsertMetaTag(html, 'name', 'twitter:title', cleanTitle);
    html = upsertMetaTag(html, 'name', 'twitter:description', cleanDesc);
    html = upsertMetaTag(html, 'name', 'twitter:image', cleanImage);

    // 6. Write to dist/<route>/index.html
    const targetDir = path.join(DIST_DIR, route.path.replace(/^\//, ''));
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }
    fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');

    // Also mirror to root dist if it exists
    if (fs.existsSync(ROOT_DIST_DIR)) {
      const rootTargetDir = path.join(ROOT_DIST_DIR, route.path.replace(/^\//, ''));
      if (!fs.existsSync(rootTargetDir)) {
        fs.mkdirSync(rootTargetDir, { recursive: true });
      }
      fs.writeFileSync(path.join(rootTargetDir, 'index.html'), html, 'utf8');
    }

    count++;
  }

function generateSitemapXml(routes) {
  const entries = [
    {
      loc: `${BASE_URL}/`,
      lastmod: '2026-10-16',
      changefreq: 'daily',
      priority: '1.0',
    },
  ];

  const seenLocs = new Set([`${BASE_URL}/`]);

  for (const route of routes) {
    if (route.canonicalPath || route.noindex) continue;
    const loc = `${BASE_URL}${route.path}`;
    if (seenLocs.has(loc)) continue;
    seenLocs.add(loc);
    entries.push({
      loc,
      lastmod: route.lastmod || null,
      changefreq: route.changefreq || 'weekly',
      priority: route.priority || '0.8',
    });
  }

  const urlBlocks = entries.map((entry) => {
    const lines = [
      '  <url>',
      `    <loc>${escapeHtml(entry.loc)}</loc>`,
    ];
    if (entry.lastmod) {
      lines.push(`    <lastmod>${escapeHtml(entry.lastmod)}</lastmod>`);
    }
    if (entry.changefreq) {
      lines.push(`    <changefreq>${escapeHtml(entry.changefreq)}</changefreq>`);
    }
    if (entry.priority) {
      lines.push(`    <priority>${escapeHtml(entry.priority)}</priority>`);
    }
    lines.push('  </url>');
    return lines.join('\n');
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urlBlocks,
    '</urlset>',
    '',
  ].join('\n');
}

function buildNotFoundHtml(baseHtml) {
  let html = baseHtml;
  const notFoundTitle = 'Page Not Found (404) | Kosmico Wellness';
  const notFoundDesc = 'The page you requested could not be found on Kosmico Wellness.';

  html = html.replace(/<title>.*?<\/title>/is, `<title>${notFoundTitle}</title>`);
  html = upsertMetaTag(html, 'name', 'description', notFoundDesc);
  html = upsertMetaTag(html, 'name', 'robots', 'noindex, nofollow');
  html = html.replace(/<link\s+rel=["']canonical["'][^>]*>/gi, '');
  html = html.replace(/<!--\s*Canonical URL[\s\S]*?<\/script>/gi, '');
  html = upsertMetaTag(html, 'property', 'og:title', notFoundTitle);
  html = upsertMetaTag(html, 'property', 'og:description', notFoundDesc);
  html = upsertMetaTag(html, 'name', 'twitter:title', notFoundTitle);
  html = upsertMetaTag(html, 'name', 'twitter:description', notFoundDesc);
  return html;
}

  // Generate sitemap.xml from canonical routes only
  const sitemapXml = generateSitemapXml(allRoutes);
  const publicSitemapPath = path.resolve(__dirname, '../public/sitemap.xml');
  fs.writeFileSync(publicSitemapPath, sitemapXml, 'utf8');
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
  if (fs.existsSync(ROOT_DIST_DIR)) {
    fs.writeFileSync(path.join(ROOT_DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
  }
  console.log(`[SEO-Prerender] Generated sitemap.xml with ${sitemapXml.match(/<url>/g)?.length || 0} canonical URLs.`);

  // Generate dist/404.html with noindex and no homepage canonical
  const notFoundHtml = buildNotFoundHtml(baseHtml);
  const dist404 = path.join(DIST_DIR, '404.html');
  fs.writeFileSync(dist404, notFoundHtml, 'utf8');
  if (fs.existsSync(ROOT_DIST_DIR)) {
    fs.writeFileSync(path.join(ROOT_DIST_DIR, '404.html'), notFoundHtml, 'utf8');
  }

  console.log(`[SEO-Prerender] Successfully generated static HTML shells for all ${count} routes!`);

  await prerenderBodiesWithPuppeteer(allRoutes);
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ico': 'image/x-icon',
};

const BLOCKED_TRACKING_HOSTS = [
  'googletagmanager.com',
  'google-analytics.com',
  'connect.facebook.net',
  'facebook.com/tr',
  'sentry.io',
  'vercel-insights.com',
  'va.vercel-scripts.com',
  'fonts.googleapis.com',
  'fonts.gstatic.com',
];

function startStaticServer(rootDir) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = (req.url || '/').split('?')[0];
      const safePath = path.normalize(urlPath).replace(/^(\.\.[/\\])+/, '');
      let filePath = path.join(rootDir, safePath === '/' ? 'index.html' : safePath);

      if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
        filePath = path.join(filePath, 'index.html');
      }
      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        filePath = path.join(rootDir, 'index.html');
      }

      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });

    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, port: addr.port });
    });
  });
}

function injectRenderedBodyAndSchema(html, rootInnerHtml, pageSchemaText) {
  let updated = html;
  if (rootInnerHtml && rootInnerHtml.trim()) {
    updated = updated.replace(
      /<div id=["']root["']><\/div>/i,
      `<div id="root">${rootInnerHtml}</div>`
    );
  }
  if (pageSchemaText && pageSchemaText.trim()) {
    updated = updated.replace(/<script id=["']kosmico-page-schema-ld["'][^>]*>[\s\S]*?<\/script>/gi, '');
    const schemaTag = `<script id="kosmico-page-schema-ld" type="application/ld+json">${pageSchemaText}</script>\n`;
    updated = updated.replace('</head>', `  ${schemaTag}</head>`);
  }
  return updated;
}

async function prerenderBodiesWithPuppeteer(allRoutes) {
  if (process.env.SKIP_PUPPETEER_PRERENDER === '1') {
    console.log('[SEO-Prerender] Skipping Puppeteer body prerender (SKIP_PUPPETEER_PRERENDER=1).');
    return;
  }

  let puppeteer;
  try {
    const mod = await import('puppeteer');
    puppeteer = mod.default || mod;
  } catch (err) {
    console.warn(`[SEO-Prerender] Puppeteer not available (${err.message}). Keeping head-only HTML shells.`);
    return;
  }

  let browser;
  const { server, port } = await startStaticServer(DIST_DIR);

  try {
    browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
    });
  } catch (err) {
    console.warn(`[SEO-Prerender] Could not launch Chromium (${err.message}). Keeping head-only HTML shells.`);
    server.close();
    return;
  }

  const targetRoutes = [
    '/',
    ...allRoutes
      .filter((r) => !r.noindex && !r.canonicalPath)
      .map((r) => r.path),
  ];
  const uniqueRoutes = Array.from(new Set(targetRoutes));
  const CONCURRENCY = 4;
  let renderedCount = 0;
  console.log(`[SEO-Prerender] Starting Puppeteer body prerender for ${uniqueRoutes.length} routes...`);

  try {
    for (let i = 0; i < uniqueRoutes.length; i += CONCURRENCY) {
      const batch = uniqueRoutes.slice(i, i + CONCURRENCY);
      await Promise.all(
        batch.map(async (routePath) => {
          let page;
          try {
            page = await browser.newPage();
            await page.setRequestInterception(true);
            page.on('request', (req) => {
              const reqUrl = req.url();
              const rType = req.resourceType();
              if (
                rType === 'image' ||
                rType === 'media' ||
                rType === 'font' ||
                BLOCKED_TRACKING_HOSTS.some((host) => reqUrl.includes(host))
              ) {
                return req.abort();
              }
              return req.continue();
            });

            await page.goto(`http://127.0.0.1:${port}${routePath}`, {
              waitUntil: 'domcontentloaded',
              timeout: 10000,
            });
            await page.waitForFunction(
              () => {
                const root = document.getElementById('root');
                const hasHeading = Boolean(document.querySelector('h1, h2'));
                return Boolean(root && hasHeading && root.innerHTML.trim().length > 1500);
              },
              { timeout: 8000 }
            ).catch(() => {});
            await new Promise((r) => setTimeout(r, 300));

            const { rootHtml, schemaText } = await page.evaluate(() => {
              const root = document.getElementById('root');
              const schemaEl = document.getElementById('kosmico-page-schema-ld');
              return {
                rootHtml: root ? root.innerHTML : '',
                schemaText: schemaEl ? schemaEl.textContent : '',
              };
            });

            if (rootHtml && rootHtml.trim()) {
              const relPath = routePath === '/' ? 'index.html' : path.join(routePath.replace(/^\//, ''), 'index.html');
              const distFile = path.join(DIST_DIR, relPath);
              if (fs.existsSync(distFile)) {
                const currentHtml = fs.readFileSync(distFile, 'utf8');
                const nextHtml = injectRenderedBodyAndSchema(currentHtml, rootHtml, schemaText);
                fs.writeFileSync(distFile, nextHtml, 'utf8');

                const rootDistFile = path.join(ROOT_DIST_DIR, relPath);
                if (fs.existsSync(ROOT_DIST_DIR) && fs.existsSync(rootDistFile)) {
                  fs.writeFileSync(rootDistFile, nextHtml, 'utf8');
                }
                renderedCount++;
              }
            }
          } catch (err) {
            console.warn(`[SEO-Prerender] Failed body prerender for ${routePath}: ${err.message}`);
          } finally {
            if (page) await page.close().catch(() => {});
          }
        })
      );
    }
    console.log(`[SEO-Prerender] Puppeteer rendered full body + schema for ${renderedCount}/${uniqueRoutes.length} routes.`);
  } finally {
    await browser.close().catch(() => {});
    server.close();
  }
}

generateStaticPages();
