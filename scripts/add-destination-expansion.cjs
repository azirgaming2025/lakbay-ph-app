const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');
const { loadCatalog } = require('../lib/destination-catalog.cjs');
const { renderRegistry } = require('../lib/editorial-script.cjs');
const { esc } = require('../lib/destination-seo.cjs');

const phase = Number(process.env.LAKBAY_EXPANSION_PHASE || 16);
const addedDate = process.env.LAKBAY_EXPANSION_DATE || '2026-11-14';

async function addDestinations(files) {
  if (!Number.isInteger(phase) || phase < 16 || !/^\d{4}-\d{2}-\d{2}$/.test(addedDate)) throw Error('Invalid expansion phase or date.');
  const auditDir = `audits/phase${phase}`;
  const imageDir = `images/expansion-${addedDate.replaceAll('-', '')}`;
  const candidates = files.flatMap(file => JSON.parse(fs.readFileSync(file, 'utf8')));
  if (!candidates.length) throw Error('Supply at least one verified candidate file.');

  const catalog = loadCatalog();
  const ids = new Set(catalog.places.map(place => place.id));
  const normalize = name => name.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const names = new Set(catalog.places.map(place => normalize(place.name)));
  const records = Object.fromEntries(catalog.places.filter(place => place.editorial).map(place => [place.id, place.editorial]));
  const additions = [];
  const creditCards = [];
  for (const { photo, editorial, ...place } of candidates) {
    const { id, name } = place;
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) || ids.has(id) || names.has(normalize(name))) throw Error(`Duplicate or invalid destination: ${id}`);
    if (!editorial?.sources?.length || !editorial.heroAlt || !photo?.rightsProof || !photo.visualReview || !/^CC BY(?:-SA)? [234]\./.test(photo.license)) throw Error(`Incomplete verification for ${id}`);
    for (const source of editorial.sources) {
      if (!source.url?.startsWith('https://') || !source.checkedDate || !source.verifiedClaims?.length) throw Error(`Incomplete source for ${id}`);
    }
    const src = `${imageDir}/${id}.webp`;
    const input = path.resolve(photo.localPreview);
    if (!input.startsWith(path.resolve('audits/expansion-evidence') + path.sep)) throw Error(`Unexpected original image path for ${id}`);
    const { data, info } = await sharp(input).rotate().resize({ width: 1200, height: 1200, fit: 'inside', withoutEnlargement: true }).webp({ quality: 84 }).toBuffer({ resolveWithObject: true });
    if (info.width < 120 || info.height < 100) throw Error(`Photo is too small for ${id}`);
    const override = { src, title: photo.title, author: photo.author, source: photo.source, license: photo.license, licenseURL: photo.licenseURL, imageURL: photo.imageURL, changes: 'Resized and converted to WebP. Display may crop to fit.' };
    records[id] = { ...editorial, id, phase, status: 'source-checked', approvedForIndexing: true, blockingIssues: [], photoOverride: override };
    additions.push({ place: { ...place, source: editorial.sources[0].url, sourceName: editorial.sources[0].publisher, added: addedDate }, src, data });
    creditCards.push(`<article class="credit-item" id="${id}"><img src="/${src}" alt="${esc(editorial.heroAlt)}" loading="lazy"><h2>${esc(name)}</h2><p><a href="${esc(photo.source)}">${esc(photo.title)} by ${esc(photo.author)}</a> · <a href="${esc(photo.licenseURL)}">${esc(photo.license)}</a><br>${esc(override.changes)}</p></article>`);
    ids.add(id);
    names.add(normalize(name));
  }

  fs.mkdirSync(`public/${imageDir}`, { recursive: true });
  for (const { src, data } of additions) fs.writeFileSync(`public/${src}`, data);
  fs.appendFileSync('public/destinations-catalog.js', `\n// Source-checked additions, November 2026.\nDESTINATIONS.push(...${JSON.stringify(additions.map(entry => entry.place), null, 2)});\n`);
  fs.writeFileSync('public/editorial-enrichment.js', renderRegistry(records));
  const creditsPath = 'public/photo-credits.html';
  fs.writeFileSync(creditsPath, fs.readFileSync(creditsPath, 'utf8').replace('</main>', `<section aria-label="November 2026 destination photo credits">${creditCards.join('')}</section></main>`));
  for (const name of ['index.html', 'map.html', 'admin.html', 'accommodation-directory.html', 'sw.js']) {
    const file = `public/${name}`;
    let html = fs.readFileSync(file, 'utf8').replaceAll(/(editorial-enrichment|destinations-catalog)\.js\?rev=(?:seo1|phase\d+a)/g, `$1.js?rev=phase${phase}a`);
    if (name === 'index.html') html = html.replace(/\b\d+(?= (?:Philippine destinations|destination travel guides))/g, String(ids.size));
    if (name === 'sw.js') {
      html = html.replace(/lakbay-hostinger-v9-editorial-completion-p\d+/, `lakbay-hostinger-v9-editorial-completion-p${phase}`);
      const catalogScript = `'/destinations-catalog.js?rev=phase${phase}a'`;
      if (!html.includes(catalogScript)) html = html.replace('self.addEventListener(', `SHELL_URLS.push(${catalogScript});\nself.addEventListener(`);
    }
    fs.writeFileSync(file, html);
  }
  fs.mkdirSync(auditDir, { recursive: true });
  fs.writeFileSync(`${auditDir}/candidates.json`, JSON.stringify(candidates, null, 2));
  console.log(`Integrated ${additions.length} destinations. Catalog now contains ${ids.size} destinations.`);
}

addDestinations(process.argv.slice(2)).catch(error => { console.error(error); process.exitCode = 1; });
