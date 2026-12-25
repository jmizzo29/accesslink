import type { ListingCoordinates } from '../../lib/listings/types';

type PropertyMapProps = {
  name: string;
  address?: string;
  coordinates?: ListingCoordinates;
};

function hasValidCoords(coords?: ListingCoordinates): coords is ListingCoordinates {
  return Boolean(
    coords &&
      coords.lat !== 0 &&
      coords.lng !== 0 &&
      Number.isFinite(coords.lat) &&
      Number.isFinite(coords.lng),
  );
}

export function PropertyMap({ name, address, coordinates }: PropertyMapProps) {
  const query = encodeURIComponent(address || name);
  const googleUrl = hasValidCoords(coordinates)
    ? `https://www.google.com/maps/dir/?api=1&destination=${coordinates.lat},${coordinates.lng}`
    : `https://www.google.com/maps/dir/?api=1&destination=${query}`;
  const mapsSearch = hasValidCoords(coordinates)
    ? `https://www.google.com/maps/search/?api=1&query=${coordinates.lat},${coordinates.lng}`
    : `https://www.google.com/maps/search/?api=1&query=${query}`;

  if (!hasValidCoords(coordinates)) {
    return (
      <section aria-labelledby="map-heading" className="rounded-3xl border border-[var(--sand)] bg-[var(--paper)] p-6 sm:p-8">
        <h2 id="map-heading" className="font-display text-[24px] font-semibold tracking-tight">
          Address & directions
        </h2>
        <p className="mt-3 text-[16px] text-[var(--muted)]">{address || name}</p>
        <a
          href={googleUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex min-h-[48px] items-center rounded-full bg-[var(--teal)] px-6 text-[15px] font-semibold text-white hover:bg-[var(--teal-deep)]"
        >
          Get directions
        </a>
      </section>
    );
  }

  const { lat, lng } = coordinates;
  const delta = 0.02;
  const bbox = [lng - delta, lat - delta, lng + delta, lat + delta].join(',');
  const embedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lng}`;

  return (
    <section aria-labelledby="map-heading">
      <h2 id="map-heading" className="font-display text-[24px] font-semibold tracking-tight">
        Address & directions
      </h2>
      <p className="mt-2 text-[16px] text-[var(--muted)]">{address || name}</p>

      <div className="mt-6 overflow-hidden rounded-3xl border border-[var(--sand)]">
        <iframe
          title={`Map of ${name}`}
          src={embedUrl}
          className="h-[280px] w-full border-0 sm:h-[380px]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      <div className="mt-4 flex flex-wrap gap-3">
        <a
          href={googleUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[48px] items-center rounded-full bg-[var(--teal)] px-6 text-[15px] font-semibold text-white hover:bg-[var(--teal-deep)]"
        >
          Get directions
        </a>
        <a
          href={mapsSearch}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[48px] items-center rounded-full border border-[var(--sand)] bg-[var(--paper)] px-6 text-[15px] font-semibold text-[var(--ink)]"
        >
          Open in Maps
        </a>
      </div>
    </section>
  );
}
