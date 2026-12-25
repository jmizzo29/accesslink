import { useState, type FormEvent } from 'react';
import { parseNeedsLocally } from '../../lib/match/parseNeeds';
import { ACCESSIBILITY_FILTERS } from '../../lib/listings/filters';

type NeedsMatcherProps = {
  value: string;
  onChange: (value: string) => void;
  onMatch: () => void;
  matching: boolean;
  parsedFeatures: string[];
};

export function NeedsMatcher({
  value,
  onChange,
  onMatch,
  matching,
  parsedFeatures,
}: NeedsMatcherProps) {
  const [showHint, setShowHint] = useState(false);
  const localParsed = parseNeedsLocally(value);

  const featureLabels = Object.fromEntries(ACCESSIBILITY_FILTERS.map((f) => [f.key, f.label])) as Record<
    string,
    string
  >;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    onMatch();
  }

  return (
    <section
      className="mt-8 rounded-3xl border border-[var(--sand)] bg-[var(--paper)] p-6 sm:p-8"
      aria-labelledby="needs-heading"
    >
      <h2 id="needs-heading" className="font-display text-[24px] font-semibold tracking-tight">
        Match my needs
      </h2>
      <p className="mt-2 text-[16px] leading-relaxed text-[var(--muted)]">
        Describe the trip in plain English. We rank places by the features you named — not a
        marketing tag.
      </p>

      <form onSubmit={handleSubmit} className="mt-6">
        <label htmlFor="needs-input" className="sr-only">
          Describe your accessibility needs
        </label>
        <textarea
          id="needs-input"
          rows={3}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setShowHint(true)}
          placeholder="e.g. I need zero-step entry, a roll-in shower, and wide doorways for a power wheelchair"
          className="w-full resize-y rounded-2xl border border-[var(--sand)] bg-[var(--cream)] px-4 py-3.5 text-[17px] text-[var(--ink)] placeholder:text-[var(--faint)] focus:border-[var(--teal)] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[var(--teal)]/25"
        />
        {showHint && !value && (
          <p className="mt-2 text-[14px] text-[var(--muted)]">
            Try: roll-in shower, elevator, step-free entrance, 32-inch doorways
          </p>
        )}
        {(parsedFeatures.length > 0 || localParsed.parsed) && (
          <p className="mt-3 text-[14px] font-medium text-[var(--teal)]">
            Detected:{' '}
            {(parsedFeatures.length ? parsedFeatures : localParsed.featureList)
              .map((k) => featureLabels[k] ?? k)
              .join(' · ')}
          </p>
        )}
        <button
          type="submit"
          disabled={matching || value.trim().length < 8}
          className="mt-4 inline-flex min-h-[48px] items-center rounded-full bg-[var(--teal)] px-6 text-[16px] font-semibold text-white hover:bg-[var(--teal-deep)] disabled:opacity-50"
        >
          {matching ? 'Ranking…' : 'Rank results for me'}
        </button>
      </form>
    </section>
  );
}
