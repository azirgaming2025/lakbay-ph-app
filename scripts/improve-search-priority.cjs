const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const {renderRegistry}=require('../lib/editorial-script.cjs');
const root='audits/search-upgrade-20261119';fs.mkdirSync(root,{recursive:true});
const sourceFile='public/editorial-enrichment.js',original=fs.readFileSync(sourceFile,'utf8');
const context=vm.createContext({DESTINATIONS:[]});vm.runInContext(original,context);
const records=JSON.parse(JSON.stringify(vm.runInContext('DESTINATION_ENRICHMENT',context)));
const ids=Object.keys(require('../lib/search-priority-guides.cjs').metadata);
if(!fs.existsSync(path.join(root,'editorial-before.js')))fs.writeFileSync(path.join(root,'editorial-before.js'),original);
if(!fs.existsSync(path.join(root,'baseline.json'))){
 const data=require('../lib/destination-catalog.cjs').loadCatalog();
 fs.writeFileSync(path.join(root,'baseline.json'),JSON.stringify({recordedAt:new Date().toISOString(),records:data.places.filter(d=>ids.includes(d.id)),photos:Object.fromEntries(ids.map(id=>[id,data.photos[id]||null])),sitemap:fs.readFileSync('dist/sitemap.xml','utf8')},null,2));
}
const checkedDate='2026-11-19';
const source=(url,title,publisher,claims,verificationMethod='Read the destination-specific page body through web retrieval on 2026-11-19. Current operating availability is not inferred from descriptive visitor information.')=>({url,title,publisher,checkedDate,verificationMethod,verifiedClaims:claims});
const kapur='https://app.philippines.travel/experiences/kapurpurawan-limestone-formation';
records.kapurpurawan={
 id:'kapurpurawan',phase:36,status:'source-checked',approvedForIndexing:true,blockingIssues:[],municipality:'Burgos',adminRegion:'Ilocos Region',
 overview:'Kapurpurawan Rock Formation is a coastal landscape in Burgos, Ilocos Norte, where pale limestone shapes stand against views of the sea and windmills. The Department of Tourism describes an approach on foot through the surrounding landscape before reaching the formations. For a visit, make the walk and the permitted viewpoints the focus rather than treating the attraction as a roadside photograph. Ask about the available approach before setting your itinerary, especially if someone in your group needs a shorter walk or step-free access.',
 location:'Municipality of Burgos, Ilocos Norte, Ilocos Region (Region I), Luzon.',
 transport:'The Department of Tourism describes reaching the attraction by land from Laoag City. Arrange the Burgos destination and final drop-off with your transport provider, then confirm the walk and return pickup. A current public-transport timetable, fare or guaranteed travel time has not been verified.',
 activities:['View the pale limestone formations from permitted visitor areas.','Photograph the coastal setting while keeping to the available path.'],
 tips:['Ask which walking route is open before starting; do not assume the short hike is step-free.','If combining lighthouse and wind-farm stops, agree which stops and waiting time your transport arrangement includes.'],
 sources:[source(kapur,'Kapurpurawan White Rock Formation','Department of Tourism — Travel Philippines',['The destination is in Burgos, Ilocos Norte.','The page describes a short hike to white limestone formations with views of the sea and windmills.','The page describes land travel from Laoag City.'])],
 sourceReplacement:{previousURL:'https://www.tourism.gov.ph/article/enjoy-the-island-life-in-these-award-winning-beaches-3/',reason:'The previous beach article does not substantiate this destination. Replaced with the fully read destination-specific Department of Tourism entry.'},
 heroAlt:'Pale coastal rocks at Kapurpurawan Rock Formation in Burgos, Ilocos Norte',
 verificationGaps:['Current entrance and activity charges, opening hours, route accessibility and transport fares remain unverified.','No seasonal opening or guaranteed weather window is inferred from the destination description.'],
};
const pason='https://www.aseanbiodiversity.org/asean-heritage-parks/pasonanca-natural-park/';
records['pasonanca-natural-park']={
 id:'pasonanca-natural-park',phase:36,status:'source-checked',approvedForIndexing:true,blockingIssues:[],municipality:'Zamboanga City',adminRegion:'Zamboanga Peninsula',referencePointOnly:true,
 overview:'Pasonanca Natural Park protects a forest and watershed landscape in the northern part of Zamboanga City. The ASEAN Centre for Biodiversity identifies it as an Important Bird Area and records its ASEAN Heritage Park designation in 2022. Its visitor profile discusses environmental education, forest scenery and possible nature activities. Use that conservation context to decide what kind of visit to arrange: an authorized forest outing needs a defined route and meeting point, rather than just a driver destination named Pasonanca.',
 location:'Northern Zamboanga City, Zamboanga Peninsula (Region IX), Mindanao; this guide concerns the protected landscape, not only the city recreation park.',
 transport:'Start by identifying the specific authorized visitor area with park management. Ask for an agreed meeting point, the entry arrangement for your intended activity and a return pickup. The published biodiversity profile does not verify a current public-transport service, an open trail or operating hours.',
 activities:['Learn about the watershed and forest habitat through an authorized visitor or educational arrangement.','Discuss bird observation and nature interpretation with management before choosing a route; sightings are not guaranteed.'],
 tips:['Give your contact the full name Pasonanca Natural Park and the intended visitor area.','Ask which activities are currently permitted, whether guidance is needed and what to do if conditions change.'],
 sources:[source(pason,'Pasonanca Natural Park — ASEAN Heritage Parks','ASEAN Centre for Biodiversity',['The protected landscape is in northern Zamboanga City, Region IX.','The profile identifies Important Bird Area status and a 2022 ASEAN Heritage Park designation.','The page discusses forest habitat, watersheds and nature-based visitor possibilities.']),source('https://en.wikipedia.org/wiki/Pasonanca_Natural_Park','Pasonanca Natural Park — destination distinction and reference coordinates','Wikipedia contributors',['The conservation area is distinguished from Pasonanca Park, a public city eco-park.','The existing recorded coordinates match the article reference, not a verified visitor entrance.'],'Read the article body and coordinate reference on 2026-11-19. Used for identity distinction and the existing area reference, not current access rules.')],
 heroAlt:'Forested landscape of Pasonanca Natural Park in the Zamboanga Peninsula',
 verificationGaps:['Current permitted routes, visitor registration, guide arrangements, fees and opening hours require park-management confirmation.','The retained map coordinates are an approximate area reference, not a visitor entrance or transport drop-off.'],
};
const tukuran=records['tukuran-falls'];
const tukuranURL='https://www.travelorientalmindoro.ph/place/tukuran-falls';
tukuran.sources=tukuran.sources.filter(s=>s.url!==tukuranURL);
tukuran.sources.unshift(source(tukuranURL,'Tukuran Falls — Puerto Galera','Travel Oriental Mindoro portal',['The listing places the falls in Villaflor, Puerto Galera.','It describes a carabao-drawn cart approach and water below and above a rock formation.']));
tukuran.sources.push(source('https://www.travelorientalmindoro.ph/page/how-to-get-here','How To Get Here — Oriental Mindoro','Travel Oriental Mindoro portal',['The route guidance describes sea access from Batangas to Puerto Galera.'],'Read the province transport page through web retrieval on 2026-11-19. Used only for the gateway route, not its listed schedules, travel times or operator availability.'));
tukuran.transport='The portal describes sea access from Batangas to Puerto Galera. From your confirmed arrival point, arrange the onward journey to Villaflor and ask how the final approach to Tukuran Falls is operating. Confirm separate transport or cart charges, the return pickup and the port required for your onward journey; current service times and fares have not been verified.';
const cantabon=records['cantabon-cave'];
cantabon.sources=cantabon.sources.map(s=>s.url==='https://siquijorprovince.com/siquijor-mountain-tour/'?source(s.url,s.title,s.publisher,['The provincial tourism page places Cantabon Cave in Cantabon, municipality of Siquijor, near Mt. Bandilaan.','It identifies crystal terraces and named formations including the King’s Bed and Shower Bell.']):s);
cantabon.sources.push(source('https://siquijorprovince.com/how-to-get-there/','How to get there — Siquijor','Siquijor Provincial Tourism Office',['The provincial tourism page describes reaching Siquijor by ferry from Dumaguete.'],'Read the provincial transport page on 2026-11-19. Used only for the gateway connection; dated operator schedules and departure times are not republished.'));
cantabon.transport='The provincial tourism office describes Dumaguete as a ferry gateway to Siquijor. Confirm the actual sailing and arrival port with the operator, then arrange a separate transfer to Cantabon in Siquijor municipality. Discuss the cave route, equipment and local registration with the guide before departing for the site; the provincial gateway page does not confirm those arrangements.';
cantabon.verificationGaps=cantabon.verificationGaps.filter(g=>!/Existing photo reuse/.test(g));
cantabon.verificationGaps.push('No verified destination photograph is currently assigned. This page follows the existing approved no-photo publication policy; no generic image is presented as the cave.');
const jawili=records['jawili-falls'];
jawili.transport='Use the full destination name, Jawili Falls in Tangalan, Aklan, when arranging the local transfer. Confirm the final approach, the drop-off and the return pickup directly. The dated regional inventory verifies the attraction and location but does not establish an operating bus or tricycle route, fare or travel time.';
jawili.tips=[...jawili.tips,'Ask about viewing access before including swimming in your plan, and keep any Jawili Beach stop separate from the waterfall transfer.'];
for(const id of ids){
 records[id].sources=[...new Map(records[id].sources.map(s=>[s.url,s])).values()];
 records[id].tips=[...new Set(records[id].tips)];
 records[id].verificationGaps=[...new Set(records[id].verificationGaps)];
 records[id].searchReview={reviewedOn:checkedDate,basis:'Observed Search Console exposure; source-backed content and traveler planning gaps.',optionalOperationalFieldsRemainUnverified:true};
}
fs.writeFileSync(sourceFile,renderRegistry(records));
fs.writeFileSync(path.join(root,'content-review.json'),JSON.stringify({checkedDate,ids,records:Object.fromEntries(ids.map(id=>[id,records[id]])),limitations:['Aklan live provincial pages returned 403, so the earlier fully read regional inventory remains the factual source for Jawili. Its original verification date is preserved.','Ilocos Norte provincial HTML required CAPTCHA; no CAPTCHA was solved. Used the accessible destination-specific Department of Tourism page instead.','No new photographs, entrance prices, operating schedules or exact entrance coordinates were invented.']},null,2));
console.log('Updated five existing destination guides; preserved original catalog introductions and publication decisions.');
