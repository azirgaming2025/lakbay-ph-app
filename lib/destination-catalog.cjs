const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const ROOT=path.resolve(__dirname,'..');
function loadCatalog(root=path.join(ROOT,'public')){
 const context=vm.createContext({document:{addEventListener(){}}});
 for(const file of ['data.js','destinations-catalog.js','photos.js','photos-extra.js','stays.js','stays-catalog.js','lodging-directory.js','stay-photos.js','listing-flags.js','practical-data.js','editorial-enrichment.js','stays-ui.js'])vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),context,{filename:file});
 const data=vm.runInContext('({places:DESTINATIONS,photos:DESTINATION_PHOTOS,stayPhotos:STAY_PHOTOS,practical:PRACTICAL_DATA,geo:DESTINATION_GEO})',context);
 const checks=path.join(ROOT,'audits','destination-source-links.json');
 return {...data,sourceChecks:fs.existsSync(checks)?JSON.parse(fs.readFileSync(checks,'utf8')).rows:[],stays:id=>vm.runInContext('visibleDestinationStays('+JSON.stringify(id)+')',context)};
}
const provinceNames=d=>Array.isArray(d.provinces)?d.provinces:String(d.province||'').split(/\s*\/\s*/).filter(Boolean);
const provinceSlug=name=>name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const destinationPath=id=>'/destinations/'+id+'/';
const validGeo=g=>g&&Number.isFinite(g.lat)&&Number.isFinite(g.lon)&&Math.abs(g.lat)<=90&&Math.abs(g.lon)<=180&&/^https?:\/\//.test(g.source||'');
module.exports={ROOT,loadCatalog,provinceNames,provinceSlug,destinationPath,validGeo};
