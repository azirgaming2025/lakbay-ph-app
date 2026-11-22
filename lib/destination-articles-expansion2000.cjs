const fs=require('node:fs'),path=require('node:path');
const {words}=require('../scripts/audit-content-depth.cjs');
module.exports=require('./article-expansion-plan.cjs').map(item=>{
 const manuscript=fs.readFileSync(path.join(__dirname,'article-manuscripts',item.slug+'.md'),'utf8').trim();
 const [intro,...blocks]=manuscript.split(/\n## /);
 const sections=blocks.map(block=>{const at=block.indexOf('\n');return [block.slice(0,at).trim(),block.slice(at+1).trim().split(/\n\s*\n/).map(p=>p.replace(/\s+/g,' ').trim())];});
 if(!intro||sections.length<10||sections.some(s=>!s[0]||!s[1].length)||words([intro,...sections.flatMap(s=>s[1])].join(' '))!==2500)throw Error('Unfinished expansion manuscript '+item.slug);
 return {...item,intro:intro.replace(/\s+/g,' ').trim(),sections,longForm:true,reviewedOn:'2026-11-21',relatedSectionID:'related-article-'+item.slug,
  linkHeading:'Explore the destinations in this guide',inlineImages:(item.inlineImages||[]).map(image=>({...image,loading:'lazy'})),
  related:['/provinces/'+item.province.toLowerCase().replaceAll(' ','-')+'/','Browse '+item.province+' destination guides'],
  destinationLinks:[...new Set([item.id,...item.links])].map(id=>[id.split('-').map(s=>s[0].toUpperCase()+s.slice(1)).join(' ')+' visitor guide','/destinations/'+id+'/']),
  evidenceNote:'Source review: 21 November 2026. Geographic, institutional and historical statements use the sources below. Comparison exercises, sample enquiries and suggested planning sequences are Lakbay editorial recommendations. Historical research and official visits do not establish current public access. No current fees, schedules, wildlife guarantee or firsthand visit is claimed.'};
});
