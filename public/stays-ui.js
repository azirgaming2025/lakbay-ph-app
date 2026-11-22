// Preserve separate property branches; collapse repeated IDs or the same name and address.
function uniqueStayListings(list){return uniqueListings(list,p=>listingIdentity(p.name)+'|'+listingIdentity(p.address));}
let stayDestination=null,stayVisibleLimit=6,stayDirectoryMode=false;
function getDestinationStays(id){if(id==='all-stays')return uniqueStayListings(LODGING_PROPERTIES);const direct=id==='el-nido'?EL_NIDO_STAYS:REGIONAL_STAYS.filter(s=>s.destinationId===id);const refs=LODGING_ASSIGNMENTS[id]||[];const mapped=refs.map(ref=>{const property=LODGING_PROPERTIES.find(p=>p.id===ref.propertyId);return property?{...property,baseNote:ref.baseNote}:null}).filter(Boolean);const combined=[...mapped,...direct];return uniqueStayListings(combined)}
// One canonical property can serve multiple nearby attractions. Deduplicate within each destination.
const STAY_DESTINATION_USAGE=new Map();
for(const destination of DESTINATIONS){
 for(const stay of getDestinationStays(destination.id)){
  if(!STAY_DESTINATION_USAGE.has(stay.id))STAY_DESTINATION_USAGE.set(stay.id,[]);
  STAY_DESTINATION_USAGE.get(stay.id).push(destination);
 }
}
function isSharedRegionalStay(stay){return (STAY_DESTINATION_USAGE.get(stay.id)?.length||0)>1;}
function stayTripContext(stay, destination){
 const served=(STAY_DESTINATION_USAGE.get(stay.id)||[]).filter(place=>place.id!==destination.id);
 const transfer=typeof STAY_TRANSFERS==='undefined'?null:STAY_TRANSFERS[destination.id]?.[stay.id];
 const links=served.map(place=>'<a href="'+(destination.id==='all-stays'?'/accommodation-directory.html?destination=':'/destinations/')+encodeURIComponent(place.id)+(destination.id==='all-stays'?'':'/')+'">'+esc(place.name)+'</a>').join(', ');
 const route=transfer
  ? '<p class="stay-base-note"><b>Getting there:</b> '+esc(transfer.text)+' <a href="'+esc(transfer.source)+'" target="_blank" rel="noopener">Transfer source</a> · Checked <time datetime="'+esc(transfer.checked)+'">'+esc(transfer.checked)+'</time></p>'
  : stay.baseNote?'<p class="stay-base-note"><b>Travel base:</b> '+esc(stay.baseNote)+'</p>':'';
 return (destination.id==='all-stays'?'':'<p class="stay-base-note"><b>Base for:</b> <a href="/destinations/'+encodeURIComponent(destination.id)+'/">'+esc(destination.name)+'</a></p>')
  +route+(links?'<p class="stay-base-note"><b>'+ (destination.id==='all-stays'?'Destinations served':'Also serves') +':</b> '+links+'</p>':'');
}
function visibleDestinationStays(id){return getDestinationStays(id);}
function stayBookingLink(stay){
 const booking=typeof STAY_BOOKINGS==='undefined'?null:STAY_BOOKINGS[stay.id];
 return booking?'<a class="primary" href="'+esc(booking.url)+'" target="_blank" rel="noopener noreferrer" aria-label="Check availability for '+esc(stay.name)+' on its booking site">Check availability ↗</a>':'';
}
function stayBookingNote(stay){
 const booking=typeof STAY_BOOKINGS==='undefined'?null:STAY_BOOKINGS[stay.id];
 return booking?'<p class="stay-source">Booking opens on the property’s booking site. <a href="'+esc(booking.source)+'" target="_blank" rel="noopener noreferrer">Official source</a> · Link checked <time datetime="'+esc(booking.checked)+'">'+esc(booking.checked)+'</time></p>':'';
}
function sharedStayLink(destination){const count=getDestinationStays(destination.id).filter(isSharedRegionalStay).length;if(!count)return '';return '<div class="shared-stays-note"><h4>Accommodation in the surrounding area</h4><p>These '+count+' properties serve several attractions in this area. View their details in the Stays directory.</p><a class="secondary" href="accommodation-directory.html?destination='+encodeURIComponent(destination.id)+'">View '+count+' regional accommodation options ↗</a></div>';}
const STAY_LOCATION_NOTES={
  'batad':'Check whether your stay is in Batad village or in nearby Banaue. Some village properties require walking along steep paths.',
  'bohol':'Bohol stays may be in Panglao or elsewhere on the island. Confirm your transfer to the Chocolate Hills.',
  'intramuros':'Check each address: some Manila stays are outside the Intramuros walls.',
  'mayon':'Accommodation in Legazpi and nearby towns is a base for visiting permitted viewpoints. Follow current volcano advisories.',
  'apo-island':'Check whether a property is on Apo Island or on the mainland. Mainland stays require a separate boat transfer to the island.',
  'enchanted-river':'Properties are in Hinatuan or nearby towns; an Enchanted River visit may require a separate road transfer.',
  'dahican':'Check the address: stays in Mati city are separate from stays directly on Dahican Beach.'
};
function accommodationsSection(destination,{directory=false}={}){
  stayDestination=destination;stayVisibleLimit=6;stayDirectoryMode=directory;
  const list=visibleDestinationStays(destination.id);if(!list.length)return unlistedAccommodationSection(destination);const types=[...new Set(list.map(s=>s.type))];
  const place=destination.name+' '+destination.province+' Philippines';
  const name=esc(destination.name);
  return `<section class="stays-section" aria-labelledby="stays-heading"><div class="stays-heading"><div><p class="eyebrow green">STAY A LITTLE LONGER</p><h3 id="stays-heading">Hotels, resorts &amp; rooms near ${name}</h3></div><span class="stays-total">${list.length} places</span></div><p class="stays-intro">Browse hotels, beach resorts, guesthouses, and rental spaces serving this destination. Some stays are in nearby towns or require a separate transfer; check the address and travel-base note.</p><p class="stays-disclosure">Curated directory, not every local property. Source-check dates appear on each listing; details may change. Confirm rates, vacancies, and monthly rental arrangements with the property. Base notes identify stays that require a separate transfer to the attraction.${STAY_LOCATION_NOTES[destination.id]?' '+esc(STAY_LOCATION_NOTES[destination.id]):''}</p><div class="stay-filters"><label><span class="sr-only">Search accommodation</span><input id="stay-search" type="search" aria-label="Search ${name} accommodation" placeholder="Search name, area or amenities…"></label><label><span class="sr-only">Accommodation type</span><select id="stay-type" aria-label="Accommodation type"><option value="all">All accommodation</option>${types.map(t=>`<option value="${esc(t)}">${esc(t)}</option>`).join('')}</select></label></div><div class="stay-summary"><span id="stay-results" aria-live="polite"></span><button type="button" class="text-button" id="stay-reset">Reset</button></div><div id="stay-list" class="stay-list"></div><div class="load-more-row"><button id="stay-load-more" class="secondary" hidden>Show more stays ↓</button></div><div class="stay-more"><a href="accommodation-directory.html">Browse every stay listed in Lakbay ↗</a><br><br><b>Looking for more local listings?</b><p>Search Google Maps for more hotels or rentals. Additional results have not been checked by Lakbay.</p><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('hotels near '+place)}" target="_blank" rel="noopener">More hotels on Google Maps ↗</a><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('apartments for rent near '+place)}" target="_blank" rel="noopener">More rooms &amp; rentals on Google Maps ↗</a></div></section>`;
}
function drawStays(){
  const container=document.querySelector('#stay-list');if(!container||!stayDestination)return;
  const q=document.querySelector('#stay-search').value.trim().toLowerCase(),type=document.querySelector('#stay-type').value;
  const all=visibleDestinationStays(stayDestination.id);
  const list=all.filter(s=>(type==='all'||type===s.type)&&(!q||[s.name,s.type,s.area,s.address,s.details,...(STAY_DESTINATION_USAGE.get(s.id)||[]).map(place=>place.name)].join(' ').toLowerCase().includes(q)));
  document.querySelector('#stay-results').textContent=`Showing ${Math.min(stayVisibleLimit,list.length)} of ${list.length} matching stays (${all.length} total)`;document.querySelector('#stay-load-more').hidden=list.length<=stayVisibleLimit;
  container.innerHTML=list.length?list.slice(0,stayVisibleLimit).map(s=>`<article class="stay-card">${stayPhoto(s)}<div class="stay-card-content"><div class="stay-card-top"><span class="stay-tag">${esc(s.type)}</span>${!stayDirectoryMode&&isSharedRegionalStay(s)?'<span class="stay-base-badge">Nearby / regional base</span>':''}<span>${esc(s.area)}</span></div><h4>${esc(s.name)}</h4>${s.statusNote?`<p class="offline-notice">${esc(s.statusNote)} <a href="${esc(s.statusSource)}" target="_blank" rel="noopener">Status source ↗</a></p>`:""}<p class="stay-address">◎ ${esc(s.address)}</p><p>${esc(s.details)}</p>${stayTripContext(s,stayDestination)}<div class="stay-contact"><span>${s.phones.length?'Public contact numbers':'No public business phone verified'}</span>${s.phones.map(p=>`<a href="tel:${p.replace(/[^+\d]/g,'')}" aria-label="Call ${esc(s.name)} at ${esc(p)}">${esc(p)}</a>`).join('')}${s.email?`<a class="stay-email" href="mailto:${esc(s.email)}">${esc(s.email)}</a>`:''}</div><div class="stay-actions">${stayBookingLink(s)}<a class="secondary" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.name+' '+s.address)}" target="_blank" rel="noopener" aria-label="Find ${esc(s.name)} on Google Maps">Google Maps ↗</a><a class="secondary" href="${esc(s.website||s.source)}" target="_blank" rel="noopener" aria-label="${s.website?'Visit '+esc(s.name)+' official website':'View '+esc(s.name)+' listing'}">${s.website?'Official site':'Listing details'} ↗</a></div>${stayBookingNote(s)}<p class="stay-source"><a href="${esc(s.source)}" target="_blank" rel="noopener">${esc(s.sourceKind||'Official property / operator')} ↗</a>${s.detailsSource&&s.detailsSource!==s.source?` · <a href="${esc(s.detailsSource)}" target="_blank" rel="noopener">Property details ↗</a>`:''} · Contact source checked ${s.checked?`<time datetime="${esc(s.checked)}">${esc(s.checked)}</time>`:'Date not recorded'}${s.detailsChecked?' · Details reviewed '+esc(s.detailsChecked):''}</p></div></article>`).join(''):'<div class="stay-empty">No matching stays. Try another name, area, or accommodation type.</div>';
}
document.addEventListener('input',e=>{if(e.target.id==='stay-search'){stayVisibleLimit=6;drawStays()}});
document.addEventListener('change',e=>{if(e.target.id==='stay-type'){stayVisibleLimit=6;drawStays()}});
document.addEventListener('click',e=>{if(e.target.closest('#stay-load-more')){stayVisibleLimit+=6;drawStays()}if(e.target.closest('#stay-reset')){stayVisibleLimit=6;document.querySelector('#stay-search').value='';document.querySelector('#stay-type').value='all';drawStays()}});

function unlistedAccommodationSection(d){const place=d.name+' '+d.province+' Philippines';return `<section class="stays-section" aria-labelledby="stays-heading"><p class="eyebrow green">PLAN YOUR STAY</p><h3 id="stays-heading">Accommodation near ${esc(d.name)}</h3><div class="catalog-stay-empty">We have not added checked accommodation contacts for this destination yet. Search Google Maps for nearby hotels and rentals, then confirm the address, rates, and availability directly.<p><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('hotels near '+place)}" target="_blank" rel="noopener">Find nearby hotels ↗</a> &nbsp; <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('vacation rentals near '+place)}" target="_blank" rel="noopener">Find rentals ↗</a></p></div></section>`;}

function stayPhoto(s){const p=STAY_PHOTOS[s.id],maps='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(s.name+' '+s.address);return p?`<figure class="stay-photo"><a href="${esc(p.source)}" target="_blank" rel="noopener" aria-label="View ${esc(s.name)} property photos"><img src="${esc(p.src)}" alt="${esc(p.alt||s.name+" accommodation")}" loading="lazy"></a><figcaption><a href="${esc(p.source)}" target="_blank" rel="noopener">Property image${p.photoDate?" · "+esc(p.photoDate):""} · source ↗</a></figcaption></figure>`:`<div class="stay-photo-missing"><span aria-hidden="true">⌂</span><b>Property photo not yet available</b><a href="${maps}" target="_blank" rel="noopener">View property &amp; photos on Google Maps ↗</a></div>`; }

// Keep a usable gallery link if a photo cannot be loaded on this device.
document.addEventListener('error',event=>{
 const img=event.target;if(!img?.matches?.('.stay-photo img'))return;
 const figure=img.closest('.stay-photo'),source=figure?.querySelector('a');if(!source)return;
 const fallback=document.createElement('div');fallback.className='stay-photo-missing';
 const label=document.createElement('b');label.textContent='Photo could not load';
 const link=document.createElement('a');link.href=source.href;link.target='_blank';link.rel='noopener';link.textContent='View property photos at the source ↗';
 fallback.append(label,link);figure.replaceWith(fallback);
},true);
