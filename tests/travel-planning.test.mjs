import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import test from 'node:test';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { loadCatalog } = require('../lib/destination-catalog.cjs');
const { loadPlanningGuides } = require('../lib/travel-planning.cjs');
const { places, geo } = loadCatalog();
const guides = loadPlanningGuides(new Map(places.map(place => [place.id, place])));
const read = route => readFileSync(join('dist', route), 'utf8');
const routeFor = guide => '/travel-guides/' + guide.slug + '.html';
const origin = 'https://lakbay.online';

test('100 distinct planning guides are discoverable from the hub and listed once in the sitemap', () => {
 const hub = read('travel-guides.html');
 const sitemap = read('sitemap.xml');
 assert.equal(guides.length, 100);
 for (const field of ['slug', 'title', 'description', 'advice']) {
  assert.equal(new Set(guides.map(guide => guide[field])).size, guides.length, field);
 }
 for (const guide of guides) {
  const route = routeFor(guide);
  assert.ok(hub.includes('href="' + route + '"'), route);
  assert.equal(sitemap.split('<loc>' + origin + route + '</loc>').length, 2, route);
 }
 for (const slug of ['aklan-beyond-boracay', 'nueva-valencia-guimaras-day-trip', 'bohol-geopark-itinerary']) {
  assert.ok(hub.includes('href="/travel-guides/' + slug + '.html"'));
 }
 assert.ok(read('destinations/index.html').includes('href="/travel-guides.html"'));
});

test('planning guides render original advice, sources, breadcrumbs and functional destination links', () => {
 for (const guide of guides) {
  const route = routeFor(guide);
  const html = read(route);
  assert.equal((html.match(/<h1\b/g) || []).length, 1, route);
  assert.ok(html.includes('rel="canonical" href="' + origin + route + '"'), route);
  assert.match(html, /<h2>How to plan your visit<\/h2>/);
  assert.match(html, /<h2>Sources and visitor information<\/h2>/);
  assert.match(html, /<meta name="viewport"/);
  const markup = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  const graph = JSON.parse(markup[1])['@graph'];
  assert.equal(graph.find(node => node['@type'] === 'Article').mainEntityOfPage, origin + route);
  assert.equal(graph.find(node => node['@type'] === 'BreadcrumbList').itemListElement.at(-1).item, origin + route);
  for (const [, , id] of guide.sections) {
   assert.ok(html.includes('href="/destinations/' + id + '/"'));
   assert.equal(html.includes('href="/map.html?destination=' + id + '"'),
    Number.isFinite(geo[id]?.lat) && Number.isFinite(geo[id]?.lon), id);
  }
  for (const [, source] of guide.sources) assert.equal(new URL(source).protocol, 'https:');
  for (const [, href] of html.matchAll(/\bhref="(\/(?!\/)[^"]*)"/g)) {
   const pathname = new URL(href, origin).pathname;
   assert.ok(existsSync(join('dist', pathname.endsWith('/') ? pathname + 'index.html' : pathname)), href);
  }
 }
});
