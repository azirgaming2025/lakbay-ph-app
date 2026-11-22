import fs from 'node:fs';
const text=fs.readFileSync('dist/supabase-config.js','utf8');
const config=JSON.parse(text.slice(text.indexOf('=')+1).trim().replace(/;$/,''));
for(const endpoint of ['/auth/v1/settings','/rest/v1/lakbay_corrections?select=entity_id&limit=1','/rest/v1/lakbay_profiles?select=user_id&limit=1','/rest/v1/lakbay_admins?select=user_id&limit=1']){
 const r=await fetch(config.url+endpoint,{headers:{apikey:config.key,Authorization:'Bearer '+config.key}});const data=await r.json();
 if(endpoint.includes('settings'))console.log('Auth settings:',r.status,'email enabled:',data.external?.email);
 else if(endpoint.includes('corrections')){if(!r.ok)throw Error('Public corrections unavailable: '+r.status);console.log('Public corrections reachable:',r.status)}
 else {if(r.ok&&data.length)throw Error('Anonymous access exposed private rows');console.log('Anonymous private data blocked:',endpoint.split('?')[0],r.status)}
}
