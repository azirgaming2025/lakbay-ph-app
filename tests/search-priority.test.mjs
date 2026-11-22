import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import {createRequire} from 'node:module';
import {staticSiteHandler} from '../lib/static-site-server.mjs';
const require=createRequire(import.meta.url);
const {loadCatalog}=require('../lib/destination-catalog.cjs');
const {metadata,planning,addPlanningQuestions}=require('../lib/search-priority-guides.cjs');
const {esc,geoFor}=require('../lib/destination-seo.cjs');
const ids=Object.keys(metadata),data=loadCatalog();
const read=p=>fs.readFileSync('dist/'+p,'utf8');
const baseline=JSON.parse(fs.readFileSync('audits/search-upgrade-20261119/baseline.json'));
const locations=xml=>[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);

test('priority upgrades preserve all sitemap URLs, original destination copy and indexability',()=>{
 const additions=require('../lib/new-longform-articles.cjs').map(a=>'https://lakbay.online/articles/'+a.slug+'.html');
 assert.deepEqual(locations(read('sitemap.xml')),locations(baseline.sitemap).concat(additions));
 for(const id of ids){
  const html=read(`destinations/${id}/index.html`),before=baseline.records.find(d=>d.id===id);
  for(const key of ['description','summary','access','tip'])assert(html.includes(esc(before[key])),id+' '+key);
  assert.equal((html.match(/<h1\b/g)||[]).length,1);
  assert(html.includes(`rel="canonical" href="https://lakbay.online/destinations/${id}/"`));
  assert(!/name="robots"[^>]*noindex/.test(html));
 }
});
test('priority metadata is distinct and all new planning links and anchors resolve',()=>{
 assert.equal(new Set(Object.values(metadata).map(v=>v.title)).size,5);
 assert.equal(new Set(Object.values(metadata).map(v=>v.description)).size,5);
 for(const id of ids){
  const html=read(`destinations/${id}/index.html`);
  assert(html.includes('<title>'+esc(metadata[id].title)+'</title>'));
  assert(html.includes('name="description" content="'+esc(metadata[id].description)+'"'));
  assert.equal((html.match(/id="visit-questions"/g)||[]).length,1);
  assert.throws(()=>addPlanningQuestions(html,id),/Duplicate/);
  for(const [,route] of planning[id].links){assert(html.includes('href="'+route+'"'));assert(fs.existsSync('dist'+route+(route.endsWith('/')?'index.html':'')),route);}
 }
});
test('source correction and operational uncertainty survive generation without invented offers or exact entrance pins',()=>{
 const kapur=data.places.find(d=>d.id==='kapurpurawan');
 assert.equal(kapur.municipality,'Burgos');
 assert.equal(kapur.source,'https://app.philippines.travel/experiences/kapurpurawan-limestone-formation');
 for(const id of ids){
  const d=data.places.find(d=>d.id===id),html=read(`destinations/${id}/index.html`);
  assert.equal(d.editorial.approvedForIndexing,true);
  assert(d.editorial.verificationGaps.length);
  for(const s of d.editorial.sources)assert(s.checkedDate&&s.verifiedClaims.length&&s.verificationMethod);
  assert(!html.includes('"offers"'));
 }
 const pason=data.places.find(d=>d.id==='pasonanca-natural-park');
 assert.equal(geoFor(pason,data).precision,'area-center');
 assert(!read('destinations/pasonanca-natural-park/index.html').includes('"@type":"GeoCoordinates"'));
 assert(!read('destinations/cantabon-cave/index.html').includes('class="guide-photo"'));
});
test('www host redirects preserve deep paths, encoding and queries while apex routes remain directly accessible',async()=>{
 const server=http.createServer(staticSiteHandler('dist'));
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 try{
  const request=(route,host)=>new Promise((resolve,reject)=>{
   const req=http.get({hostname:'127.0.0.1',port:server.address().port,path:route,headers:{Host:host}},res=>{res.resume();res.once('end',()=>resolve({status:res.statusCode,location:res.headers.location}));});
   req.once('error',reject);
  });
  for(const route of ['/','/destinations/tukuran-falls/?ref=search&group=family','/destinations/kapurpurawan/index.html?name=a%20b','/sitemap.xml']){
   const r=await request(route,'www.lakbay.online');
   assert.equal(r.status,301);assert.equal(r.location,'https://lakbay.online'+route);
  }
  const r=await request('/destinations/tukuran-falls/','lakbay.online');
  assert.equal(r.status,200);
 }finally{await new Promise(resolve=>server.close(resolve));}
 const rules=read('.htaccess');assert(rules.includes('^www\\.lakbay\\.online'));assert(rules.includes('https://lakbay.online%{REQUEST_URI} [R=301,L,NE]'));
});
