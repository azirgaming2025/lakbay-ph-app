import fs from 'node:fs';
import {createRequire} from 'node:module';
const sharp=createRequire(new URL('../../LakbayOnline/package.json',import.meta.url))('sharp');
const origin='https://lakbay.online';
const paths=['/','/map.html','/accommodation-directory.html','/destinations/mayon/','/provinces/','/sitemap.xml','/robots.txt','/supabase-client.js','/supabase-config.js','/sw.js','/images/mayon.jpg','/images/stays/repair/homefort-family-hometel.jpg','/images/stays/repair/ced.jpg','/images/stays/repair/lodging-fort-ilocandia.jpg'];
const results=await Promise.all(paths.map(async path=>{const response=await fetch(origin+path);const body=Buffer.from(await response.arrayBuffer());if(!response.ok)throw Error(path+': '+response.status);const text=body.toString();if(path==='/'){
 if(!text.includes('A little more')||!text.includes('Browse all 270'))throw Error('Unexpected home page');
 if(!text.includes('https://lakbay.online/'))throw Error('Wrong canonical origin');
}if(path==='/sitemap.xml'&&text.includes('chatgpt.site'))throw Error('Old sitemap origin');if(path.startsWith('/images/')){if(!response.headers.get('content-type')?.startsWith('image/'))throw Error('Expected photograph: '+path);const local=fs.readFileSync('dist'+path);const [a,b]=await Promise.all([sharp(body).resize(64,64,{fit:'fill'}).removeAlpha().raw().toBuffer(),sharp(local).resize(64,64,{fit:'fill'}).removeAlpha().raw().toBuffer()]);const difference=a.reduce((sum,value,i)=>sum+Math.abs(value-b[i]),0)/a.length;if(difference>12)throw Error('Photo differs from release: '+path+' difference '+difference);}return {path,status:response.status,bytes:body.length};}));
fs.mkdirSync('.hostinger',{recursive:true});fs.writeFileSync('.hostinger/live-checks.json',JSON.stringify({checked:new Date().toISOString(),origin,results},null,2));console.log('PASS: '+results.length+' live pages, metadata, cloud scripts, and matching repaired hotel photos.');
