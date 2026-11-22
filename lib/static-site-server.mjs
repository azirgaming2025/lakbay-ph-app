import fs from 'node:fs';
import path from 'node:path';
const types={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.xml':'application/xml; charset=utf-8','.txt':'text/plain; charset=utf-8','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.webp':'image/webp','.avif':'image/avif','.svg':'image/svg+xml','.woff2':'font/woff2','.webmanifest':'application/manifest+json'};
// Mirrors Hostinger's explicit .htaccess redirects; no SPA fallback for unknown paths.
export function staticSiteHandler(directory){const root=path.resolve(directory);return (req,res)=>{
 const notFound=()=>{res.writeHead(404,{'Content-Type':'text/html; charset=utf-8','X-Robots-Tag':'noindex'});if(req.method==='HEAD')return res.end();const page=path.join(root,'404.html');res.end(fs.existsSync(page)?fs.readFileSync(page):'Not found');};
 if(!['GET','HEAD'].includes(req.method)){res.writeHead(405,{Allow:'GET, HEAD'});return res.end();}
 // Mirror the explicit production host redirect, including the original path/query.
 if(/^www\.lakbay\.online(?::[0-9]+)?$/i.test(req.headers.host||'')){
  const original=req.url||'/';
  res.writeHead(301,{Location:'https://lakbay.online'+(original.startsWith('/')?original:'/')});return res.end();
 }
 let url,pathname;try{url=new URL(req.url,'http://localhost');pathname=decodeURIComponent(url.pathname);}catch{return notFound();}
 if(pathname.includes('\0')||pathname.includes('\\')||pathname.split('/').some(p=>p.startsWith('.')))return notFound();
 let target;if(/^\/map\/?$/.test(pathname))target='/map.html';if(/^\/(stays|accommodation-directory)\/?$/.test(pathname))target='/accommodation-directory.html';
 const indexMatch=pathname.match(/^\/(destinations|provinces)\/(.*)index\.html$/);if(indexMatch){if(fs.existsSync(path.resolve(root,'.'+pathname)))target='/'+indexMatch[1]+'/'+indexMatch[2];}
 const file=path.resolve(root,'.'+pathname);if(file!==root&&!file.startsWith(root+path.sep))return notFound();
 if(!target&&!pathname.endsWith('/')&&fs.existsSync(file)&&fs.statSync(file).isDirectory())target=pathname+'/';
 if(target){res.writeHead(301,{Location:target+url.search});return res.end();}
 const resolved=pathname.endsWith('/')?path.join(file,'index.html'):file;if(!fs.existsSync(resolved)||!fs.statSync(resolved).isFile())return notFound();
 const extension=path.extname(resolved);
 res.writeHead(pathname==='/404.html'?404:200,{'Content-Type':types[extension==='.mjs'?'.js':extension]||'application/octet-stream',...(pathname==='/404.html'?{'X-Robots-Tag':'noindex'}:{})});if(req.method==='HEAD')return res.end();fs.createReadStream(resolved).on('error',()=>res.destroy()).pipe(res);
};}
