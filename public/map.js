const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),q=s=>document.querySelector(s);
const km=(a,b)=>{const r=Math.PI/180,x=(b.lat-a.lat)*r,y=(b.lon-a.lon)*r,v=Math.sin(x/2)**2+Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.sin(y/2)**2;return 6371*2*Math.atan2(Math.sqrt(v),Math.sqrt(1-v))};
const destinationPins=DESTINATIONS.filter(d=>Number.isFinite(DESTINATION_GEO[d.id]?.lat)&&Number.isFinite(DESTINATION_GEO[d.id]?.lon)).map(d=>({...d,...DESTINATION_GEO[d.id],kind:'destination',geoSource:DESTINATION_GEO[d.id].source}));
const propertyPins=LODGING_PROPERTIES.filter(p=>['landmark','property'].includes(PROPERTY_GEO[p.id]?.precision)).map(p=>({...p,...PROPERTY_GEO[p.id],kind:'property',geoSource:PROPERTY_GEO[p.id].source,province:p.area||p.address,region:(DESTINATIONS.find(d=>(LODGING_ASSIGNMENTS[d.id]||[]).some(r=>r.propertyId===p.id))||{}).region||''}));
q('#map-center').insertAdjacentHTML('beforeend',destinationPins.slice().sort((a,b)=>a.name.localeCompare(b.name)).map(d=>`<option value="${esc(d.id)}">${esc(d.name)}</option>`).join(''));
let map,markers,markerById=new Map();
if(typeof L!=='undefined'){
 map=L.map('travel-map',{scrollWheelZoom:false}).setView([12.3,122.4],6);
 L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'}).addTo(map);markers=L.layerGroup().addTo(map);
}else q('#travel-map').innerHTML='<p class="offline-notice">Map library could not load. Use the place list and Google Maps links below.</p>';
function drawMap(){
 const search=q('#map-search').value.trim().toLowerCase(),region=q('#map-region').value,center=destinationPins.find(d=>d.id===q('#map-center').value),radius=Number(q('#map-radius').value),kind=q('#map-kind').value;
 if(!center&&Number.isFinite(radius)){q('#map-radius').value='all';}
 const list=[...destinationPins,...propertyPins].filter(p=>(kind==='all'||(kind==='destinations'?p.kind==='destination':p.kind==='property'))&&(!search||[p.name,p.province,p.address||''].join(' ').toLowerCase().includes(search))&&(region==='all'||p.region===region)&&(!center||!Number.isFinite(radius)||km(center,p)<=radius)).map(p=>({...p,distance:center?km(center,p):null}));
 list.sort((a,b)=>center?a.distance-b.distance:a.name.localeCompare(b.name));markers?.clearLayers();markerById.clear();
 for(const p of list){
  const detail=p.kind==='destination'?`<a href="index.html?destination=${encodeURIComponent(p.id)}">Discover this destination ↗</a>`:`<a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.name+' '+p.address)}" target="_blank" rel="noopener">Property on Google Maps ↗</a>${p.phones?.[0]?'<br><a href="tel:'+p.phones[0].replace(/[^+\d]/g,'')+'">Call property</a>':''}`;
  const text=`<div class="map-popup"><b>${esc(p.name)}</b><br>${p.kind==='property'?'Accommodation':p.precision==='area-center'?'Approximate destination area':'Destination pin'}<br>${esc(p.province||'')}${p.distance!==null?'<br>'+p.distance.toFixed(1)+' km direct distance':''}<br>${detail}<br><a href="${esc(p.geoSource)}" target="_blank" rel="noopener">Location source ↗</a></div>`;
  if(map){const marker=L.circleMarker([p.lat,p.lon],{radius:p.kind==='property'?6:8,color:'#fff',weight:2,fillColor:p.kind==='property'?'#b98027':'#155c50',fillOpacity:.9}).bindPopup(text).addTo(markers);markerById.set(p.id,marker);}
 }
 q('#map-summary').textContent=`${list.filter(p=>p.kind==='destination').length} destination pins · ${list.filter(p=>p.kind==='property').length} verified accommodation pins${center?' near '+center.name:''}`;
 q('#map-results').innerHTML=list.slice(0,100).map(p=>`<button class="map-result" data-pin="${esc(p.id)}"><b>${esc(p.name)}</b><small>${p.kind==='property'?'Accommodation':p.precision==='area-center'?'Approximate area':'Destination'} · ${esc(p.province||'')}${p.distance!==null?' · '+p.distance.toFixed(1)+' km direct':''}</small></button>`).join('')||'<p class="offline-notice">No verified pins match these filters. Try a larger distance or another area.</p>';
 if(map&&list.length){const points=list.map(p=>[p.lat,p.lon]);map.fitBounds(points,{padding:[25,25],maxZoom:13});}
 const unlocated=DESTINATIONS.length-destinationPins.length,unknownStays=LODGING_PROPERTIES.length-propertyPins.length;
 q('#map-unlocated').innerHTML=`<h3>More places to explore.</h3><p>${unlocated} destinations and ${unknownStays} accommodation listings do not yet have a verified pin. They remain available in Explore and Stays; we do not plot an estimated town center as a property's exact location.</p>${center?`<a class="secondary" href="accommodation-directory.html?destination=${encodeURIComponent(center.id)}">See all stays serving ${esc(center.name)} ↗</a>`:'<a class="secondary" href="accommodation-directory.html">Browse all accommodation ↗</a>'}`;
}
for(const id of ['map-search','map-region','map-center','map-radius','map-kind'])q('#'+id).addEventListener(id==='map-search'?'input':'change',drawMap);
q('#map-results').addEventListener('click',event=>{const button=event.target.closest('[data-pin]');if(!button)return;const marker=markerById.get(button.dataset.pin);if(marker){map.setView(marker.getLatLng(),14);marker.openPopup();q('#travel-map').scrollIntoView({behavior:'smooth',block:'center'});}});
const selected=new URLSearchParams(location.search).get('destination');if(destinationPins.some(p=>p.id===selected)){q('#map-center').value=selected;q('#map-radius').value='50'}
loadCorrections().then(()=>{for(const pin of [...destinationPins,...propertyPins]){const latest=pin.kind==='property'?LODGING_PROPERTIES.find(p=>p.id===pin.id):DESTINATIONS.find(d=>d.id===pin.id);if(latest){pin.name=latest.name;if(pin.kind==='property'){pin.address=latest.address;pin.phones=latest.phones;}}}drawMap();});drawMap();
