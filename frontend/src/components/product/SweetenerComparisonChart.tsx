import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, X, AlertTriangle, Leaf, ArrowRight } from 'lucide-react';

type CompetitorKey = 'stevia' | 'jaggery' | 'sugar';
type CellStatus = 'best' | 'yes' | 'neutral' | 'warn' | 'no';

interface ComparisonRow {
  feature: string;
  sweetMonk: { text: string; status: CellStatus };
  stevia: { text: string; status: CellStatus };
  jaggery: { text: string; status: CellStatus };
  sugar: { text: string; status: CellStatus };
}

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    feature: 'Calories',
    sweetMonk: { text: '0 kcal', status: 'best' },
    stevia: { text: '0 kcal', status: 'neutral' },
    jaggery: { text: '~380 / 100g', status: 'no' },
    sugar: { text: '~400 / 100g', status: 'no' },
  },
  {
    feature: 'Blood Sugar Spike (GI)',
    sweetMonk: { text: '0 (Diabetic Safe)', status: 'best' },
    stevia: { text: '0 GI', status: 'neutral' },
    jaggery: { text: 'High (~84 GI)', status: 'no' },
    sugar: { text: 'High (~65 GI)', status: 'no' },
  },
  {
    feature: 'Taste & Aftertaste',
    sweetMonk: { text: 'Pure Sweet, No Bitterness', status: 'best' },
    stevia: { text: 'Bitter Aftertaste', status: 'no' },
    jaggery: { text: 'Strong Earthy', status: 'warn' },
    sugar: { text: 'Normal Sweet', status: 'neutral' },
  },
  {
    feature: 'Erythritol-Free',
    sweetMonk: { text: '100% Erythritol-Free', status: 'yes' },
    stevia: { text: 'Often Mixed', status: 'warn' },
    jaggery: { text: 'Natural', status: 'neutral' },
    sugar: { text: 'Refined & Bleached', status: 'no' },
  },
  {
    feature: 'Chai, Coffee & Mithai',
    sweetMonk: { text: 'Real Sugar Taste', status: 'yes' },
    stevia: { text: 'Changes Taste', status: 'no' },
    jaggery: { text: "Doesn't Suit Coffee", status: 'warn' },
    sugar: { text: 'Unhealthy Spike', status: 'no' },
  },
  {
    feature: 'Cooking Safe',
    sweetMonk: { text: 'Up to 200°C+', status: 'yes' },
    stevia: { text: 'Bitter on High Heat', status: 'warn' },
    jaggery: { text: 'Yes', status: 'yes' },
    sugar: { text: 'Yes', status: 'yes' },
  },
  {
    feature: 'Keto & Weight Loss',
    sweetMonk: { text: 'Yes', status: 'yes' },
    stevia: { text: 'Yes', status: 'yes' },
    jaggery: { text: 'No', status: 'no' },
    sugar: { text: 'No', status: 'no' },
  },
  {
    feature: 'FSSAI Approved',
    sweetMonk: { text: 'Yes', status: 'yes' },
    stevia: { text: 'Yes', status: 'yes' },
    jaggery: { text: 'Yes', status: 'yes' },
    sugar: { text: 'Yes', status: 'yes' },
  },
];

const COMPETITOR_LABELS: Record<CompetitorKey, string> = {
  stevia: 'Stevia',
  jaggery: 'Jaggery (Gud)',
  sugar: 'White Sugar',
};

function CellBadge({ text, status, highlight = false }: { text: string; status: CellStatus; highlight?: boolean }) {
  return (
    <span className={`inline-flex items-center justify-center gap-1.5 ${highlight ? 'font-bold text-primary' : ''}`}>
      {status === 'yes' && (
        <span className="inline-flex items-center justify-center w-4 h-4 rounded bg-emerald-500 text-white shrink-0">
          <Check className="w-3 h-3 stroke-[3]" />
        </span>
      )}
      {status === 'no' && (
        <X className="w-4 h-4 text-rose-500 stroke-[2.75] shrink-0" />
      )}
      {status === 'warn' && (
        <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
      )}
      <span>{text}</span>
    </span>
  );
}

interface SweetenerComparisonChartProps {
  variant?: 'default' | 'compact';
}

export function SweetenerComparisonChart({ variant = 'default' }: SweetenerComparisonChartProps) {
  const [selectedCompetitor, setSelectedCompetitor] = useState<CompetitorKey>('stevia');
  const isCompact = variant === 'compact';

  return (
    <section
      aria-label="Sweetener Comparison Chart"
      className={isCompact ? 'w-full' : 'mt-10 mb-4 max-w-5xl mx-auto'}
    >
      {/* Compact What is Monk Fruit Intro + Read More */}
      <div className={`${isCompact ? 'mb-2.5 p-2.5' : 'mb-5 p-4'} rounded-xl border border-border bg-[#f3f7ef]/80`}>
        <div className="flex items-center gap-1.5 mb-1">
          <Leaf className="w-3.5 h-3.5 text-primary shrink-0" />
          <h3 className={`${isCompact ? 'text-xs sm:text-sm' : 'text-sm sm:text-base'} font-heading font-extrabold text-primary`}>
            What is Monk Fruit?
          </h3>
        </div>
        <p className={`${isCompact ? 'text-[11px] sm:text-xs leading-snug' : 'text-xs sm:text-[13px] leading-relaxed'} text-text-main`}>
          Monk Fruit (<em>Luo Han Guo</em>) is a natural green fruit rich in antioxidants called mogrosides, delivering clean sweetness like real sugar with zero calories and zero blood sugar spikes. Unlike Stevia or artificial sweeteners, Kosmico Sweet Monk has no bitter aftertaste and is 100% erythritol-free.{' '}
          <Link
            to="/what-is-monk-fruit"
            className="inline-flex items-center gap-1 font-bold text-primary hover:text-primary/80 underline underline-offset-2 transition-colors"
          >
            <span>Read More</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </p>
      </div>

      {/* Compact Heading */}
      <div className={`flex flex-col sm:flex-row sm:items-end justify-between gap-2 ${isCompact ? 'mb-2' : 'mb-3'}`}>
        <div>
          <h2 className={`${isCompact ? 'text-base sm:text-lg' : 'text-lg sm:text-xl'} font-heading font-extrabold text-primary`}>
            Why Sweet Monk? Compare &amp; Decide
          </h2>
          <p className="text-xs text-text-muted">
            1 Drop = 1 Teaspoon Sugar • 200+ Cups (~₹2.50/cup) • Zero Calories
          </p>
        </div>
      </div>

      {/* Desktop Compact Table (matching dark green header + subtle sage column style) */}
      <div className="hidden md:block rounded-xl border border-border overflow-hidden bg-white shadow-xs">
        <table className={`w-full border-collapse ${isCompact ? 'text-[11px] leading-tight' : 'text-xs sm:text-[13px]'}`}>
          <thead>
            <tr className="bg-[#2f5d28] text-white">
              <th className={`${isCompact ? 'py-1.5 px-2.5' : 'py-2.5 px-4'} text-left font-bold w-[22%]`}>Feature</th>
              <th className={`${isCompact ? 'py-1.5 px-2' : 'py-2.5 px-3'} text-center font-extrabold w-[22%] bg-[#264d20]`}>
                Sweet Monk (Kosmico)
              </th>
              <th className={`${isCompact ? 'py-1.5 px-2' : 'py-2.5 px-3'} text-center font-bold w-[18%]`}>Stevia</th>
              <th className={`${isCompact ? 'py-1.5 px-2' : 'py-2.5 px-3'} text-center font-bold w-[19%]`}>Jaggery (Gud)</th>
              <th className={`${isCompact ? 'py-1.5 px-2' : 'py-2.5 px-3'} text-center font-bold w-[19%]`}>White Sugar</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {COMPARISON_ROWS.map((row, idx) => (
              <tr key={row.feature} className={idx % 2 === 1 ? 'bg-neutral-50/60' : 'bg-white'}>
                <td className={`${isCompact ? 'py-1.5 px-2.5' : 'py-2.5 px-4'} font-semibold text-text-main`}>{row.feature}</td>
                <td className={`${isCompact ? 'py-1.5 px-2' : 'py-2.5 px-3'} text-center bg-[#f3f7ef] border-x border-border/60`}>
                  <CellBadge text={row.sweetMonk.text} status={row.sweetMonk.status} highlight />
                </td>
                <td className={`${isCompact ? 'py-1.5 px-2' : 'py-2.5 px-3'} text-center text-text-muted`}>
                  <CellBadge text={row.stevia.text} status={row.stevia.status} />
                </td>
                <td className={`${isCompact ? 'py-1.5 px-2' : 'py-2.5 px-3'} text-center text-text-muted`}>
                  <CellBadge text={row.jaggery.text} status={row.jaggery.status} />
                </td>
                <td className={`${isCompact ? 'py-1.5 px-2' : 'py-2.5 px-3'} text-center text-text-muted`}>
                  <CellBadge text={row.sugar.text} status={row.sugar.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Compact 2-Column Switcher */}
      <div className="md:hidden">
        <div className="flex items-center gap-1 p-1 rounded-lg bg-surface-secondary border border-border mb-2.5">
          {(['stevia', 'jaggery', 'sugar'] as CompetitorKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setSelectedCompetitor(key)}
              className={`flex-1 py-1.5 px-2 rounded-md text-[11px] font-bold transition-all cursor-pointer ${selectedCompetitor === key
                ? 'bg-[#2f5d28] text-white shadow-xs'
                : 'text-text-muted hover:text-text-main'
                }`}
            >
              vs {COMPETITOR_LABELS[key]}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-border overflow-hidden bg-white shadow-xs">
          <table className="w-full border-collapse text-xs">
            <thead>
              <tr className="bg-[#2f5d28] text-white">
                <th className="py-2 px-3 text-left font-bold w-[34%]">Feature</th>
                <th className="py-2 px-2.5 text-center font-extrabold w-[33%] bg-[#264d20]">Sweet Monk</th>
                <th className="py-2 px-2.5 text-center font-bold w-[33%]">
                  {COMPETITOR_LABELS[selectedCompetitor]}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {COMPARISON_ROWS.map((row, idx) => {
                const competitor = row[selectedCompetitor];
                return (
                  <tr key={row.feature} className={idx % 2 === 1 ? 'bg-neutral-50/60' : 'bg-white'}>
                    <td className="py-2 px-3 font-semibold text-text-main">{row.feature}</td>
                    <td className="py-2 px-2 text-center bg-[#f3f7ef] border-x border-border/60">
                      <CellBadge text={row.sweetMonk.text} status={row.sweetMonk.status} highlight />
                    </td>
                    <td className="py-2 px-2 text-center text-text-muted">
                      <CellBadge text={competitor.text} status={competitor.status} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Slim Compact Footer Strip */}
      <div className="mt-2.5 px-4 py-2 rounded-xl border border-border bg-[#f3f7ef] flex flex-col sm:flex-row items-center justify-between gap-2">
        <p className="text-xs font-semibold text-text-main text-center sm:text-left">
          <span className="font-extrabold text-primary">Switch to Sweet Monk</span> — Cash on Delivery • 100% Erythritol-Free
        </p>
        <Link
          to="/comparisons"
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-primary hover:bg-primary/90 text-white font-bold text-[11px] transition-colors shrink-0 shadow-xs"
        >
          <span>View All 12 Comparisons</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </section>
  );
}
