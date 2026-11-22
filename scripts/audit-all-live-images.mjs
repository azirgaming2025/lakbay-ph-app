import fs from 'node:fs';
import vm from 'node:vm';
import crypto from 'node:crypto';
import {createRequire} from 'node:module';
const sharp=createRequire(new URL('../../LakbayOnline/package.json',import.meta.url))('sharp');
const origin='https://lakbay.online';
const context=vm.createContext({});
const scripts=['data.js','destinations-catalog.js','photos.js','photos-extra.js','stays.js','stays-catalog.js','lodging-directory.js','stay-photos.js'];
for(const script of scripts){const response=await fetch(origin+'/'+script,{signal:AbortSignal.timeout(30000)});if(!response.ok)throw Error('Cannot load live catalogue: '+script);vm.runInContext(await response.text(),context,{timeout:2000});}
const data=vm.runInContext('({destinations:DESTINATIONS,properties:LODGING_PROPERTIES,destinationPhotos:DESTINATION_PHOTOS,stayPhotos:STAY_PHOTOS})',context);
const configText=await (await fetch(origin+'/supabase-config.js')).text();
const config=JSON.parse(configText.slice(configText.indexOf('=')+1).trim().replace(/;$/,''));
const correctionResponse=await fetch(config.url+'/rest/v1/lakbay_corrections?select=entity_id,value',{headers:{apikey:config.key,Authorization:'Bearer '+config.key},signal:AbortSignal.timeout(30000)});
if(!correctionResponse.ok)throw Error('Cannot verify live image corrections');
for(const correction of await correctionResponse.json()){if(correction.value.photo&&correction.value.photoSource){const target=data.properties.some(p=>p.id===correction.entity_id)?data.stayPhotos:data.destinationPhotos;target[correction.entity_id]={...target[correction.entity_id],src:correction.value.photo,source:correction.value.photoSource};}}
const rows=[...data.destinations.map(d=>({kind:'destination',id:d.id,name:d.name,category:d.category,province:d.province,region:d.region,photo:data.destinationPhotos[d.id]})),...data.properties.map(p=>({kind:'accommodation',id:p.id,name:p.name,category:p.type||p.category||'Accommodation',address:p.address,source:p.source,photo:data.stayPhotos[p.id]}))];
const unique=[...new Set(rows.filter(r=>r.photo?.src).map(r=>new URL(r.photo.src,origin+'/').href))];
const checks=new Map();let next=0,completed=0;
await Promise.all(Array.from({length:6},async()=>{while(next<unique.length){const url=unique[next++];let result;for(let attempt=0;attempt<2;attempt++){try{const response=await fetch(url,{signal:AbortSignal.timeout(30000),headers:{Accept:'image/*'}});if(!response.ok)throw Error('HTTP '+response.status);const contentType=response.headers.get('content-type')||'';const warning=contentType.startsWith('image/')?undefined:'Server MIME type is '+contentType+'; image decoding succeeded.';const bytes=Buffer.from(await response.arrayBuffer());const image=sharp(bytes);const metadata=await image.metadata();await image.stats();if(!metadata.width||metadata.width<120||!metadata.height||metadata.height<100)throw Error('Tiny/placeholder image '+metadata.width+'x'+metadata.height);result={status:'valid',warning,width:metadata.width,height:metadata.height,bytes:bytes.length,format:metadata.format,sha256:crypto.createHash('sha256').update(bytes).digest('hex')};break;}catch(error){result={status:'broken',error:error.message};}}
checks.set(url,result);completed++;if(completed%50===0)console.log('Checked '+completed+'/'+unique.length+' live image URLs');}}));
const results=rows.map(({photo,...row})=>({...row,src:photo?.src||null,photoSource:photo?.source||null,...(photo?.src?checks.get(new URL(photo.src,origin+'/').href):{status:'missing'})}));
const count=list=>({total:list.length,valid:list.filter(r=>r.status==='valid').length,missing:list.filter(r=>r.status==='missing').length,broken:list.filter(r=>r.status==='broken').length});
const destinations=results.filter(r=>r.kind==='destination'),accommodations=results.filter(r=>r.kind==='accommodation');
const byCategory=Object.fromEntries([...new Set(destinations.map(r=>r.category))].sort().map(category=>[category,count(destinations.filter(r=>r.category===category))]));
const report={checked:new Date().toISOString(),origin,uniqueImageURLs:unique.length,destinations:count(destinations),accommodations:count(accommodations),byCategory,results};
fs.mkdirSync('audits',{recursive:true});fs.writeFileSync('audits/live-image-audit-20261105.json',JSON.stringify(report,null,2));
const csvCell=value=>'"'+String(value??'').replaceAll('"','""')+'"';
const columns=['warning','kind','id','name','category','province','address','status','src','photoSource','width','height','error'];
fs.writeFileSync('audits/live-image-audit-20261105.csv',[columns.join(','),...results.map(row=>columns.map(key=>csvCell(row[key])).join(','))].join('\r\n'));
const lines=['# Lakbay live image audit','',`Checked: ${report.checked}`,`Website: ${origin}`,'','| Listing group | Total | Valid images | Missing | Broken |','|---|---:|---:|---:|---:|',...Object.entries({...byCategory,'Hotels, resorts, guesthouses and rentals':report.accommodations}).map(([name,c])=>`| ${name} | ${c.total} | ${c.valid} | ${c.missing} | ${c.broken} |`),'','Every assigned URL was downloaded from the live site, checked for its Content-Type, fully decoded, and checked for a minimum size of 120 × 100 pixels. Live owner photo corrections were included. This checks image availability and usability; it does not establish photo licensing or manually authenticate the subject of every photo.','','## MIME warnings','',...results.filter(r=>r.warning).map(r=>'- **'+r.name+'**: '+r.warning),'','## Missing or broken images','',...results.filter(r=>r.status!=='valid').map(r=>`- **${r.name}** (${r.id}): ${r.status}${r.error?' — '+r.error:''}${r.source?' · '+(typeof r.source==='string'?r.source:JSON.stringify(r.source)):''}`)];
fs.writeFileSync('audits/live-image-audit-20261105.md',lines.join('\n'));
console.log(JSON.stringify({destinations:report.destinations,accommodations:report.accommodations,byCategory,broken:results.filter(r=>r.status==='broken')},null,2));
