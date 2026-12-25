# Access4All

**Verified accessible places, by the community.**

I stopped trusting “accessible” labels. Now I verify the features that matter.

Access4All is a community catalog of accessibility-verified hotels, Airbnb stays, airports, and wheelchair vans. Travelers filter by eight real features, rank results against plain-English needs, and share stay reports for the next traveler. No account required.

Live: https://access4all.vercel.app

## What you get

- Home: photo hero with search, type tabs, and accessibility chips
- Search: instant seeded + shared catalog results, filter pills, Match my needs
- Stay pages: photos, verified checklist, traveler notes, directions
- Contribute: add a hotel, stay, airport, or wheelchair van — including a Verified listing option

The **16 verified stays** ship in the repo. New Contribute listings append to a shared Neon catalog so another device sees them after refresh. If that write does not succeed, Contribute fails instead of pretending the listing is public.

## Routes

| Path | Job |
| --- | --- |
| `/` | Home — hero search, how verification works, featured places |
| `/search` | Location, type, 8 feature filters, Match my needs |
| `/property/:id` | Place page — photos, checklist, notes, map |
| `/contribute` | Write a stay report |
| `/costs` | How we work (public transparency) |

## Optional integrations

These stay optional. The happy path never depends on them.

| Variable | Used for |
| --- | --- |
| `DATABASE_URL` / `POSTGRES_URL` | Shared Contribute catalog (Neon) |
| `BLOB_READ_WRITE_TOKEN` | Shared catalog if Neon is absent |
| `ACCESSIBILITY_CLOUD_TOKEN` | Wheelmap / OpenStreetMap enrichment |
| `VITE_MAPBOX_ACCESS_TOKEN` | Richer maps |

## License

MIT
