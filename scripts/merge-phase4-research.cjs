const fs=require('node:fs'),{renderRegistry}=require('../lib/editorial-script.cjs');
const baseline=JSON.parse(fs.readFileSync('audits/phase4/baseline.json')),selected=baseline.selected.map(r=>r.id);
const previous=Object.fromEntries(baseline.catalog.filter(d=>d.editorial).map(d=>[d.id,d.editorial]));
const rows=['a','b','c'].flatMap(group=>JSON.parse(fs.readFileSync('audits/phase4/research-'+group+'.json')));
if(rows.length!==20||new Set(rows.map(r=>r.id)).size!==20||selected.some(id=>!rows.some(r=>r.id===id)))throw Error('Research must cover exactly the next 20 selected IDs');
const alts={
 'casaroro-falls':'Casaroro Falls in Valencia, Negros Oriental',
 'cloud-nine-siargao':'Cloud 9 tower in General Luna, Siargao',
 'cuatro-islas':'Sunset seen from an island in the Cuatro Islas group, Leyte',
 'daranak-falls':'Daranak Falls in Tanay, Rizal',
 'fort-san-pedro-cebu':'Fort San Pedro in Cebu City',
 'fort-santiago':'Fort Santiago in Intramuros, Manila',
 'gota-beach':'Shoreline at Gota Beach in Caramoan, Camarines Sur',
 'great-santa-cruz-island':'Great Santa Cruz Island off Zamboanga City',
 'homonhon-island':'Homonhon Island in Guiuan, Eastern Samar, at sunset',
 'jawili-falls':'Jawili Falls in Tangalan, Aklan',
 'kalanggaman-island':'Kalanggaman Island in Palompon, Leyte',
 'katibawasan-falls':'Katibawasan Falls in Mambajao, Camiguin',
 'kawit-mary-magdalene':'St. Mary Magdalene Church in Kawit, Cavite',
 'kayangan-lake':'Kayangan Lake on Coron Island, Palawan',
 'lake-danao-ormoc':'Lake Danao near Ormoc in Leyte',
 'langun-gobingob-caves':'Stalagmites inside the Langun-Gobingob cave system in Samar',
 'macarthur-landing-park':'MacArthur Landing Memorial National Park in Palo, Leyte',
 'magellans-cross':'Magellan’s Cross pavilion in Cebu City',
 'malalison-island':'Malalison Island in Culasi, Antique',
 'malapascua-island':'Coastal lagoon scenery on Malapascua Island, Cebu'
};
for(const row of rows){
 row.phase=4;row.heroAlt=alts[row.id];row.blockingIssues=[...(row.blockingIssues||[])];
 if(row.id==='lake-danao-ormoc')row.tips=row.tips.map(t=>/Southern Leyte/.test(t)?'Use Ormoc, Leyte in inquiries and map searches to identify this Lake Danao.':t);
 if(row.id==='malalison-island')row.overview="Malalison, also called Mararison, is an island barangay of Culasi, Antique. A 2017 DSWD report describes its hilly landscape, fishing and tourism livelihoods, and community work on shoreline protection after storm damage. Use that community context when planning a visit, then ask local tourism contacts about today's boat access, visitor routes and community arrangements.";
 row.sources=(row.sources||[]).filter(s=>!s.corroborationOnly&&!/snippet.only|403.only|search.index.only/i.test(s.verificationMethod||''));
 if(!row.sources.length)row.blockingIssues.push('No fully read reliable source supports the new destination facts.');
 if(!row.location||!row.activities?.length||!row.tips?.length||!row.overview||row.overview.length<80)row.blockingIssues.push('Useful source-backed overview, location or planning content is incomplete.');
 for(const source of row.sources)if(!/^https:\/\//.test(source.url)||!source.title||!source.publisher||!source.checkedDate||!source.verifiedClaims?.length||!source.verificationMethod)throw Error('Missing provenance: '+row.id);
 const oldSource=baseline.catalog.find(d=>d.id===row.id).source;
 if(oldSource&&row.sources.length&&!row.sources.some(s=>s.url===oldSource)&&!row.sourceReplacement)row.sourceReplacement={previousURL:oldSource,reason:'Use the fully read source supporting this batch instead of implying that the previous general or unretrieved reference was fact-checked again. The original URL remains in the catalog and audit.'};
 for(const field of ['fees','hours','season'])if(row[field]&&!row.sources.some(s=>s.url===row[field].sourceURL))throw Error('Unattributed '+field+': '+row.id);
 if(['cuatro-islas','homonhon-island','malalison-island','malapascua-island'].includes(row.id))row.referencePointOnly=true;
 if(row.hours)row.hoursScope='destination';
 row.researchLimitations=(row.verificationGaps||[]).filter(g=>/403|404|returned|timed out|search.index|not counted|read but excluded/.test(g));
 row.verificationGaps=(row.verificationGaps||[]).filter(g=>!row.researchLimitations.includes(g));
 row.approvedForIndexing=row.blockingIssues.length===0;
 row.status=row.approvedForIndexing?'source-checked':row.sources.length?'source-checked-partial':'draft';
}
const batch=Object.fromEntries(selected.map(id=>[id,rows.find(r=>r.id===id)])),records={...previous,...batch};
// Recovery may only be applied by an independently recorded, verified decision.
const recoveryPath='audits/phase4/recovery-decision.json';
const recovery=fs.existsSync(recoveryPath)?JSON.parse(fs.readFileSync(recoveryPath)):{id:'balbalasang',recovered:false,reason:'Village-specific photographic identity and reuse evidence remain unresolved.'};
if(recovery.recovered){if(!recovery.photo?.src||!recovery.depictionEvidence||!fs.existsSync('public/'+recovery.photo.src))throw Error('Unsubstantiated recovery');throw Error('Recovery requires explicit integration of the verified asset and its historical regression checks.');}
fs.writeFileSync('public/editorial-enrichment.js',renderRegistry(records));
fs.writeFileSync('audits/phase4/enrichment.json',JSON.stringify({generated:new Date().toISOString(),batchSize:20,records:batch,combinedNotes:Object.keys(records).length,recovery},null,2));
console.log(JSON.stringify({batch:20,approved:rows.filter(r=>r.approvedForIndexing).length,blocked:rows.filter(r=>!r.approvedForIndexing).map(r=>({id:r.id,reasons:r.blockingIssues})),sourceURLs:new Set(rows.flatMap(r=>r.sources.map(s=>s.url))).size,recovery:recovery.recovered}));
