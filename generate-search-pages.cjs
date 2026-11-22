async function generate(){
await require('./scripts/audit-destination-seo.cjs').audit();
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto');
const root=path.join(__dirname,'public'),origin='https://lakbay.online',date=new Date().toISOString().slice(0,10);
const context=vm.createContext({document:{addEventListener(){}}});
for(const file of ['data.js','destinations-catalog.js','photos.js','photos-extra.js','stays.js','stays-catalog.js','lodging-directory.js','stay-photos.js','listing-flags.js','practical-data.js','editorial-enrichment.js','stays-ui.js'])vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),context);
const data=vm.runInContext('({places:DESTINATIONS,photos:DESTINATION_PHOTOS,stayPhotos:STAY_PHOTOS,practical:PRACTICAL_DATA,geo:DESTINATION_GEO})',context);
const {PROVINCES}=require('./province-coverage.cjs');
const provinceNames=d=>Array.isArray(d.provinces)?d.provinces:String(d.province||'').split(/\s*\/\s*/);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const abs=s=>new URL(s.replace(/^\//,''),origin+'/').href;
const guideURL=d=>origin+'/destinations/'+d.id+'/';
const ld=value=>'<script type="application/ld+json">'+JSON.stringify(value).replace(/</g,'\\u003c')+'</script>';
const nav='<header><a class="brand" href="/">✺ lakbay.</a><nav aria-label="Main navigation"><a class="nav" href="/">Explore & plan</a><a class="nav" href="/destinations/">Destinations</a><a class="nav" href="/provinces/">Provinces</a><a class="nav" href="/map.html">Map</a><a class="nav" href="/accommodation-directory.html">Stays</a></nav></header>';
const footer='<footer><a class="brand" href="/">✺ lakbay.</a><small>A growing, sourced Philippines travel guide. Confirm current access, fees, transport, and accommodation availability directly.<br><a href="/destinations/">All destinations</a> · <a href="/provinces/">Browse provinces</a> · <a href="/photo-credits.html">Destination photo credits</a> · <a href="/property-photo-sources.html">Property photo sources</a></small></footer>';
function head(title,description,url,image){return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#155c50"><title>'+esc(title)+'</title><meta name="description" content="'+esc(description)+'"><meta name="robots" content="index,follow,max-image-preview:large"><link rel="canonical" href="'+esc(url)+'"><meta property="og:type" content="website"><meta property="og:site_name" content="Lakbay"><meta property="og:title" content="'+esc(title)+'"><meta property="og:description" content="'+esc(description)+'"><meta property="og:url" content="'+esc(url)+'"><meta property="og:image" content="'+esc(image)+'"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="'+esc(title)+'"><meta name="twitter:description" content="'+esc(description)+'"><meta name="twitter:image" content="'+esc(image)+'"><link rel="stylesheet" href="/style.css"><link rel="stylesheet" href="/upgrade.css"><link rel="stylesheet" href="/search-pages.css"><link rel="icon" href="/icons/icon.svg"><link rel="manifest" href="/manifest.webmanifest"></head><body>';}
function practical(d){const p=data.practical[d.id]||{};return '<section><h2>Before you go</h2><p>Check fees, opening times, accessibility, and transport with the operator before traveling. Each field shows its verification status.</p><div class="practical-grid">'+[['entranceFee','Entrance & activity fees'],['openingHours','Opening hours'],['bestMonths','When to visit'],['accessibility','Accessibility'],['transportCost','Transport costs'],['bookingNotes','Booking & permits']].map(([key,label])=>{const v=p[key];return '<article class="practical-item"><h3>'+label+'</h3><p>'+esc(v?.text||'Not yet verified. Confirm with the site operator or local tourism office.')+'</p><small>'+esc(v?.status==='verified'?'Source checked':v?.status==='seasonal-guidance'?'Seasonal guidance':'Needs confirmation')+(p.checkedDate?' · '+esc(p.checkedDate):'')+'</small><a href="'+esc(v?.sourceURL||d.source||'https://philippines.travel/')+'" target="_blank" rel="noopener">Check source ↗</a></article>'}).join('')+'</div></section>';}
const seo=require('./lib/destination-seo.cjs');
const baseline=JSON.parse(fs.readFileSync(path.join(__dirname,'audits/destination-seo-baseline.json'))),currentAudit=JSON.parse(fs.readFileSync(path.join(__dirname,'audits/destination-seo-current-audit.json')));
const baselineByID=new Map(baseline.rows.map(r=>[r.id,r])),imageAudit=Object.fromEntries(currentAudit.rows.map(r=>[r.id,r.image])),reviews=[];
data.stays=id=>vm.runInContext('visibleDestinationStays('+JSON.stringify(id)+')',context);
data.sourceChecks=require('./lib/destination-catalog.cjs').loadCatalog().sourceChecks;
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

const groups={};for(const d of data.places)(groups[d.region]??=[]).push(d);
const areaNames=[...new Set(data.places.flatMap(provinceNames))].sort((a,b)=>a.localeCompare(b));
const directoryMeta=require('./lib/destination-directory-meta.json');
const directoryMain=require('./lib/destination-directory.cjs').renderDirectory({data,imageAudit,esc,photoAttribution:seo.photoAttribution});
const directory=head(directoryMeta.title,directoryMeta.description,origin+'/destinations/',abs(data.photos['el-nido'].src)).replace('</head>','<link rel="stylesheet" href="/destination-directory.css?rev=directory1"></head>')+nav.replace('class="nav" href="/destinations/"','class="nav active" aria-current="page" href="/destinations/"')+directoryMain+footer+ld({'@context':'https://schema.org','@type':'CollectionPage',name:'Philippines destinations',url:origin+'/destinations/',mainEntity:{'@type':'ItemList',numberOfItems:data.places.length,itemListElement:data.places.map((d,i)=>({'@type':'ListItem',position:i+1,url:guideURL(d),name:d.name}))}})+'<script src="/destination-directory.js?rev=directory1" defer></script></body></html>';
fs.writeFileSync(path.join(root,'destinations/index.html'),directory);

const provinceEntries=Object.entries(PROVINCES).flatMap(([region,names])=>names.map(name=>({name,region,places:data.places.filter(d=>provinceNames(d).includes(name))})));
const covered=provinceEntries.filter(p=>p.places.length>0).length;
const provinceDirectory=head('Philippines Provinces — Local Destinations & Towns | Lakbay','Browse provincial travel destinations across the Philippines, including islands, beaches, waterfalls, mountain towns, and heritage sites.',origin+'/provinces/',abs(data.photos['el-nido'].src))+nav+'<main class="travel-guide"><p class="eyebrow green">BEYOND THE CITY</p><h1>Find your province.<br>Discover its places.</h1><p class="guide-summary">Browse '+covered+' represented provinces and '+data.places.length+' destinations across Luzon, Visayas, and Mindanao.</p><p>Start with a province, then explore its towns, rural landscapes, islands, and cultural sites. This is a growing guide, not every attraction in the country. Province names follow the <a href="https://psa.gov.ph/classification/psgc/node" target="_blank" rel="noopener">Philippine Statistics Authority PSGC</a>.</p>'+Object.keys(PROVINCES).map(region=>'<section><h2>'+region+'</h2><div class="destination-index">'+provinceEntries.filter(p=>p.region===region).map(p=>{const featured=p.places.find(d=>d.municipality)||p.places[0],photo=featured&&data.photos[featured.id];return '<article class="destination-index-card"><a class="destination-index-link" href="/provinces/'+seo.provinceSlug(p.name)+'/">'+(photo?'<img src="/'+esc(photo.src)+'" alt="'+esc(featured.name+' in '+p.name)+'" loading="lazy" width="400" height="230">':'')+'<span class="destination-card-copy"><strong>'+esc(p.name)+'</strong><span>'+p.places.length+' destination'+(p.places.length===1?'':'s')+(featured?' · Featured: '+esc(featured.name):' · Research in progress')+'</span></span></a>'+(photo?'<small class="destination-card-credit">Photo: <a href="'+esc(photo.source)+'" target="_blank" rel="noopener">'+esc(photo.author)+'</a> · <a href="'+esc(photo.licenseURL)+'" target="_blank" rel="noopener">'+esc(photo.license)+'</a>'+seo.photoAttribution(photo)+'</small>':'')+'</article>';}).join('')+'</div></section>').join('')+'</main>'+footer+'</body></html>';
fs.mkdirSync(path.join(root,'provinces'),{recursive:true});fs.writeFileSync(path.join(root,'provinces/index.html'),provinceDirectory);

const allAreas=[...new Set(data.places.flatMap(provinceNames))].sort((a,b)=>a.localeCompare(b));
const officialProvinceNames=Object.values(PROVINCES).flat();
function areaCard(d){const photo=data.photos[d.id],image=imageAudit[d.id];return '<article class="destination-index-card"><a class="destination-index-link" href="/destinations/'+esc(d.id)+'/">'+(image.valid?'<img loading="lazy" decoding="async" src="/'+esc(photo.src)+'" alt="'+esc(d.editorial?.heroAlt||d.name+' — '+photo.title)+'" width="'+image.width+'" height="'+image.height+'">':d.editorial?.publishWithoutPhoto?'':'<span class="destination-photo-pending">Photograph awaiting review</span>')+'<span class="destination-card-copy"><strong>'+esc(d.name)+'</strong><span>'+esc(d.municipality||d.province)+' · '+esc(d.category)+'</span></span></a>'+(image.valid?'<small class="destination-card-credit">Photo: <a href="'+esc(photo.source)+'">'+esc(photo.author)+'</a> · <a href="'+esc(photo.licenseURL)+'">'+esc(photo.license)+'</a>'+seo.photoAttribution(photo)+'</small>':'')+'</article>';}
const provinceSearchCopy={
 Guimaras:{
  heading:'Guimaras tourist spots',
  description:'Explore Guisi Lighthouse, Alubihod Beach, Taklong Island National Marine Reserve and Roca Encantada with Lakbay’s Guimaras travel guides.',
  intro:'For a heritage stop in Nueva Valencia, start with <a href="/destinations/guisi-lighthouse/">Guisi Lighthouse</a>. Browse <a href="/destinations/alubihod-beach/">Alubihod Beach</a> and <a href="/destinations/taklong-marine-reserve/">Taklong Island National Marine Reserve</a> for coastal stops, and check each guide before arranging transfers or access.',
 },
 Aklan:{
  heading:'Aklan tourist spots',
  description:'Find Aklan tourist spots beyond Boracay, including Bakhawan Ecopark in Kalibo and Jawili Falls in Tangalan. Compare places to visit and plan your stops.',
  intro:'Looking for places to visit in Aklan besides Boracay? Compare the mangroves at <a href="/destinations/bakhawan-ecopark/">Bakhawan Ecopark in Kalibo</a> with <a href="/destinations/jawili-falls/">Jawili Falls in Tangalan</a>. Use the destination guides to check access before adding a mainland stop to your Boracay trip.',
 },
};
for(const area of allAreas){const places=data.places.filter(d=>provinceNames(d).includes(area)),slug=seo.provinceSlug(area),url=origin+'/provinces/'+slug+'/',cover=places.find(d=>imageAudit[d.id].valid);const copy=provinceSearchCopy[area];const html=seo.head({title:copy ? area+' Tourist Spots & Travel Guide | Lakbay' : area+' Destinations & Travel Guides | Lakbay',description:copy?.description||'Browse '+places.length+' destination'+(places.length===1?'':'s')+' in '+area+': '+places.slice(0,5).map(d=>d.name).join(', ')+'. Follow the travel guides to plan a visit.',url,image:cover?data.photos[cover.id].src:null})+nav+'<main class="travel-guide"><nav class="breadcrumbs" aria-label="Breadcrumb"><a href="/">Lakbay</a> / <a href="/provinces/">Provinces & areas</a> / <span aria-current="page">'+esc(area)+'</span></nav><p class="eyebrow green">LOCAL DESTINATIONS</p><h1>'+esc(copy?.heading||'Explore '+area+'.')+'</h1><p class="guide-summary">'+places.length+' destination'+(places.length===1?'':'s')+' in the Lakbay catalog.</p><p>'+esc(officialProvinceNames.includes(area)?'Province':'City or metropolitan area')+' guide. Select a destination for its introduction, highlights, access guidance and source links. This is a curated directory, not exhaustive coverage.</p>'+(copy?'<p>'+copy.intro+'</p>':'')+'<div class="destination-index">'+places.map(areaCard).join('')+'</div>'+require('./lib/editorial-content.cjs').provinceEditorial(places,area)+'<p><a href="/?province='+encodeURIComponent(area)+'">Explore '+esc(area)+' in the trip planner</a> · <a href="/destinations/?province='+encodeURIComponent(area)+'">Browse destinations in '+esc(area)+'</a></p></main>'+footer+ld({'@context':'https://schema.org','@type':'CollectionPage',name:area+' destinations',url,mainEntity:{'@type':'ItemList',numberOfItems:places.length,itemListElement:places.map((d,i)=>({'@type':'ListItem',position:i+1,name:d.name,url:guideURL(d)}))}})+'</body></html>';const dir=path.join(root,'provinces',slug);fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'index.html'),html);}
const extraAreas=allAreas.filter(a=>!officialProvinceNames.includes(a));if(extraAreas.length){const f=path.join(root,'provinces/index.html'),html=fs.readFileSync(f,'utf8');fs.writeFileSync(f,html.replace('</main>','<section><h2>City & metropolitan areas</h2><div class="destination-index">'+extraAreas.map(a=>'<a href="/provinces/'+seo.provinceSlug(a)+'/"><strong>'+esc(a)+'</strong></a>').join('')+'</div></section></main>'));}

fs.writeFileSync(path.join(root,'catalogue-summary.json'),JSON.stringify({destinations:data.places.length,provinces:provinceEntries.length,representedProvinces:covered,municipalityEntries:data.places.filter(d=>d.municipality).length},null,2));

const {buildTravelGuides,directoryLink}=require('./lib/travel-guides.cjs');
const travelGuideUrls=buildTravelGuides(root,data.places,data.photos,imageAudit,data.geo);
const directoryPath=path.join(root,'destinations/index.html');
const directoryHtml=fs.readFileSync(directoryPath,'utf8');
fs.writeFileSync(directoryPath,directoryHtml.replace('<div class="map-tools directory-tools">',directoryLink+'<div class="map-tools directory-tools">'));
const articleUrls=require('./lib/destination-articles.cjs').buildArticles(root,data.places,data.photos,imageAudit);
for(const id of Object.keys(require('./lib/search-priority-guides.cjs').planning)){
 const file=path.join(root,'destinations',id,'index.html');
 fs.writeFileSync(file,require('./lib/search-priority-guides.cjs').addPlanningQuestions(fs.readFileSync(file,'utf8'),id));
}
for(const id of Object.keys(require('./lib/destination-depth.cjs').guides)){
 const file=path.join(root,'destinations',id,'index.html'),destination=data.places.find(d=>d.id===id);
 if(!destination)throw Error('Unknown in-depth guide destination: '+id);
 fs.writeFileSync(file,require('./lib/destination-depth.cjs').addDepth(fs.readFileSync(file,'utf8'),id,destination.editorial));
}
const {stories,addDestinationStory}=require('./lib/destination-stories.cjs');
const readyDestinations=new Set(reviews.filter(review=>review.indexable&&review.status==='ready').map(review=>review.id));
for(const id of stories.keys()){
 if(!readyDestinations.has(id))throw Error('Story destination has not passed site review: '+id);
 const file=path.join(root,'destinations',id,'index.html');
 fs.writeFileSync(file,addDestinationStory(fs.readFileSync(file,'utf8'),id));
}
const urls=[origin+'/',origin+'/destinations/',origin+'/provinces/',origin+'/map.html',origin+'/accommodation-directory.html',...reviews.filter(r=>r.indexable&&r.status==='ready').map(r=>origin+r.path),...allAreas.map(a=>origin+'/provinces/'+seo.provinceSlug(a)+'/'),...travelGuideUrls,...articleUrls];
const xml='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n'+urls.map(url=>{const d=data.places.find(d=>guideURL(d)===url);return '<url><loc>'+esc(url)+'</loc>'+(d&&imageAudit[d.id].valid?'<image:image><image:loc>'+esc(abs(data.photos[d.id].src))+'</image:loc></image:image>':'')+'</url>'}).join('\n')+'\n</urlset>\n';
fs.writeFileSync(path.join(root,'sitemap.xml'),xml);
fs.writeFileSync(path.join(root,'robots.txt'),'User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /admin\nDisallow: /signin-with-chatgpt\nDisallow: /signout-with-chatgpt\nDisallow: /callback\nSitemap: '+origin+'/sitemap.xml\n');
let home=fs.readFileSync(path.join(root,'index.html'),'utf8');
if(!home.includes('class="nav" href="/destinations/"'))home=home.replace('<a class="nav" href="/provinces/">','<a class="nav" href="/destinations/">Destinations</a><a class="nav" href="/provinces/">');
fs.writeFileSync(path.join(root,'index.html'),home);
for(const file of ['map.html','accommodation-directory.html']){let html=fs.readFileSync(path.join(root,file),'utf8');html=html.replace(/<link rel="canonical"[^>]*>/g,'');html=html.replace('</head>','<link rel="canonical" href="'+origin+'/'+file+'"></head>');fs.writeFileSync(path.join(root,file),html);}
let admin=fs.readFileSync(path.join(root,'admin.html'),'utf8');if(!admin.includes('name="robots"'))admin=admin.replace('</head>','<meta name="robots" content="noindex,nofollow"></head>');fs.writeFileSync(path.join(root,'admin.html'),admin);

// Suppress unusable image references in directories, without assigning invented images.
const invalid=Object.entries(imageAudit).filter(([,p])=>!p.valid).map(([id])=>data.photos[id]?.src).filter(Boolean);
function tidy(dir){for(const entry of fs.readdirSync(dir,{withFileTypes:true})){const f=path.join(dir,entry.name);if(entry.isDirectory())tidy(f);else if(entry.name.endsWith('.html')){let html=fs.readFileSync(f,'utf8');html=html.replace(/<img\b[^>]*>/g,tag=>invalid.some(src=>tag.includes(src))?'<span class="destination-photo-pending">Photograph awaiting editorial review</span>':tag);fs.writeFileSync(f,html);}}}
tidy(path.join(root,'destinations'));tidy(path.join(root,'provinces'));
const {addPageCover,catalogPhoto,coversForPublicPages}=require('./lib/page-covers.cjs');
const featuredPhoto=catalogPhoto(data.places.find(place=>place.id==='el-nido'),data.photos,imageAudit);
for(const [file,figure] of Object.entries(coversForPublicPages(featuredPhoto))){
 const target=path.join(root,file), html=fs.readFileSync(target,'utf8');
 if(!/<img\b/i.test(html))fs.writeFileSync(target,addPageCover(html,figure));
}
const manifest={generated:new Date().toISOString(),productionDeployment:'Not authorized; local implementation only',totalRecords:data.places.length,existingPagesRetained:reviews.filter(r=>r.existing).length,newDestinationPages:reviews.filter(r=>!r.existing).length,readyForIndexing:reviews.filter(r=>r.status==='ready').length,editorialReview:reviews.filter(r=>r.status!=='ready').length,indexableDestinationPages:reviews.filter(r=>r.indexable).length,retainedIndexability:reviews.filter(r=>r.retainedIndexability).length,newProvinceAndAreaGuides:allAreas.length,sitemapURLs:urls.length,rows:reviews};
fs.writeFileSync(path.join(__dirname,'audits/destination-seo-manifest.json'),JSON.stringify(manifest,null,2));
fs.writeFileSync(path.join(__dirname,'audits/destination-editorial-review.csv'),'slug,name,status,indexable,issues,missing_fields\n'+reviews.map(r=>[r.id,r.name,r.status,r.indexable,r.issues.join('; '),r.missingFields.join('; ')].map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\n')+'\n');
console.log(JSON.stringify({...manifest,rows:undefined}));return manifest;

}
module.exports={generate};if(require.main===module)generate().catch(e=>{console.error(e);process.exitCode=1});
