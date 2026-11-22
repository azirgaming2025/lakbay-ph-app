let authUser=null,cloudRevision=0,cloudDirty=false,cloudConflict=false,cloudQueue=Promise.resolve(),cloudTimer,cloudStatus='Guest · saved on this device';
function cacheAccount(){if(!authUser)return;try{localStorage.setItem('lakbay-account-'+authUser.id,JSON.stringify({profile:state,revision:cloudRevision,dirty:cloudDirty}));localStorage.setItem('lakbay-last-user',JSON.stringify(authUser));}catch{toast('Storage is full. Export your itinerary to keep a copy.')}}
function paintAccount(){
 $('#account-trigger').textContent=authUser?authUser.name.split(' ')[0]:'Sign in';$('#account-trigger').setAttribute('aria-label',authUser?'My account':'Sign in');
 $('#account-storage').textContent=cloudStatus;
 const badge=$('#cloud-status');if(badge)badge.textContent=cloudStatus;
}
function applyTravelProfile(p={}){
 state.saved=Array.isArray(p.saved)?[...new Set(p.saved.filter(valid))]:[];
 state.plan=Array.isArray(p.plan)?p.plan.filter(p=>p&&valid(p.id)).filter((p,i,a)=>a.findIndex(x=>x.id===p.id)===i).map(p=>({id:p.id,day:Math.max(1,Math.min(30,Number(p.day)||1))})):[];
 for(const key of ['name','date','notes'])state[key]=typeof p[key]==='string'?p[key]:'';state.budget=p.budget&&typeof p.budget==='object'?p.budget:{};
 for(const [id,key]of [['trip-name','name'],['trip-date','date'],['trip-notes','notes']])$('#'+id).value=state[key];
 render();
}
function queueAccountSave(){cloudDirty=true;cacheAccount();cloudStatus=navigator.onLine?'Saving…':'Offline · changes kept on this device';paintAccount();clearTimeout(cloudTimer);cloudTimer=setTimeout(()=>flushAccountSave(),600);}
async function flushAccountSave(){
 clearTimeout(cloudTimer);if(!authUser||!cloudDirty||cloudConflict)return cloudQueue;
 const userId=authUser.id,payload=JSON.parse(JSON.stringify(state));
 cloudQueue=cloudQueue.catch(()=>{}).then(async()=>{
  if(authUser?.id!==userId||cloudConflict)return;
  try{const result=await lakbayFetch('/api/profile','PUT',{profile:payload,revision:cloudRevision});cloudRevision=result.revision;cloudDirty=JSON.stringify(state)!==JSON.stringify(payload);cloudStatus=cloudDirty?'Saving…':'Synced across devices';cacheAccount();paintAccount();if(cloudDirty)queueAccountSave();}
  catch(error){cloudDirty=true;cloudConflict=!!error.conflict;cloudStatus=cloudConflict?'Sync conflict · choose a copy in My account':'Not synced · saved on this device';cacheAccount();paintAccount();if(cloudConflict){toast(error.message);openAccount();}}
 });return cloudQueue;
}
function openAccount(){
 const returnTo=encodeURIComponent(location.pathname+location.search);
 $('#account-content').innerHTML=authUser?`<p class="eyebrow green">YOUR LAKBAY ACCOUNT</p><h2>Hi, ${esc(authUser.name)}.</h2><p>${esc(cloudStatus)}</p><p>Your account saves favorites, itinerary, notes, and budget across devices. Offline edits stay on this device until sync completes.</p>${cloudConflict?'<div class="account-notice"><b>Another device changed this trip.</b><p>Your device copy is safe. Choose which version becomes the active plan.</p><button class="secondary" id="use-cloud">Use cloud copy</button><button class="primary" id="use-device">Keep this device copy</button></div>':''}<div class="account-options"><button class="secondary" id="import-guest">Copy guest favorites & stops</button><button class="secondary" id="refresh-cloud">Refresh from cloud</button>${authUser.isAdmin?'<a class="secondary" href="admin.html">Manage listings</a>':''}<button class="secondary" id="logout-cloud">Sign out</button></div><p class="account-small">Copying guest data merges favorites and stops. It keeps the account trip name and notes.</p><p id="account-error" role="alert"></p>`:`<p class="eyebrow green">TAKE YOUR PLANS WITH YOU</p><h2>A home for your adventures.</h2><p>Sign in with your email to sync your saved places, trip, and budget between your phone and computer.</p><form id="email-signin" class="admin-form"><label>Email address<input name="email" type="email" autocomplete="email" required maxlength="254"></label><button class="primary" type="submit">Email me a sign-in link</button><p id="signin-feedback" role="status"></p></form><div class="account-notice">You can explore without signing in. Guest plans stay in this browser. After signing in, use “Copy guest favorites & stops” to bring them into your account.</div>`;
 if(!$('#account-dialog').open)$('#account-dialog').showModal();
}
document.addEventListener('click',async event=>{
 const button=event.target.closest('button');if(!button)return;
 if(button.id==='account-trigger')openAccount();if(button.id==='account-close')$('#account-dialog').close();
 try{
 if(button.id==='import-guest'&&authUser){const guest=readState();state.saved=[...new Set([...state.saved,...(guest.saved||[]).filter(valid)])];for(const p of guest.plan||[])if(valid(p.id)&&!state.plan.some(s=>s.id===p.id))state.plan.push({id:p.id,day:Math.max(1,Math.min(30,Number(p.day)||1))});queueAccountSave();await flushAccountSave();render();toast('Guest favorites and stops copied.');}
 if(['use-cloud','use-device','refresh-cloud'].includes(button.id)&&authUser){
  if(button.id==='refresh-cloud'&&cloudDirty){toast('Sync your device changes or resolve the conflict before refreshing.');return;}
  const result=await lakbayFetch('/api/profile');cloudRevision=result.revision;cloudConflict=false;
  if(button.id==='use-device'){queueAccountSave();await flushAccountSave()}else{cloudDirty=false;applyTravelProfile(result.profile);cloudStatus='Synced across devices';cacheAccount();paintAccount()}
  $('#account-dialog').close();
 }
 if(button.id==='logout-cloud'){
  await flushAccountSave();if(cloudDirty){toast('Finish syncing or export your itinerary before signing out.');return;}
  const result=await window.lakbaySupabase.auth.signOut();if(result.error)throw result.error;localStorage.removeItem('lakbay-last-user');localStorage.removeItem('lakbay-account-'+authUser.id);location.href='/index.html';
 }
 }catch(error){const output=$('#account-error');if(output)output.textContent=error.message;else toast(error.message)}
});
async function restoreAccount(){
 try{
  const {user}=await lakbayFetch('/api/session');authUser=user;
  if(user){const result=await lakbayFetch('/api/profile');let cache;try{cache=JSON.parse(localStorage.getItem('lakbay-account-'+user.id)||'null')}catch{}
   cloudRevision=result.revision;
   if(cache?.dirty){applyTravelProfile(cache.profile);cloudDirty=true;cloudConflict=cache.revision!==result.revision;cloudStatus=cloudConflict?'Sync conflict · choose a copy in My account':'Saved device changes · syncing';if(!cloudConflict)await flushAccountSave();}
   else{applyTravelProfile(result.profile);cloudDirty=false;cloudStatus='Synced across devices';cacheAccount()}
  }else{localStorage.removeItem('lakbay-last-user');cloudStatus='Guest · saved on this device'}
 }catch{try{const user=JSON.parse(localStorage.getItem('lakbay-last-user')||'null');const cache=user&&JSON.parse(localStorage.getItem('lakbay-account-'+user.id)||'null');if(user&&cache){authUser=user;cloudRevision=cache.revision;cloudDirty=cache.dirty;applyTravelProfile(cache.profile);cloudStatus='Offline account copy · connect to sync'}}catch{}}
 paintAccount();window.dispatchEvent(new Event('lakbay-account-ready'));
}
window.addEventListener('online',async()=>{if(authUser){try{const {user}=await lakbayFetch('/api/session');if(user?.id===authUser.id)await flushAccountSave();else{cloudStatus='Sign in again to sync this account';paintAccount()}}catch{}}});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&authUser)cacheAccount()});
document.addEventListener('submit',async event=>{if(event.target.id!=='email-signin')return;event.preventDefault();const form=event.target,feedback=document.querySelector('#signin-feedback'),button=form.querySelector('button');button.disabled=true;feedback.textContent='Sending your sign-in link…';try{if(!window.lakbaySupabase)throw Error('Sign-in is not configured yet.');const {error}=await window.lakbaySupabase.auth.signInWithOtp({email:new FormData(form).get('email'),options:{emailRedirectTo:location.origin+'/index.html'}});if(error)throw error;feedback.textContent='Check your email and open the sign-in link on this device. You can keep exploring in the meantime.';}catch(error){feedback.textContent=error.message}finally{button.disabled=false}});
const accountReady=restoreAccount();
window.lakbaySupabase?.auth.onAuthStateChange((event)=>{if(event==='SIGNED_IN')setTimeout(()=>{if(!authUser)restoreAccount()},0);});
