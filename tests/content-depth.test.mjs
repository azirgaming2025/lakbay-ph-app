import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import crypto from 'node:crypto';
import http from 'node:http';
import path from 'node:path';
import {createRequire} from 'node:module';
import {staticSiteHandler} from '../lib/static-site-server.mjs';
const require=createRequire(import.meta.url);
const {guides,addDepth}=require('../lib/destination-depth.cjs');
const {guides:articleGuides,renderArticleDepth}=require('../lib/article-depth.cjs');
const {articles}=require('../lib/destination-articles.cjs');
const {loadCatalog}=require('../lib/destination-catalog.cjs');
const {auditContentDepth,words,text}=require('../scripts/audit-content-depth.cjs');
const baseline=JSON.parse(fs.readFileSync('audits/content-depth-20261119/baseline-pages.json'));
const read=file=>fs.readFileSync('dist/'+file,'utf8');
const ids=Object.keys(guides),catalog=loadCatalog();
const articleSlugs=Object.keys(articleGuides);
const newArticles=require('../lib/new-longform-articles.cjs');
const newArticleURLs=newArticles.map(a=>'https://lakbay.online/articles/'+a.slug+'.html');

test('depth inventory covers every editorial route and keeps utility pages purpose-specific',()=>{
 const audit=auditContentDepth({write:false});
 assert.equal(audit.editorialPages,521+newArticles.length);
 assert.equal(audit.targetedPages,331+newArticles.length);
 assert.equal(audit.outOfScopeEditorialPages,190);
 assert.deepEqual(audit.confirmedScope.categories,['destination','article']);
 assert.equal(audit.rows.length,533+newArticles.length);
 assert.equal(new Set(audit.rows.map(r=>r.url)).size,audit.rows.length);
 for(const id of ids){
  const row=audit.rows.find(r=>r.route===`/destinations/${id}/`);
  assert(row.mainWords>=1200&&row.mainWords<=2500,id+' '+row.mainWords);
  assert(row.nonRepeatedParagraphWords>1100,id+' has substantial individual prose');
 }
 for(const slug of articleSlugs){const row=audit.rows.find(r=>r.route===`/articles/${slug}.html`);assert(row.mainWords>=1200&&row.mainWords<=2500);}
 assert.equal(audit.rows.filter(r=>r.targetStatus==='below-target').length,331-ids.length-articleSlugs.length);
 for(const r of audit.rows.filter(r=>['province-guide','itinerary'].includes(r.category))){assert.equal(r.targetStatus,'outside-requested-scope');assert.equal(r.minimumWordsNeeded,0);}
 for(const r of audit.rows.filter(r=>['utility','navigation'].includes(r.category)))assert.equal(r.targetStatus,'keep-purpose-specific');
 assert.equal(words(text('<p>Two useful words.</p>')),3);
});

test('depth work preserves every existing route, metadata, sitemap, robots and unrelated page',()=>{
 const changed=baseline.pages.filter(p=>crypto.createHash('sha256').update(fs.readFileSync(p.file)).digest('hex')!==p.sha256).map(p=>p.file).sort();
 // The prior local directory snapshot predates the release's preserved-head order.
 // Its rebuild must match the approved published artifact, rather than that snapshot.
 assert.deepEqual(changed.filter(p=>p!=='dist/destinations/index.html'),[...new Set([...ids.map(id=>`dist/destinations/${id}/index.html`),...newArticles.map(a=>`dist/destinations/${a.id}/index.html`),...articleSlugs.map(slug=>`dist/articles/${slug}.html`),'dist/travel-guides.html'])].sort());
 assert.equal(read('destinations/index.html').trim(),fs.readFileSync('audits/directory-ui-20261119/staging/destinations/index.html','utf8').trim());
 assert.equal(read('sitemap.xml'),baseline.sitemap.replace('</urlset>',newArticleURLs.map(url=>'<url><loc>'+url+'</loc></url>').join('\n')+'\n</urlset>'));
 assert.equal(read('robots.txt'),baseline.robots);
 const current=JSON.parse(fs.readFileSync('audits/destination-seo-manifest.json'));
 assert.equal(current.readyForIndexing,baseline.manifest.readyForIndexing);
 assert.deepEqual(current.rows.map(r=>[r.id,r.status,r.indexable]),baseline.manifest.rows.map(r=>[r.id,r.status,r.indexable]));
 for(const id of ids){
  const original=fs.readFileSync(`audits/content-depth-20261119/before-pages/${id}/index.html`,'utf8'),html=read(`destinations/${id}/index.html`);
  assert.equal(html.match(/<head>[\s\S]*?<\/head>/)?.[0],original.match(/<head>[\s\S]*?<\/head>/)?.[0],id+' head preserved');
  assert.equal(html.match(/<aside\b[\s\S]*?<\/aside>/)?.[0],original.match(/<aside\b[\s\S]*?<\/aside>/)?.[0],id+' accommodation listings preserved');
 }
 const directory=read('destinations/index.html');assert(directory.indexOf('/modern-ui.css')<directory.indexOf('/destination-directory.css?rev=directory1'));
});

test('expanded articles retain original copy, metadata and credited photos with individually recorded evidence',()=>{
 const paragraphs=new Set(Object.values(guides).flatMap(g=>g.sections.flatMap(s=>s[1])));
 const {esc}=require('../lib/destination-seo.cjs');
 for(const slug of articleSlugs){
  const guide=articleGuides[slug],article=articles.find(a=>a.slug===slug),html=read(`articles/${slug}.html`);
  const before=fs.readFileSync(`audits/content-depth-20261119/before-pages/articles/${slug}.html`,'utf8');
  assert.equal(html.match(/<head>[\s\S]*?<\/head>/)?.[0],before.match(/<head>[\s\S]*?<\/head>/)?.[0]);
  assert.equal(html.match(/<figure\b[\s\S]*?<\/figure>/)?.[0],before.match(/<figure\b[\s\S]*?<\/figure>/)?.[0]);
  assert.equal((html.match(/<h1\b/g)||[]).length,1);
  assert.equal((html.match(/id="article-in-depth"/g)||[]).length,1);
  for(const [,ps] of article.sections)for(const p of ps)assert(html.includes(esc(p)));
  for(const [,ps] of guide.sections)for(const p of ps){assert(!paragraphs.has(p),'Repeated new article paragraph');paragraphs.add(p);assert(html.includes(esc(p)));}
  for(const s of guide.sources){assert(s.checkedDate&&s.verificationMethod&&s.verifiedClaims.length);assert(html.includes(s.url));}
  assert.throws(()=>renderArticleDepth({...article,sources:[]}),/evidence missing/);
  for(const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g))assert.doesNotThrow(()=>JSON.parse(m[1]));
 }
});

test('individual long-form additions have traceable evidence, unique paragraphs and no duplicate sections',()=>{
 const paragraphs=new Set();
 for(const [id,guide] of Object.entries(guides)){
  const d=catalog.places.find(d=>d.id===id),html=read(`destinations/${id}/index.html`);
  assert.equal((html.match(/id="in-depth-guide"/g)||[]).length,1);
  assert.equal((html.match(/<h1\b/g)||[]).length,1);
  assert.throws(()=>addDepth(html,id,d.editorial),/Duplicate/);
  for(const url of guide.sourceURLs){assert(d.editorial.sources.some(s=>s.url===url&&s.checkedDate&&s.verifiedClaims.length));assert(html.includes(url.replaceAll('&','&amp;')));}
  for(const [,ps] of guide.sections)for(const p of ps){assert(!paragraphs.has(p),'Repeated paragraph: '+id);paragraphs.add(p);assert(html.includes(p.replaceAll('&','&amp;').replaceAll('’','’')));}
  assert(!html.includes('"offers"'));
  assert(!/name="robots"[^>]*noindex/.test(html));
  for(const block of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g))assert.doesNotThrow(()=>JSON.parse(block[1]));
 }
 assert.throws(()=>addDepth('<section aria-labelledby="location-heading">','kapurpurawan',{approvedForIndexing:true,sources:[]}),/approved destination|Missing recorded evidence/);
});

test('expanded guides render complete HTML on direct HTTP requests and retain correct 404 behavior',async()=>{
 const server=http.createServer(staticSiteHandler('dist'));
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 try{
  const origin=`http://127.0.0.1:${server.address().port}`;
  for(const id of ids){
   const r=await fetch(origin+`/destinations/${id}/`);assert.equal(r.status,200);
   const html=await r.text();assert(html.includes(`href="https://lakbay.online/destinations/${id}/"`));assert(html.includes('id="in-depth-guide"'));
   for(const [,paragraphs] of guides[id].sections)assert(html.includes(paragraphs[0]));
  }
  for(const slug of articleSlugs){const r=await fetch(origin+`/articles/${slug}.html`);assert.equal(r.status,200);const html=await r.text();assert(html.includes('id="article-in-depth"'));assert(html.includes(`href="https://lakbay.online/articles/${slug}.html"`));}
  assert.equal((await fetch(origin+'/destinations/not-a-real-destination-depth/')).status,404);
 }finally{await new Promise(resolve=>server.close(resolve));}
});

test('all generated HTML retains resolvable local links and image or script assets',()=>{
 const root=path.resolve('dist'),files=fs.readdirSync(root,{recursive:true}).filter(p=>p.endsWith('.html')),broken=[],targets=new Set();
 for(const file of files){
  const html=read(file),base=new URL(file.replaceAll('\\','/').replace(/index\.html$/,''),'https://lakbay.online/');
  for(const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)){
   const raw=match[1].replaceAll('&amp;','&').replaceAll('&#39;',"'").replaceAll('&quot;','"');
   if(/^(?:tel:|mailto:|data:|javascript:|#)/.test(raw))continue;
   let url;try{url=new URL(raw,base);}catch{broken.push({file,url:raw,issue:'invalid URL'});continue;}
   if(url.origin!=='https://lakbay.online')continue;
   targets.add(url.pathname);
   const target=path.join(root,decodeURIComponent(url.pathname));
   if(!fs.existsSync(target)||(fs.statSync(target).isDirectory()&&!fs.existsSync(path.join(target,'index.html'))))broken.push({file,url:raw,issue:'missing local target'});
  }
 }
 fs.writeFileSync('audits/content-depth-20261119/all-local-links.json',JSON.stringify({pagesChecked:files.length,uniqueTargets:targets.size,broken},null,2));
 assert.deepEqual(broken,[]);
});
