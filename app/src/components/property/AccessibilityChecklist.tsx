import { Check } from 'lucide-react';
import type { AccessibilityFeatures } from '../../lib/listings/types';
import { ACCESSIBILITY_FILTERS } from '../../lib/listings/filters';

type AccessibilityChecklistProps = {
  features: AccessibilityFeatures;
};

export function AccessibilityChecklist({ features }: AccessibilityChecklistProps) {
  const available = ACCESSIBILITY_FILTERS.filter((f) => features[f.key]).length;
  const total = ACCESSIBILITY_FILTERS.length;

  return (
    <section aria-labelledby="accessibility-checklist-heading">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2
            id="accessibility-checklist-heading"
            className="font-display text-[28px] font-semibold tracking-tight sm:text-[32px]"
          >
            Verified accessibility checklist
          </h2>
          <p className="mt-2 text-[17px] text-[var(--muted)]">
            Confirmed features vs not yet reported. Always confirm with the place before you book.
          </p>
        </div>
        <p className="rounded-full bg-[var(--teal-soft)] px-4 py-2 text-[14px] font-semibold text-[var(--teal)]">
          {available} of {total} confirmed
        </p>
      </div>

      <ul className="mt-8 grid list-none gap-3 p-0 sm:grid-cols-2">
        {ACCESSIBILITY_FILTERS.map(({ key, label, description }) => {
          const has = features[key];
          return (
            <li
              key={key}
              className={[
                'flex items-start gap-3 rounded-2xl border px-4 py-4',
                has ? 'border-[var(--teal)]/25 bg-[var(--teal-soft)]' : 'border-[var(--sand)] bg-[var(--paper)]',
              ].join(' ')}
            >
              <span
                className={[
                  'mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-bold',
                  has ? 'bg-[var(--teal)] text-white' : 'bg-[var(--sand)] text-[var(--ink)]',
                ].join(' ')}
                aria-hidden
              >
                {has ? <Check className="h-3.5 w-3.5" /> : '—'}
              </span>
              <span>
                <span className="block text-[15px] font-semibold">{label}</span>
                <span className="mt-1 block text-[13px] leading-snug text-[var(--muted)]">{description}</span>
                <span className={has ? 'mt-1 block text-[13px] font-semibold text-[var(--teal)]' : 'mt-1 block text-[13px] font-medium text-[var(--muted)]'}>
                  {has ? 'Confirmed' : 'Not yet reported'}
                </span>
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
