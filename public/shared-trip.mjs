import { decodeTrip, readTripFragment } from './itinerary-share.mjs';

const status = document.querySelector('#shared-trip-status');
const days = document.querySelector('#shared-trip-days');

function element(tag, text) {
 const node = document.createElement(tag);
 node.textContent = text;
 return node;
}

function link(text, href) {
 const anchor = element('a', text);
 anchor.href = href;
 return anchor;
}

async function showTrip() {
 const token = readTripFragment(location.hash, 'trip');
 const trip = decodeTrip(token);
 const response = await fetch('/itinerary-places.json');
 if (!response.ok) throw Error('The destination list could not load. Try refreshing.');
 const catalog = new Map((await response.json()).map(place => [place.id, place]));
 const grouped = new Map();
 let unavailable = 0;
 for (const { id, day } of trip.stops) {
  const place = catalog.get(id);
  if (!place) { unavailable++; continue; }
  if (!grouped.has(day)) grouped.set(day, []);
  grouped.get(day).push(place);
 }
 if (!grouped.size) throw Error('The stops in this itinerary are no longer available.');
 document.querySelector('#shared-trip-title').textContent = trip.name || 'Philippine itinerary';
 const copy = document.querySelector('#copy-to-planner');
 copy.href = '/?view=plan#copy=' + token;
 document.querySelector('#shared-trip-actions').hidden = false;
 status.textContent = unavailable
  ? `${unavailable} unavailable ${unavailable === 1 ? 'stop was' : 'stops were'} skipped. You can copy the remaining stops.`
  : 'Copy these stops into your own planner to make changes.';
 for (const [day, places] of [...grouped].sort(([a], [b]) => a - b)) {
  const section = document.createElement('section');
  section.append(element('h2', 'Day ' + day));
  const list = document.createElement('ol');
  for (const place of places) {
   const stop = document.createElement('li');
   const map = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(place.name + ' ' + place.province + ' Philippines');
   stop.append(link(place.name, '/destinations/' + place.id + '/'), document.createTextNode(' · ' + place.province + ' · '), link('Map', map));
   if (place.booking) {
    const booking = element('p', place.booking.text + ' ');
    booking.append(link('Booking source', place.booking.source));
    stop.append(booking);
   }
   list.append(stop);
  }
  section.append(list);
  days.append(section);
 }
}

showTrip().catch(error => { status.textContent = error.message; });
