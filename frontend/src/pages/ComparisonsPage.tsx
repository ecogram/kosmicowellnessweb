import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  AlertTriangle,
  X,
  Leaf,
  ShoppingBag,
} from 'lucide-react';
import { Container } from '../components/ui/Container';
import { SEO } from '../components/SEO';
import { NotFound } from './NotFound';
import { ProsVsConsChart } from '../components/product/ProsVsConsChart';
import {
  SWEETENER_COMPARISONS,
  COMPARISON_CATEGORIES,
  type SweetenerComparison,
} from '../data/comparisonsData';

function getGiColorClass(gi: number): string {
  if (gi <= 15) return 'text-emerald-700';
  if (gi <= 55) return 'text-amber-600';
  return 'text-rose-600';
}

function StatusIcon({ status }: { status?: 'good' | 'warn' | 'bad' | 'neutral' }) {
  if (status === 'good') {
    return <Check className="w-4 h-4 text-emerald-600 shrink-0" />;
  }
  if (status === 'warn') {
    return <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />;
  }
  if (status === 'bad') {
    return <X className="w-4 h-4 text-rose-500 shrink-0" />;
  }
  return null;
}

function ComparisonDetailView({ item }: { item: SweetenerComparison }) {
  const others = SWEETENER_COMPARISONS.filter((c) => c.slug !== item.slug).slice(0, 6);

  return (
    <div className="bg-[#fdfbf7] min-h-screen py-8 sm:py-12">
      <SEO
        title={`Sweet Monk vs ${item.name} — Sweetener Comparison | Kosmico Wellness`}
        description={`${item.verdictHeadline} Compare Sweet Monk (0 GI, 0 cal) vs ${item.name} (GI ${item.gi}) on taste, diabetic safety, cooking stability, and calories.`}
        keywords={`sweet monk vs ${item.name.toLowerCase()}, monk fruit vs ${item.name.toLowerCase()}, ${item.name.toLowerCase()} glycemic index, best sugar substitute india, kosmico sweet monk`}
        canonicalUrl={`https://www.kosmicowellness.com/comparisons/${item.slug}`}
      />
      <Container className="max-w-5xl">
        {/* Back Link */}
        <Link
          to="/comparisons"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary/80 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Comparisons</span>
        </Link>

        {/* Hero Comparison Card */}
        <div className="bg-white rounded-2xl border border-border p-6 sm:p-8 shadow-xs mb-8">
          <div className="flex flex-wrap items-center gap-4 mb-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#edf5eb] border border-emerald-200 flex items-center justify-center">
                <Leaf className="w-6 h-6 text-[#2f5d28]" />
              </div>
              <span className="w-8 h-8 rounded-full bg-amber-400 text-stone-900 text-xs font-extrabold flex items-center justify-center shadow-xs">
                VS
              </span>
              <div
                className={`w-12 h-12 rounded-xl border flex items-center justify-center text-2xl ${item.iconBg}`}
              >
                <span>{item.emoji}</span>
              </div>
            </div>

            <div className="flex items-center gap-3 sm:ml-auto">
              <div className="px-3.5 py-1.5 rounded-lg bg-[#f3f7ef] border border-emerald-200 text-center">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-text-muted">
                  Sweet Monk
                </span>
                <span className="text-sm font-extrabold text-emerald-700">GI: 0</span>
              </div>
              <div className="px-3.5 py-1.5 rounded-lg bg-neutral-50 border border-border text-center">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-text-muted">
                  {item.name}
                </span>
                <span className={`text-sm font-extrabold ${getGiColorClass(item.gi)}`}>
                  GI: {item.gi}
                </span>
              </div>
            </div>
          </div>

          <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-primary mb-2">
            Sweet Monk vs {item.name}
          </h1>
          <p className="text-base font-bold text-text-main mb-2">{item.verdictHeadline}</p>
          <p className="text-sm text-text-muted leading-relaxed">{item.verdictDetail}</p>
        </div>

        {/* Full Side-by-Side Comparison Table */}
        <div className="bg-white rounded-2xl border border-border overflow-hidden shadow-xs mb-8">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-[#2f5d28] text-white">
                  <th className="py-3.5 px-5 text-left font-bold w-[28%]">Feature</th>
                  <th className="py-3.5 px-5 text-center font-extrabold w-[36%] bg-[#264d20]">
                    Sweet Monk (Kosmico)
                  </th>
                  <th className="py-3.5 px-5 text-center font-bold w-[36%]">{item.name}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {item.rows.map((row, idx) => (
                  <tr key={row.feature} className={idx % 2 === 1 ? 'bg-neutral-50/50' : 'bg-white'}>
                    <td className="py-3.5 px-5 font-semibold text-text-main">{row.feature}</td>
                    <td className="py-3.5 px-5 text-center bg-[#f3f7ef]/80 border-x border-border/60 font-semibold text-[#264d20]">
                      <span className="inline-flex items-center justify-center gap-1.5">
                        {row.sweetMonkGood && <Check className="w-4 h-4 text-emerald-600 shrink-0" />}
                        <span>{row.sweetMonk}</span>
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-center text-text-muted">
                      <span className="inline-flex items-center justify-center gap-1.5">
                        <StatusIcon status={row.competitorStatus} />
                        <span>{row.competitor}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pros vs Cons Comparison Chart */}
        <div className="mb-8">
          <ProsVsConsChart
            rightTitle={item.name}
            left={item.prosVsCons.sweetMonk}
            right={item.prosVsCons.competitor}
            subtitle={`Quick pros and cons breakdown: Sweet Monk vs ${item.name}`}
          />
        </div>

        {/* Why Sweet Monk Wins + Shop CTA */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="md:col-span-2 bg-[#f3f7ef] rounded-2xl border border-emerald-200/80 p-6">
            <h2 className="text-lg font-heading font-extrabold text-primary mb-3">
              Why Choose Kosmico Sweet Monk?
            </h2>
            <ul className="space-y-2.5">
              {item.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-text-main">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-2xl border border-border p-6 flex flex-col justify-between">
            <div>
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md mb-3">
                100% Erythritol-Free
              </span>
              <h3 className="text-lg font-heading font-extrabold text-primary mb-1.5">
                Ready to Switch?
              </h3>
              <p className="text-xs text-text-muted leading-relaxed mb-4">
                1 Drop = 1 Teaspoon of Sugar. Ideal for daily chai, coffee, sweets, and baking.
              </p>
            </div>
            <Link
              to="/shop"
              className="w-full py-3 px-4 rounded-xl bg-primary hover:bg-primary/90 text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors shadow-xs"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Shop Sweet Monk</span>
            </Link>
          </div>
        </div>

        {/* Explore More Comparisons */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-heading font-extrabold text-primary">
              More Sweetener Comparisons
            </h2>
            <Link
              to="/comparisons"
              className="text-xs font-bold text-primary hover:underline inline-flex items-center gap-1"
            >
              <span>View All 12</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {others.map((other) => (
              <Link
                key={other.slug}
                to={`/comparisons/${other.slug}`}
                className="bg-white rounded-xl border border-border p-4 hover:border-primary/40 hover:shadow-sm transition-all flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-10 h-10 rounded-lg border flex items-center justify-center text-lg shrink-0 ${other.iconBg}`}
                  >
                    {other.emoji}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-text-main truncate">
                      Sweet Monk vs {other.name}
                    </p>
                    <p className="text-xs text-text-muted">
                      GI: <span className={`font-bold ${getGiColorClass(other.gi)}`}>{other.gi}</span> •{' '}
                      {other.caloriesPerTsp} cal/tsp
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-text-muted shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}

export function ComparisonsPage() {
  const { slug } = useParams<{ slug?: string }>();

  if (slug) {
    const found = SWEETENER_COMPARISONS.find((item) => item.slug === slug);
    if (found) {
      return <ComparisonDetailView item={found} />;
    }
    return (
      <NotFound
        title="Comparison Not Found"
        message="We could not find the sweetener comparison you were looking for."
        backTo="/comparisons"
        backLabel="View All Comparisons"
      />
    );
  }

  return (
    <div className="bg-[#fdfbf7] min-h-screen py-10 sm:py-14">
      <SEO
        title="All Sweetener Comparisons | Sweet Monk vs Stevia, Jaggery, Sugar | Kosmico Wellness"
        description="Compare Kosmico Sweet Monk (0 GI, 0 calories) against Stevia, Jaggery (Gud), Honey, White Sugar, Brown Sugar, Erythritol, Sucralose, and more."
        keywords="monk fruit vs stevia, monk fruit vs jaggery, monk fruit vs sugar, sweetener glycemic index chart, kosmico sweet monk comparison"
        canonicalUrl="https://www.kosmicowellness.com/comparisons"
      />

      <Container className="max-w-6xl">
        {/* Page Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h1 className="text-3xl sm:text-4xl font-heading font-extrabold text-primary mb-2.5">
            All Comparisons
          </h1>
          <p className="text-sm text-text-muted">
            See how <span className="font-semibold text-primary">Kosmico Sweet Monk</span> compares against 12 everyday sugars, natural sweeteners, and zero-calorie alternatives on Glycemic Index, calories, and taste.
          </p>
        </div>

        {/* 3-Column Comparison Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
          {SWEETENER_COMPARISONS.map((item) => (
            <Link
              key={item.slug}
              to={`/comparisons/${item.slug}`}
              className="group bg-white rounded-2xl border border-border p-5 hover:shadow-md hover:border-primary/40 transition-all flex flex-col justify-between"
            >
              <div>
                {/* Top VS Header */}
                <div className="flex items-center justify-center gap-4 pb-4 border-b border-border/70">
                  <div className="flex flex-col items-center gap-1.5 w-24">
                    <div className="w-12 h-12 rounded-xl bg-[#eef4ec] border border-emerald-200/80 flex items-center justify-center">
                      <Leaf className="w-5 h-5 text-[#2f5d28]" />
                    </div>
                    <span className="text-[10px] font-bold tracking-wider text-text-muted uppercase">
                      SWEET MONK
                    </span>
                  </div>

                  <span className="w-8 h-8 rounded-full bg-[#e6b31e] text-stone-900 text-[11px] font-extrabold flex items-center justify-center shrink-0 shadow-xs">
                    VS
                  </span>

                  <div className="flex flex-col items-center gap-1.5 w-24">
                    <div
                      className={`w-12 h-12 rounded-xl border flex items-center justify-center text-xl ${item.iconBg}`}
                    >
                      <span>{item.emoji}</span>
                    </div>
                    <span className="text-[10px] font-bold tracking-wider text-text-muted uppercase truncate max-w-full">
                      {item.shortName}
                    </span>
                  </div>
                </div>

                {/* Middle GI Strip */}
                <div className="grid grid-cols-2 divide-x divide-border/70 py-3 border-b border-border/70 text-center">
                  <div className="px-2">
                    <p className="text-xs font-extrabold text-[#2f5d28]">GI: 0</p>
                    <p className="text-[11px] text-text-muted">Sweet Monk</p>
                  </div>
                  <div className="px-2">
                    <p className={`text-xs font-extrabold ${getGiColorClass(item.gi)}`}>
                      GI: {item.gi}
                    </p>
                    <p className="text-[11px] text-text-muted truncate">{item.name}</p>
                  </div>
                </div>

                {/* Title & Verdict */}
                <div className="pt-4 pb-3">
                  <h2 className="text-base font-heading font-extrabold text-text-main group-hover:text-primary transition-colors mb-1.5">
                    Sweet Monk vs {item.name}
                  </h2>
                  <p className="text-xs text-text-muted leading-relaxed line-clamp-2">
                    {item.summary}
                  </p>
                </div>
              </div>

              {/* Read Full Comparison Link */}
              <div className="pt-2 inline-flex items-center gap-1.5 text-xs font-bold text-primary group-hover:gap-2.5 transition-all">
                <span>Read full comparison</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </Link>
          ))}
        </div>

        {/* Categorized Quick-Browse Sections */}
        <div className="space-y-10 mb-14">
          {COMPARISON_CATEGORIES.map((cat) => {
            const items = SWEETENER_COMPARISONS.filter((c) => c.category === cat.key);
            if (items.length === 0) return null;

            return (
              <section key={cat.key}>
                <div className="flex items-start gap-2.5 mb-4">
                  <span className="text-xl leading-none mt-0.5">{cat.emoji}</span>
                  <div>
                    <h2 className="text-lg sm:text-xl font-heading font-extrabold text-text-main">
                      {cat.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-text-muted">{cat.subtitle}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {items.map((item) => (
                    <Link
                      key={item.slug}
                      to={`/comparisons/${item.slug}`}
                      className="bg-white rounded-xl border border-border px-4 py-3.5 hover:border-primary/40 hover:shadow-xs transition-all flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div
                          className={`w-10 h-10 rounded-lg border flex items-center justify-center text-lg shrink-0 ${item.iconBg}`}
                        >
                          {item.emoji}
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-sm font-bold text-text-main truncate">
                            Sweet Monk vs {item.name}
                          </h3>
                          <p className="text-xs text-text-muted truncate">
                            GI: {item.gi} • {item.caloriesPerTsp} cal/tsp
                          </p>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-text-muted shrink-0" />
                    </Link>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        {/* Bottom Shop CTA */}
        <div className="bg-[#f3f7ef] rounded-2xl border border-emerald-200/80 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <h2 className="text-lg sm:text-xl font-heading font-extrabold text-primary mb-1">
              Ready to Make the Healthy Switch?
            </h2>
            <p className="text-xs sm:text-sm text-text-muted">
              100% Natural Monk Fruit • Zero Calories • 0 GI • 100% Erythritol-Free
            </p>
          </div>
          <Link
            to="/shop"
            className="px-6 py-3 rounded-xl bg-primary hover:bg-primary/90 text-white font-bold text-sm inline-flex items-center gap-2 transition-colors shadow-xs shrink-0"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Shop Sweet Monk</span>
          </Link>
        </div>
      </Container>
    </div>
  );
}
