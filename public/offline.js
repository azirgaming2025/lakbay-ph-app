let installPrompt=null;
function networkNotice(){const el=document.querySelector('#connection-status');if(el)el.textContent=navigator.onLine?'':'Offline · downloaded places and your device plan are available';}
window.addEventListener('online',networkNotice);window.addEventListener('offline',networkNotice);networkNotice();
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();installPrompt=event});
if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').then(registration=>{registration.addEventListener('updatefound',()=>{const worker=registration.installing;worker?.addEventListener('statechange',()=>{if(worker.state==='installed'&&navigator.serviceWorker.controller&&typeof toast==='function')toast('A Lakbay update is ready. Reopen the app to load it.');});});}).catch(()=>{if(typeof toast==='function')toast('Offline setup was not available. You can still browse online.');});
async function cachePlaces(ids){
 if(!('serviceWorker' in navigator)){toast('Offline downloads are not supported in this browser. Export your itinerary instead.');return;}
 if(!navigator.onLine){toast('Connect to the internet first to download places.');return;}
 try{
  await Promise.all([loadHomepageStays(),loadHomepagePractical()]);
  const registration=await Promise.race([navigator.serviceWorker.ready,new Promise((_,reject)=>setTimeout(()=>reject(Error('Offline setup is still loading. Try again shortly.')),10000))]);
  const urls=new Set();for(const id of ids){const d=DESTINATIONS.find(d=>d.id===id);if(!d)continue;urls.add(imageURL(d));for(const stay of getDestinationStays(id)){const photo=STAY_PHOTOS[stay.id];if(photo?.src&&!/^https?:/.test(photo.src))urls.add(photo.src);}}
  toast('Downloading destination information and photos…');
  const channel=new MessageChannel();const result=await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Download timed out. Some photos may already be available; try again.')),120000);channel.port1.onmessage=event=>{clearTimeout(timer);resolve(event.data)};registration.active.postMessage({type:'CACHE_PLACES',urls:[...urls]},[channel.port2]);});
  if(result.error)throw Error(result.error);
  let saved;try{saved=JSON.parse(localStorage.getItem('lakbay-offline-places')||'[]')}catch{saved=[]}localStorage.setItem('lakbay-offline-places',JSON.stringify([...new Set([...saved,...ids])]));
  toast(result.failed?`Saved information and ${result.saved} photos; ${result.failed} photo downloads need retrying.`:'Downloaded. You can open these places and your saved trip offline.');
 }catch(error){toast(error.message)}
}
document.addEventListener('click',async event=>{
 const button=event.target.closest('button');if(!button)return;
 if(button.dataset.offlinePlace)await cachePlaces([button.dataset.offlinePlace]);
 if(button.id==='download-trip'){if(!state.plan.length){toast('Add places to your trip first.');return}await cachePlaces(state.plan.map(p=>p.id));}
 if(button.id==='install-app'){
  if(installPrompt){await installPrompt.prompt();installPrompt=null;}else{toast('On iPhone: Share → Add to Home Screen. On Android: browser menu → Install app or Add to Home screen.');}
 }
});
