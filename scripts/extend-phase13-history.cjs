const fs=require('node:fs');
let p='tests/phase11-seo.test.mjs',s=fs.readFileSync(p,'utf8');
if(!s.includes('history.completedManifest(11')){
 s=s.replace("const baseline=JSON.parse", "const history=require('../lib/editorial-test-history.cjs');\nconst baseline=JSON.parse");
 s=s.replace("manifest=JSON.parse(fs.readFileSync('audits/destination-seo-manifest.json'))","manifest=history.completedManifest(11,JSON.parse(fs.readFileSync('audits/destination-seo-manifest.json')))");
 s=s.replace("const body=id=>fs.readFileSync('dist/destinations/'+id+'/index.html','utf8')","const body=id=>history.completedHTML(11,id)");
 s=s.replaceAll("urls('dist/sitemap.xml')","urls(history.completedSitemap(11))");
 fs.writeFileSync(p,s);
}
p='tests/phase12-audit.test.mjs';s=fs.readFileSync(p,'utf8');
if(!s.includes('history.completedManifest(12')){
 s=s.replace("import {staticSiteHandler}","import {createRequire} from 'node:module';\nconst require=createRequire(import.meta.url),history=require('../lib/editorial-test-history.cjs');\nimport {staticSiteHandler}");
 s=s.replace("m=read('audits/destination-seo-manifest.json')","m=history.completedManifest(12,read('audits/destination-seo-manifest.json'))");
 s=s.replace("const body=fs.readFileSync('dist/destinations/'+r.id+'/index.html');","const body=history.completedHTML(12,r.id);");
 s=s.replace("fs.readFileSync('dist/sitemap.xml','utf8')","fs.readFileSync(history.completedSitemap(12),'utf8')");
 fs.writeFileSync(p,s);
}
console.log('Historical phase11/12 assertions retain their completed snapshots; current-release assertions remain separate.');
