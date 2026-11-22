import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import {createHash} from 'node:crypto';
import {createRequire} from 'node:module';
import {execFileSync} from 'node:child_process';
import {staticSiteHandler} from '../lib/static-site-server.mjs';
const require=createRequire(import.meta.url),fresh=require('../lib/destination-articles-expansion005.cjs');
const {articles,routeFor,insertArticleLinks}=require('../lib/destination-articles.cjs'),{words}=require('../scripts/audit-content-depth.cjs'),{esc}=require('../lib/destination-seo.cjs');
const base='audits/seo-expansion-005-20261122',baseline=JSON.parse(fs.readFileSync(base+'/baseline.json')),evidence=JSON.parse(fs.readFileSync(base+'/source-review.json'));
const read=route=>fs.readFileSync('dist'+route+(route.endsWith('/')?'index.html':''),'utf8');

test('fifth expansion adds two distinct complete 2500-word guides without inflating the commission',()=>{
 assert.equal(fresh.length,2);assert.equal(articles.length,baseline.articleSlugs.length+2);
 for(const a of fresh){assert(!baseline.articleSlugs.includes(a.slug));assert(a.intent&&a.keyword);assert.equal(a.reviewedOn,'2026-11-22');assert.equal(words([a.intro,...a.sections.flatMap(s=>s[1])].join(' ')),2500);assert(a.sections.length>=10);}
 for(const k of ['slug','title','description'])assert.equal(new Set(articles.map(a=>a[k])).size,articles.length);
 const r=JSON.parse(execFileSync(process.execPath,['scripts/check-expansion-ledger.cjs'],{encoding:'utf8'}));assert.equal(r.target,2000);assert.equal(r.written,17);assert.equal(r.proseWords,42500);assert.equal(r.remainingToWrite,1983);assert(r.published>=15&&r.published<=17);assert.equal(r.remainingToPublish,2000-r.published);
});

test('fifth expansion preserves factual uncertainty and honest source retrieval methods',()=>{
 for(const a of fresh){const e=evidence.articles.find(e=>e.slug===a.slug);assert.equal(e.volume,null);assert.equal(e.sources.length,a.sources.length);for(const s of e.sources){assert(s.verificationMethod&&s.verifiedClaims.length);assert.equal(s.checkedDate,'2026-11-22');assert.equal(s.currentAccessVerified,false);}}
 const b=evidence.articles.find(a=>a.id==='barasoain-church'),s=evidence.articles.find(a=>a.id==='san-agustin-manila');assert(b.sources[0].verificationMethod.includes('indexed'));assert(b.sources[0].verificationMethod.includes('timed out'));assert(s.sources[0].verificationMethod.includes('full canonical'));assert(s.sources[3].verificationMethod.includes('indexed'));
 const h=read(routeFor(fresh[1]));assert(h.includes('1606')&&h.includes('1607')&&h.includes('discrepancy'));assert(h.includes('not confirmation of exceptional openings'));assert(read(routeFor(fresh[0])).includes('not advising you about present legal remedies'));
});

test('fifth expansion photos have exact depiction, current reuse evidence and visible credits',()=>{
 const media=JSON.parse(fs.readFileSync(base+'/media-review.json')).images;
 for(const a of fresh){const p=media.find(p=>p.id===a.id),h=read(routeFor(a));assert(p.visualReview&&p.description&&p.reuseEvidence);assert.equal(p.license,'CC BY-SA 4.0');assert.equal(createHash('sha256').update(fs.readFileSync('dist/'+evidence.articles.find(e=>e.id===a.id).photos[0].src)).digest('hex'),p.localSHA256);for(const s of [p.source,p.licenseURL,p.creator,a.cover.alt])assert(h.includes(esc(s)));assert(h.includes('Cropped to fit'));}
 assert(read(routeFor(fresh[0])).includes('6 November 2023'));assert(read(routeFor(fresh[1])).includes('exterior image does not show the painted interior'));
});

test('fifth expansion retains canonical indexable HTML, full prose, unique anchors and supported JSON-LD',()=>{
 for(const a of fresh){const h=read(routeFor(a));assert.equal((h.match(/<h1\b/g)||[]).length,1);assert(h.includes('rel="canonical" href="https://lakbay.online'+routeFor(a)+'"'));assert(h.includes('<title>'+esc(a.title)+' | Lakbay</title>'));assert(h.includes('name="description" content="'+esc(a.description)+'"'));assert(h.includes('property="og:type" content="article"'));assert(!/name="robots"[^>]*noindex/.test(h));
 for(const p of [a.intro,...a.sections.flatMap(s=>s[1])])assert(h.includes(esc(p)));
 const ids=[...h.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(ids.length,new Set(ids).size);for(const m of h.matchAll(/href="#([^"]+)"/g))assert(ids.includes(m[1]));
 const graph=JSON.parse(h.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];assert.equal(graph.find(n=>n['@type']==='Article').wordCount,2500);assert(graph.some(n=>n['@type']==='BreadcrumbList'));}
});

test('fifth expansion preserves 81 older article outputs and scopes the hub, sitemap and two parent additions',()=>{
 const changed=baseline.pages.filter(p=>createHash('sha256').update(fs.readFileSync(p.file)).digest('hex')!==p.hash).map(p=>p.file).sort();assert.deepEqual(changed,['dist/travel-guides.html',...fresh.map(a=>'dist/destinations/'+a.id+'/index.html')].sort());
 for(const a of fresh)assert.equal(read('/destinations/'+a.id+'/'),insertArticleLinks(fs.readFileSync(base+'/before-local/destinations/'+a.id+'/index.html','utf8'),a));
 let hub=read('/travel-guides.html');for(const a of fresh){hub=hub.replace('<li><a href="'+routeFor(a)+'">'+esc(a.title)+'</a><p>'+esc(a.description)+'</p></li>','');for(const [,u] of a.destinationLinks)assert(fs.existsSync('dist'+u+'index.html'));assert(fs.existsSync('dist'+a.related[0]+'index.html'));}assert.equal(hub,fs.readFileSync(base+'/before-local/travel-guides.html','utf8'));assert.equal(read('/sitemap.xml'),baseline.sitemap.replace('</urlset>',fresh.map(a=>'<url><loc>https://lakbay.online'+routeFor(a)+'</loc></url>').join('\n')+'\n</urlset>'));assert.equal(read('/ads.txt').trim(),'google.com, pub-4109344249041101, DIRECT, f08c47fec0942fa0');
});

test('fifth expansion permits direct HTTP 200 visits and retains actual unknown-route 404',async()=>{
 const server=http.createServer(staticSiteHandler('dist'));await new Promise(r=>server.listen(0,'127.0.0.1',r));try{const origin='http://127.0.0.1:'+server.address().port;for(const a of fresh){const r=await fetch(origin+routeFor(a));assert.equal(r.status,200);assert((await r.text()).includes(esc(a.intro)));}assert.equal((await fetch(origin+'/articles/missing-expansion005.html')).status,404);}finally{await new Promise(r=>server.close(r));}
});

test('fifth expansion has no copied paragraphs or duplicate metadata across 83 articles',()=>{
 const d=JSON.parse(fs.readFileSync(base+'/duplication-report.json'));assert.equal(d.totalArticles,83);assert.equal(d.newArticles,2);for(const k of ['exactDuplicateParagraphs','duplicateTitles','duplicateDescriptions'])assert.deepEqual(d[k],[]);assert(d.nearestPairs[0].jaccard<0.12);
});

test('fifth publication totals are backed by actual live page, sitemap and responsive checks',()=>{
 const p=JSON.parse(fs.readFileSync(base+'/publication-record.json'));
 assert.equal(p.pages.length,2);assert.equal(p.filesMatched,6);assert.deepEqual(p.errors,[]);assert.equal(p.sitemapEntries,p.priorSitemapEntriesRetained+2);assert.equal(p.sitemapEntries,566);
 assert.deepEqual(p.sitemapCategories,{destinations:284,provinceAndAreaGuides:87,itineraries:103,articles:83,other:9});assert.equal(p.productionBrowserChecks,4);assert.equal(p.allImagesLoaded,true);assert.equal(p.mobileWidth,390);assert.equal(p.existingLiveImagesPreserved,true);assert.equal(p.searchConsoleSubmission,false);
 for(const a of fresh){const page=p.pages.find(p=>p.slug===a.slug);assert(page);assert.equal(page.status,200);assert.equal(page.proseWords,2500);assert.equal(page.canonical,'https://lakbay.online'+routeFor(a));assert.equal(page.sha256,createHash('sha256').update(read(routeFor(a))).digest('hex'));}
});
