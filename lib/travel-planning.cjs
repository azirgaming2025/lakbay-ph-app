const fs = require('node:fs');

const areas = ['Luzon', 'Visayas', 'Mindanao'];

const sourceOverrides = {
 'national-museum-anthropology': ['National Museum of the Philippines', 'https://reservation.nationalmuseum.gov.ph/reservation/book/complex-museum'],
 'first-rizal-monument': ['National Historical Commission of the Philippines', 'https://philhistoricsites.nhcp.gov.ph/registry_database/first-rizal-monument-in-the-philippines/'],
 'nagsasa-cove': ['Department of Science and Technology', 'https://dost.gov.ph/knowledge-resources/news/86-2025-news/4043-study-reveals-zambales-town-as-highest-source-of-natural-hydrogen-gas.html'],
 'capones-island': ['National Historical Commission of the Philippines', 'https://www.foi.gov.ph/agencies/nhcp/information-on-the-capones-island-lighthouse/'],
 'palaui-island': ['Tourism Promotions Board', 'https://www.tpb.gov.ph/wp-content/uploads/2023/10/Region-2.pdf'],
 'mabinay-caves': ['Department of Environment and Natural Resources', 'https://elibrary.bmb.gov.ph/elibrary/wp-content/uploads/2021/07/Cave-Book-.pdf'],
 'lake-balanan': ['Negros Oriental Provincial Government', 'https://www.negor.gov.ph/tourist-destination/'],
 dahican: ['Davao Research Journal', 'https://davaoresearchjournal.ph/index.php/main/article/view/101'],
 'agas-agas-bridge': ['Municipality of Sogod', 'https://sogodlgu.gov.ph/tourism'],
};

function loadPlanningGuides(byId) {
 const records = fs.readFileSync(require.resolve('./travel-planning.tsv'), 'utf8').trim().split(/\r?\n/).slice(1);
 const seen = new Set();
 return records.map(line => {
  const [area, slug, title, description, advice, ids] = line.split('|');
  if (!areas.includes(area) || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) || seen.has(slug) ||
      !title || !description || advice?.split(/\s+/).length < 32 || !ids) {
   throw new Error('Invalid travel planning guide: ' + line);
  }
  seen.add(slug);
  const sections = [];
  const sources = new Map();
  const placeIds = ids.split(',');
  if (new Set(placeIds).size < 2 || new Set(placeIds).size !== placeIds.length) {
   throw new Error('Invalid stops for ' + slug);
  }
  for (const id of placeIds) {
   const place = byId.get(id);
   if (!place) throw new Error('Unknown planning guide destination: ' + id);
   const editor = place.editorial;
   const citation = editor?.sources?.find(source => source.verifiedClaims?.length && source.url);
   const [publisher, url] = sourceOverrides[id] || (citation
    ? [citation.publisher || citation.title, citation.url]
    : [place.sourceName || place.sourceLabel, place.source]);
   if (!url?.startsWith('https://')) throw new Error('Missing source for ' + id);
   const sourceLabel = (publisher || new URL(url).hostname) + ' · ' + place.name;
   const location = [editor?.municipality || place.municipality, place.province].filter(Boolean).join(', ');
   const detail = editor?.location || (place.summary + ' Location: ' + location + '.');
   const sourcedContext = editor?.activities?.[0];
   sections.push([place.name, detail, id, sourcedContext]);
   if (!sources.has(url)) sources.set(url, [sourceLabel, url]);
  }
  return { area, slug, title, description, advice, sections, sources:[...sources.values()] };
 });
}

module.exports = { areas, loadPlanningGuides };
