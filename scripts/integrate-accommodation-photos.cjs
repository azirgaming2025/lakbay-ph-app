const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const sharp=require('../../LakbayOnline/node_modules/sharp');
const root=path.resolve('public'),context=vm.createContext({});
for(const file of ['data.js','destinations-catalog.js','stays.js','stays-catalog.js','lodging-directory.js','stay-photos.js'])vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),context);
const data=vm.runInContext('({properties:LODGING_PROPERTIES,photos:STAY_PHOTOS})',context);
const targetIDs=new Set([1,2,3].flatMap(n=>JSON.parse(fs.readFileSync('photo-completion/batch-'+n+'.json')).map(p=>p.id)));
const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const publicURL=value=>{const u=new URL(value);assert(['http:','https:'].includes(u.protocol)&&!u.username&&!u.password,'Invalid source URL');return u.href};
const records={};
for(const group of ['one','two','three','owner']){const file='photo-completion/'+group+'/results.json';if(!fs.existsSync(file))continue;for(const [id,record]of Object.entries(JSON.parse(fs.readFileSync(file)))){assert(targetIDs.has(id),'Unexpected property '+id);assert(!records[id],'Property researched twice: '+id);records[id]=record;}}
const updates={},hashes=new Map();
(async()=>{for(const [id,record]of Object.entries(records)){
 const property=data.properties.find(p=>p.id===id);assert(property,id);
 assert(typeof record.details==='string'&&record.details.trim().length>=45,'Missing specific details for '+id);
 assert(record.detailsSource&&record.source&&record.author&&record.rights,'Incomplete attribution '+id);
 publicURL(record.detailsSource);publicURL(record.source);publicURL(record.imageURL);
 assert(fs.existsSync(record.imagePath),'Missing downloaded file '+id);
 const bytes=fs.readFileSync(record.imagePath),metadata=await sharp(bytes).metadata();await sharp(bytes).stats();assert(metadata.width>=300&&metadata.height>=200,'Small image '+id);
 const hash=crypto.createHash('sha256').update(bytes).digest('hex');assert(!hashes.has(hash),'Duplicate photograph '+id+' / '+hashes.get(hash));hashes.set(hash,id);
 const src='images/stays/complete-20261105/'+id+'.jpg';fs.mkdirSync(path.join(root,path.dirname(src)),{recursive:true});await sharp(bytes).rotate().resize({width:1200,height:1100,fit:'inside',withoutEnlargement:true}).jpeg({quality:77,mozjpeg:true}).toFile(path.join(root,src));
 data.photos[id]={src,source:record.source,imageURL:record.imageURL,author:record.author,rights:record.rights,alt:record.alt||property.name+' accommodation',checked:'2026-11-05',checkedDate:'2026-11-05',...(record.photoDate?{photoDate:record.photoDate}:{})};
 updates[id]={details:record.details,detailsSource:record.detailsSource,detailsChecked:'2026-11-05'};
 if(id==='lodging-darigold-sibuyan')Object.assign(updates[id],{website:'',source:record.source,sourceURL:record.source,sourceKind:'Public property listing'});
 if(Array.isArray(record.phones)&&record.phones.length&&record.phoneSource){publicURL(record.phoneSource);updates[id].phones=record.phones;updates[id].phoneSource=record.phoneSource;}
 Object.assign(property,updates[id]);
 }
 const detailOnly='photo-completion/owner/details-only.json';if(fs.existsSync(detailOnly)){for(const [id,record]of Object.entries(JSON.parse(fs.readFileSync(detailOnly)))){assert(targetIDs.has(id));assert(record.details?.length>=45);publicURL(record.detailsSource);updates[id]={details:record.details,detailsSource:record.detailsSource,detailsChecked:'2026-11-05'};Object.assign(data.properties.find(p=>p.id===id),updates[id]);}}
 const catalogue=path.join(root,'lodging-directory.js'),marker='// Accommodation photo-completion details, 2026-11-05';const old=fs.readFileSync(catalogue,'utf8').split(marker)[0].trimEnd();fs.writeFileSync(catalogue,old+'\n\n'+marker+'\nconst ACCOMMODATION_DETAIL_UPDATES = '+JSON.stringify(updates,null,2)+';\nfor(const property of LODGING_PROPERTIES){if(ACCOMMODATION_DETAIL_UPDATES[property.id])Object.assign(property,ACCOMMODATION_DETAIL_UPDATES[property.id]);}\n');
 fs.writeFileSync(path.join(root,'stay-photos.js'),'const STAY_PHOTOS = '+JSON.stringify(data.photos,null,2)+';\n');
 const missing=data.properties.filter(p=>!data.photos[p.id]);const coverage={checked:'2026-11-05',properties:data.properties.length,withPhotos:Object.keys(data.photos).length,withoutPhotos:missing.length,addedThisUpdate:Object.keys(records).length,detailsUpdated:Object.keys(updates).length,missing:missing.map(p=>({id:p.id,name:p.name,source:p.source}))};fs.writeFileSync(path.join(root,'property-photo-coverage.json'),JSON.stringify(coverage,null,2));
 fs.writeFileSync(path.join(root,'property-photo-sources.html'),'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Property photo sources — Lakbay</title><link rel="stylesheet" href="/style.css"></head><body><main class="credit-page"><a href="/">← Lakbay</a><h1>Property photographs</h1><p>Source-credited photographs of listed properties. Rights remain with the image owners. Historical photographs do not guarantee current room condition or availability. Images may be resized and cropped.</p><div class="credit-grid">'+data.properties.filter(p=>data.photos[p.id]).map(property=>{const photo=data.photos[property.id];return '<article class="credit-item" id="'+escape(property.id)+'"><img loading="lazy" src="/'+escape(photo.src)+'" alt="'+escape(photo.alt||property.name)+'"><h2>'+escape(property.name)+'</h2><p>'+escape(photo.author||'Source publisher')+'</p><p>'+escape(photo.rights||photo.credit||'Rights retained by source owner.')+'</p>'+(photo.photoDate?'<p>Photographed: '+escape(photo.photoDate)+'</p>':'')+'<a href="'+escape(photo.source)+'" target="_blank" rel="noopener">Photo source ↗</a></article>'}).join('')+'</div></main></body></html>');
 fs.mkdirSync('audits',{recursive:true});fs.writeFileSync('audits/accommodation-completion-20261105.json',JSON.stringify({coverage,updatedIDs:Object.keys(records),detailsIDs:Object.keys(updates),unresolvedIDs:[...targetIDs].filter(id=>!records[id])},null,2));
 console.log(JSON.stringify(coverage));
})();
