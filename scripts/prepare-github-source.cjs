// Prepare a private-repository source snapshot. Does not push, deploy or copy credentials.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const source=path.resolve(__dirname,'..'),target=path.resolve(source,'../LakbayGitHub');
if(target!==path.resolve('C:/Users/natha/Documents/ChatGPT/LakbayGitHub')||!fs.existsSync(path.join(target,'.git')))throw Error('Expected cloned Lakbay repository');
const walk=dir=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]);
const normal=p=>p.split(path.sep).join('/'),files=[];
for(const dir of ['.github','docs','lib','public','scripts','src'])for(const p of walk(path.join(source,dir)))files.push(normal(path.relative(source,p)));
for(const p of ['.gitignore','.gitattributes','AGENTS.md','README.md','package.json','package-lock.json','generate-search-pages.cjs','province-coverage.cjs'])files.push(p);
if(fs.existsSync(path.join(source,'supabase/migrations')))for(const p of walk(path.join(source,'supabase/migrations')))files.push(normal(path.relative(source,p)));
for(const p of fs.readdirSync(path.join(source,'supabase')))if(p.endsWith('.sql'))files.push('supabase/'+p);
for(const p of walk(path.join(source,'tests')))files.push(normal(path.relative(source,p)));
const rootAudits=['destination-seo-baseline.json','destination-seo-current-audit.json','destination-seo-manifest.json','destination-source-links.json'];
files.push(...rootAudits.map(p=>'audits/'+p));
const phases=fs.readdirSync(path.join(source,'audits')).filter(p=>/^phase\d+$/.test(p));
const auditDirs=['completion',...phases,'content-depth-20261119','quality-longform-20261119','quality-longform-20261120','seo-series15-20261120','seo-expansion-2000-20261121','seo-expansion-002-20261121','seo-expansion-003-20261121','seo-expansion-004-20261122','seo-expansion-005-20261122','search-upgrade-20261119'];
for(const dir of auditDirs){const folder=path.join(source,'audits',dir);if(!fs.existsSync(folder))continue;
 for(const p of walk(folder)){
  const rel=normal(path.relative(source,p));
  // Keep frozen regression evidence. Exclude releases, remote captures, operational
  // logs, screenshots, outreach packs and local deployment/account configuration.
  if(!/\.(?:json|xml|html|md)$/.test(rel)&&!rel.endsWith('/before-pages.json.gz')||/\/(?:staging|rollback|before-live|before-production|after-live|live|extracted|screenshots|source-pages)\//.test(rel))continue;
  if(/(?:release-manifest|publication-recheck|live-verification|production-operations|permission-outreach|outreach-pack|github-source|PERMISSION-REQUEST|outstanding-actions|request-draft)/i.test(rel))continue;
  files.push(rel);
 }
}
files.push('audits/directory-ui-20261119/staging/destinations/index.html');
for(const photo of JSON.parse(fs.readFileSync(path.join(source,'audits/phase13/photo-decisions.json'))))files.push(...[photo.sourceEvidence,photo.localPreview,...photo.proofFiles||[]].filter(Boolean));
const unique=[...new Set(files)].sort(),blocked=[];
const sensitive=[/\bsb_secret_[A-Za-z0-9_-]{8,}/,/\bgh[pousr]_[A-Za-z0-9]{20,}/,/\bgithub_pat_[A-Za-z0-9_]{20,}/,/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/,/\bAKIA[0-9A-Z]{16}\b/,/https:\/\/[^\s"'<>]*[?&](?:access_token|auth_token|token)=[^\s"'<>]+/i];
for(const rel of unique){
 if(/(?:^|\/)(?:\.env[^/]*|supabase-config\.js|\.netrc|credentials|config\.toml)$/.test(rel)||rel.startsWith('.hostinger/'))throw Error('Forbidden source path '+rel);
 const data=fs.readFileSync(path.join(source,rel));
 if(!/\.(?:png|jpg|jpeg|webp|gif|ico|woff2?|ttf|pdf|gz)$/.test(rel)){
  const text=data.toString('utf8');if(sensitive.some(r=>r.test(text)))blocked.push(rel);
  for(const match of text.matchAll(/eyJ[A-Za-z0-9_-]+\.([A-Za-z0-9_-]+)\.[A-Za-z0-9_-]+/g)){let payload;try{payload=JSON.parse(Buffer.from(match[1],'base64url'));}catch{}if(payload?.role==='service_role')blocked.push(rel);}
 }
}
if(blocked.length)throw Error('Source review required for these paths (values not printed): '+[...new Set(blocked)].join(', '));
const manifest=[];for(const rel of unique){const from=path.join(source,rel),to=path.join(target,rel);fs.mkdirSync(path.dirname(to),{recursive:true});fs.copyFileSync(from,to);manifest.push({path:rel,bytes:fs.statSync(from).size,sha256:crypto.createHash('sha256').update(fs.readFileSync(from)).digest('hex')});}
fs.mkdirSync(path.join(source,'audits/github-source-20261121'),{recursive:true});
fs.writeFileSync(path.join(source,'audits/github-source-20261121/source-manifest.json'),JSON.stringify({preparedAt:new Date().toISOString(),repository:'azirgaming2025/lakbay-ph-app',files:manifest,exclusions:['node_modules','dist','.hostinger','.env*','browser Supabase configuration','deployment/rollback archives','account stores','outreach messages'],sourceOnly:true,productionChanged:false},null,2));
console.log(JSON.stringify({files:manifest.length,bytes:manifest.reduce((n,p)=>n+p.bytes,0),sensitiveFindings:0,target,productionChanged:false}));
