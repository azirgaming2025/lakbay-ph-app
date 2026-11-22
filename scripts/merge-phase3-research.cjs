const fs=require('node:fs');
const baseline=JSON.parse(fs.readFileSync('audits/phase3/baseline.json')),selected=baseline.selected.map(r=>r.id);
const previous=JSON.parse(fs.readFileSync('audits/phase2/enrichment.json')).records;
const rows=['a','b','c'].flatMap(group=>JSON.parse(fs.readFileSync('audits/phase3/research-'+group+'.json')));
if(rows.length!==20||new Set(rows.map(r=>r.id)).size!==20||selected.some(id=>!rows.some(r=>r.id===id)))throw Error('Research must cover exactly the next 20 selected records');
const alts={
 'lake-sebu':'Lake Sebu at sunset in South Cotabato',
 'enchanted-river':'Hinatuan Enchanted River in Surigao del Sur',
 'zamboanga':'Zamboanga City Hall and Rizal Park',
 'dahican':'Dahican Beach in Mati City, Davao Oriental',
 'aguinaldo-shrine':'Aguinaldo Shrine in Kawit, Cavite',
 'anawangin-cove':'Anawangin Cove seen from a hilltop in Zambales',
 'bagasbas-beach':'Bagasbas Beach in Daet, Camarines Norte',
 'bakhawan-ecopark':'Bamboo walkway through mangroves at Bakhawan Eco-Park',
 'balbalasang':'Forested river landscape in Balbalasang-Balbalan National Park; regional context for the eco-village guide',
 'baluarte-san-diego':'Circular fortification remains at Baluarte de San Diego in Intramuros',
 'basilica-santo-nino-cebu':'Main facade of the Basilica Minore del Santo Niño in Cebu City',
 'bayombong-cathedral':'Saint Dominic Cathedral in Bayombong, Nueva Vizcaya',
 'bonifacio-trial-house':'Bonifacio Trial House in Maragondon, Cavite',
 'bucari-leon':'Upland scenery at Bucari in Leon, Iloilo',
 'cagsawa-ruins':'Mayon Volcano and the surviving Cagsawa church tower',
 'calaguas-islands':'Coastal scenery in the Calaguas Islands, Camarines Norte',
 'capul-church-fortress':'Facade of Capul Church photographed in 2018',
 'capul-lighthouse':'Archival black-and-white photograph of Capul Lighthouse',
 'caramoan-islands':'Minalahos Island in the Caramoan island group',
 'casa-manila':'Casa Manila Museum in Intramuros, Manila'
};
for(const row of rows){
 row.phase=3;row.heroAlt=alts[row.id];row.blockingIssues=[...(row.blockingIssues||[])];
 if(row.id==='dahican'){
  row.sources.push(...JSON.parse(fs.readFileSync('audits/phase3/dahican-location-sources.json')));
  row.adminRegion='Davao Region (Region XI)';
  row.location='Dahican beach area, Barangay Dahican, City of Mati, Davao Oriental, Davao Region (Region XI). Check the exact access point or property address when arranging transfers.';
 }
 row.sources=(row.sources||[]).filter(s=>!s.corroborationOnly&&!/search.index|snippet.only|403.only/i.test(s.verificationMethod||''));
 if(!row.sources.length)row.blockingIssues.push('No fully read reliable source supports the new destination facts.');
 if(!row.location||!row.activities?.length||!row.tips?.length||!row.overview||row.overview.length<80)row.blockingIssues.push('Verified overview, location or meaningful planning content remains incomplete.');
 if(row.id==='balbalasang'){
  row.contextualImage=true;row.heroCaption='Regional park landscape photograph. The eco-village is not confirmed as depicted in this image.';
  row.blockingIssues.push('The assigned photograph identifies the wider national park; a village-specific photograph or evidence confirming its relevance to the eco-village is still needed.');
  row.verificationGaps.push('Existing image is regional park context only, not a verified depiction of Balbalasang Eco-Village.');
 }
 if(row.id==='capul-lighthouse')row.heroCaption='Archival photograph; present-day access and site conditions are not established by this image.';
 if(['zamboanga','calaguas-islands','caramoan-islands','bucari-leon'].includes(row.id))row.referencePointOnly=true;
 if(row.id==='bayombong-cathedral')row.overview="St. Dominic Cathedral anchors a town-centre heritage setting in Bayombong, Nueva Vizcaya. The National Museum describes the cathedral and its plaza alongside the nearby People's Museum and Library, housed in the former provincial capitol. That relationship offers a way to combine religious heritage with local-history interpretation, subject to each site's access rules.";
 if(row.id==='bakhawan-ecopark')row.overview="Bakhawan interprets the rehabilitation of Kalibo's mangrove coast. The municipal guide describes how the reforestation project developed into an eco-tourism site with a boardwalk and study-visit facilities. A visit can focus on coastal habitats and community conservation, subject to confirmed site access.";
 if(row.id==='bonifacio-trial-house')row.overview="The Bonifacio Trial House is a historic venue connected with the court-martial of Andres and Procopio Bonifacio. The NHCP marker identifies a house built for Teodorico Reyes and records the brothers' trial there in May 1897. Reading that marker gives the visit a clear historical focus within Maragondon.";
 if(row.id==='anawangin-cove')row.location="Anawangin Cove on the Zambales coast; Pundaquit is the boat gateway named in DOT Region III's destination guide. Confirm the actual landing and return pickup with your operator.";
 row.researchLimitations=row.verificationGaps.filter(g=>/403|404|returned|timed out|search.index|read but excluded/.test(g));
 row.verificationGaps=row.verificationGaps.filter(g=>!row.researchLimitations.includes(g));
 for(const source of row.sources)if(!/^https:\/\//.test(source.url)||!source.title||!source.publisher||!source.checkedDate||!source.verifiedClaims?.length)throw Error('Missing source provenance for '+row.id);
 row.approvedForIndexing=row.blockingIssues.length===0;
 row.status=row.approvedForIndexing?'source-checked':row.sources.length?'source-checked-partial':'draft';
}
const batch=Object.fromEntries(selected.map(id=>[id,rows.find(r=>r.id===id)])),records={...previous,...batch};
const script='// Additive source-checked notes; original catalog prose, stable URLs and metadata are retained.\n// Read dates establish provenance, not live availability or guaranteed present-day prices.\nconst DESTINATION_ENRICHMENT='+JSON.stringify(records,null,2)+';\nfor(const destination of DESTINATIONS){\n const notes=DESTINATION_ENRICHMENT[destination.id];if(!notes)continue;\n destination.editorial=notes;\n const oldSource=destination.source;\n if(!oldSource||notes.sourceReplacement){destination.source=notes.sources[0]?.url||oldSource;destination.sourceName=notes.sources[0]?.publisher||destination.sourceName;}\n if(!destination.sourceName)destination.sourceName=notes.sources[0]?.publisher;\n if(notes.municipality&&!destination.municipality)destination.municipality=notes.municipality;\n if(notes.adminRegion)destination.adminRegion=notes.adminRegion;\n if(typeof DESTINATION_GEO!=="undefined"){if(notes.withholdCoordinates)delete DESTINATION_GEO[destination.id];else if(notes.referencePointOnly&&DESTINATION_GEO[destination.id])DESTINATION_GEO[destination.id]={...DESTINATION_GEO[destination.id],precision:"area-center"};}\n if(notes.sourceReplacement&&typeof PRACTICAL_DATA!=="undefined"){for(const value of Object.values(PRACTICAL_DATA[destination.id]||{}))if(value&&["unverified","editorial"].includes(value.status)&&value.sourceURL===oldSource)value.sourceURL=destination.source;}\n}\n';
let output=script.replace('destination.sourceName=notes.sources[0]?.publisher||destination.sourceName;', 'destination.sourceName=notes.sources[0]?.publisher||destination.sourceName;destination.sourceLabel=destination.sourceName;');
const publishedFields='\n if(notes.phase===3&&typeof PRACTICAL_DATA!=="undefined"){const practical=PRACTICAL_DATA[destination.id]||(PRACTICAL_DATA[destination.id]={});const sourced=value=>value&&notes.sources.some(s=>s.url===value.sourceURL);if(sourced(notes.fees))practical.entranceFee={...notes.fees,status:"published-rate"};if(sourced(notes.hours)&&["casa-manila","baluarte-san-diego"].includes(destination.id))practical.openingHours={...notes.hours,status:"verified"};if(destination.id==="basilica-santo-nino-cebu"&&sourced(notes.hours))practical.openingHours={text:"Published museum hours appear in the planning notes. Church, chapel and worship schedules remain unverified and must be confirmed separately.",status:"editorial",sourceURL:notes.hours.sourceURL,checkedDate:notes.hours.checkedDate};}\n';
output=output.replace(/\n}\n$/,publishedFields+'}\n');
fs.writeFileSync('public/editorial-enrichment.js',output);
fs.writeFileSync('audits/phase3/enrichment.json',JSON.stringify({generated:new Date().toISOString(),batchSize:20,records:batch,combinedNotes:40,source:'Read source records plus editorial approval; no changes to original catalog records'},null,2));
console.log(JSON.stringify({batch:rows.length,approved:rows.filter(r=>r.approvedForIndexing).length,blocked:rows.filter(r=>!r.approvedForIndexing).map(r=>({id:r.id,reasons:r.blockingIssues})),readSourceURLs:new Set(rows.flatMap(r=>r.sources.map(s=>s.url))).size}));
