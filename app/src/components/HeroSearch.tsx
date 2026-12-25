import { FormEvent } from 'react';
import { MapPin, Search } from 'lucide-react';
import type { AccessibilityFilterKey, ListingCategory } from '../lib/listings/types';
import { ACCESSIBILITY_FILTERS, LISTING_CATEGORIES } from '../lib/listings/filters';

const HERO_CHIPS: AccessibilityFilterKey[] = ['rollInShower', 'wheelchairRamp', 'wideDoorways'];

type HeroSearchProps = {
  city: string;
  onCityChange: (value: string) => void;
  category: ListingCategory | '';
  onCategoryChange: (value: ListingCategory | '') => void;
  features: Partial<Record<AccessibilityFilterKey, boolean>>;
  onToggleFeature: (key: AccessibilityFilterKey) => void;
  onSubmit: (event: FormEvent) => void;
};

export function HeroSearch({
  city,
  onCityChange,
  category,
  onCategoryChange,
  features,
  onToggleFeature,
  onSubmit,
}: HeroSearchProps) {
  const chipMeta = ACCESSIBILITY_FILTERS.filter((f) => HERO_CHIPS.includes(f.key));

  return (
    <form
      onSubmit={onSubmit}
      className="mt-7 rounded-3xl bg-white p-3 shadow-2xl sm:p-4"
      aria-label="Search accessible places"
    >
      <div className="sm:flex sm:items-center sm:gap-3">
        <label className="sr-only" htmlFor="hero-city">
          Destination
        </label>
        <div className="relative flex-1">
          <MapPin
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]"
            aria-hidden
          />
          <input
            id="hero-city"
            type="search"
            autoComplete="address-level2"
            placeholder="Where are you going? New York, Miami…"
            value={city}
            onChange={(event) => onCityChange(event.target.value)}
            className="w-full rounded-2xl border-0 bg-[var(--cream)] py-3.5 pl-11 pr-4 text-[17px] text-[var(--ink)] placeholder:text-[var(--muted)] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[var(--teal)]"
          />
        </div>
        <button
          type="submit"
          className="mt-2 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[var(--teal)] px-7 text-[17px] font-semibold text-white hover:bg-[var(--teal-deep)] sm:mt-0 sm:w-auto"
        >
          <Search className="h-4 w-4" aria-hidden />
          Search
        </button>
      </div>

      <fieldset className="mt-3">
        <legend className="sr-only">Place type</legend>
        <div className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {LISTING_CATEGORIES.map((c) => {
            const selected = category === c.value;
            return (
              <label
                key={c.value || 'all'}
                className={[
                  'inline-flex min-h-[44px] shrink-0 cursor-pointer items-center rounded-full border px-3.5 text-[14px] font-semibold',
                  selected
                    ? 'border-[var(--teal)] bg-[var(--teal)] text-white'
                    : 'border-[var(--sand)] bg-[var(--cream)] text-[var(--ink)]',
                ].join(' ')}
              >
                <input
                  type="radio"
                  name="hero-category"
                  value={c.value}
                  checked={selected}
                  onChange={() => onCategoryChange(c.value as ListingCategory | '')}
                  className="sr-only"
                />
                {c.label}
              </label>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="mt-2">
        <legend className="sr-only">Quick accessibility filters</legend>
        <div className="flex flex-wrap gap-2">
          {chipMeta.map((f) => {
            const on = Boolean(features[f.key]);
            return (
              <button
                key={f.key}
                type="button"
                aria-pressed={on}
                onClick={() => onToggleFeature(f.key)}
                className={[
                  'inline-flex min-h-[44px] items-center rounded-full border px-3.5 text-[13px] font-semibold',
                  on
                    ? 'border-[var(--teal)] bg-[var(--teal-soft)] text-[var(--teal)]'
                    : 'border-[var(--sand)] bg-white text-[var(--ink)]',
                ].join(' ')}
              >
                {f.key === 'wheelchairRamp' ? 'Step-free entry' : f.label}
              </button>
            );
          })}
        </div>
      </fieldset>
    </form>
  );
}
