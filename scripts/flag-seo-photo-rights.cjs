const fs=require('node:fs');
const file='lib/destination-seo.cjs';let s=fs.readFileSync(file,'utf8');
s=s.replace("if(!image?.valid)issues.push('No usable destination photograph');","if(!image?.valid)issues.push('No usable destination photograph');if(!/^(CC BY(?:-SA)? |CC0|Public domain)/i.test(data.photos[d.id]?.license||''))issues.push('Existing photograph reuse permission needs editorial review');");
s=s.replace('license:photo.licenseURL,acquireLicensePage:photo.source',"...(/^(CC BY(?:-SA)? |CC0|Public domain)/i.test(photo.license||'')?{license:photo.licenseURL,acquireLicensePage:photo.source}:{})");
fs.writeFileSync(file,s);
