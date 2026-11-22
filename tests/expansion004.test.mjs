import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import {createHash} from 'node:crypto';
import {createRequire} from 'node:module';
import {execFileSync} from 'node:child_process';
import {staticSiteHandler} from '../lib/static-site-server.mjs';
const require=createRequire(import.meta.url),fresh=require('../lib/destination-articles-expansion004.cjs');
const {articles,routeFor,insertArticleLinks}=require('../lib/destination-articles.cjs'),{words}=require('../scripts/audit-content-depth.cjs'),{esc}=require('../lib/destination-seo.cjs');
const following=require('../lib/destination-articles-expansion005.cjs');
const base='audits/seo-expansion-004-20261122',baseline=JSON.parse(fs.readFileSync(base+'/baseline.json')),evidence=JSON.parse(fs.readFileSync(base+'/source-review.json'));
const read=route=>fs.readFileSync('dist'+route+(route.endsWith('/')?'index.html':''),'utf8');

test('fourth expansion adds three complete 2500-word guides with distinct reader purposes',()=>{
 assert.equal(fresh.length,3);assert.equal(articles.length,baseline.articleSlugs.length+fresh.length+following.length);
 for(const a of fresh){assert(!baseline.articleSlugs.includes(a.slug));assert(a.intent&&a.keyword);assert.equal(a.reviewedOn,'2026-11-22');assert.equal(words([a.intro,...a.sections.flatMap(s=>s[1])].join(' ')),2500);assert(a.sections.length>=10);}
 for(const key of ['slug','title','description'])assert.equal(new Set(articles.map(a=>a[key])).size,articles.length,key);
});

test('fourth expansion records honest primary-source retrieval limits and no invented performance data',()=>{
 for(const a of fresh){const e=evidence.articles.find(e=>e.slug===a.slug);assert.equal(e.volume,null);assert(e.verifiedClaims.length>=3);assert.equal(e.sources.length,a.sources.length);
  for(const s of e.sources){assert.equal(s.checkedDate,'2026-11-22');assert(s.verificationMethod&&s.verifiedClaims.length);assert.equal(s.currentAccessVerified,false);}
 }
 const baler=evidence.articles.find(a=>a.id==='museo-de-baler');assert(baler.sources[1].verificationMethod.includes('archive/home page'));assert(baler.sources[3].verificationMethod.includes('502'));
 const lake=evidence.articles.find(a=>a.id==='sampaloc-lake');assert(lake.sources[2].verificationMethod.includes('indexed'));assert(lake.sources[2].verificationMethod.includes('timed out'));
});

test('fourth expansion images retain creator, reusable licence, exact depiction and historical dates',()=>{
 const media=JSON.parse(fs.readFileSync(base+'/media-review.json')).images;
 for(const a of fresh){const e=evidence.articles.find(e=>e.slug===a.slug),p=e.photos[0],m=media.find(m=>m.id===a.id),h=read(routeFor(a));
  assert.equal(m.license,p.license);assert(m.creator.includes(p.author));assert(/^CC BY(?:-SA)? /.test(p.license));assert(p.visualReview&&p.depictionEvidence);
  assert.equal(createHash('sha256').update(fs.readFileSync('dist/'+p.src)).digest('hex'),p.localSHA256);
  for(const s of [p.source,p.licenseURL,p.author,a.cover.alt])assert(h.includes(esc(s)));
 }
 const church=read(routeFor(fresh.find(a=>a.id==='baclayon-church'))),baler=read(routeFor(fresh.find(a=>a.id==='museo-de-baler')));
 assert(church.includes('14 February 2013, before the October earthquake'));assert(baler.includes('photographed in 2011'));assert(baler.includes('this is not the National Museum'));
});

test('fourth expansion renders unique canonical indexable HTML, complete prose and supported JSON-LD',()=>{
 for(const a of fresh){const h=read(routeFor(a));assert.equal((h.match(/<h1\b/g)||[]).length,1);assert(h.includes('rel="canonical" href="https://lakbay.online'+routeFor(a)+'"'));
  assert(h.includes('<title>'+esc(a.title)+' | Lakbay</title>'));assert(h.includes('name="description" content="'+esc(a.description)+'"'));assert(h.includes('property="og:type" content="article"'));assert(!/name="robots"[^>]*noindex/.test(h));
  for(const p of [a.intro,...a.sections.flatMap(s=>s[1])])assert(h.includes(esc(p)));
  const ids=[...h.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(ids.length,new Set(ids).size);for(const m of h.matchAll(/href="#([^"]+)"/g))assert(ids.includes(m[1]));
  const graph=JSON.parse(h.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];assert.equal(graph.find(n=>n['@type']==='Article').wordCount,2500);assert(graph.some(n=>n['@type']==='BreadcrumbList'));
 }
});

test('fourth expansion preserves all 78 older article files and scopes changes to three backlinks and the hub',()=>{
 const changed=baseline.pages.filter(p=>createHash('sha256').update(fs.readFileSync(p.file)).digest('hex')!==p.hash).map(p=>p.file).sort();
 assert.deepEqual(changed,['dist/travel-guides.html',...[...fresh,...following].map(a=>'dist/destinations/'+a.id+'/index.html')].sort());
 for(const a of fresh)assert.equal(read('/destinations/'+a.id+'/'),insertArticleLinks(fs.readFileSync(base+'/before-local/destinations/'+a.id+'/index.html','utf8'),a));
 let hub=read('/travel-guides.html');for(const a of [...fresh,...following]){hub=hub.replace('<li><a href="'+routeFor(a)+'">'+esc(a.title)+'</a><p>'+esc(a.description)+'</p></li>','');for(const [,u] of a.destinationLinks)assert(fs.existsSync('dist'+u+'index.html'));assert(fs.existsSync('dist'+a.related[0]+'index.html'));}
 assert.equal(hub,fs.readFileSync(base+'/before-local/travel-guides.html','utf8'));
 assert.equal(read('/sitemap.xml'),baseline.sitemap.replace('</urlset>',[...fresh,...following].map(a=>'<url><loc>https://lakbay.online'+routeFor(a)+'</loc></url>').join('\n')+'\n</urlset>'));
 assert.equal(read('/ads.txt').trim(),'google.com, pub-4109344249041101, DIRECT, f08c47fec0942fa0');
});

test('fourth expansion pages load directly with HTTP 200 and retain a proper unknown-route 404',async()=>{
 const server=http.createServer(staticSiteHandler('dist'));await new Promise(r=>server.listen(0,'127.0.0.1',r));
 try{const origin='http://127.0.0.1:'+server.address().port;for(const a of fresh){const r=await fetch(origin+routeFor(a));assert.equal(r.status,200);assert((await r.text()).includes(esc(a.intro)));}assert.equal((await fetch(origin+'/articles/missing-expansion004.html')).status,404);}finally{await new Promise(r=>server.close(r));}
});

test('fourth expansion passes cross-catalogue comparison without copied paragraphs or metadata',()=>{
 const r=JSON.parse(fs.readFileSync(base+'/duplication-report.json'));assert.equal(r.totalArticles,baseline.articleSlugs.length+fresh.length);assert.equal(r.newArticles,3);
 for(const key of ['exactDuplicateParagraphs','duplicateTitles','duplicateDescriptions'])assert.deepEqual(r[key],[]);assert(r.nearestPairs[0].jaccard<0.12);
});

test('fourth expansion reconciles actual commissioned writing without inflating published progress',()=>{
 const r=JSON.parse(execFileSync(process.execPath,['scripts/check-expansion-ledger.cjs'],{encoding:'utf8'})),t=JSON.parse(fs.readFileSync('audits/seo-expansion-2000-20261121/project-status.json'));
 assert.equal(r.target,2000);assert.equal(r.written,15+following.length);assert.equal(r.proseWords,2500*r.written);assert.equal(r.remainingToWrite,2000-r.written);assert.equal(r.published,t.newlyPublished);assert(r.published>=12&&r.published<=15+following.length);assert.equal(r.remainingToPublish,2000-r.published);
});

test('fourth publication totals have live canonical, sitemap and responsive evidence',()=>{
 const p=JSON.parse(fs.readFileSync(base+'/publication-record.json'));
 assert.equal(p.pages.length,3);assert.equal(p.filesMatched,8);assert.deepEqual(p.errors,[]);
 assert.equal(p.sitemapEntries,p.priorSitemapEntriesRetained+3);assert.equal(p.sitemapEntries,564);
 assert.deepEqual(p.sitemapCategories,{destinations:284,provinceAndAreaGuides:87,itineraries:103,articles:81,other:9});
 assert.equal(p.unchangedControls,29);assert.equal(p.productionBrowserChecks,6);assert.equal(p.allImagesLoaded,true);assert.equal(p.mobileWidth,390);assert.equal(p.existingLiveImagesPreserved,true);assert.equal(p.searchConsoleSubmission,false);
 for(const a of fresh){const page=p.pages.find(p=>p.slug===a.slug);assert(page);assert.equal(page.status,200);assert.equal(page.proseWords,2500);assert.equal(page.canonical,'https://lakbay.online'+routeFor(a));assert.equal(page.sha256,createHash('sha256').update(read(routeFor(a))).digest('hex'));}
});
