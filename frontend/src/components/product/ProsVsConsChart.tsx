import { Check, X, Scale } from 'lucide-react';

export interface ProsConsList {
  pros: string[];
  cons?: string[];
}

interface ProsVsConsChartProps {
  title?: string;
  subtitle?: string;
  leftTitle?: string;
  rightTitle: string;
  left: ProsConsList;
  right: ProsConsList;
}

function ProsConsColumn({
  heading,
  data,
  highlighted = false,
}: {
  heading: string;
  data: ProsConsList;
  highlighted?: boolean;
}) {
  return (
    <div
      className={`rounded-xl border p-5 ${
        highlighted
          ? 'bg-[#f3f7ef]/80 border-emerald-200/90'
          : 'bg-white border-border'
      }`}
    >
      <h3
        className={`text-base font-heading font-extrabold mb-4 pb-2.5 border-b ${
          highlighted
            ? 'text-[#264d20] border-emerald-200/80'
            : 'text-text-main border-border'
        }`}
      >
        {heading}
      </h3>

      <div className="space-y-4">
        <div>
          <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100/70 px-2.5 py-0.5 rounded-md mb-2.5">
            Pros
          </span>
          <ul className="space-y-2">
            {data.pros.map((pro) => (
              <li key={pro} className="flex items-start gap-2 text-xs sm:text-sm text-text-main">
                <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{pro}</span>
              </li>
            ))}
          </ul>
        </div>

        {data.cons && data.cons.length > 0 && (
          <div>
            <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-rose-700 bg-rose-100/70 px-2.5 py-0.5 rounded-md mb-2.5">
              Cons
            </span>
            <ul className="space-y-2">
              {data.cons.map((con) => (
                <li key={con} className="flex items-start gap-2 text-xs sm:text-sm text-text-muted">
                  <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <span>{con}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export function ProsVsConsChart({
  title,
  subtitle,
  leftTitle = 'Sweet Monk (Monk Fruit)',
  rightTitle,
  left,
  right,
}: ProsVsConsChartProps) {
  return (
    <section
      aria-label="Pros vs Cons Comparison"
      className="bg-white rounded-2xl border border-border p-5 sm:p-6 shadow-xs"
    >
      <div className="flex items-start gap-2.5 mb-5">
        <div className="w-9 h-9 rounded-lg bg-[#edf5eb] border border-emerald-200 flex items-center justify-center shrink-0">
          <Scale className="w-4 h-4 text-[#2f5d28]" />
        </div>
        <div>
          <h2 className="text-lg sm:text-xl font-heading font-extrabold text-primary">
            {title || `Pros vs Cons: ${leftTitle} vs ${rightTitle}`}
          </h2>
          {subtitle && (
            <p className="text-xs sm:text-sm text-text-muted mt-0.5">{subtitle}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        <ProsConsColumn heading={leftTitle} data={left} highlighted />
        <ProsConsColumn heading={rightTitle} data={right} />
      </div>
    </section>
  );
}
