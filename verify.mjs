import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const seed = JSON.parse(readFileSync(join(root, 'api/data/seed-listings.json'), 'utf8'));
const listings = Array.isArray(seed.listings) ? seed.listings : seed;
if (!Array.isArray(listings) || listings.length < 8) {
  throw new Error('Seed catalog is missing verified listings.');
}
const names = listings.map((row) => row.name).join(' ');
if (/monad|hackathon|restarto|forgeos/i.test(names)) {
  throw new Error('Seed catalog contains leftover demo branding.');
}
console.log(`Access4All seed catalog OK — ${listings.length} listings`);
