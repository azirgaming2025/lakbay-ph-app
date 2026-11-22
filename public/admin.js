const q=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let adminLimit=30,correctionList=[],allListings=[];
function buildListingAudit(){
 const names=new Map();allListings=[...DESTINATIONS.map(d=>({...d,kind:'destination',photo:!!DESTINATION_PHOTOS[d.id],hasPhone:true,checked:'2026-11-03'})),...LODGING_PROPERTIES.map(p=>({...p,kind:'property',photo:!!STAY_PHOTOS[p.id],hasPhone:!!p.phones?.length}))];
 for(const item of allListings){const key=listingIdentity(item.name)+'|'+listingIdentity(item.address||item.province);names.set(key,(names.get(key)||0)+1);item.auditKey=key;}
 for(const item of allListings)item.issues=[...(!item.photo?['photo']:[]),...(!item.hasPhone?['phone']:[]),...(Date.now()-Date.parse(item.checked||'2000-01-01')>90*86400000?['stale']:[]),...(names.get(item.auditKey)>1?['duplicate']:[]),...(item.statusNote?['flag']:[])];
}
function drawAdmin(){
 const text=q('#admin-search').value.toLowerCase(),filter=q('#admin-filter').value;
 const list=allListings.filter(p=>(filter==='all'||p.issues.includes(filter))&&[p.name,p.address||p.province].join(' ').toLowerCase().includes(text));
 const labels={photo:'Missing photo',phone:'Missing phone',stale:'Recheck contact',duplicate:'Possible duplicate',flag:'Status alert'};
 q('#admin-list').innerHTML=list.slice(0,adminLimit).map(p=>`<tr><td><b>${esc(p.name)}</b><br><small>${esc(p.kind)} · ${esc(p.address||p.province)}</small></td><td>${p.issues.map(k=>'<span class="issue-badge">'+labels[k]+'</span>').join('')||'No audit flags'}</td><td><button class="secondary" data-edit="${p.id}">Edit</button></td></tr>`).join('');q('#admin-more').hidden=list.length<=adminLimit;
 q('#admin-stats').innerHTML=[['Destinations',DESTINATIONS.length],['Properties',LODGING_PROPERTIES.length],['Missing property photos',allListings.filter(p=>p.kind==='property'&&!p.photo).length],['Missing business phones',allListings.filter(p=>!p.hasPhone).length],['Status alerts',allListings.filter(p=>p.issues.includes('flag')).length]].map(([label,count])=>'<div class="dashboard-stat"><strong>'+count+'</strong>'+label+'</div>').join('');
}
async function drawReports(){const {reports}=await lakbayFetch('/api/admin/reports');q('#admin-reports').innerHTML=reports.map(r=>`<article class="route-item"><b>${esc(r.entity_id)} · ${esc(r.status)}</b><p>${esc(r.message)}</p><small>${esc(r.created_at)}</small><div class="detail-extra-actions"><button class="secondary" data-report-id="${esc(r.id)}" data-status="resolved">Mark resolved</button><button class="secondary" data-report-id="${esc(r.id)}" data-status="dismissed">Dismiss</button></div></article>`).join('')||'<p>No traveler reports yet.</p>';}
q('#admin-search').addEventListener('input',()=>{adminLimit=30;drawAdmin()});q('#admin-filter').addEventListener('change',()=>{adminLimit=30;drawAdmin()});
document.addEventListener('click',async event=>{const button=event.target.closest('button');if(!button)return;
 try{
 if(button.id==='admin-more'){adminLimit+=30;drawAdmin()}
 if(button.dataset.edit){const form=q('#correction-form'),current=correctionList.find(c=>c.id===button.dataset.edit)||{};form.reset();form.elements.id.value=button.dataset.edit;for(const key of ['name','details','phone','photo','photoSource','photoCredit','fees','hours','accessibility','bestMonths','transportCosts','source','checkedDate'])form.elements[key].value=current[key]||'';if(!form.elements.checkedDate.value)form.elements.checkedDate.value=new Date().toISOString().slice(0,10);form.scrollIntoView({behavior:'smooth',block:'start'});q('#admin-feedback').textContent='Editing '+allListings.find(p=>p.id===button.dataset.edit)?.name;}
 if(button.id==='refresh-reports')await drawReports();
 if(button.dataset.reportId){await lakbayFetch('/api/admin/reports','PUT',{id:button.dataset.reportId,status:button.dataset.status});await drawReports();}
 }catch(error){q('#admin-access').textContent=error.message}
});
q('#correction-form').addEventListener('submit',async event=>{event.preventDefault();const values=Object.fromEntries(new FormData(event.target)),id=values.id;delete values.id;
 if(values.photo&&(!values.photoSource||!values.photoCredit)){q('#admin-feedback').textContent='Add the photo source and owner credit before saving a photo.';return;}
 if(['fees','hours','accessibility','bestMonths','transportCosts'].some(k=>values[k])&&(!values.source||!values.checkedDate)){q('#admin-feedback').textContent='Add a source and checked date for practical information.';return;}
 const button=event.target.querySelector('button');button.disabled=true;try{await lakbayFetch('/api/admin/corrections','PUT',{id,value:values});correctionList=await loadCorrections();buildListingAudit();drawAdmin();q('#admin-feedback').textContent='Update saved. Travelers will see it when they next load this listing.';}catch(error){q('#admin-feedback').textContent=error.message}finally{button.disabled=false}
});
(async()=>{try{const {user}=await lakbayFetch('/api/session');if(!user?.isAdmin){q('#admin-access').innerHTML='This dashboard is for the Lakbay owner. <a href="/signin-with-chatgpt?return_to=%2Fadmin.html" target="_top">Sign in with the owner account</a>.';return;}q('#admin-access').textContent='Owner access confirmed. Updates and report actions are protected on the server.';q('#admin-workspace').hidden=false;correctionList=await loadCorrections();buildListingAudit();drawAdmin();await drawReports();}catch(error){q('#admin-access').textContent=error.message;}})();
