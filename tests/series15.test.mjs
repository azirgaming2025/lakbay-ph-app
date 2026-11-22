import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import {createHash} from 'node:crypto';
import {createRequire} from 'node:module';
import {staticSiteHandler} from '../lib/static-site-server.mjs';
const require=createRequire(import.meta.url),fresh=require('../lib/destination-articles-series15.cjs');
const following=[...require('../lib/destination-articles-expansion2000.cjs'),...require('../lib/destination-articles-expansion002.cjs'),...require('../lib/destination-articles-expansion003.cjs'),...require('../lib/destination-articles-expansion004.cjs'),...require('../lib/destination-articles-expansion005.cjs')];
const {articles,routeFor,insertArticleLinks}=require('../lib/destination-articles.cjs'),{words}=require('../scripts/audit-content-depth.cjs'),{esc}=require('../lib/destination-seo.cjs');
const base='audits/seo-series15-20261120',baseline=JSON.parse(fs.readFileSync(base+'/baseline.json')),evidence=JSON.parse(fs.readFileSync(base+'/source-review.json'));
const read=route=>fs.readFileSync('dist'+route+(route.endsWith('/')?'index.html':''),'utf8');
test('15 new article manuscripts each contain exactly 2500 distinct prose words with individual source and photo records',()=>{
 assert.equal(fresh.length,15);assert.equal(articles.length,baseline.articleSlugs.length+15+following.length);
 const older=new Set(articles.filter(a=>!fresh.includes(a)).flatMap(a=>[a.intro,...a.sections.flatMap(s=>s[1])]));
 for(const a of fresh){assert(!baseline.articleSlugs.includes(a.slug));const ps=[a.intro,...a.sections.flatMap(s=>s[1])];assert.equal(words(ps.join(' ')),2500,a.slug);for(const p of ps){assert(!older.has(p));older.add(p);}const e=evidence.articles.find(e=>e.slug===a.slug);assert(e.verifiedClaims.length>=2);assert(e.photo.author&&e.photo.source&&e.photo.licenseURL);assert(/^CC BY(?:-SA)? /.test(e.photo.license));assert(a.cover.alt&&a.cover.caption);}
 for(const key of ['slug','title','description'])assert.equal(new Set(articles.map(a=>a[key])).size,articles.length,key);
});
test('15 new articles have complete HTML, canonical metadata, Article/breadcrumb schema, credited photos and working anchor targets',()=>{
 for(const a of fresh){const html=read(routeFor(a));assert.equal((html.match(/<h1\b/g)||[]).length,1);assert(html.includes('rel="canonical" href="https://lakbay.online'+routeFor(a)+'"'));assert(html.includes('name="description" content="'+esc(a.description)+'"'));assert(!/name="robots"[^>]*noindex/.test(html));assert.equal((html.match(/<figure\b/g)||[]).length,1);assert(html.includes('alt="'+esc(a.cover.alt)+'"'));assert(html.includes(esc(evidence.articles.find(e=>e.slug===a.slug).photo.licenseURL)));const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(ids.length,new Set(ids).size);for(const m of html.matchAll(/href="#([^"]+)"/g))assert(ids.includes(m[1]));for(const p of [a.intro,...a.sections.flatMap(s=>s[1])])assert(html.includes(esc(p)));const graph=JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];assert.equal(graph.find(x=>x['@type']==='Article').wordCount,2500);assert(graph.some(x=>x['@type']==='BreadcrumbList'));for(const [,p]of a.destinationLinks)assert(fs.existsSync('dist'+p+'index.html'));assert(fs.existsSync('dist'+a.related[0]+'index.html'));}
});
test('15-page addition retains all older articles and changes only destination backlinks and the travel guide hub',()=>{
 const changed=baseline.pages.filter(p=>createHash('sha256').update(fs.readFileSync(p.file)).digest('hex')!==p.hash).map(p=>p.file).sort();
 assert.deepEqual(changed,['dist/travel-guides.html',...[...fresh,...following].map(a=>'dist/destinations/'+a.id+'/index.html')].sort());
 for(const a of fresh)assert.equal(read('/destinations/'+a.id+'/'),insertArticleLinks(fs.readFileSync(base+'/before-local/destinations/'+a.id+'/index.html','utf8'),a));
 let hub=read('/travel-guides.html');for(const a of [...fresh,...following])hub=hub.replace('<li><a href="'+routeFor(a)+'">'+esc(a.title)+'</a><p>'+esc(a.description)+'</p></li>','');assert.equal(hub,fs.readFileSync(base+'/before-local/travel-guides.html','utf8'));
 assert.equal(read('/sitemap.xml'),baseline.sitemap.replace('</urlset>',[...fresh,...following].map(a=>'<url><loc>https://lakbay.online'+routeFor(a)+'</loc></url>').join('\n')+'\n</urlset>'));
});
test('all new article direct visits return complete HTTP 200 HTML and unknown routes stay 404',async()=>{
 const server=http.createServer(staticSiteHandler('dist'));await new Promise(r=>server.listen(0,'127.0.0.1',r));try{const origin='http://127.0.0.1:'+server.address().port;for(const a of fresh){const r=await fetch(origin+routeFor(a));assert.equal(r.status,200);assert((await r.text()).includes(esc(a.intro)));}assert.equal((await fetch(origin+'/articles/not-a-real-series15-page.html')).status,404);}finally{await new Promise(r=>server.close(r));}
});
test('new article prose passes cross-catalog duplication review rather than repeating shared paragraphs',()=>{
 const report=JSON.parse(fs.readFileSync(base+'/duplication-report.json'));assert.equal(report.newArticles,15);assert.equal(report.totalArticles,baseline.articleSlugs.length+fresh.length);assert.deepEqual(report.exactDuplicateParagraphs,[]);assert.deepEqual(report.duplicateTitles,[]);assert.deepEqual(report.duplicateDescriptions,[]);assert(report.nearestPairs[0].jaccard<0.12);
});
