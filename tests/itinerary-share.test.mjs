import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { decodeTrip, encodeTrip, mergeTrip, readTripFragment } from '../public/itinerary-share.mjs';

test('shared links preserve the title and scheduled stops without including private planner fields', () => {
 const plan = [{ id: 'el-nido', day: 2 }, { id: 'boracay', day: 1 }];
 const token = encodeTrip({ name: 'Bakasyon sa Pilipinas 🌴', plan, date: '2026-12-20', notes: 'private', budget: { food: 500 }, saved: ['coron'] });
 assert.deepEqual(decodeTrip(readTripFragment('#trip=' + token, 'trip')), { name: 'Bakasyon sa Pilipinas 🌴', stops: plan });
 const raw = Buffer.from(token, 'base64url').toString('utf8');
 assert.deepEqual(Object.keys(JSON.parse(raw)), ['v', 'name', 'stops']);
});

test('invalid and duplicate stops are rejected and importing never replaces existing days', () => {
 assert.throws(() => decodeTrip('bad!'), /invalid/);
 for (const plan of [[{ id: '../test', day: 1 }], [{ id: 'el-nido', day: 31 }], [{ id: 'el-nido', day: 1 }, { id: 'el-nido', day: 2 }]]) {
  assert.throws(() => decodeTrip(encodeTrip({ name: 'test', plan })), /invalid stop/);
 }
 const existing = [{ id: 'el-nido', day: 4 }];
 const newStop = { id: 'boracay', day: 2 };
 const incoming = [{ id: 'el-nido', day: 1 }, newStop, { id: 'unknown', day: 3 }];
 assert.deepEqual(mergeTrip(existing, incoming, id => id !== 'unknown'), { added: 1, plan: [...existing, newStop] });
});

test('the share page is private-by-link and the public catalog keeps source-checked booking links', () => {
 const html = fs.readFileSync('dist/shared-trip.html', 'utf8');
 const sitemap = fs.readFileSync('dist/sitemap.xml', 'utf8');
 const places = JSON.parse(fs.readFileSync('dist/itinerary-places.json', 'utf8'));
 assert.match(html, /name="robots" content="noindex,follow"/);
 assert.match(html, /name="referrer" content="no-referrer"/);
 assert(!sitemap.includes('shared-trip.html'));
 assert.equal(places.length, 284);
 assert.match(places.find(place => place.id === 'boracay').booking.source, /^https:\/\//);
});
