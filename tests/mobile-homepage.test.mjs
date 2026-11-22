import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';

const { loadCatalog } = createRequire(import.meta.url)('../lib/destination-catalog.cjs');
const read = filename => fs.readFileSync('dist/' + filename, 'utf8');

test('the homepage starts with a single catalog and defers practical and lodging data', () => {
 const homepage = read('index.html');
 const scripts = [...homepage.matchAll(/<script\b[^>]*src="([^"]+)"/g)].map(match => match[1]);
 assert(scripts.includes('homepage-catalog.js?rev=mobile1'));
 assert(!scripts.some(file => /homepage-(stays|practical)|lodging-directory|editorial-enrichment/.test(file)));
 assert(!homepage.includes('vendor/leaflet.css'));
 assert(homepage.includes('boracay-shoreline-640.webp 640w'));
 const worker = read('sw.js');
 const shell = JSON.parse(worker.match(/const SHELL_URLS=(\[[^\n]+\]);/)[1]);
 assert(!shell.some(file => /homepage-(stays|practical)/.test(file)));
 assert(worker.includes('await shell.add(resource)'));
});

test('the smaller catalog preserves destination search, approved photos and offline trip fields', () => {
 const original = JSON.parse(JSON.stringify(loadCatalog()));
 const runtime = vm.createContext({});
 vm.runInContext(read('homepage-catalog.js'), runtime);
 const catalog = JSON.parse(vm.runInContext('JSON.stringify({places:DESTINATIONS,photos:DESTINATION_PHOTOS,geo:DESTINATION_GEO})', runtime));
 assert.deepEqual(catalog.places.map(place => place.id), original.places.map(place => place.id));
 for (const [index, place] of original.places.entries()) {
  const entry = catalog.places[index];
  for (const key of ['description', 'access', 'tip', 'highlights', 'provinces', 'municipality']) {
   assert.deepEqual(entry[key], place[key], place.id + ' ' + key);
  }
  assert.equal(catalog.photos[place.id]?.src, original.photos[place.id]?.src, place.id);
  assert.equal(entry.editorial?.publishWithoutPhoto, place.editorial?.publishWithoutPhoto);
  if (Number.isFinite(original.geo[place.id]?.lat)) assert.equal(catalog.geo[place.id].lat, original.geo[place.id].lat);
 }
 assert.deepEqual(JSON.parse(read('homepage-practical.json')), JSON.parse(JSON.stringify(original.practical)));
});
