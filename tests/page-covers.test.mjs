import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import test from 'node:test';

const root = 'dist';
const read = file => readFileSync(join(root, file), 'utf8');
const fileFor = route => route.pathname.endsWith('/') ? route.pathname + 'index.html' : route.pathname;

test('every sitemap page has a local image', () => {
 const routes = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)];
 for (const [, url] of routes) {
  const route = new URL(url);
  const html = read(fileFor(route));
  const images = [...html.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g)];
  assert.ok(images.some(([, src]) => {
   const asset = new URL(src, route);
   return asset.origin === route.origin && existsSync(join(root, decodeURIComponent(asset.pathname)));
  }), route.pathname);
 }
});

test('all itinerary covers have descriptive alt text and a linked photo credit', () => {
 const paths = ['travel-guides.html', ...readdirSync(join(root, 'travel-guides')).filter(name => name.endsWith('.html')).map(name => 'travel-guides/' + name)];
 assert.equal(paths.length, 104);
 for (const path of paths) {
  const html = read(path);
  const figure = html.match(/<figure class="page-cover[\s\S]*?<\/figure>/)?.[0];
  assert.ok(figure, path);
  assert.match(figure, /alt="[^"]+"/, path);
  assert.match(figure, /width="\d+" height="\d+"/, path);
  assert.match(figure, /<figcaption>[\s\S]*<a href="https?:\/\//, path);
  assert.ok(html.includes('href="/page-covers.css"'), path);
 }
});

test('context photos and illustrations identify what they show without changing destination indexability', () => {
 const anda = read('travel-guides/anda-bohol-geology-day.html');
 assert.match(anda, /alt="Beach in Anda, Bohol"/);
 assert.ok(anda.includes('separate from Lamanok Point and Cabagnow Cave Pool'));
 const pinipisakan = read('destinations/pinipisakan-falls-las-navas/index.html');
 assert.match(pinipisakan, /<figure class="page-cover[^"]*page-cover-illustration"/);
 assert.ok(pinipisakan.includes('location photograph is still awaiting verification'));
 assert.doesNotMatch(pinipisakan, /"image":\{"@type":"ImageObject"[^}]*icon\.svg/);
 assert.match(read('provinces/davao-de-oro/index.html'), /alt="Illustrated flag map of Davao de Oro"/);
});
