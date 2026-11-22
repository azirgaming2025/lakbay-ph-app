const fs = require('node:fs');
const path = require('node:path');
const seo = require('./destination-seo.cjs');
const { areas, loadPlanningGuides } = require('./travel-planning.cjs');
const { catalogPhoto, contextualPhoto, coverFigure, addPageCover } = require('./page-covers.cjs');

const indexPath = '/travel-guides.html';
const guides = [
 {
  slug: 'aklan-beyond-boracay',
  title: 'Aklan Beyond Boracay: Kalibo and Tangalan Day Trip',
  description: 'Plan a mainland Aklan day trip from Kalibo to Bakhawan Ecopark and Jawili Falls, with separate advice for a Boracay transfer day.',
  province: 'Aklan',
  sections: [
   ['Start with the mangroves in Kalibo', 'Make Bakhawan Ecopark your first stop if your trip starts in Kalibo. Aklan’s tourism office lists it as a mangrove restoration site. Ask about the current visitor entrance and trail access before arranging a ride.', 'bakhawan-ecopark'],
   ['Continue to Jawili Falls in Tangalan', 'Treat Jawili Falls as a separate stop in Tangalan. The province describes a series of tiered basins. Confirm conditions and which areas are open before going near the water, especially after rain. Ask your driver about the return pickup before being dropped off.', 'jawili-falls'],
   ['Allow a separate block for Boracay', 'If you are continuing to Boracay, work backward from your planned crossing and hotel transfer. Keep the mainland itinerary flexible on arrival or departure days. If you only have a short window, choose the stop near your base instead of trying to fit in both.', 'boracay'],
  ],
  sources: [['Aklan Province’s Kalibo guide', 'https://aklan.gov.ph/tourism/kalibo/'], ['Aklan Province’s Tangalan guide', 'https://aklan.gov.ph/tourism/tangalan/'], ['Aklan tourism office contacts', 'https://aklan.gov.ph/tourism/contacts/']],
 },
 {
  slug: 'nueva-valencia-guimaras-day-trip',
  title: 'Nueva Valencia, Guimaras Day Trip: Guisi and Taklong',
  description: 'Plan a day in Nueva Valencia around Guisi Lighthouse, Alubihod Beach and an optional visit to Taklong Island National Marine Reserve.',
  province: 'Guimaras',
  sections: [
   ['Start at Guisi Lighthouse in Barangay Dolores', 'Give your driver the full locality: Sitio Guisi, Barangay Dolores. Confirm the drop-off and pickup point. Plan around the heritage site and coastal views, and ask locally which parts of the site visitors can enter.', 'guisi-lighthouse'],
   ['Choose a beach stop at Alubihod', 'Alubihod works as the second stop if you want a mostly land-based day. Ask the specific beach or resort entrance about day-use access and pickup arrangements. Use the beach guide to choose the correct endpoint before arranging transport.', 'alubihod-beach'],
   ['Make Taklong a separate, conditional outing', 'The municipality lists the marine reserve in Barangay La Paz. Ask local tourism or the reserve staff where visitors should meet, what access rules apply, and whether a boat arrangement is required for the section you want to visit. If the timing or weather is uncertain, keep the lighthouse and beach as your plan.', 'taklong-marine-reserve'],
  ],
  sources: [['Nueva Valencia’s municipal list of attractions', 'https://mail.nuevavalencia.gov.ph/attractions/'], ['Nueva Valencia’s resort directory', 'https://nuevavalencia.gov.ph/beach-resorts/']],
 },
 {
  slug: 'bohol-geopark-itinerary',
  title: 'Bohol Geopark Itinerary: Chocolate Hills, Maribojoc and Anda',
  description: 'Plan a Bohol Geopark route around the Chocolate Hills, Punta Cruz Watchtower and Lamanok Point, with options for a shorter trip.',
  province: 'Bohol',
  sections: [
   ['Start inland at the Chocolate Hills', 'Choose your viewpoint before setting out. The provincial geopark list distinguishes different Chocolate Hills viewpoints. Check the map pin and tell your driver which viewpoint you want. If this is your priority, give it a dedicated inland trip.', 'bohol'],
   ['Explore Maribojoc’s coast and Punta Cruz Watchtower', 'Use Maribojoc as a western-coast stop. The provincial guide pairs the historic watchtower with the nearby uplifted marine terrace. The 2013 earthquake exposed part of the former seabed, so this stop connects a historic building with a visible landscape change. Ask locally which areas are open.', 'punta-cruz-watchtower'],
   ['Give Lamanok Point a separate leg in Anda', 'Save the Anda stop for when you can plan the eastern side of the island. The provincial geopark guide describes Lamanok as an archaeological and geological site. Confirm access and local guiding before setting out. If you have one day, choose the inland viewpoint or the western coast and save Anda for another day.', 'lamanok-point'],
  ],
  sources: [['Bohol Provincial Tourism Office’s geopark guide', 'https://tourism.bohol.gov.ph/bohol-island-unesco-global-geopark/'], ['Bohol Provincial Tourism Office’s Maribojoc guide', 'https://tourism.bohol.gov.ph/visitbohol-maribojoc/']],
 },
];

function buildTravelGuides(root, places, photos, imageAudit, geo) {
 const { ORIGIN, esc, head, nav, footer, jsonLD, provinceSlug } = seo;
 const byId = new Map(places.map(place => [place.id, place]));
 const pagePath = guide => '/travel-guides/' + guide.slug + '.html';
 const planning = loadPlanningGuides(byId);
 const allGuides = [...guides, ...planning];
 if (new Set(allGuides.map(pagePath)).size !== allGuides.length) throw Error('Duplicate travel guide URL');
 const links = entries => '<ul>'+entries.map(guide => '<li><a href="'+pagePath(guide)+'">'+esc(guide.title)+'</a><p>'+esc(guide.description)+'</p></li>').join('')+'</ul>';
 const indexSections = areas.map(area => '<section id="'+area.toLowerCase()+'"><h2>'+area+' travel planning guides</h2>'+links(planning.filter(guide=>guide.area===area))+'</section>').join('');
 const indexTitle = 'Philippines Travel Itineraries and Day Trips';
 const indexDescription = 'Compare Philippine day trips, walking routes and island stays across Luzon, Visayas and Mindanao with Lakbay’s travel planning guides.';
 const photoAt = id => catalogPhoto(byId.get(id), photos, imageAudit);
 const hubCover = photoAt('el-nido');
 const afterSummary = /<p class="guide-summary">[^<]*<\/p>/;
 const hub = head({ title:indexTitle+' | Lakbay', description:indexDescription, url:ORIGIN+indexPath, image:hubCover?.src })+nav+
  '<main class="travel-guide"><h1>'+indexTitle+'</h1><p class="guide-summary">'+indexDescription+'</p><nav aria-label="Island groups">'+areas.map(area=>'<a href="#'+area.toLowerCase()+'">'+area+'</a>').join(' · ')+'</nav><section><h2>Featured itineraries</h2>'+links(guides)+'</section>'+indexSections+'</main>'+footer+'</body></html>';
 fs.writeFileSync(path.join(root, indexPath.slice(1)), addPageCover(hub, coverFigure(hubCover || undefined), {after:afterSummary}));
 fs.mkdirSync(path.join(root, 'travel-guides'), { recursive:true });
 for (const guide of allGuides) {
  const route = pagePath(guide), url = ORIGIN+route;
  const sections = guide.sections.map(([heading, detail, id, sourcedContext]) => {
   const place = byId.get(id);
   if (!place) throw Error('Unknown travel guide stop: '+id);
   const mapLink = guide.advice && Number.isFinite(geo[id]?.lat) && Number.isFinite(geo[id]?.lon)
    ? ' · <a href="/map.html?destination='+id+'">Find '+esc(place.name)+' on the Lakbay map</a>' : '';
   return '<section><h2>'+esc(heading)+'</h2><p>'+esc(detail)+'</p>'+(sourcedContext?'<p>'+esc(sourcedContext)+'</p>':'')+'<p><a href="/destinations/'+id+'/">'+esc(place.name)+' visitor guide</a>'+mapLink+'</p></section>';
  }).join('');
  const trail = [['Lakbay','/'],['Travel itineraries',indexPath],[guide.title,route]];
  const breadcrumbs = '<nav class="breadcrumbs" aria-label="Breadcrumb"><a href="/">Lakbay</a> / <a href="'+indexPath+'">Travel itineraries</a> / <span aria-current="page">'+esc(guide.title)+'</span></nav>';
  const sources = guide.sources.map(([label, link]) => '<li><a href="'+esc(link)+'">'+esc(label)+'</a></li>').join('');
  const graph = [
   {'@type':'Article',headline:guide.title,description:guide.description,mainEntityOfPage:url,author:{'@type':'Organization',name:'Lakbay',url:ORIGIN+'/'},inLanguage:'en'},
   {'@type':'BreadcrumbList',itemListElement:trail.map(([name, href], i)=>({'@type':'ListItem',position:i+1,name,item:ORIGIN+href}))},
  ];
  const nearbyCover = guide.slug==='anda-bohol-geology-day' ? contextualPhoto('anda') : null;
  const cover = nearbyCover || guide.sections.map(section=>photoAt(section[2])).find(Boolean);
  const province = guide.province || (byId.get(guide.sections[0][2]).provinces || byId.get(guide.sections[0][2]).province.split(/\s*\/\s*/))[0];
  const advice = guide.advice ? '<section><h2>How to plan your visit</h2><p>'+esc(guide.advice)+'</p></section>' : '';
  const html = head({title:guide.title+' | Lakbay',description:guide.description,url,image:cover?.src})+nav+'<main class="travel-guide">'+breadcrumbs+
   '<h1>'+esc(guide.title)+'</h1><p class="guide-summary">'+esc(guide.description)+'</p>'+advice+sections+
   '<section><h2>Plan your stops</h2><p><a href="/provinces/'+provinceSlug(province)+'/">Browse more '+esc(province)+' destinations</a> or <a href="/?province='+encodeURIComponent(province)+'">open the Lakbay trip planner</a>.</p></section>'+
   '<section><h2>Sources and visitor information</h2><ul>'+sources+'</ul></section></main>'+footer+jsonLD({'@context':'https://schema.org','@graph':graph})+'</body></html>';
  const note = nearbyCover ? 'This coastal photo shows Anda and is separate from Lamanok Point and Cabagnow Cave Pool.' : '';
  fs.writeFileSync(path.join(root, route.slice(1)), addPageCover(html, coverFigure(cover || undefined, {note}), {after:afterSummary}));
 }
 return [indexPath, ...allGuides.map(pagePath)].map(route=>ORIGIN+route);
}

const directoryLink = '<p><a href="/travel-guides.html">Browse Philippines itineraries and day trips</a></p>';
module.exports = { buildTravelGuides, directoryLink };
