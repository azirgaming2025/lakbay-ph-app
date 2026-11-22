const fs=require('node:fs'),path=require('node:path');
const decode=text=>text.replace(/&#(x[0-9a-f]+|\d+);/gi,(_,n)=>String.fromCodePoint(n[0].toLowerCase()==='x'?parseInt(n.slice(1),16):Number(n))).replace(/&(?:amp|nbsp|quot|apos|lt|gt);/g,m=>({'&amp;':'&','&nbsp;':' ','&quot;':'"','&apos;':"'",'&lt;':'<','&gt;':'>'}[m]));
const text=html=>decode(html.replace(/<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>/gi,' ').replace(/<[^>]*>/g,' ')).replace(/\s+/g,' ').trim();
const words=s=>(s.match(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu)||[]).length;
function auditContentDepth({root=path.resolve('dist'),out='audits/content-depth-20261119',write=true}={}){
const scope=JSON.parse(fs.readFileSync(path.join(__dirname,'../audits/content-depth-20261119/scope.json'),'utf8'));
const urls=new Set([...fs.readFileSync(path.join(root,'sitemap.xml'),'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]));
const catalog=require('../lib/destination-catalog.cjs').loadCatalog(),byID=new Map(catalog.places.map(d=>[d.id,d]));
const reviewed=require('../lib/destination-depth.cjs').guides;
const articleDepth=require('../lib/article-depth.cjs').guides;
const newLongForm=new Map(require('../lib/new-longform-articles.cjs').map(a=>['/articles/'+a.slug+'.html',a]));
const measuredPriority=new Set(Object.keys(require('../lib/search-priority-guides.cjs').metadata));
const files=[];const walk=dir=>{for(const entry of fs.readdirSync(dir,{withFileTypes:true})){const name=path.join(dir,entry.name);if(entry.isDirectory())walk(name);else if(name.endsWith('.html'))files.push(name);}};walk(root);
const paragraphFrequency=new Map();
const rows=files.map(file=>{
 const relative=path.relative(root,file).replaceAll('\\','/'),route='/'+relative.replace(/index\.html$/,'');
 const html=fs.readFileSync(file,'utf8');let main=html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1]||'';
 const category=/^\/destinations\/[^/]+\/$/.test(route)?'destination':/^\/provinces\/[^/]+\/$/.test(route)?'province-guide':route.startsWith('/articles/')?'article':route.startsWith('/travel-guides/')?'itinerary':['/','/destinations/','/provinces/','/travel-guides.html'].includes(route)?'navigation':'utility';
 main=main.replace(/<aside\b[\s\S]*?<\/aside>|<nav\b[\s\S]*?<\/nav>|<figure\b[\s\S]*?<\/figure>|<script\b[\s\S]*?<\/script>/gi,' ');
 const paragraphs=[...main.matchAll(/<p\b([^>]*)>([\s\S]*?)<\/p>/gi)].filter(m=>!/(?:guide-meta|guide-disclaimer|guide-province-links|destination-card-credit)/.test(m[1])).map(m=>text(m[2])).filter(p=>words(p)>=12);
 for(const p of new Set(paragraphs))paragraphFrequency.set(p,(paragraphFrequency.get(p)||0)+1);
 const canonical=html.match(/rel="canonical" href="([^"]+)"/)?.[1];
 return {route,url:canonical||'https://lakbay.online'+route,category,title:text(html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1]||''),mainWords:words(text(main)),paragraphWords:paragraphs.reduce((sum,p)=>sum+words(p),0),paragraphs,indexable:!/<meta[^>]*name="robots"[^>]*noindex/i.test(html),inSitemap:urls.has(canonical),sources:[...new Set([...main.matchAll(/href="(https:\/\/[^"\s]+)"/g)].map(m=>decode(m[1])).filter(u=>!/^https:\/\/(?:lakbay\.online|www\.google\.com\/maps)/.test(u)))]};
});
for(const row of rows){
 row.nonRepeatedParagraphWords=row.paragraphs.filter(p=>paragraphFrequency.get(p)<10).reduce((sum,p)=>sum+words(p),0);delete row.paragraphs;
 const longForm=newLongForm.get(row.route);
 row.editorialProseWords=longForm?words([longForm.intro,...longForm.sections.flatMap(s=>s[1])].join(' ')):null;
 row.wordCountBasis=longForm?'Original introduction and article paragraphs; headings, captions, sources and navigation excluded':'Main text; accommodation sidebars, navigation and figure captions excluded';
 row.measuredWords=row.editorialProseWords??row.mainWords;
 row.inRequestedScope=scope.categories.includes(row.category);
 row.targetStatus=row.inRequestedScope?row.measuredWords<scope.minimumWords?'below-target':row.measuredWords<=scope.maximumWords?'within-target':'above-target':['province-guide','itinerary'].includes(row.category)?'outside-requested-scope':'keep-purpose-specific';
 row.minimumWordsNeeded=row.targetStatus==='below-target'?Math.max(0,1200-row.measuredWords):0;
 const id=row.category==='destination'?row.route.split('/')[2]:null,d=byID.get(id);
 const articleSlug=row.category==='article'?row.route.split('/').pop().replace(/\.html$/,''):null;
 row.individuallyExpanded=!!(reviewed[id]||articleDepth[articleSlug]);
 row.editorialStatus=longForm?'New individually researched long-form article':row.individuallyExpanded?'Expanded individually; local validation required':!row.inRequestedScope?'Outside requested scope; preserve existing content':'Not yet expanded for the requested length';
 const evidence=articleDepth[articleSlug]?.sources||d?.editorial?.sources;
 row.recordedEvidenceCount=evidence?.length??null;
 row.recordedEvidenceDates=evidence?.map(s=>s.checkedDate)||[];
 row.remainingFactualGaps=d?.editorial?.verificationGaps||[];
 row.researchStatus=!row.inRequestedScope?'Outside requested expansion scope; no new factual review claimed':evidence?'Recorded destination-specific evidence; source dates do not establish current operating conditions':'Guide-level sources require individual review; external link count alone is not verification';
 row.priorityBasis=measuredPriority.has(id)?'Previously observed Search Console exposure':row.individuallyExpanded?'Existing catalog prominence or specific traveler-planning usefulness; selection does not imply measured search demand':'No new Search Console traffic or keyword-volume measurement in this audit';
 row.action=row.targetStatus==='below-target'?'Individual source review and original content expansion; never automatic padding':row.targetStatus==='within-target'?'Check usefulness and gaps; no expansion required solely for length':row.targetStatus==='above-target'?'Review navigation/readability; do not truncate useful content automatically':'Outside requested scope; preserve existing content';
}
const editorial=rows.filter(r=>['destination','province-guide','article','itinerary'].includes(r.category));
const targeted=rows.filter(r=>r.inRequestedScope);
const counts={};for(const row of rows){const c=counts[row.category]??={total:0,below:0,within:0,above:0};c.total++;if(row.targetStatus==='below-target')c.below++;if(row.targetStatus==='within-target')c.within++;if(row.targetStatus==='above-target')c.above++;}
const report={createdAt:new Date().toISOString(),scope:'User-confirmed expansion: destination guides and articles only. Main text excludes navigation, accommodation sidebars, figure captions and scripts. A length target is an editorial request, not an indexing quality gate.',confirmedScope:scope,totalHTML:rows.length,sitemapURLs:urls.size,editorialPages:editorial.length,targetedPages:targeted.length,outOfScopeEditorialPages:editorial.length-targeted.length,counts,totalMinimumWordsNeeded:targeted.reduce((s,r)=>s+r.minimumWordsNeeded,0),repeatedParagraphs:[...paragraphFrequency].filter(([,n])=>n>=10).map(([paragraph,count])=>({paragraph,count})),rows};
const columns=['route','category','title','inRequestedScope','mainWords','paragraphWords','nonRepeatedParagraphWords','targetStatus','minimumWordsNeeded','editorialStatus','inSitemap','indexable','recordedEvidenceCount','recordedEvidenceDates','remainingFactualGaps','researchStatus','priorityBasis','sources','action'];
const csv=v=>'"'+String(Array.isArray(v)?v.join(' | '):v??'').replaceAll('"','""')+'"';
if(write){fs.mkdirSync(out,{recursive:true});
fs.writeFileSync(out+'/inventory.json',JSON.stringify(report,null,2));
fs.writeFileSync(out+'/inventory.csv',columns.join(',')+'\n'+rows.map(r=>columns.map(c=>csv(r[c])).join(',')).join('\n'));
}
return report;
}
if(require.main===module){const report=auditContentDepth();console.log(JSON.stringify({...report,rows:undefined,repeatedParagraphs:undefined},null,2));}
module.exports={words,text,auditContentDepth};
