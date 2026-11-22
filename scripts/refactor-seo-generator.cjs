// One-time, guarded refactor of the existing generator; the original is archived in audits.
const fs=require('node:fs'),assert=require('node:assert/strict');
const file='generate-search-pages.cjs';let s=fs.readFileSync(file,'utf8');assert(!s.includes('async function generate()'),'Generator already refactored');
const begin=s.indexOf('for(const d of data.places){\n const photo='),end=s.indexOf('\nconst groups=',begin);assert(begin>0&&end>begin);
s=s.slice(0,begin)+`const seo=require('./lib/destination-seo.cjs');
const baseline=JSON.parse(fs.readFileSync(path.join(__dirname,'audits/destination-seo-baseline.json'))),currentAudit=JSON.parse(fs.readFileSync(path.join(__dirname,'audits/destination-seo-current-audit.json')));
const baselineByID=new Map(baseline.rows.map(r=>[r.id,r])),imageAudit=Object.fromEntries(currentAudit.rows.map(r=>[r.id,r.image])),reviews=[];
data.stays=id=>vm.runInContext('visibleDestinationStays('+JSON.stringify(id)+')',context);
if(new Set(data.places.map(p=>p.id)).size!==data.places.length)throw Error('Duplicate IDs: generation aborted');
for(const d of data.places){
 if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(d.id))throw Error('Invalid slug: '+d.id);
 const f=path.join(root,'destinations',d.id,'index.html');
 if(fs.existsSync(f)){const old=fs.readFileSync(f,'utf8');for(const k of ['summary','description','access','tip'])if(!old.includes(esc(d[k])))throw Error('Existing page differs from catalog: '+d.id+' / '+k+'. Reconcile custom copy before regenerating.');}
}
for(const d of data.places){
 const review=seo.readiness(d,data,baselineByID.get(d.id),imageAudit[d.id]);
 reviews.push({id:d.id,name:d.name,path:'/destinations/'+d.id+'/',existing:!!baselineByID.get(d.id)?.existingPage,...review,missingFields:currentAudit.rows.find(r=>r.id===d.id).warnings,coordinateDisplay:seo.geoFor(d,data)?.precision||'unconfirmed'});
 const html=seo.renderDestination(d,{data,image:imageAudit[d.id],review}),dir=path.join(root,'destinations',d.id);fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'index.html'),html);
}
`+s.slice(end);
s=s.replace('Every destination has a photograph and source links.','Available photographs are credited; missing images and information are flagged for review.');
s=s.replace(`href="/destinations/?province='+encodeURIComponent(p.name)+'"`,`href="/provinces/'+seo.provinceSlug(p.name)+'/"`);
// Add real province/area routes; the original province directory remains available.
const provinceMarker="fs.writeFileSync(path.join(root,'catalogue-summary.json')";assert(s.includes(provinceMarker));
const provinceCode=`
const allAreas=[...new Set(data.places.flatMap(provinceNames))].sort((a,b)=>a.localeCompare(b));
const officialProvinceNames=Object.values(PROVINCES).flat();
function areaCard(d){const photo=data.photos[d.id],image=imageAudit[d.id];return '<article class="destination-index-card"><a class="destination-index-link" href="/destinations/'+esc(d.id)+'/">'+(image.valid?'<img loading="lazy" decoding="async" src="/'+esc(photo.src)+'" alt="'+esc(d.name+' — '+photo.title)+'" width="'+image.width+'" height="'+image.height+'">':'<span class="destination-photo-pending">Photograph awaiting review</span>')+'<span class="destination-card-copy"><strong>'+esc(d.name)+'</strong><span>'+esc(d.municipality||d.province)+' · '+esc(d.category)+'</span></span></a>'+(image.valid?'<small class="destination-card-credit">Photo: <a href="'+esc(photo.source)+'">'+esc(photo.author)+'</a> · <a href="'+esc(photo.licenseURL)+'">'+esc(photo.license)+'</a></small>':'')+'</article>';}
for(const area of allAreas){const places=data.places.filter(d=>provinceNames(d).includes(area)),slug=seo.provinceSlug(area),url=origin+'/provinces/'+slug+'/',cover=places.find(d=>imageAudit[d.id].valid);const html=seo.head({title:area+' Destinations & Travel Guides | Lakbay',description:'Browse '+places.length+' destination'+(places.length===1?'':'s')+' in '+area+': '+places.slice(0,5).map(d=>d.name).join(', ')+'. Follow the travel guides to plan a visit.',url,image:cover?data.photos[cover.id].src:null})+nav+'<main class="travel-guide"><nav class="breadcrumbs" aria-label="Breadcrumb"><a href="/">Lakbay</a> / <a href="/provinces/">Provinces & areas</a> / <span aria-current="page">'+esc(area)+'</span></nav><p class="eyebrow green">LOCAL DESTINATIONS</p><h1>Explore '+esc(area)+'.</h1><p class="guide-summary">'+places.length+' destination'+(places.length===1?'':'s')+' in the Lakbay catalog.</p><p>'+esc(officialProvinceNames.includes(area)?'Province':'City or metropolitan area')+' guide. Select a destination for its introduction, highlights, access guidance and source links. This is a curated directory, not exhaustive coverage.</p><div class="destination-index">'+places.map(areaCard).join('')+'</div><p><a href="/?province='+encodeURIComponent(area)+'">Explore '+esc(area)+' in the trip planner</a> · <a href="/destinations/?province='+encodeURIComponent(area)+'">Browse destinations in '+esc(area)+'</a></p></main>'+footer+ld({'@context':'https://schema.org','@type':'CollectionPage',name:area+' destinations',url,mainEntity:{'@type':'ItemList',numberOfItems:places.length,itemListElement:places.map((d,i)=>({'@type':'ListItem',position:i+1,name:d.name,url:guideURL(d)}))}})+'</body></html>';const dir=path.join(root,'provinces',slug);fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'index.html'),html);}
const extraAreas=allAreas.filter(a=>!officialProvinceNames.includes(a));if(extraAreas.length){const f=path.join(root,'provinces/index.html'),html=fs.readFileSync(f,'utf8');fs.writeFileSync(f,html.replace('</main>','<section><h2>City & metropolitan areas</h2><div class="destination-index">'+extraAreas.map(a=>'<a href="/provinces/'+seo.provinceSlug(a)+'/"><strong>'+esc(a)+'</strong></a>').join('')+'</div></section></main>'));}
`;
s=s.replace(provinceMarker,provinceCode+'\n'+provinceMarker);
const urlsStart=s.indexOf('const urls=['),urlsEnd=s.indexOf('\nconst xml=',urlsStart);assert(urlsStart>0&&urlsEnd>urlsStart);
s=s.slice(0,urlsStart)+`const urls=[origin+'/',origin+'/destinations/',origin+'/provinces/',origin+'/map.html',origin+'/accommodation-directory.html',...reviews.filter(r=>r.indexable).map(r=>origin+r.path),...allAreas.map(a=>origin+'/provinces/'+seo.provinceSlug(a)+'/')];`+s.slice(urlsEnd);
s=s.replace("+'<lastmod>'+date+'</lastmod>'",''); // Do not label build time as an editorial update.
s=s.replace("'<url><loc>'+esc(url)+'</loc><lastmod>'+date+'</lastmod>'","'<url><loc>'+esc(url)+'</loc>'");
s=s.replace("...(d?", "...(d?"); // No change; keep normal image-sitemap markup below.
s=s.replace("(d?'<image:image>","(d&&imageAudit[d.id].valid?'<image:image>");
const keyStart=s.indexOf('let keyFile='),adminStart=s.indexOf('let admin=',keyStart);assert(keyStart>0&&adminStart>keyStart);
s=s.slice(0,keyStart)+`let home=fs.readFileSync(path.join(root,'index.html'),'utf8');
if(!home.includes('class="nav" href="/destinations/"'))home=home.replace('<a class="nav" href="/provinces/">','<a class="nav" href="/destinations/">Destinations</a><a class="nav" href="/provinces/">');
fs.writeFileSync(path.join(root,'index.html'),home);
for(const file of ['map.html','accommodation-directory.html']){let html=fs.readFileSync(path.join(root,file),'utf8');html=html.replace(/<link rel="canonical"[^>]*>/g,'');html=html.replace('</head>','<link rel="canonical" href="'+origin+'/'+file+'"></head>');fs.writeFileSync(path.join(root,file),html);}
`+s.slice(adminStart);
const headerStart=s.indexOf("fs.writeFileSync(path.join(root,'_headers')");if(headerStart>0)s=s.slice(0,headerStart); // Hostinger uses .htaccess; do not generate stale Netlify headers.
s+=`
// Suppress unusable image references in directories, without assigning invented images.
const invalid=Object.entries(imageAudit).filter(([,p])=>!p.valid).map(([id])=>data.photos[id]?.src).filter(Boolean);
function tidy(dir){for(const entry of fs.readdirSync(dir,{withFileTypes:true})){const f=path.join(dir,entry.name);if(entry.isDirectory())tidy(f);else if(entry.name.endsWith('.html')){let html=fs.readFileSync(f,'utf8');html=html.replace(/<img\\b[^>]*>/g,tag=>invalid.some(src=>tag.includes(src))?'<span class="destination-photo-pending">Photograph awaiting editorial review</span>':tag);fs.writeFileSync(f,html);}}}
tidy(path.join(root,'destinations'));tidy(path.join(root,'provinces'));
const manifest={generated:new Date().toISOString(),productionDeployment:'Not authorized; local implementation only',totalRecords:data.places.length,existingPagesRetained:reviews.filter(r=>r.existing).length,newDestinationPages:reviews.filter(r=>!r.existing).length,readyForIndexing:reviews.filter(r=>r.status==='ready').length,editorialReview:reviews.filter(r=>r.status!=='ready').length,indexableDestinationPages:reviews.filter(r=>r.indexable).length,retainedIndexability:reviews.filter(r=>r.retainedIndexability).length,newProvinceAndAreaGuides:allAreas.length,sitemapURLs:urls.length,rows:reviews};
fs.writeFileSync(path.join(__dirname,'audits/destination-seo-manifest.json'),JSON.stringify(manifest,null,2));
fs.writeFileSync(path.join(__dirname,'audits/destination-editorial-review.csv'),'slug,name,status,indexable,issues,missing_fields\\n'+reviews.map(r=>[r.id,r.name,r.status,r.indexable,r.issues.join('; '),r.missingFields.join('; ')].map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\\n')+'\\n');
console.log(JSON.stringify({...manifest,rows:undefined}));return manifest;
`;
s='async function generate(){\nawait require(\'./scripts/audit-destination-seo.cjs\').audit();\n'+s+'\n}\nmodule.exports={generate};if(require.main===module)generate().catch(e=>{console.error(e);process.exitCode=1});\n';
fs.writeFileSync(file,s);console.log('Refactored the existing generator to use the shared destination template.');
