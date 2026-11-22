const titleLimit = 80;
const stopLimit = 284;
const tokenLimit = 24000;

export function encodeTrip({ name, plan }) {
 const payload = JSON.stringify({
  v: 1,
  name: typeof name === 'string' ? name.trim().slice(0, titleLimit) : '',
  stops: plan.map(({ id, day }) => [id, day]),
 });
 const bytes = new TextEncoder().encode(payload);
 return btoa(String.fromCharCode(...bytes)).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
}

export function decodeTrip(token) {
 if (!token || token.length > tokenLimit || !/^[A-Za-z0-9_-]+$/.test(token)) throw Error('This trip link is incomplete or invalid.');
 let value;
 try {
  const bytes = Uint8Array.from(atob(token.replaceAll('-', '+').replaceAll('_', '/')), character => character.charCodeAt(0));
  value = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
 } catch {
  throw Error('This trip link is incomplete or invalid.');
 }
 if (value?.v !== 1 || typeof value.name !== 'string' || value.name.length > titleLimit ||
     !Array.isArray(value.stops) || !value.stops.length || value.stops.length > stopLimit) {
  throw Error('This trip link is incomplete or invalid.');
 }
 const ids = new Set();
 const stops = value.stops.map(stop => {
  if (!Array.isArray(stop) || stop.length !== 2) throw Error('This trip contains an invalid stop.');
  const [id, day] = stop;
  if (typeof id !== 'string' || id.length > 64 || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) ||
      !Number.isInteger(day) || day < 1 || day > 30 || ids.has(id)) throw Error('This trip contains an invalid stop.');
  ids.add(id);
  return { id, day };
 });
 return { name: value.name, stops };
}

export function readTripFragment(fragment, key) {
 return new URLSearchParams(fragment.slice(1)).get(key);
}

export function mergeTrip(existing, incoming, isKnown) {
 const existingIds = new Set(existing.map(stop => stop.id));
 const added = incoming.filter(stop => isKnown(stop.id) && !existingIds.has(stop.id));
 return { added: added.length, plan: [...existing, ...added] };
}
