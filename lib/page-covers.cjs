const {esc, photoAttribution} = require('./destination-seo.cjs');
const dimensions = require('./page-cover-dimensions.json');

const commons = 'https://commons.wikimedia.org/wiki/File:';
const licenseRoot = 'https://creativecommons.org/';
const artwork = { src:'icons/icon.svg', width:512, height:512, alt:'Lakbay sunburst travel illustration', caption:'Lakbay illustration' };

const contextualMedia = {
 anda: ['Andabeach.jpg', 'anda-coast', 'Beach in Anda, Bohol', 'pinay06', 'CC BY 2.5', 'licenses/by/2.5/'],
 'agusan-del-sur': ['Wawa River bridge in Agusan del Sur - Flickr.jpg', 'agusan-wawa-river', 'Wawa River bridge, Agusan del Sur', 'ebany', 'CC BY 2.0', 'licenses/by/2.0/'],
 apayao: ['Dibagat river.JPG', 'apayao-dibagat-river', 'Dibagat River in Kabugao, Apayao', 'Andrew Garnett', 'Public domain', 'publicdomain/mark/1.0/'],
 'davao-de-oro': ['Flag Map of Davao de Oro.png', 'davao-de-oro-map', 'Illustrated flag map of Davao de Oro', 'TheFlagMapper', 'CC0 1.0', 'publicdomain/zero/1.0/', true],
 'dinagat-islands': ['360° view of White Beach, Dinagat.jpg', 'dinagat-wharf', 'Panoramic view from the wharf in Dinagat', 'JoshyNesh', 'CC BY-SA 4.0', 'licenses/by-sa/4.0/'],
 'misamis-occidental': ['Lake Duminagat Panorama.jpg', 'misamis-duminagat-lake', 'Lake Duminagat, Misamis Occidental', 'Francis Ciolo Enerio', 'CC BY-SA 4.0', 'licenses/by-sa/4.0/'],
 quirino: ['Quirino 2.jpg', 'quirino-river-landscape', 'River landscape in Quirino province', 'Richardsmarcelo', 'CC BY-SA 4.0', 'licenses/by-sa/4.0/'],
 sulu: ['Jolo overlooking Bud Agad (Jolo, Sulu; 10-10-2023).jpg', 'sulu-jolo-lookout', 'View from Jolo toward Bud Agad, Sulu', 'Patrickroque01', 'CC BY-SA 4.0', 'licenses/by-sa/4.0/'],
};

function contextualPhoto(id) {
 const entry = contextualMedia[id];
 if (!entry || !dimensions[id]) return null;
 const [file, slug, alt, author, license, licensePath, illustration] = entry;
 return {
  ...dimensions[id], src:'images/page-covers/'+slug+'.webp', alt, author, license,
  source:commons + encodeURIComponent(file.replaceAll(' ', '_')),
  licenseURL:licenseRoot + licensePath, illustration, resized:true,
 };
}

function catalogPhoto(place, photos, audit) {
 const photo = photos[place?.id], image = audit[place?.id];
 if (!image?.valid || !photo?.src || !photo.author || !photo.source || !photo.licenseURL ||
     place.editorial?.contextualImage || place.editorial?.publishWithoutPhoto ||
     !/^(CC BY(?:-SA)? |CC0|Public domain)/i.test(photo.license || '')) return null;
 return { ...photo, width:image.width, height:image.height, alt:place.editorial?.heroAlt || photo.title || place.name,
  caption:place.name, note:place.editorial?.heroCaption };
}

function coverFigure(media = artwork, { compact = false, note = '' } = {}) {
 const illustration = media === artwork || media.illustration;
 const label = media.caption || media.alt;
 const credit = media.author
  ? ' · <a href="'+esc(media.source)+'">'+esc(media.author)+'</a> · <a href="'+esc(media.licenseURL)+'">'+esc(media.license)+'</a>'+photoAttribution(media)
  : '';
 const changes = (media.resized ? ' · Resized for web' : '') + (illustration ? '' : ' · Cropped to fit');
 return '<figure class="page-cover'+(compact?' page-cover-compact':'')+(illustration?' page-cover-illustration':'')+'">'+
  '<img src="/'+esc(media.src)+'" alt="'+esc(media.alt)+'" width="'+media.width+'" height="'+media.height+'" decoding="async"'+(media.loading==='lazy'?' loading="lazy"':compact?'':' fetchpriority="high"')+'>'+ 
  '<figcaption>'+esc(label)+credit+changes+'.'+(media.note?' '+esc(media.note):'')+(note?' '+esc(note):'')+'</figcaption></figure>';
}

const coverStyles = '<link rel="stylesheet" href="/page-covers.css">';

function addPageCover(html, figure, { after = /<\/h1>/i } = {}) {
 if (!after.test(html)) throw Error('Missing cover insertion point');
 return html.replace(after, match=>match+figure).replace('</head>',coverStyles+'</head>');
}

function coversForPublicPages(featuredPhoto) {
 const pages = {
  '404.html': coverFigure(artwork, {compact:true}),
  'map.html': coverFigure(artwork, {compact:true}),
  'accommodation-directory.html': coverFigure(artwork, {compact:true}),
  'destination-sources.html': coverFigure(featuredPhoto || undefined),
  'shared-trip.html': coverFigure(artwork, {compact:true}),
  'destinations/pinipisakan-falls-las-navas/index.html': coverFigure(artwork, {compact:true, note:'A location photograph is still awaiting verification.'}),
 };
 for (const area of Object.keys(contextualMedia).filter(id=>id!=='anda')) {
  const media = contextualPhoto(area);
  pages['provinces/'+area+'/index.html'] = coverFigure(media || undefined, {compact:!media || media.illustration});
 }
 return pages;
}

module.exports = { artwork, contextualMedia, contextualPhoto, catalogPhoto, coverFigure, addPageCover, coversForPublicPages };
