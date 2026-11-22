const fs = require('node:fs');
const path = require('node:path');
const { loadCatalog } = require('./destination-catalog.cjs');

function buildHomepageData(directory) {
 const { places, photos, geo, practical } = loadCatalog(directory);
 const catalog = places.map(({ editorial, ...place }) => ({
  ...place,
  ...(editorial?.publishWithoutPhoto ? { editorial: { publishWithoutPhoto: true } } : {}),
 }));
 const photoCards = Object.fromEntries(places.flatMap(place => {
  const photo = photos[place.id];
  if (!photo) return [];
  const { src, title, author, source, license, licenseURL, authorURL, attributionURL, attributionLabel } = photo;
  return [[place.id, { src, title, author, source, license, licenseURL, authorURL, attributionURL, attributionLabel, alt: place.editorial?.photoOverride && place.editorial.heroAlt || undefined }]];
 }));
 const mapPoints = Object.fromEntries(Object.entries(geo).flatMap(([id, { lat, lon }]) =>
  Number.isFinite(lat) && Number.isFinite(lon) ? [[id, { lat, lon }]] : []));
 const searchHelpers = fs.readFileSync(path.join(directory, 'destinations-catalog.js'), 'utf8').split(/\r?\n/)
  .filter(line => /^(function (destinationProvinceNames|matchesDestinationProvince|uniqueListings|listingIdentity)\()/.test(line));
 fs.writeFileSync(path.join(directory, 'homepage-catalog.js'), [
  'const DESTINATIONS=' + JSON.stringify(catalog) + ';',
  'const DESTINATION_PHOTOS=' + JSON.stringify(photoCards) + ';',
  'const DESTINATION_GEO=' + JSON.stringify(mapPoints) + ';',
  'const PRACTICAL_DATA={};',
  ...searchHelpers,
 ].join('\n'));
 fs.writeFileSync(path.join(directory, 'homepage-practical.json'), JSON.stringify(practical));
 const tripPlaces = places.map(({ id, name, province }) => {
  const booking = practical[id]?.bookingNotes;
  return { id, name, province, ...(booking?.status === 'verified' && /^https:\/\//.test(booking.sourceURL)
   ? { booking: { text: booking.text, source: booking.sourceURL } } : {}) };
 });
 fs.writeFileSync(path.join(directory, 'itinerary-places.json'), JSON.stringify(tripPlaces));
 const stays = ['stays.js', 'stays-catalog.js', 'lodging-directory.js', 'stay-photos.js', 'listing-flags.js', 'stay-transfers.js', 'stay-bookings.js', 'stays-ui.js'];
 fs.writeFileSync(path.join(directory, 'homepage-stays.js'), stays.map(file => fs.readFileSync(path.join(directory, file), 'utf8')).join('\n;\n'));
}

module.exports = { buildHomepageData };
