const fs=require('node:fs');
const selected=require('../audits/phase2/editorial-audit.json').rows.filter(r=>r.selectedBatch).map(r=>r.id);
const rows=['a','b','c'].flatMap(group=>JSON.parse(fs.readFileSync('audits/phase2/research-'+group+'.json')));
if(rows.length!==20||new Set(rows.map(r=>r.id)).size!==20||selected.some(id=>!rows.some(r=>r.id===id)))throw Error('Research must cover exactly the selected 20 destinations');
const extraFile='audits/phase2/boracay-locality-source.json';
for(const row of rows){
 row.corroboratingSources=row.sources.filter(s=>/search.index|indexed text/i.test(s.verificationMethod||''));
 row.sources=row.sources.filter(s=>!row.corroboratingSources.includes(s));
 if(row.id==='boracay'&&fs.existsSync(extraFile)){const proof=JSON.parse(fs.readFileSync(extraFile));row.sources.push(proof);}
 if(row.id==='boracay'&&!row.sources.some(s=>s.verifiedClaims.some(c=>/Malay/.test(c)))){
  delete row.municipality;row.location='Boracay Island, Aklan. Keep the island separate from the mainland airport and jetty transfer points.';
  row.verificationGaps.push('Malay municipality reference was available only in restricted/indexed source text; exact administrative locality awaits a fully readable primary source.');
 }
 if(row.id==='mayon')delete row.municipality; // Mixed city/volcano scope, not a single municipality.
 row.status='source-checked';
 row.withholdCoordinates=['batad','puerto-princesa'].includes(row.id);
 if(row.id==='baguio')row.scopeNote='Baguio is a highly urbanized city in CAR; Benguet is the retained travel-browsing group.';
 if(row.id==='iloilo')row.scopeNote='Iloilo City is a highly urbanized city; its province grouping is for travel browsing.';
 if(row.sources.length===0||row.overview.length<80)throw Error('Missing source-checked material: '+row.id);
 for(const s of row.sources)if(!s.url.startsWith('https://')||!s.checkedDate||!s.verifiedClaims?.length)throw Error('Incomplete provenance: '+row.id);
}
const records=Object.fromEntries(selected.map(id=>[id,rows.find(r=>r.id===id)]));
const script='// Additive Phase 2 notes: original catalog descriptions, URLs and metadata are retained.\n// Source-read dates establish provenance, not live availability or guaranteed current prices.\nconst DESTINATION_ENRICHMENT='+JSON.stringify(records,null,2)+';\nfor(const destination of DESTINATIONS){\n const notes=DESTINATION_ENRICHMENT[destination.id];if(!notes)continue;\n destination.editorial=notes;\n if(!destination.source)destination.source=notes.sources[0].url;\n if(!destination.sourceName)destination.sourceName=notes.sources[0].publisher;\n if(notes.municipality&&!destination.municipality)destination.municipality=notes.municipality;\n if(notes.adminRegion)destination.adminRegion=notes.adminRegion;\n if(notes.withholdCoordinates&&typeof DESTINATION_GEO!=="undefined")delete DESTINATION_GEO[destination.id];\n}\n';
fs.writeFileSync('public/editorial-enrichment.js',script);
fs.writeFileSync('audits/phase2/enrichment.json',JSON.stringify({generated:new Date().toISOString(),batchSize:20,records},null,2));
console.log(JSON.stringify({batch:rows.length,readSources:rows.reduce((n,r)=>n+r.sources.length,0),uniqueReadSourceURLs:new Set(rows.flatMap(r=>r.sources.map(s=>s.url))).size,corroboratingOnly:rows.reduce((n,r)=>n+r.corroboratingSources.length,0),verifiedTransport:rows.filter(r=>r.transport).length,publishedFees:rows.filter(r=>r.fees).length,publishedHours:rows.filter(r=>r.hours).length}));
