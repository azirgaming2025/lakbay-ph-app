import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import {createHash} from 'node:crypto';
import {createRequire} from 'node:module';
import {execFileSync} from 'node:child_process';
import {staticSiteHandler} from '../lib/static-site-server.mjs';
const require=createRequire(import.meta.url),fresh=require('../lib/destination-articles-expansion003.cjs');
const {articles,routeFor,insertArticleLinks}=require('../lib/destination-articles.cjs'),{words}=require('../scripts/audit-content-depth.cjs'),{esc}=require('../lib/destination-seo.cjs');
const following=[...require('../lib/destination-articles-expansion004.cjs'),...require('../lib/destination-articles-expansion005.cjs')];
const base='audits/seo-expansion-003-20261121',baseline=JSON.parse(fs.readFileSync(base+'/baseline.json')),evidence=JSON.parse(fs.readFileSync(base+'/source-review.json'));
const read=route=>fs.readFileSync('dist'+route+(route.endsWith('/')?'index.html':''),'utf8');

test('third expansion adds two actual reviewed manuscripts and keeps written and published counts separate',()=>{
 const ledger=JSON.parse(fs.readFileSync('audits/seo-expansion-2000-20261121/project-status.json'));
 assert.equal(fresh.length,2);assert.equal(articles.length,baseline.articleSlugs.length+2+following.length);
 assert.equal(ledger.targetNewPages,2000);assert.equal(ledger.proseWordsPerPage,2500);
 assert.equal(ledger.preparedArticles,ledger.selectedTopics.length);assert.equal(ledger.unassignedTopics,2000-ledger.selectedTopics.length);
 assert.equal(ledger.remainingToPublish,2000-ledger.newlyPublished);assert(ledger.newlyPublished<=ledger.preparedArticles);
 for(const a of fresh){assert(!baseline.articleSlugs.includes(a.slug));assert(a.intent&&a.keyword);assert.equal(words([a.intro,...a.sections.flatMap(s=>s[1])].join(' ')),2500);assert(a.sections.length>=10);}
});

test('third expansion records primary evidence, dated limits, original intent and current photo credits',()=>{
 const media=JSON.parse(fs.readFileSync(base+'/media-review.json'));
 for(const a of fresh){const e=evidence.articles.find(e=>e.slug===a.slug),photo=e.photos[0],m=media.images.find(p=>p.id===a.id);
  assert.equal(e.volume,null);assert.equal(e.sources.length,a.sources.length);assert(e.verifiedClaims.length>=3);
  for(const s of e.sources){assert.equal(s.checkedDate,'2026-11-21');assert(s.verificationMethod&&s.verifiedClaims.length);assert.equal(s.currentAccessVerified,false);}
  assert.equal(m.license,photo.license);assert.equal(m.license,'CC BY-SA 4.0');assert(m.creator.includes(photo.author));
  assert(m.depictionReview&&photo.depictionEvidence);assert.equal(createHash('sha256').update(fs.readFileSync('dist/'+photo.src)).digest('hex'),m.sha256);
  const h=read(routeFor(a));for(const value of [photo.author,photo.source,photo.licenseURL,a.cover.alt])assert(h.includes(esc(value)),a.id+' '+value);
 }
 assert(read(routeFor(fresh[1])).includes('An announced future opening is not, by itself, confirmation of current public admission.'));
});

test('third expansion preserves canonical, unique metadata, one H1 and complete indexable Article HTML',()=>{
 for(const key of ['slug','title','description'])assert.equal(new Set(articles.map(a=>a[key])).size,articles.length,key);
 for(const a of fresh){const h=read(routeFor(a));assert.equal((h.match(/<h1\b/g)||[]).length,1);
  assert(h.includes('rel="canonical" href="https://lakbay.online'+routeFor(a)+'"'));
  assert(h.includes('<title>'+esc(a.title)+' | Lakbay</title>'));assert(h.includes('name="description" content="'+esc(a.description)+'"'));
  assert(h.includes('property="og:type" content="article"'));assert(!/name="robots"[^>]*noindex/.test(h));
  for(const p of [a.intro,...a.sections.flatMap(s=>s[1])])assert(h.includes(esc(p)));
  const ids=[...h.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(ids).size,ids.length);
  for(const m of h.matchAll(/href="#([^"]+)"/g))assert(ids.includes(m[1]));
  const graph=JSON.parse(h.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
  assert.equal(graph.find(p=>p['@type']==='Article').wordCount,2500);assert(graph.some(p=>p['@type']==='BreadcrumbList'));
 }
});

test('third expansion keeps all 76 older articles and unrelated local HTML byte-identical',()=>{
 const changed=baseline.pages.filter(p=>createHash('sha256').update(fs.readFileSync(p.file)).digest('hex')!==p.hash).map(p=>p.file).sort();
 assert.deepEqual(changed,['dist/travel-guides.html',...[...fresh,...following].map(a=>'dist/destinations/'+a.id+'/index.html')].sort());
 for(const a of fresh)assert.equal(read('/destinations/'+a.id+'/'),insertArticleLinks(fs.readFileSync(base+'/before-local/destinations/'+a.id+'/index.html','utf8'),a));
 let hub=read('/travel-guides.html');for(const a of [...fresh,...following]){hub=hub.replace('<li><a href="'+routeFor(a)+'">'+esc(a.title)+'</a><p>'+esc(a.description)+'</p></li>','');for(const [,u] of a.destinationLinks)assert(fs.existsSync('dist'+u+'index.html'));assert(fs.existsSync('dist'+a.related[0]+'index.html'));}
 assert.equal(hub,fs.readFileSync(base+'/before-local/travel-guides.html','utf8'));
 assert.equal(read('/sitemap.xml'),baseline.sitemap.replace('</urlset>',[...fresh,...following].map(a=>'<url><loc>https://lakbay.online'+routeFor(a)+'</loc></url>').join('\n')+'\n</urlset>'));
 assert.equal(read('/ads.txt').trim(),'google.com, pub-4109344249041101, DIRECT, f08c47fec0942fa0');
});

test('third expansion supports direct HTTP visits, crawlable links and proper unknown-route 404',async()=>{
 const server=http.createServer(staticSiteHandler('dist'));await new Promise(r=>server.listen(0,'127.0.0.1',r));
 try{const origin='http://127.0.0.1:'+server.address().port;for(const a of fresh){const r=await fetch(origin+routeFor(a));assert.equal(r.status,200);assert((await r.text()).includes(esc(a.intro)));}assert.equal((await fetch(origin+'/articles/missing-expansion003.html')).status,404);}finally{await new Promise(r=>server.close(r));}
});

test('third expansion has no copied paragraphs or duplicate metadata across the article catalogue',()=>{
 const d=JSON.parse(fs.readFileSync(base+'/duplication-report.json'));assert.equal(d.totalArticles,baseline.articleSlugs.length+fresh.length);assert.equal(d.newArticles,2);
 for(const key of ['exactDuplicateParagraphs','duplicateTitles','duplicateDescriptions'])assert.deepEqual(d[key],[]);
 assert(d.nearestPairs[0].jaccard<0.12);
});

test('GitHub quality workflow is pinned, uses dummy configuration and provides no deployment step',()=>{
 const workflow=fs.readFileSync('.github/workflows/content-quality.yml','utf8');
 assert(workflow.includes('contents: read'));assert(workflow.includes('persist-credentials: false'));
 assert.equal([...workflow.matchAll(/uses: [^@\n]+@([a-f0-9]{40})/g)].length,2);
 assert(!workflow.includes('pull_request_target'));assert(!workflow.includes('secrets.'));
 assert(workflow.includes('sb_publishable_ci_dummy_not_a_live_credential'));
 assert(workflow.includes('npm run build')&&workflow.includes('npm test')&&workflow.includes('check-expansion-ledger.cjs'));
 assert(!/^\s*(?:run:.*(?:deploy|publish)|uses:.*(?:netlify|ftp|hostinger))/m.test(workflow));
});

test('expansion ledger check executes successfully against every commissioned manuscript',()=>{
 const report=JSON.parse(execFileSync(process.execPath,['scripts/check-expansion-ledger.cjs'],{encoding:'utf8'}));
 const publication=JSON.parse(fs.readFileSync(base+'/publication-record.json'));
 const ledger=JSON.parse(fs.readFileSync('audits/seo-expansion-2000-20261121/project-status.json'));assert.equal(report.written,12+following.length);assert.equal(report.published,ledger.newlyPublished);assert(report.published>=10+publication.pages.length);assert.equal(report.remainingToWrite,2000-report.written);assert.equal(report.remainingToPublish,2000-report.published);assert.equal(report.proseWords,2500*report.written);
});

test('publication count is backed by two verified canonical pages and an additive production sitemap release',()=>{
 const p=JSON.parse(fs.readFileSync(base+'/publication-record.json'));
 assert.equal(p.target,'https://lakbay.online');assert.equal(p.pages.length,2);assert.equal(p.filesMatched,6);assert.deepEqual(p.errors,[]);
 assert.equal(p.sitemapEntries,p.priorSitemapEntriesRetained+2);assert.equal(p.sitemapEntries,Object.values(p.sitemapCategories).reduce((n,v)=>n+v,0));
 assert.deepEqual(p.sitemapCategories,{destinations:284,provinceAndAreaGuides:87,itineraries:103,articles:78,other:9});
 assert.equal(p.productionBrowserChecks,4);assert.equal(p.allImagesLoaded,true);assert.equal(p.mobileWidth,390);assert.equal(p.existingLiveImagesPreserved,true);assert.equal(p.searchConsoleSubmission,false);
 for(const a of fresh){const page=p.pages.find(p=>p.slug===a.slug);assert(page);assert.equal(page.status,200);assert.equal(page.proseWords,2500);assert.equal(page.canonical,'https://lakbay.online'+routeFor(a));assert.equal(page.sha256,createHash('sha256').update(read(routeFor(a))).digest('hex'));}
});
