import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const context = vm.createContext({
 document: { addEventListener() {} },
 esc: String,
});
vm.runInContext(fs.readFileSync('dist/homepage-catalog.js', 'utf8'), context);
vm.runInContext(fs.readFileSync('dist/homepage-stays.js', 'utf8'), context);
const run = expression => vm.runInContext(expression, context);

test('the property directory has one card per listing, including properties serving several destinations', () => {
 const count = run("getDestinationStays('all-stays').length");
 assert.equal(count, run("new Set(getDestinationStays('all-stays').map(stay=>stay.id)).size"));
 assert.equal(count, 284);
 assert.equal(run("DESTINATIONS.filter(place=>getDestinationStays(place.id).length).length"), 270);
 assert(run("getDestinationStays('all-stays').every(stay=>/^\\d{4}-\\d{2}-\\d{2}$/.test(stay.checked))"));
 for (const key of ['apo-island', 'batad', 'coron']) {
  assert(run("Object.keys(STAY_TRANSFERS['" + key + "']).every(id=>getDestinationStays('" + key + "').some(stay=>stay.id===id))"));
 }
});

test('a stay links to the selected destination and shows a source-checked transfer where available', () => {
 const html = run("stayTripContext(getDestinationStays('apo-island').find(p=>p.id==='atmosphere-dauin'),DESTINATIONS.find(p=>p.id==='apo-island'))");
 assert.match(html, /Base for:.*href="\/destinations\/apo-island\/"/);
 assert.match(html, /Dauin mainland/);
 assert.match(html, /https:\/\/atmosphereresorts\.com\/experiences\/local-excursions\//);
 assert.match(html, /<time datetime="2026-11-15">/);
});

test('the booking pilot links matching El Nido listings to unique HTTPS reservation pages', () => {
 assert.equal(run('Object.keys(STAY_BOOKINGS).length'), 11);
 assert(run("Object.entries(STAY_BOOKINGS).every(([id, booking])=>getDestinationStays('el-nido').some(stay=>stay.id===id)&&booking.url.startsWith('https://')&&booking.source.startsWith('https://'))"));
 assert.equal(run('new Set(Object.values(STAY_BOOKINGS).map(booking=>booking.url)).size'), 11);
 const button = run("stayBookingLink(getDestinationStays('el-nido').find(stay=>stay.id==='sea-cocoon'))");
 assert.match(button, /Check availability for Sea Cocoon Hotel/);
 assert.match(button, /https:\/\/hotels\.cloudbeds\.com\/reservation\/6iC7yz/);
 assert.equal(run("stayBookingLink(getDestinationStays('el-nido').find(stay=>stay.id==='bahala-na'))"), '');
 const directory = fs.readFileSync('dist/accommodation-directory.html', 'utf8');
 assert(directory.indexOf('stay-bookings.js?rev=booking1') < directory.indexOf('stays-ui.js?rev=booking1'));
 assert(directory.includes('stay-bookings.js?rev=booking1'));
});
