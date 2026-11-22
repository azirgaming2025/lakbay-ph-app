async function lakbayFetch(url,method='GET',body){return window.lakbayRequest(url,method,body);}
async function loadCorrections(){
 try{let corrections;try{({corrections}=await lakbayFetch('/api/corrections'));localStorage.setItem('lakbay-public-corrections',JSON.stringify(corrections));}catch{corrections=JSON.parse(localStorage.getItem('lakbay-public-corrections')||'[]');}
 applyCorrections(corrections);
 return corrections;
 }catch{return []}
}
function applyCorrections(corrections){
 for(const c of corrections){
  const d=typeof DESTINATIONS!=='undefined'?DESTINATIONS.find(d=>d.id===c.id):null;
  const p=typeof LODGING_PROPERTIES!=='undefined'?LODGING_PROPERTIES.find(p=>p.id===c.id):null;
  if(d){if(c.name)d.name=c.name;if(c.details)d.description=c.details;if(typeof PRACTICAL_DATA!=='undefined'){PRACTICAL_DATA[c.id]??={};for(const [field,key]of [['entranceFee','fees'],['openingHours','hours'],['accessibility','accessibility'],['bestMonths','bestMonths'],['transportCost','transportCosts']])if(c[key])PRACTICAL_DATA[c.id][field]={text:c[key],status:'owner-verified',sourceURL:c.source,checkedDate:c.checkedDate};}}
  if(p){if(c.name)p.name=c.name;if(c.details)p.details=c.details;if(c.phone)p.phones=[c.phone];if(c.checkedDate)p.checked=c.checkedDate;}
  if(c.photo&&c.photoSource){if(p&&typeof STAY_PHOTOS!=='undefined')STAY_PHOTOS[c.id]={src:c.photo,source:c.photoSource,author:c.photoCredit||'Property owner',license:'Rights retained by source'};if(d&&!d.editorial?.publishWithoutPhoto&&typeof DESTINATION_PHOTOS!=='undefined')DESTINATION_PHOTOS[c.id]={...DESTINATION_PHOTOS[c.id],src:c.photo,source:c.photoSource,author:c.photoCredit||'Source owner',license:'Rights retained by source',licenseURL:c.photoSource};}
 }
}
