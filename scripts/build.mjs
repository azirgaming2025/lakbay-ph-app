import fs from 'node:fs';
import path from 'node:path';
import {build} from 'esbuild';
import {createRequire} from 'node:module';
import {addAdSense} from '../lib/adsense.mjs';
const require=createRequire(import.meta.url);
await require('../generate-search-pages.cjs').generate();
const out=path.resolve('dist');
if(out!==path.resolve(process.cwd(),'dist'))throw Error('Invalid output directory');
fs.rmSync(out,{recursive:true,force:true});fs.cpSync('public',out,{recursive:true});
require('../lib/homepage-data.cjs').buildHomepageData(out);
await build({entryPoints:['src/supabase-browser.js'],outfile:'dist/supabase-client.js',bundle:true,format:'iife',nodePaths:['../LakbayNetlify/node_modules'],platform:'browser',target:['es2022'],minify:true});
const site=process.env.SITE_URL||process.env.URL;
if(!site)throw Error('SITE_URL is required so search metadata points to the deployed site.');
const origin=new URL(site).origin;
const modernStylesheet = '<link rel="stylesheet" href="/modern-ui.css">';
function walk(dir) {
 for (const file of fs.readdirSync(dir, {withFileTypes:true})) {
  const target = path.join(dir,file.name);
  if (file.isDirectory()) {
   walk(target);
  } else if (/\.(html|xml|txt|webmanifest)$/.test(file.name)) {
   let content = fs.readFileSync(target,'utf8')
    .replaceAll('https://lakbay-ph-destinations-natha.nathanielmooc2021.chatgpt.site',origin);
   if (file.name.endsWith('.html') && /href="\/?upgrade\.css"/.test(content) && !content.includes(modernStylesheet)) {
    content = content.replace('</head>',modernStylesheet+'</head>');
   }
   fs.writeFileSync(target,content);
  }
 }
}
walk(out);
if (process.env.LAKBAY_ADSENSE === '1') addAdSense(out, origin);
// The published directory override follows the shared modern stylesheet.
// Keep this cascade stable on rebuilds as well as in narrow production releases.
const directoryFile=path.join(out,'destinations','index.html');
let directoryHTML=fs.readFileSync(directoryFile,'utf8');
const directoryStylesheet='<link rel="stylesheet" href="/destination-directory.css?rev=directory1">';
if(directoryHTML.includes(directoryStylesheet)&&directoryHTML.includes(modernStylesheet)){
 directoryHTML=directoryHTML.replace(directoryStylesheet,'').replace(modernStylesheet,'').replace('</head>',modernStylesheet+directoryStylesheet+'</head>');
 fs.writeFileSync(directoryFile,directoryHTML);
}
const config={url:process.env.SUPABASE_URL||'',key:process.env.SUPABASE_PUBLISHABLE_KEY||''};
if(!/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(config.url)||!config.key)throw Error('Set SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY before building.');
if(config.key.startsWith('sb_secret_'))throw Error('A secret key must never be placed in browser configuration.');
if(config.key.startsWith('eyJ')){let payload;try{payload=JSON.parse(Buffer.from(config.key.split('.')[1],'base64url'))}catch{}if(payload?.role!=='anon')throw Error('Only an anon or publishable key is allowed in the browser.');}
fs.writeFileSync(path.join(out,'supabase-config.js'),'window.LAKBAY_SUPABASE='+JSON.stringify(config).replaceAll('<','\\u003c')+';\n');
const summary=JSON.parse(fs.readFileSync(path.join(out,'catalogue-summary.json'),'utf8'));
console.log('Built Lakbay: '+summary.destinations+' destinations, static search guides, Supabase sign-in, and Supabase accounts.');
