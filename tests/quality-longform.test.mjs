import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),newArticles=require('../lib/destination-articles-longform.cjs');
const followingArticles=[...require('../lib/destination-articles-learning-guides.cjs'),...require('../lib/destination-articles-series15.cjs'),...require('../lib/destination-articles-expansion2000.cjs'),...require('../lib/destination-articles-expansion002.cjs'),...require('../lib/destination-articles-expansion003.cjs'),...require('../lib/destination-articles-expansion004.cjs'),...require('../lib/destination-articles-expansion005.cjs')];
const {articles,routeFor,insertArticleLinks}=require('../lib/destination-articles.cjs');
const {words}=require('../scripts/audit-content-depth.cjs'),{esc}=require('../lib/destination-seo.cjs');
const base='audits/quality-longform-20261119',baseline=JSON.parse(fs.readFileSync(base+'/baseline.json'));
const read=p=>fs.readFileSync('dist/'+p,'utf8');

test('new comparison articles each contain 2500 original prose words with distinct intent and routes',()=>{
 assert.equal(newArticles.length,2);
 assert.equal(articles.length,baseline.articleSlugs.length+newArticles.length+followingArticles.length);
 assert.equal(new Set(articles.map(a=>a.slug)).size,articles.length);
 const oldParagraphs=new Set(articles.filter(a=>!newArticles.includes(a)).flatMap(a=>[a.intro,...a.sections.flatMap(s=>s[1])]));
 const fresh=new Set();
 for(const a of newArticles){
  assert.equal(words([a.intro,...a.sections.flatMap(s=>s[1])].join(' ')),2500,a.slug);
  assert(!baseline.articleSlugs.includes(a.slug));
  for(const p of [a.intro,...a.sections.flatMap(s=>s[1])]){assert(!oldParagraphs.has(p));assert(!fresh.has(p));fresh.add(p);}
  assert(a.sources.length>=3&&a.evidenceNote&&a.reviewedOn==='2026-11-19');
 }
});

test('new long-form HTML has canonical metadata, Article schema, usable anchors and credited authentic images',()=>{
 for(const a of newArticles){
  const html=read(routeFor(a).slice(1));
  assert.equal((html.match(/<h1\b/g)||[]).length,1);
  assert(html.includes('rel="canonical" href="https://lakbay.online'+routeFor(a)+'"'));
  assert(html.includes('name="description" content="'+esc(a.description)+'"'));
  assert(!/name="robots"[^>]*noindex/.test(html));
  assert(html.includes('aria-label="On this page"'));
  const IDs=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(IDs.length,new Set(IDs).size);
  for(const m of html.matchAll(/href="#([^"]+)"/g))assert(IDs.includes(m[1]));
  assert.equal((html.match(/<figure\b/g)||[]).length,3);
  assert.equal((html.match(/creativecommons\.org\/[^" ]+/g)||[]).length>=3,true);
  for(const [label,url] of a.destinationLinks){assert(html.includes('href="'+url+'"'));assert(fs.existsSync('dist'+url+'index.html'));}
  const graph=JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
  assert.equal(graph.find(n=>n['@type']==='Article').wordCount,2500);
  assert(graph.some(n=>n['@type']==='BreadcrumbList'));
 }
});

test('new article publication changes only the hub and two related destination backlinks locally',()=>{
 const expected=new Set(['dist/travel-guides.html',...[...newArticles,...followingArticles].map(a=>'dist/destinations/'+a.id+'/index.html')]);
 const changed=baseline.pages.filter(p=>createHash('sha256').update(fs.readFileSync(p.file)).digest('hex')!==p.hash).map(p=>p.file);
 assert.deepEqual(changed.sort(),[...expected].sort());
 for(const a of newArticles){
  const html=read('destinations/'+a.id+'/index.html');assert.equal((html.match(new RegExp('id="'+a.relatedSectionID+'"','g'))||[]).length,1);
  assert(html.includes('id="in-depth-guide"'));assert(html.includes('href="'+routeFor(a)+'"'));
 }
 let hub=read('travel-guides.html');
 for(const a of [...newArticles,...followingArticles])hub=hub.replace('<li><a href="'+routeFor(a)+'">'+esc(a.title)+'</a><p>'+esc(a.description)+'</p></li>','');
 assert.equal(hub,fs.readFileSync(base+'/before-local/travel-guides.html','utf8'));
});
