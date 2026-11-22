const fs=require('node:fs');
let p='lib/destination-seo.cjs',s=fs.readFileSync(p,'utf8');
if(!s.includes('function photoAttribution(')){
 s=s.replace('function photoFigure(',`function photoAttribution(p){return p?.attributionURL?' · <a href="'+esc(p.attributionURL)+'" target="_blank" rel="noopener">'+esc(p.attributionLabel||'Creator website')+'</a>':'';}\nfunction photoFigure(`);
 s=s.replace("esc(p.license)+'</a> · Cropped to fit.'","esc(p.license)+'</a>'+photoAttribution(p)+' · Cropped to fit.'");
 s=s.replace('module.exports={ORIGIN,','module.exports={photoAttribution,ORIGIN,');fs.writeFileSync(p,s);
}
p='generate-search-pages.cjs';s=fs.readFileSync(p,'utf8');if(!s.includes('seo.photoAttribution(photo)')){const match="esc(photo.license)+'</a></small>";if(s.split(match).length-1!==3)throw Error('Expected three static photo-credit surfaces');s=s.replaceAll(match,"esc(photo.license)+'</a>'+seo.photoAttribution(photo)+'</small>");fs.writeFileSync(p,s);}
p='public/app.js';s=fs.readFileSync(p,'utf8');if(!s.includes('p.attributionURL')){const token='${esc(p.license)}</a>';if(!s.includes(token))throw Error('App credit renderer missing');const extra="${p.attributionURL?' · <a href=\"'+esc(p.attributionURL)+'\" target=\"_blank\" rel=\"noopener\">'+esc(p.attributionLabel||'Creator website')+'</a>':''}";s=s.replace(token,token+extra);fs.writeFileSync(p,s);}
console.log('Added conditional required-credit links; existing photo outputs remain unchanged when no additional link is recorded.');
