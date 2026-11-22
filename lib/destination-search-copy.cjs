// Use specific search terms when the existing guide covers the activity or detail.
const focusById = {
 'el-nido': 'Island Hopping & Travel Guide',
 boracay: 'White Beach & Travel Guide',
 coron: 'Lakes & Island Hopping',
 siargao: 'Surfing & Travel Guide',
 moalboal: 'Sardine Run & Snorkeling',
 'guisi-lighthouse': 'Location & Directions',
 'mount-pinatubo': 'Trek from Capas',
 'mount-pulag': 'Trek Planning',
 'apo-island': 'Snorkeling & Diving Guide',
 'puerto-princesa': 'Underground River & Travel Guide',
 'punta-cruz-watchtower': 'History & Directions',
 'marinduque-national-museum': 'Exhibits & Visitor Guide',
};

const accessPending = {
 'balay-negrense': 'Read about the historic house in Silay and its restoration. Confirm whether the museum interior is open before visiting.',
 'lake-holon': 'Read about the mountain lake in T’boli. Check official access and reopening notices before making trekking plans.',
 'maria-cristina-falls': 'Read about the falls and the Agus hydropower complex in Iligan. Check visitor access and permit requirements before making plans.',
};

const normalize = value => value.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

function destinationSearchCopy(destination) {
 const priority=require('./search-priority-guides.cjs').metadata[destination.id];
 if(priority)return {...priority};
 const { id, name, province, municipality, category, summary, highlights = [] } = destination;
 const placeName = normalize(name);
 const place = [province, municipality].find(value => value && !(' '+placeName+' ').includes(' '+normalize(value)+' '));
 const location = place ? name+', '+place : name;
 const intent = focusById[id] || (Object.hasOwn(accessPending, id) ? 'Visitor Access' : ({
  'Culture & heritage': 'Heritage Guide',
  Adventure: 'Access & Activities',
  Nature: 'Location & Visitor Guide',
  'Beaches & islands': 'Getting There & Travel Tips',
 })[category] || 'Visitor Guide');
 const title = location+' — '+intent+' | Lakbay';

 if (Object.hasOwn(accessPending, id)) return { title, description: location+'. '+accessPending[id] };
 if (id === 'guisi-lighthouse') return { title, description: 'Find Guisi Lighthouse in Sitio Guisi, Barangay Dolores, Nueva Valencia, Guimaras. Get travel directions and see what to confirm before visiting.' };
 const overview = summary.trim().replace(/[.?!]+$/, '');
 const introduction = location+'. '+overview+'.';
 const topics = highlights.map(topic=>topic.trim().replace(/[.?!]+$/, '')).filter(Boolean)
  .filter(topic=>!(' '+normalize(location+' '+overview)+' ').includes(' '+normalize(topic)+' '))
  .slice(0,2).map(topic=>topic.replace(/^([A-Z])(?=[a-z])/, match=>match.toLowerCase()));
 let description = introduction;
 if (topics.length) {
  const expanded = introduction+' Guide highlights include '+topics.join(' and ')+'.';
  if (expanded.length <= 185) description = expanded;
 }
 return { title, description };
}

module.exports = { destinationSearchCopy };
