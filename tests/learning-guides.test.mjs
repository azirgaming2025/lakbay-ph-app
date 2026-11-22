import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import {createHash} from 'node:crypto';
import {createRequire} from 'node:module';
import {staticSiteHandler} from '../lib/static-site-server.mjs';
const require=createRequire(import.meta.url),fresh=require('../lib/destination-articles-learning-guides.cjs');
const following=[...require('../lib/destination-articles-series15.cjs'),...require('../lib/destination-articles-expansion2000.cjs'),...require('../lib/destination-articles-expansion002.cjs'),...require('../lib/destination-articles-expansion003.cjs'),...require('../lib/destination-articles-expansion004.cjs'),...require('../lib/destination-articles-expansion005.cjs')];
const {articles,routeFor,insertArticleLinks}=require('../lib/destination-articles.cjs');
const {words}=require('../scripts/audit-content-depth.cjs'),{esc}=require('../lib/destination-seo.cjs');
const base='audits/quality-longform-20261120',baseline=JSON.parse(fs.readFileSync(base+'/baseline.json'));
const evidence=JSON.parse(fs.readFileSync(base+'/source-review.json'));
const read=route=>fs.readFileSync('dist'+route+(route.endsWith('/')?'index.html':''),'utf8');

test('learning guides have exactly 2500 original words, distinct intent and traceable primary evidence',()=>{
 assert.equal(fresh.length,2);assert.equal(articles.length,baseline.articleSlugs.length+fresh.length+following.length);
 const allParagraphs=new Set(articles.filter(a=>!fresh.includes(a)).flatMap(a=>[a.intro,...a.sections.flatMap(s=>s[1])]));
 for(const a of fresh){
  assert(!baseline.articleSlugs.includes(a.slug));
  const ps=[a.intro,...a.sections.flatMap(s=>s[1])];assert.equal(words(ps.join(' ')),2500,a.slug);
  for(const p of ps){assert(!allParagraphs.has(p),'Duplicate paragraph');allParagraphs.add(p);}
  const record=evidence.articles.find(r=>r.slug===a.slug);assert.equal(record.sources.length,a.sources.length);
  for(const s of record.sources){assert(s.verifiedClaims.length);assert.equal(s.checkedDate,'2026-11-20');}
  for(const p of record.photos){assert(p.author&&p.source&&p.licenseURL);assert(/^CC BY(?:-SA)? /.test(p.license));}
 }
 assert.equal(new Set(articles.map(a=>a.title)).size,articles.length);
 assert.equal(new Set(articles.map(a=>a.description)).size,articles.length);
 assert.equal(new Set(articles.map(a=>a.slug)).size,articles.length);
});

test('learning guides render complete canonical HTML, credited photos, unique anchors and accurate structured data',()=>{
 for(const a of fresh){
  const html=read(routeFor(a));assert.equal((html.match(/<h1\b/g)||[]).length,1);
  assert(html.includes('rel="canonical" href="https://lakbay.online'+routeFor(a)+'"'));
  assert(html.includes('name="description" content="'+esc(a.description)+'"'));assert(!/name="robots"[^>]*noindex/.test(html));
  assert.equal((html.match(/<figure\b/g)||[]).length,3);
  const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(ids.length,new Set(ids).size);
  for(const m of html.matchAll(/href="#([^"]+)"/g))assert(ids.includes(m[1]));
  for(const p of [a.intro,...a.sections.flatMap(s=>s[1])])assert(html.includes(esc(p)));
  for(const p of evidence.articles.find(r=>r.slug===a.slug).photos){assert(html.includes(esc(p.source)));assert(html.includes(esc(p.licenseURL)));}
  for(const [,url] of a.destinationLinks)assert(fs.existsSync('dist'+url+(url.endsWith('/')?'index.html':'')),url);
  assert(fs.existsSync('dist'+a.related[0]+(a.related[0].endsWith('/')?'index.html':'')));
  const graph=JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
  assert.equal(graph.find(n=>n['@type']==='Article').wordCount,2500);assert(graph.some(n=>n['@type']==='BreadcrumbList'));
 }
});

test('learning batch preserves all 49 older articles and makes only additive parent and hub changes',()=>{
 const changed=baseline.pages.filter(p=>createHash('sha256').update(fs.readFileSync(p.file)).digest('hex')!==p.hash).map(p=>p.file);
 assert.deepEqual(changed.sort(),['dist/travel-guides.html',...[...fresh,...following].map(a=>'dist/destinations/'+a.id+'/index.html')].sort());
 for(const a of fresh){
  const before=fs.readFileSync(base+'/before-local/destinations/'+a.id+'/index.html','utf8');
  assert.equal(read('/destinations/'+a.id+'/'),insertArticleLinks(before,a));
 }
 let hub=read('/travel-guides.html');for(const a of [...fresh,...following])hub=hub.replace('<li><a href="'+routeFor(a)+'">'+esc(a.title)+'</a><p>'+esc(a.description)+'</p></li>','');
 assert.equal(hub,fs.readFileSync(base+'/before-local/travel-guides.html','utf8'));
 assert.equal(read('/sitemap.xml'),baseline.sitemap.replace('</urlset>',[...fresh,...following].map(a=>'<url><loc>https://lakbay.online'+routeFor(a)+'</loc></url>').join('\n')+'\n</urlset>'));
});

test('new learning guides support direct HTTP requests and missing article paths remain 404',async()=>{
 const server=http.createServer(staticSiteHandler('dist'));await new Promise(r=>server.listen(0,'127.0.0.1',r));
 try{const origin='http://127.0.0.1:'+server.address().port;
  for(const a of fresh){const r=await fetch(origin+routeFor(a));assert.equal(r.status,200);assert((await r.text()).includes(esc(a.intro)));}
  assert.equal((await fetch(origin+'/articles/no-such-learning-guide.html')).status,404);
 }finally{await new Promise(r=>server.close(r));}
});
