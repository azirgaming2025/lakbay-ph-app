// Shared serialization for incremental, additive editorial batches.
function renderRegistry(records){return '// Additive researched notes. Original catalog text and stable URLs are preserved.\n// Source-read dates are provenance, not live booking or operating guarantees.\nconst DESTINATION_ENRICHMENT='+JSON.stringify(records,null,2)+';\n'+String.raw`for(const destination of DESTINATIONS){
 const notes=DESTINATION_ENRICHMENT[destination.id];if(!notes)continue;
 destination.editorial=notes;const oldSource=destination.source;
 if(!oldSource||notes.sourceReplacement){destination.source=notes.sources[0]?.url||oldSource;destination.sourceName=notes.sources[0]?.publisher||destination.sourceName;destination.sourceLabel=destination.sourceName;}
 if(!destination.sourceName)destination.sourceName=notes.sources[0]?.publisher;
 if(notes.municipality&&!destination.municipality)destination.municipality=notes.municipality;
 if(notes.adminRegion)destination.adminRegion=notes.adminRegion;
 if(typeof DESTINATION_PHOTOS!=='undefined'){
  if(notes.publishWithoutPhoto)delete DESTINATION_PHOTOS[destination.id];
  else if(notes.photoOverride)DESTINATION_PHOTOS[destination.id]=notes.photoOverride;
 }
 if(typeof DESTINATION_GEO!=='undefined'){if(notes.withholdCoordinates)delete DESTINATION_GEO[destination.id];else if(notes.referencePointOnly&&DESTINATION_GEO[destination.id])DESTINATION_GEO[destination.id]={...DESTINATION_GEO[destination.id],precision:'area-center'};}
 if(typeof PRACTICAL_DATA!=='undefined'){
  const practical=PRACTICAL_DATA[destination.id]||(PRACTICAL_DATA[destination.id]={});
  if(notes.sourceReplacement)for(const value of Object.values(practical))if(value&&['unverified','editorial'].includes(value.status)&&value.sourceURL===oldSource)value.sourceURL=destination.source;
  if(notes.phase>=3){const sourced=value=>value&&notes.sources.some(s=>s.url===value.sourceURL);
   if(sourced(notes.fees))practical.entranceFee={...notes.fees,status:'published-rate'};
   if(sourced(notes.season))practical.bestMonths={...notes.season,status:'seasonal-guidance'};
   if(sourced(notes.hours)&&(notes.hoursScope==='destination'||['casa-manila','baluarte-san-diego'].includes(destination.id)))practical.openingHours={...notes.hours,status:'verified'};
   if(destination.id==='basilica-santo-nino-cebu'&&sourced(notes.hours))practical.openingHours={text:'Published museum hours appear in the planning notes. Church, chapel and worship schedules remain unverified and must be confirmed separately.',status:'editorial',sourceURL:notes.hours.sourceURL,checkedDate:notes.hours.checkedDate};
  }
 }
}
`;}
module.exports={renderRegistry};
