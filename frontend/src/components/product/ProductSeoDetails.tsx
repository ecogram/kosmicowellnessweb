import { useState } from 'react';
import { ChevronDown, Coffee, Droplets, FlaskConical, Leaf, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export interface ProductFaqItem {
  question: string;
  answer: string;
}

export function getProductFaqs(productName: string, isLiquidDrops: boolean): ProductFaqItem[] {
  if (isLiquidDrops) {
    return [
      {
        question: `How many cups of chai or coffee does one 10ml bottle of ${productName} last?`,
        answer:
          'One 10ml bottle contains approximately 200 drops. Since 1 drop equals the sweetness of 1 teaspoon of sugar, a single bottle lasts for roughly 100 to 200 cups of chai or coffee depending on how sweet you like your drink.',
      },
      {
        question: 'Why is an erythritol-free monk fruit sweetener better?',
        answer:
          'Many monk fruit brands dilute their sweetener with erythritol or other sugar alcohols, which can cause bloating, gas, or a cooling/chemical aftertaste. Kosmico Sweet Monk drops are 100% erythritol-free and made only with pure monk fruit extract, purified water, and Vitamin C (ascorbic acid).',
      },
      {
        question: 'How do I use Sweet Monk drops in hot chai, coffee, or Indian mithai?',
        answer:
          'Add 1 to 2 drops directly into your hot chai, filter coffee, green tea, lassi, or kheer and stir. Monk fruit mogrosides are heat-stable up to 200°C+, so you can also add them while simmering or baking without losing sweetness or getting a bitter taste.',
      },
      {
        question: 'Is this zero-calorie sugar alternative suitable for diabetics and keto diets?',
        answer:
          'Yes. Pure monk fruit extract has zero calories, zero carbohydrates, and zero glycemic impact, making it a popular sugar substitute for people managing blood sugar, following keto/low-carb diets, or cutting daily calories.',
      },
      {
        question: 'Does Sweet Monk have a bitter aftertaste like stevia?',
        answer:
          'No. Unlike stevia, which often leaves a metallic or herbal aftertaste in milk tea and coffee, pure monk fruit drops deliver a clean, cane-sugar-like sweetness with no lingering bitterness.',
      },
    ];
  }

  return [
    {
      question: `How do I measure ${productName} compared to white sugar?`,
      answer:
        'Sweet Monk 250g Powder uses an easy 1:1 spoon-for-spoon ratio—1 teaspoon or 1 tablespoon of powder replaces 1 teaspoon or 1 tablespoon of regular white sugar with no complicated conversion math.',
    },
    {
      question: 'How many servings are in one 250g pack of Sweet Monk Powder?',
      answer:
        'One 250g pack provides approximately 50 servings (5g per serving) with 0g total sugars, 0g added sugars, and only ~8.46 kcal per 5g serving—making it ideal for daily chai, coffee, and family cooking.',
    },
    {
      question: 'Can I use Monk Fruit Powder for baking and Indian mithai like halwa or kheer?',
      answer:
        'Yes. Sweet Monk Powder is crafted with pure Monk Fruit Extract and Allulose, so it is heat-stable up to 200°C+, caramelizes/bakes well, and works seamlessly in gajar ka halwa, kheer, cakes, and cookies without turning bitter.',
    },
    {
      question: 'Is Kosmico Sweet Monk 250g Powder 100% erythritol-free?',
      answer:
        'Yes. Unlike most powdered sweeteners that use 95%+ erythritol, Sweet Monk Powder is 100% erythritol-free and uses pure Monk Fruit Extract with Allulose—helping prevent bloating and cooling aftertaste.',
    },
    {
      question: 'Is it suitable for keto, weight management, and low-sugar diets?',
      answer:
        'Yes. With 0g sugar and no blood glucose spike, it is a popular 1:1 sugar replacement for keto, low-carb, and calorie-conscious Indian households.',
    },
  ];
}

export function buildProductFaqSchema(faqs: ProductFaqItem[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

interface ProductSeoDetailsProps {
  productName: string;
  isLiquidDrops: boolean;
}

export function ProductSeoDetails({ productName, isLiquidDrops }: ProductSeoDetailsProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const faqs = getProductFaqs(productName, isLiquidDrops);

  return (
    <section className="mt-14 space-y-12" aria-label="Product Usage, Ingredients and FAQs">
      {/* How to Use in Chai, Coffee & Daily Recipes */}
      <div className="bg-surface rounded-3xl border border-border p-6 sm:p-8 shadow-xs">
        <div className="max-w-3xl mb-6">
          <span className="text-xs font-extrabold uppercase tracking-wider text-accent">
            Daily Usage Guide
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-primary mt-1">
            {isLiquidDrops
              ? 'How to Use Monk Fruit Drops in Chai, Coffee & Desserts'
              : `How to Use ${productName} in Daily Recipes`}
          </h2>
          <p className="text-sm text-text-muted mt-2 leading-relaxed">
            {isLiquidDrops
              ? '1 drop = 1 teaspoon of sugar. Each 10ml bottle gives you ~200 drops (up to 100–200 cups of chai or coffee) with zero calories and no bitter aftertaste.'
              : '1:1 spoon-for-spoon replacement for white sugar. Each 250g pack gives ~50 servings (5g each) with 0g sugar, no erythritol, and clean sweetness for chai, baking, and mithai.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-background rounded-2xl border border-border p-5">
            <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-3">
              <Coffee className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-text-main mb-1.5">
              1. Morning Chai &amp; Filter Coffee
            </h3>
            <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
              {isLiquidDrops
                ? 'Add 1 to 2 drops per cup of masala chai, black coffee, or green tea. Dissolves instantly without changing the aroma.'
                : 'Stir into hot masala chai, filter coffee, or green tea for clean sugar-like sweetness.'}
            </p>
          </div>

          <div className="bg-background rounded-2xl border border-border p-5">
            <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-3">
              <Droplets className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-text-main mb-1.5">
              2. Cold Drinks, Lassi &amp; Smoothies
            </h3>
            <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
              {isLiquidDrops
                ? 'Liquid drops mix effortlessly in cold nimbu pani, protein shakes, iced coffee, and smoothies—no gritty crystals at the bottom.'
                : 'Blends smoothly into shakes, nimbu pani, lassi, and cold beverages.'}
            </p>
          </div>

          <div className="bg-background rounded-2xl border border-border p-5">
            <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-3">
              <FlaskConical className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-text-main mb-1.5">
              3. Indian Mithai &amp; Cooking (200°C+)
            </h3>
            <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
              Heat-stable monk fruit mogrosides stay sweet while simmering kheer, gajar ka halwa, oats, or baking sugar-free treats.
            </p>
          </div>
        </div>
      </div>

      {/* Pure Ingredients & Erythritol-Free Advantage */}
      <div className="bg-surface rounded-3xl border border-border p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-accent">
              Clean Label Transparency
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-primary mt-1">
              Pure Ingredients &amp; Lab-Tested Quality
            </h2>
          </div>
          <Link
            to="/how-it-works"
            className="text-xs sm:text-sm font-bold text-primary hover:underline inline-flex items-center gap-1.5"
          >
            <ShieldCheck className="w-4 h-4 text-accent" />
            View COA Lab Test Report &amp; Nutrition Facts →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-background rounded-2xl border border-border p-5">
            <div className="flex items-center gap-2.5 mb-2">
              <Leaf className="w-5 h-5 text-accent shrink-0" />
              <h3 className="font-bold text-base text-text-main">
                What&apos;s Inside {productName}
              </h3>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-text-muted leading-relaxed">
              <li>
                <strong className="text-text-main">Pure Monk Fruit Extract (Luo Han Guo):</strong> Naturally sweet mogrosides with zero calories and zero glycemic impact.
              </li>
              {isLiquidDrops ? (
                <>
                  <li>
                    <strong className="text-text-main">Purified Water:</strong> Clean liquid carrier so 1 drop blends evenly in hot or cold drinks.
                  </li>
                  <li>
                    <strong className="text-text-main">Ascorbic Acid (Vitamin C):</strong> Natural freshness preservative—no synthetic chemicals.
                  </li>
                </>
              ) : (
                <li>
                  <strong className="text-text-main">Pure Allulose:</strong> A rare, low-calorie plant-based sugar alternative that gives bulk and 1:1 spoon-for-spoon texture for baking and Indian mithai without erythritol.
                </li>
              )}
            </ul>
          </div>

          <div className="bg-background rounded-2xl border border-border p-5">
            <div className="flex items-center gap-2.5 mb-2">
              <ShieldCheck className="w-5 h-5 text-accent shrink-0" />
              <h3 className="font-bold text-base text-text-main">
                Zero Erythritol, Zero Artificial Sweeteners
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
              Unlike powdered blends that are 95%+ erythritol or maltodextrin, Kosmico Sweet Monk is{' '}
              <strong className="text-text-main">100% erythritol-free</strong>,{' '}
              <strong className="text-text-main">sucralose-free</strong>, and{' '}
              <strong className="text-text-main">aspartame-free</strong>—gentle on digestion with zero cooling aftertaste.
            </p>
          </div>
        </div>
      </div>

      {/* Product FAQs */}
      <div className="bg-surface rounded-3xl border border-border p-6 sm:p-8 shadow-xs">
        <div className="mb-6">
          <span className="text-xs font-extrabold uppercase tracking-wider text-accent">
            Common Questions
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-primary mt-1">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="border border-border rounded-2xl overflow-hidden bg-background transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-surface/60 transition-colors"
                >
                  <h3 className="font-bold text-sm sm:text-base text-text-main leading-snug">
                    {faq.question}
                  </h3>
                  <ChevronDown
                    className={`w-5 h-5 text-primary shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-xs sm:text-sm text-text-muted leading-relaxed border-t border-border/60 pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
