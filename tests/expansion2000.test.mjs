import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import {createHash} from 'node:crypto';
import {createRequire} from 'node:module';
import {staticSiteHandler} from '../lib/static-site-server.mjs';
const require=createRequire(import.meta.url),fresh=require('../lib/destination-articles-expansion2000.cjs');
const following=[...require('../lib/destination-articles-expansion002.cjs'),...require('../lib/destination-articles-expansion003.cjs'),...require('../lib/destination-articles-expansion004.cjs'),...require('../lib/destination-articles-expansion005.cjs')];
const {articles,routeFor,insertArticleLinks}=require('../lib/destination-articles.cjs'),{words}=require('../scripts/audit-content-depth.cjs'),{esc}=require('../lib/destination-seo.cjs');
const base='audits/seo-expansion-2000-20261121',baseline=JSON.parse(fs.readFileSync(base+'/baseline.json')),evidence=JSON.parse(fs.readFileSync(base+'/source-review.json'));
const read=route=>fs.readFileSync('dist'+route+(route.endsWith('/')?'index.html':''),'utf8');

test('expansion scope is explicitly 2000 new pages, with the first five reviewed articles retained',()=>{
 const tracker=JSON.parse(fs.readFileSync(base+'/project-status.json'));
 assert.equal(tracker.targetNewPages,2000);assert.equal(tracker.proseWordsPerPage,2500);assert.equal(tracker.targetProseWords,5000000);
 assert.equal(fresh.length,5);assert.equal(articles.length,baseline.articleSlugs.length+fresh.length+following.length);
 assert.equal(tracker.unassignedTopics,2000-tracker.selectedTopics.length);assert.equal(tracker.remainingToPublish,2000-tracker.newlyPublished);
 assert(tracker.newlyPublished>=fresh.length&&tracker.newlyPublished<=tracker.selectedTopics.length);assert(!fs.existsSync('dist/articles/seo-page-2000.html'));
});

test('each commissioned article has exactly 2500 prose words, a distinct intent and evidence with declared limits',()=>{
 const paragraphs=new Set(articles.filter(a=>!fresh.includes(a)).flatMap(a=>[a.intro,...a.sections.flatMap(s=>s[1])]));
 for(const a of fresh){
  assert(!baseline.articleSlugs.includes(a.slug));assert(a.intent&&a.keyword);assert.equal(a.reviewedOn,'2026-11-21');
  const ps=[a.intro,...a.sections.flatMap(s=>s[1])];assert.equal(words(ps.join(' ')),2500,a.slug);
  for(const p of ps){assert(!paragraphs.has(p),'Repeated paragraph '+a.slug);paragraphs.add(p);}
  const e=evidence.articles.find(e=>e.slug===a.slug);assert(e.verifiedClaims.length>=2);assert.equal(e.volume,null);
  assert.equal(e.sources.length,a.sources.length);for(const s of e.sources){assert(s.verificationMethod&&s.verifiedClaims.length);assert.equal(s.checkedDate,'2026-11-21');assert.equal(s.currentAccessVerified,false);}
 }
 for(const key of ['slug','title','description'])assert.equal(new Set(articles.map(a=>a[key])).size,articles.length,key);
});

test('expansion renders complete canonical HTML, indexable metadata and Article and breadcrumb JSON-LD',()=>{
 for(const a of fresh){const html=read(routeFor(a));
  assert.equal((html.match(/<h1\b/g)||[]).length,1);assert(html.includes('rel="canonical" href="https://lakbay.online'+routeFor(a)+'"'));
  assert(html.includes('<title>'+esc(a.title)+' | Lakbay</title>'));assert(html.includes('name="description" content="'+esc(a.description)+'"'));
  assert(html.includes('property="og:type" content="article"'));assert(!/name="robots"[^>]*noindex/.test(html));
  for(const p of [a.intro,...a.sections.flatMap(s=>s[1])])assert(html.includes(esc(p)));
  const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(ids.length,new Set(ids).size);
  for(const m of html.matchAll(/href="#([^"]+)"/g))assert(ids.includes(m[1]));
  const graph=JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
  assert.equal(graph.find(n=>n['@type']==='Article').wordCount,2500);assert(graph.some(n=>n['@type']==='BreadcrumbList'));
 }
});

test('all seven article photographs retain exact depiction, credit, license and working local files',()=>{
 for(const a of fresh){const html=read(routeFor(a)),record=evidence.articles.find(e=>e.slug===a.slug);
  assert.equal((html.match(/<figure\b/g)||[]).length,record.photos.length);assert(html.includes('alt="'+esc(a.cover.alt)+'"'));
  for(const p of record.photos){assert(p.author&&p.source&&p.licenseURL&&p.depictionEvidence);assert.equal(p.license,'CC BY-SA 4.0');assert(fs.statSync('dist/'+p.src).size>1000);assert(html.includes(esc(p.source)));assert(html.includes(esc(p.licenseURL)));assert(html.includes(esc(p.author)));}
  assert.equal((html.match(/loading="lazy"/g)||[]).length,(a.inlineImages||[]).length);
 }
 const callao=read(routeFor(fresh.find(a=>a.id==='callao-cave')));assert(callao.includes('https://commons.wikimedia.org/wiki/User:Schadow1'));assert(callao.includes('© Ervin Malicdem, 2013'));
 const siargao=read(routeFor(fresh.find(a=>a.id==='siargao')));assert(siargao.includes('Magpupungko Beach at high tide; this image does not show exposed low-tide pools'));
});

test('all 66 older article files and unrelated routes remain byte-for-byte unchanged; additions are scoped',()=>{
 const changed=baseline.pages.filter(p=>createHash('sha256').update(fs.readFileSync(p.file)).digest('hex')!==p.hash).map(p=>p.file).sort();
 assert.deepEqual(changed,['dist/travel-guides.html',...[...fresh,...following].map(a=>'dist/destinations/'+a.id+'/index.html')].sort());
 for(const a of fresh)assert.equal(read('/destinations/'+a.id+'/'),insertArticleLinks(fs.readFileSync(base+'/before-local/destinations/'+a.id+'/index.html','utf8'),a));
 let hub=read('/travel-guides.html');for(const a of [...fresh,...following]){hub=hub.replace('<li><a href="'+routeFor(a)+'">'+esc(a.title)+'</a><p>'+esc(a.description)+'</p></li>','');for(const [,url] of a.destinationLinks)assert(fs.existsSync('dist'+url+'index.html'));assert(fs.existsSync('dist'+a.related[0]+'index.html'));}
 assert.equal(hub,fs.readFileSync(base+'/before-local/travel-guides.html','utf8'));
 assert.equal(read('/sitemap.xml'),baseline.sitemap.replace('</urlset>',[...fresh,...following].map(a=>'<url><loc>https://lakbay.online'+routeFor(a)+'</loc></url>').join('\n')+'\n</urlset>'));
 assert.equal(read('/ads.txt').trim(),'google.com, pub-4109344249041101, DIRECT, f08c47fec0942fa0');
});

test('all new guides support direct HTTP 200 loading and unknown article paths return a proper 404',async()=>{
 const server=http.createServer(staticSiteHandler('dist'));await new Promise(r=>server.listen(0,'127.0.0.1',r));
 try{const origin='http://127.0.0.1:'+server.address().port;for(const a of fresh){const r=await fetch(origin+routeFor(a));assert.equal(r.status,200);assert((await r.text()).includes(esc(a.intro)));}assert.equal((await fetch(origin+'/articles/does-not-exist-expansion2000.html')).status,404);}finally{await new Promise(r=>server.close(r));}
});

test('new guides pass cross-catalog duplication checks without claiming search-engine spam certification',()=>{
 const report=JSON.parse(fs.readFileSync(base+'/duplication-report.json'));assert.equal(report.newArticles,5);assert.equal(report.totalArticles,baseline.articleSlugs.length+fresh.length);
 assert.deepEqual(report.exactDuplicateParagraphs,[]);assert.deepEqual(report.duplicateTitles,[]);assert.deepEqual(report.duplicateDescriptions,[]);assert(report.nearestPairs[0].jaccard<0.12);
});
