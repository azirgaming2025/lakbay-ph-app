const fs=require('node:fs');
for(const file of ['lib/destination-catalog.cjs','generate-search-pages.cjs']){
 let text=fs.readFileSync(file,'utf8');
 if(!text.includes("'editorial-enrichment.js'"))text=text.replace("'practical-data.js','stays-ui.js'","'practical-data.js','editorial-enrichment.js','stays-ui.js'");
 fs.writeFileSync(file,text);
}
let template=fs.readFileSync('lib/destination-seo.cjs','utf8');
if(!template.includes("require('./editorial-content.cjs')"))template=template.replace("const ORIGIN=", "const {hasVerifiedEditorial,renderEditorial}=require('./editorial-content.cjs');\nconst ORIGIN=");
template=template.replace("if(d.description?.length<80)issues.push(","if(d.description?.length<80&&!hasVerifiedEditorial(d))issues.push(");
template=template.replace("+'</section>'+practical(d,data)","+'</section>'+renderEditorial(d)+practical(d,data)");
fs.writeFileSync('lib/destination-seo.cjs',template);
let generator=fs.readFileSync('generate-search-pages.cjs','utf8');
generator=generator.replace("'<div class=\"destination-index\">'+places.map(areaCard)","'<div class=\"destination-index\">'+places.map(areaCard)");
generator=generator.replace("+places.map(areaCard).join('')+'</div><p><a href=\"/?province='", "+places.map(areaCard).join('')+'</div>'+require('./lib/editorial-content.cjs').provinceEditorial(places,area)+'<p><a href=\"/?province='");
fs.writeFileSync('generate-search-pages.cjs',generator);
for(const file of fs.readdirSync('public').filter(f=>f.endsWith('.html'))){
 let html=fs.readFileSync('public/'+file,'utf8');
 if(html.includes('destinations-catalog.js')&&!html.includes('editorial-enrichment.js')){
  const reference=html.includes('practical-data.js')?'practical-data':'destinations-catalog';
  html=html.replace(new RegExp('(<script src="'+reference+'\\.js[^\"]*"><\\/script>)'),'$1<script src="editorial-enrichment.js?rev=phase2a"></script>');
 }
 fs.writeFileSync('public/'+file,html);
}
let sw=fs.readFileSync('public/sw.js','utf8');
sw=sw.replace("VERSION='lakbay-hostinger-v5-seo'","VERSION='lakbay-hostinger-v6-editorial'");
if(!sw.includes("'/editorial-enrichment.js'"))sw=sw.replace("'/practical-data.js'","'/practical-data.js','/editorial-enrichment.js'");
if(!sw.includes('editorial-enrichment.js?rev=phase2a'))sw=sw.replace("SHELL_URLS.push('/style.css", "SHELL_URLS.push('/editorial-enrichment.js?rev=phase2a','/style.css");
fs.writeFileSync('public/sw.js',sw);
// The application map must not continue showing pins already known to refer to a different destination.
// The original coordinate records remain in practical-data.js for editorial investigation.
console.log('Integrated additive editorial data, shared template and browser/offline consumers.');
