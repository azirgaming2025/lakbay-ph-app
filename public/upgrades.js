const baseRender=render,baseDetail=detail;
const homepageCorrections=loadCorrections();
let staysRequest, practicalRequest, detailVersion=0;

function loadHomepageStays(){
 if(!staysRequest)staysRequest=new Promise((resolve,reject)=>{
  const script=document.createElement('script');
  script.src='/homepage-stays.js?rev=booking1';
  script.onload=resolve;
  script.onerror=()=>{script.remove();reject(Error('Nearby stays could not load.'));};
  document.head.append(script);
 }).then(async()=>{
  applyCorrections(await homepageCorrections);
  const baseDrawStays=drawStays;
  drawStays=function(){
   baseDrawStays();
   document.querySelectorAll('#stay-list .stay-card').forEach(card=>{
    const title=card.querySelector('h4')?.textContent;
    const property=visibleDestinationStays(stayDestination.id).find(stay=>stay.name===title);
    if(property)card.querySelector('.stay-card-content').insertAdjacentHTML('beforeend',`<button class="report-button" data-report="${esc(property.id)}" data-kind="property">Report this listing</button>`);
   });
  };
 }).catch(error=>{staysRequest=undefined;throw error;});
 return staysRequest;
}

function loadHomepagePractical(){
 if(!practicalRequest)practicalRequest=fetch('/homepage-practical.json?rev=mobile1')
  .then(response=>{if(!response.ok)throw Error('Trip details could not load.');return response.json();})
  .then(async data=>{Object.assign(PRACTICAL_DATA,data);applyCorrections(await homepageCorrections);})
  .catch(error=>{practicalRequest=undefined;throw error;});
 return practicalRequest;
}
const money=value=>new Intl.NumberFormat('en-PH',{style:'currency',currency:'PHP',maximumFractionDigits:0}).format(value||0);
function haversine(a,b){const r=Math.PI/180,dlat=(b.lat-a.lat)*r,dlon=(b.lon-a.lon)*r,q=Math.sin(dlat/2)**2+Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.sin(dlon/2)**2;return 6371*2*Math.atan2(Math.sqrt(q),Math.sqrt(1-q));}
function islandOf(d){
 const p=d.province.toLowerCase();
 if(['siargao','cloud-9','sugba-lagoon'].includes(d.id))return 'Siargao';
 if(d.id==='samal')return 'Samal';if(['sohoton-cove'].includes(d.id))return 'Bucas Grande';
 for(const [island,terms]of Object.entries({Palawan:['palawan'],Batanes:['batanes'],Mindoro:['mindoro'],Marinduque:['marinduque'],Romblon:['romblon'],Catanduanes:['catanduanes'],Panay:['aklan','antique','capiz','iloilo'],Guimaras:['guimaras'],Negros:['negros'],Cebu:['cebu'],Bohol:['bohol'],Siquijor:['siquijor'],Samar:['samar'],Leyte:['leyte','biliran'],Camiguin:['camiguin'],TawiTawi:['tawi-tawi']}))if(terms.some(t=>p.includes(t)))return island;
 return d.region==='Luzon'?'Luzon':d.region==='Mindanao'?'Mindanao':d.province;
}
function transferEstimate(a,b){
 const ga=DESTINATION_GEO[a.id],gb=DESTINATION_GEO[b.id];
 const distance=ga?.lat&&gb?.lat?haversine(ga,gb):null;
 const islandCross=islandOf(a)!==islandOf(b);
 if(islandCross)return {distance,warning:true,text:'Check flight or ferry connections, port/airport transfers, and departure days. Reserve a half or full travel day; this is a planning allowance, not a timetable.',mode:'Flight / ferry + local transfers'};
 if(distance===null)return {distance,warning:false,text:'Travel time not verified. Check the route with your operator before assigning stops to the same day.',mode:'Confirm local road / boat connection'};
 const low=Math.max(.25,distance*1.2/55),high=Math.max(.5,distance*1.5/30);
 return {distance,warning:high>4,text:`Rough road allowance: ${low.toFixed(1)}–${high.toFixed(1)} hours. Based on direct distance and broad speed assumptions; terrain, traffic, boats, and stops can change this considerably.`,mode:'Road transfer · verify the actual route'};
}
function budgetNumbers(){const b=state.budget||{},people=Math.max(1,Math.round(Number(b.people)||1)),days=Math.max(1,Math.round(Number(b.days)||Math.max(1,...state.plan.map(p=>p.day)))),nights=Math.max(0,days-1),perPerson=(+b.lodging||0)*nights+(+b.food||0)*days+(+b.transport||0)+(+b.activities||0)+(+b.other||0);return {people,days,nights,perPerson,total:people*perPerson};}
function budgetExportLines(){const b=budgetNumbers();return ['','Budget estimate (your entries, not quotes)',`${b.people} traveler(s), ${b.days} days / ${b.nights} nights`,`Per traveler: ${money(b.perPerson)}`,`Group total: ${money(b.total)}`,''];}
function updateBudgetTotals(){const b=budgetNumbers();$('#budget-total').textContent=money(b.total);$('#budget-person').textContent=`${money(b.perPerson)} per traveler · ${b.people} traveler(s) · ${b.nights} nights`;}
function renderTripInsights(){
 const panel=$('#trip-insights');panel.hidden=view!=='plan';if(view!=='plan')return;
 const b=state.budget||{};
 const transfers=state.plan.slice(1).map((stop,index)=>{const previous=state.plan[index],a=DESTINATIONS.find(d=>d.id===previous.id),z=DESTINATIONS.find(d=>d.id===stop.id),estimate=transferEstimate(a,z);return `<div class="route-item"><b>${esc(a.name)} → ${esc(z.name)}</b><small class="muted">Day ${previous.day} → Day ${stop.day} · ${esc(estimate.mode)}${estimate.distance!==null?' · '+Math.round(estimate.distance)+' km direct distance':''}</small><p>${esc(estimate.text)}</p>${estimate.warning&&previous.day===stop.day?'<p class="route-warning">These stops may not fit comfortably on the same day. Consider a separate transfer day.</p>':''}<a href="https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(a.name+' '+a.province+' Philippines')}&destination=${encodeURIComponent(z.name+' '+z.province+' Philippines')}" target="_blank" rel="noopener">Check directions ↗</a></div>`}).join('');
 panel.innerHTML=`<section class="travel-panel"><h3>A little room for the journey.</h3><p>Allow for travel between stops. These estimates do not use live routing, flights, ferry schedules, or weather.</p>${transfers||'<p>Add at least two stops to see transfer planning notes.</p>'}</section><section class="travel-panel"><h3>Your travel budget.</h3><p>Enter your own estimates in Philippine pesos. Rates are per traveler; lodging assumes shared costs are already divided.</p><div class="budget-grid">${[['people','Travelers',1],['days','Trip days',Math.max(1,...state.plan.map(s=>s.day))],['lodging','Lodging / person / night',0],['food','Food / person / day',0],['transport','Transport / person / trip',0],['activities','Activities / person / trip',0],['other','Other / person / trip',0]].map(([key,label,fallback])=>`<label>${label}<input type="number" min="${['people','days'].includes(key)?1:0}" max="${['people','days'].includes(key)?365:10000000}" step="1" data-budget="${key}" value="${Number(b[key])||fallback}"></label>`).join('')}</div><div class="budget-total" id="budget-total"></div><p id="budget-person"></p><small class="muted">Budget figures are personal estimates, not property prices or confirmed bookings.</small></section><div class="offline-actions"><button class="secondary" id="download-trip">Download trip for offline use</button><button class="secondary" id="install-app">Install Lakbay</button><span id="cloud-status" class="muted">${esc(cloudStatus)}</span></div>`;
 updateBudgetTotals();
}
render=function(){baseRender();renderTripInsights();document.querySelectorAll('.mobile-bottom [data-view]').forEach(b=>b.classList.toggle('active',b.dataset.view===view));};
function practicalSection(d){
 const data=PRACTICAL_DATA[d.id]||{};
 const fields=[['entranceFee','Entrance & activity fees'],['openingHours','Opening hours'],['bestMonths','When to visit'],['accessibility','Accessibility'],['transportCost','Transport costs'],['bookingNotes','Booking & permits']];
 return `<section><h3>Before you go</h3><p class="muted">Source checks are shown per field. Fees, access, schedules, and weather can change.</p><div class="practical-grid">${fields.map(([key,label])=>{const v=data[key],source=v?.sourceURL||d.source||'https://philippines.travel/';return `<div class="practical-item"><h4>${label}</h4><p>${esc(v?.text||'Not yet verified. Confirm with the site operator or local tourism office.')}</p><small>${esc(v?.status==='verified'?'Source checked':v?.status==='owner-verified'?'Owner update':v?.status==='seasonal-guidance'?'General seasonal guidance':'Needs confirmation')}${v?.checkedDate||data.checkedDate?' · '+esc(v?.checkedDate||data.checkedDate):''}</small><a href="${esc(source)}" target="_blank" rel="noopener">${v?.status==='verified'?'View source':'Check with source'} ↗</a></div>`}).join('')}</div></section>`;
}
detail=function(id,open=true){
 const d=DESTINATIONS.find(d=>d.id===id);
 if(!d)return;
 const version=++detailVersion;
 baseDetail(id,open);
 const body=$('#detail-content .detail-body');
 body.insertAdjacentHTML('beforeend',`<div id="detail-planning"><p role="status">Loading trip details…</p></div><div class="detail-extra-actions"><a class="secondary" href="/destinations/${id}/">Read full travel guide</a><button class="secondary" data-share-place="${id}">Share destination</button><a class="secondary" href="map.html?destination=${encodeURIComponent(id)}">Explore nearby on map</a><button class="secondary" data-offline-place="${id}">Save for offline use</button><button class="report-button" data-report="${id}" data-kind="destination">Report incorrect information</button></div>`);
 const url=new URL(location.href);url.searchParams.set('destination',id);history.replaceState(null,'',url);
 loadHomepageStays().then(()=>{
  if(version!==detailVersion)return;
  $('#detail-stays').innerHTML=accommodationsSection(d);
  drawStays();
 }).catch(()=>{
  if(version===detailVersion)$('#detail-stays').innerHTML=`<p>Nearby stays could not load. <a href="/accommodation-directory.html?destination=${encodeURIComponent(id)}">Open the stays directory</a>.</p>`;
 });
 loadHomepagePractical().then(()=>{
  if(version===detailVersion)$('#detail-planning').innerHTML=practicalSection(d);
 }).catch(()=>{
  if(version===detailVersion)$('#detail-planning').innerHTML=`<p>Trip details could not load. <a href="/destinations/${id}/">Read the full travel guide</a>.</p>`;
 });
};
async function shareDestination(id){const d=DESTINATIONS.find(d=>d.id===id),url=new URL('/destinations/'+id+'/',location.origin);try{if(navigator.share)await navigator.share({title:d.name+' · Lakbay',text:'Explore '+d.name+' in the Philippines.',url:url.href});else{await navigator.clipboard.writeText(url.href);toast('Destination link copied.')}}catch(e){if(e.name!=='AbortError')toast('Copy this link: '+url.href)}}
function reportListing(id,kind){
 if(!authUser){openAccount();return;}
 const dialog=document.createElement('dialog');dialog.className='report-dialog';dialog.innerHTML=`<div class="detail-body"><h2>Help keep Lakbay accurate.</h2><p>Describe an incorrect phone number, missing photo, closure, or other issue. Do not include private contact information.</p><form class="report-form"><label>What needs updating?<textarea required minlength="10" maxlength="2000" rows="5"></textarea></label><p class="report-status" role="status"></p><button class="primary">Send report</button> <button type="button" class="secondary" data-report-close>Cancel</button></form></div>`;document.body.append(dialog);dialog.showModal();dialog.querySelector('[data-report-close]').onclick=()=>{dialog.close();dialog.remove()};
 dialog.querySelector('form').onsubmit=async e=>{e.preventDefault();const button=dialog.querySelector('.primary');button.disabled=true;try{await lakbayFetch('/api/reports','POST',{entityId:id,kind,message:dialog.querySelector('textarea').value});dialog.close();dialog.remove();toast('Report sent to the Lakbay owner. Thank you.')}catch(error){dialog.querySelector('.report-status').textContent=error.message;button.disabled=false}};
}
document.addEventListener('input',event=>{const key=event.target.dataset.budget;if(key){state.budget??={};state.budget[key]=Math.max(0,Math.min(10000000,Number(event.target.value)||0));persist();updateBudgetTotals()}});
document.addEventListener('click',event=>{const button=event.target.closest('button');if(!button)return;if(button.dataset.sharePlace)shareDestination(button.dataset.sharePlace);if(button.dataset.report)reportListing(button.dataset.report,button.dataset.kind);});
$('#detail').addEventListener('close',()=>{detailVersion++;const url=new URL(location.href);url.searchParams.delete('destination');history.replaceState(null,'',url)});
const requestedView=new URLSearchParams(location.search).get('view');if(['saved','plan'].includes(requestedView))view=requestedView;
const initialDestination=new URLSearchParams(location.search).get('destination');
const initialProvince=new URLSearchParams(location.search).get('province');
if(initialProvince&&[...document.querySelector('#province').options].some(option=>option.value===initialProvince))document.querySelector('#province').value=initialProvince;
homepageCorrections.then(render);
if(initialDestination&&valid(initialDestination))detail(initialDestination);
render();

