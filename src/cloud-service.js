import {cleanProfile,emptyProfile,safeCorrection} from '../lib/validation.mjs';
const fail=(message,status=400,conflict=false)=>{const e=Error(message);e.status=status;e.conflict=conflict;throw e};
const unwrap=result=>{if(result.error){if(result.error.message?.includes('daily report limit'))fail('You have reached the daily report limit.',429);fail('Lakbay could not complete this request. Try again.');}return result.data;};
// Supabase verifies each request's JWT and enforces database row policies.
// This adapter uses only the public client key; owner access comes from lakbay_admins.
export function createCloudService(db){return async function(path,method='GET',body){
 if(!db)fail('Account storage is not configured yet.',503);
 if(path==='/api/corrections'&&method==='GET')return {corrections:unwrap(await db.from('lakbay_corrections').select('entity_id,value,updated_at')).map(r=>({id:r.entity_id,...r.value,updatedAt:r.updated_at}))};
 const auth=await db.auth.getUser();const user=auth.error?null:auth.data.user;
 let admin=false;if(user)admin=!!unwrap(await db.from('lakbay_admins').select('user_id').eq('user_id',user.id).maybeSingle());
 if(path==='/api/session')return {user:user?{id:user.id,email:user.email,name:user.user_metadata?.name||user.user_metadata?.full_name||user.email?.split('@')[0]||'Traveler',isAdmin:admin}:null};
 if(!user)fail('Sign in to save your trip or report a listing.',401);
 if(path==='/api/profile'){
  if(method==='GET'){const data=unwrap(await db.from('lakbay_profiles').select('profile,revision,updated_at').eq('user_id',user.id).maybeSingle());return data?{profile:data.profile,revision:data.revision,updatedAt:data.updated_at}:{profile:emptyProfile(),revision:0,updatedAt:null};}
  if(method==='PUT'){if(!Number.isSafeInteger(body?.revision)||body.revision<0)fail('Invalid revision.');const data=unwrap(await db.rpc('lakbay_save_profile',{p_profile:cleanProfile(body.profile),p_revision:body.revision}));if(data.conflict)fail('Your trip changed on another device. Choose which copy to keep.',409,true);return data;}
 }
 if(path==='/api/reports'&&method==='POST'){
  if(!/^[a-z0-9-]{1,100}$/.test(body?.entityId)||!['destination','property'].includes(body.kind)||typeof body.message!=='string'||body.message.trim().length<10)fail('Describe the issue in at least 10 characters.');
  unwrap(await db.from('lakbay_reports').insert({user_id:user.id,entity_id:body.entityId,kind:body.kind,message:body.message.trim().slice(0,2000)}));return {ok:true};
 }
 if(path.startsWith('/api/admin/')){
  if(!admin)fail('Only the Lakbay owner can manage listings.',403);
  if(path==='/api/admin/reports'&&method==='GET')return {reports:unwrap(await db.from('lakbay_reports').select('id,entity_id,kind,message,status,created_at').order('created_at',{ascending:false}).limit(200))};
  if(path==='/api/admin/reports'&&method==='PUT'){if(!['open','resolved','dismissed'].includes(body?.status)||!/^[-a-f0-9]{36}$/i.test(body?.id))fail('Invalid report.');unwrap(await db.from('lakbay_reports').update({status:body.status}).eq('id',body.id));return {ok:true};}
  if(path==='/api/admin/corrections'&&method==='PUT'){if(!/^[a-z0-9-]{1,100}$/.test(body?.id))fail('Invalid listing.');unwrap(await db.from('lakbay_corrections').upsert({entity_id:body.id,value:safeCorrection(body.value),updated_at:new Date().toISOString()}));return {ok:true};}
 }
 fail('Not found.',404);
};}
