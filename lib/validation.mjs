export const emptyProfile=()=>({saved:[],plan:[],name:'',date:'',notes:'',budget:{}});
export function cleanProfile(p){
 if(!p||typeof p!=='object'||Array.isArray(p))throw Error('Invalid travel plan.');
 const str=(v,n)=>typeof v==='string'?v.slice(0,n):'';
 return {saved:[...new Set(Array.isArray(p.saved)?p.saved.filter(id=>typeof id==='string'&&/^[a-z0-9-]{1,90}$/.test(id)).slice(0,1000):[])],plan:Array.isArray(p.plan)?p.plan.filter(s=>s&&typeof s.id==='string'&&/^[a-z0-9-]{1,90}$/.test(s.id)).slice(0,1000).map(s=>({id:s.id,day:Math.max(1,Math.min(60,Math.round(Number(s.day)||1)))})):[],name:str(p.name,80),date:/^\d{4}-\d{2}-\d{2}$/.test(p.date)?p.date:'',notes:str(p.notes,5000),budget:Object.fromEntries(['lodging','food','transport','activities','other','people','days'].map(k=>[k,Math.max(0,Math.min(10000000,Number(p.budget?.[k])||0))]))};
}
export function safeCorrection(p){
 const text=(v,n=1000)=>typeof v==='string'?v.slice(0,n):'';
 const url=v=>{if(!v)return '';const u=new URL(v);if(u.protocol!=='https:'||u.username||u.password)throw Error('Use a public HTTPS source URL.');return u.href};
 return {name:text(p.name,150),details:text(p.details,2000),phone:text(p.phone,80),photo:url(p.photo),photoSource:url(p.photoSource),photoCredit:text(p.photoCredit,200),fees:text(p.fees,600),hours:text(p.hours,600),accessibility:text(p.accessibility,600),bestMonths:text(p.bestMonths,400),transportCosts:text(p.transportCosts,600),source:url(p.source),checkedDate:text(p.checkedDate,10)};
}
