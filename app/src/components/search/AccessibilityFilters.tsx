import type { AccessibilityFilterKey } from '../../lib/listings/types';
import { ACCESSIBILITY_FILTERS } from '../../lib/listings/filters';

type AccessibilityFiltersProps = {
  selected: Partial<Record<AccessibilityFilterKey, boolean>>;
  onChange: (key: AccessibilityFilterKey, checked: boolean) => void;
  onClear: () => void;
};

export function AccessibilityFilters({ selected, onChange, onClear }: AccessibilityFiltersProps) {
  const activeCount = Object.values(selected).filter(Boolean).length;

  return (
    <fieldset className="mt-6 border-t border-[var(--sand)] pt-6">
      <legend className="flex w-full flex-wrap items-center justify-between gap-3">
        <span className="text-[15px] font-semibold">Accessibility</span>
        {activeCount > 0 && (
          <button
            type="button"
            onClick={onClear}
            className="min-h-[44px] text-[14px] font-semibold text-[var(--teal)] underline decoration-[var(--teal)]/30 underline-offset-2 hover:decoration-[var(--teal)]"
          >
            Clear {activeCount} filter{activeCount === 1 ? '' : 's'}
          </button>
        )}
      </legend>
      <p className="mt-1 text-[14px] text-[var(--muted)]">
        Show only listings that include every feature you select.
      </p>

      <ul className="mt-4 flex list-none flex-wrap gap-2 p-0">
        {ACCESSIBILITY_FILTERS.map(({ key, label, description }) => {
          const checked = Boolean(selected[key]);
          const inputId = `filter-${key}`;
          return (
            <li key={key}>
              <label
                htmlFor={inputId}
                title={description}
                className={[
                  'inline-flex min-h-[44px] cursor-pointer items-center rounded-full border px-4 text-[14px] font-semibold',
                  checked
                    ? 'border-[var(--teal)] bg-[var(--teal-soft)] text-[var(--teal)]'
                    : 'border-[var(--sand)] bg-[var(--cream)] text-[var(--ink)]',
                ].join(' ')}
              >
                <input
                  id={inputId}
                  type="checkbox"
                  checked={checked}
                  onChange={(e) => onChange(key, e.target.checked)}
                  className="sr-only"
                />
                {label}
              </label>
            </li>
          );
        })}
      </ul>
    </fieldset>
  );
}
