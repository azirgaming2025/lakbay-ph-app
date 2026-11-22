const fs=require('node:fs'),path=require('node:path');
const plan=require('./article-series-plan.cjs');
module.exports=plan.map(item=>{
 const manuscript=fs.readFileSync(path.join(__dirname,'article-manuscripts',item.slug+'.md'),'utf8').trim();
 const [intro,...blocks]=manuscript.split(/\n## /);
 const sections=blocks.map(block=>{const at=block.indexOf('\n');return [block.slice(0,at).trim(),block.slice(at+1).trim().split(/\n\s*\n/).map(p=>p.replace(/\s+/g,' ').trim())];});
 if(!intro||sections.length<10||sections.some(s=>!s[0]||!s[1].length))throw Error('Incomplete manuscript '+item.slug);
 return {...item,intro:intro.replace(/\s+/g,' ').trim(),sections,longForm:true,reviewedOn:'2026-11-20',relatedSectionID:'related-article-'+item.slug,
  related:item.id==='baguio'?['/provinces/benguet/','Browse the Benguet area destination collection']:['/provinces/'+item.province.toLowerCase().replaceAll(' ','-')+'/','Browse '+item.province+' destination guides'],
  destinationLinks:[...new Set([item.id,...item.links])].map(id=>[id.split('-').map(s=>s[0].toUpperCase()+s.slice(1)).join(' ')+' visitor guide','/destinations/'+id+'/']),
  evidenceNote:'Source review: 20 November 2026. Named historical, geographic and institutional claims use the references below; observation exercises and comparison advice are Lakbay editorial recommendations. Current access, gallery availability, activity operation, transport and prices require direct confirmation. No firsthand visit or future operating guarantee is claimed.'};
});
