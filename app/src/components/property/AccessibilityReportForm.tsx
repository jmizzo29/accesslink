import { Link } from 'react-router-dom';
import type { Listing } from '../../lib/listings/types';

type AccessibilityReportFormProps = {
  listing?: Listing | null;
  onSuccess?: () => void;
};

export function AccessibilityReportForm({ listing }: AccessibilityReportFormProps) {
  const contributeTo = listing
    ? `/contribute?place=${encodeURIComponent(listing.name)}&location=${encodeURIComponent(listing.location)}&category=${listing.category}`
    : '/contribute';

  return (
    <section
      id="report"
      aria-labelledby="report-heading"
      className="rounded-3xl border border-[var(--sand)] bg-[var(--paper)] p-6 sm:p-8"
    >
      <h2 id="report-heading" className="font-display text-[28px] font-semibold tracking-tight">
        Add or update verification
      </h2>
      <p className="mt-2 max-w-2xl text-[17px] leading-relaxed text-[var(--muted)]">
        If you used this place, tell the next traveler what you actually found. Reports are labeled
        Community until features are verified.
      </p>
      <Link
        to={contributeTo}
        className="mt-6 inline-flex min-h-[52px] items-center justify-center rounded-full bg-[var(--teal)] px-7 text-[16px] font-semibold text-white hover:bg-[var(--teal-deep)]"
      >
        Add or update verification
      </Link>
    </section>
  );
}
