import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, HeartHandshake, MapPin } from 'lucide-react';
import { AppNav } from '../components/AppNav';
import { HeroSearch } from '../components/HeroSearch';
import { SiteFooter } from '../components/SiteFooter';
import { ListingCard } from '../components/search/ListingCard';
import { HERO_PHOTO } from '../lib/listings/photos';
import { getSeedListings, getSeedStats } from '../lib/listings/seed';
import { getBundledCommunityListings } from '../lib/listings/communityCatalog';
import { PRODUCT_NAME, PRODUCT_TAGLINE } from '../lib/constants';
import type { AccessibilityFilterKey, ListingCategory } from '../lib/listings/types';

const FEATURED_IDS = ['prop-001', 'prop-004', 'prop-010', 'prop-002', 'prop-013', 'prop-016'];

export function LandingPage() {
  const navigate = useNavigate();
  const [city, setCity] = useState('');
  const [category, setCategory] = useState<ListingCategory | ''>('');
  const [features, setFeatures] = useState<Partial<Record<AccessibilityFilterKey, boolean>>>({});
  const catalog = [...getSeedListings(), ...getBundledCommunityListings()];
  const featured = FEATURED_IDS.map((id) => catalog.find((listing) => listing.id === id)).filter(Boolean);
  const stats = getSeedStats();

  function toggleFeature(key: AccessibilityFilterKey) {
    setFeatures((prev) => {
      const next = { ...prev };
      if (next[key]) delete next[key];
      else next[key] = true;
      return next;
    });
  }

  function handleHeroSearch(event: FormEvent) {
    event.preventDefault();
    const params = new URLSearchParams();
    params.set('location', city.trim() || 'New York, NY');
    if (category) params.set('category', category);
    Object.entries(features).forEach(([key, on]) => {
      if (on) params.set(key, '1');
    });
    navigate(`/search?${params.toString()}`);
  }

  return (
    <div className="min-h-screen w-full bg-[var(--cream)] text-[var(--ink)]">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <section className="relative min-h-[min(92vh,920px)] w-full overflow-hidden" aria-labelledby="hero-heading">
        <img
          src={HERO_PHOTO}
          alt="Hotel entrance with a wheelchair ramp at the doors"
          className="absolute inset-0 h-full w-full object-cover object-[55%_40%]"
          width={1600}
          height={900}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/82 via-black/55 to-black/30" aria-hidden />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/35" aria-hidden />
        <AppNav variant="hero" />

        <div className="relative z-10 mx-auto flex min-h-[min(92vh,920px)] w-full max-w-[1180px] flex-col justify-end px-4 pb-12 pt-24 sm:px-8 sm:pb-20">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-white">
              Community-verified accessible travel
            </p>
            <h1
              id="hero-heading"
              className="font-display mt-3 text-[clamp(2.4rem,8vw,4.8rem)] font-semibold leading-[0.98] tracking-tight text-white"
            >
              {PRODUCT_NAME}
            </h1>
            <p className="mt-5 max-w-xl text-[clamp(1.2rem,2.4vw,1.65rem)] font-semibold leading-snug text-white">
              {PRODUCT_TAGLINE}
            </p>
            <p className="mt-3 max-w-lg text-[17px] leading-relaxed text-white sm:text-[18px]">
              Hotels, Airbnb stays, airports, and wheelchair vans — filtered by the features
              travelers actually used, not a marketing “accessible” tag.
            </p>
            <HeroSearch
              city={city}
              onCityChange={setCity}
              category={category}
              onCategoryChange={setCategory}
              features={features}
              onToggleFeature={toggleFeature}
              onSubmit={handleHeroSearch}
            />
            <p className="mt-4 text-[14px] font-medium text-white">
              {stats.total} places · {stats.cities} cities · no account required
            </p>
          </div>
        </div>
      </section>

      <main id="main-content" className="w-full">
        <section
          className="border-b border-[var(--sand)] bg-[var(--paper)]"
          aria-labelledby="how-heading"
        >
          <div className="mx-auto max-w-[1180px] px-4 py-12 sm:px-8 sm:py-16">
            <h2 id="how-heading" className="font-display text-[28px] font-semibold tracking-tight sm:text-[34px]">
              Built for dignity and real trips
            </h2>
            <p className="mt-3 max-w-2xl text-[17px] leading-relaxed text-[var(--muted)]">
              Access4All is a community catalog. People check the features that matter on site, then
              the next traveler can search those same details — labeled honestly.
            </p>
            <ol className="mt-8 grid list-none gap-4 p-0 sm:grid-cols-3">
              {[
                {
                  icon: MapPin,
                  title: 'Search the features that matter',
                  body: 'Roll-in showers, step-free entry, wide doorways, vans — not a generic accessible badge.',
                },
                {
                  icon: CheckCircle2,
                  title: 'Travelers confirm what they found',
                  body: 'Reports stay Community until features are verified. Verified listings name who checked and when.',
                },
                {
                  icon: HeartHandshake,
                  title: 'Share what you trust',
                  body: 'Add a hotel, stay, airport, or wheelchair van so someone else is not guessing at the curb.',
                },
              ].map((step) => (
                <li
                  key={step.title}
                  className="rounded-3xl border border-[var(--sand)] bg-[var(--cream)] p-5 sm:p-6"
                >
                  <step.icon className="h-6 w-6 text-[var(--teal)]" aria-hidden />
                  <h3 className="mt-4 font-display text-[20px] font-semibold tracking-tight">{step.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[var(--muted)]">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mx-auto max-w-[1180px] px-4 py-14 sm:px-8 sm:py-20" aria-labelledby="featured-heading">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 id="featured-heading" className="font-display text-[32px] font-semibold tracking-tight sm:text-[40px]">
                Featured verified places
              </h2>
              <p className="mt-3 max-w-xl text-[18px] text-[var(--muted)]">
                Real stays, airports, and wheelchair vans — with who verified them and which
                features they confirmed.
              </p>
            </div>
            <Link
              to="/search"
              className="inline-flex min-h-[44px] items-center font-semibold text-[var(--teal)] hover:underline"
            >
              Browse the catalog
            </Link>
          </div>
          <ul className="mt-10 grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((listing) =>
              listing ? (
                <li key={listing.id}>
                  <ListingCard listing={listing} variant="cover" />
                </li>
              ) : null,
            )}
          </ul>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
