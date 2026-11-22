(()=>{
 'use strict';
 const normalize=value=>String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\bwaterfalls?\b/g,'falls').replace(/\bbeaches\b/g,'beach');
 const matches=(card,state)=>(state.province==='all'||card.provinces.split('|').includes(state.province))&&(state.region==='all'||card.region===state.region)&&(state.category==='all'||card.category===state.category)&&normalize(state.q).trim().split(/\s+/).filter(Boolean).every(term=>normalize(card.search).includes(term));
 const sortCards=(cards,sort)=>[...cards].sort((a,b)=>sort==='az'?a.name.localeCompare(b.name):sort==='za'?b.name.localeCompare(a.name):a.rank-b.rank);
 if(typeof module!=='undefined'&&module.exports)module.exports={normalize,matches,sortCards};
 if(typeof document==='undefined')return;
 const root=document.querySelector('.destination-directory');if(!root)return;
 const search=root.querySelector('#browse-town'),province=root.querySelector('#browse-province'),sort=root.querySelector('#directory-sort'),grid=root.querySelector('#directory-grid'),summary=root.querySelector('#directory-results'),more=root.querySelector('#directory-more'),clear=root.querySelector('#directory-clear-search'),active=root.querySelector('#directory-active-filters');
 const cards=[...grid.querySelectorAll('.directory-card')].map(el=>({el,...el.dataset,rank:Number(el.dataset.rank)}));
 let state={q:'',province:'all',region:'all',category:'all',sort:'picks'},limit=24;
 const stateFromURL=()=>{const p=new URLSearchParams(location.search);state={q:p.get('q')||'',province:[...province.options].some(o=>o.value===p.get('province'))?p.get('province'):'all',region:['Luzon','Visayas','Mindanao'].includes(p.get('region'))?p.get('region'):'all',category:['beaches-islands','nature','adventure','culture-heritage'].includes(p.get('experience'))?p.get('experience'):'all',sort:['az','za'].includes(p.get('sort'))?p.get('sort'):'picks'};search.value=state.q;province.value=state.province;sort.value=state.sort;};
 function render(updateURL=true){
  const matching=sortCards(cards.filter(c=>matches(c,state)),state.sort),shown=matching.slice(0,limit),visible=new Set(shown);
  for(const card of cards)card.el.hidden=!visible.has(card);
  for(const card of matching)grid.append(card.el);
  summary.textContent=matching.length?matching.length+' destination'+(matching.length===1?'':'s')+' found'+(state.province!=='all'?' in '+state.province:''):'No matching destinations';
  root.querySelector('#directory-empty').hidden=matching.length>0;
  more.hidden=limit>=matching.length;more.textContent='Show '+Math.min(24,Math.max(0,matching.length-limit))+' more destinations ↓';
  root.querySelector('#directory-page-progress').textContent=matching.length?'Showing '+shown.length+' of '+matching.length+' destinations':'';
  clear.hidden=!search.value;
  root.querySelectorAll('[data-island]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.island===state.region)));
  root.querySelectorAll('[data-experience]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.experience===state.category)));
  active.replaceChildren();
  for(const [key,label]of [['q',state.q&&'Search: '+state.q],['province',state.province!=='all'&&state.province],['region',state.region!=='all'&&state.region],['category',state.category!=='all'&&root.querySelector('[data-experience="'+state.category+'"]').textContent.trim()]]){
   if(!label)continue;const button=document.createElement('button');button.type='button';button.textContent=label+' ×';button.setAttribute('aria-label','Remove '+label+' filter');button.addEventListener('click',()=>{state[key]=key==='q'?'':'all';search.value=state.q;province.value=state.province;limit=24;render();});active.append(button);
  }
  if(updateURL){const url=new URL(location.href);for(const [key,value,fallback]of [['q',state.q,''],['province',state.province,'all'],['region',state.region,'all'],['experience',state.category,'all'],['sort',state.sort,'picks']]){if(value===fallback)url.searchParams.delete(key);else url.searchParams.set(key,value);}history.replaceState(null,'',url);}
 }
 const update=()=>{state.q=search.value.trim();state.province=province.value;state.sort=sort.value;limit=24;render();};
 const reset=()=>{state={q:'',province:'all',region:'all',category:'all',sort:'picks'};search.value='';province.value='all';sort.value='picks';limit=24;render();};
 search.addEventListener('input',update);province.addEventListener('change',update);sort.addEventListener('change',update);
 search.addEventListener('keydown',e=>{if(e.key==='Escape'){search.value='';update();}});
 clear.addEventListener('click',()=>{search.value='';update();search.focus();});
 root.querySelector('form').addEventListener('submit',e=>{e.preventDefault();update();root.querySelector('#browse-heading').scrollIntoView({block:'start',behavior:'auto'});});
 for(const button of root.querySelectorAll('[data-island]'))button.addEventListener('click',()=>{state.region=button.dataset.island;limit=24;render();});
 for(const button of root.querySelectorAll('[data-experience]'))button.addEventListener('click',()=>{state.category=button.dataset.experience;limit=24;render();});
 root.querySelector('#directory-reset').addEventListener('click',reset);root.querySelector('#directory-empty-reset').addEventListener('click',reset);
 more.addEventListener('click',()=>{const before=cards.filter(c=>!c.el.hidden).length;limit+=24;render(false);const visible=[...grid.querySelectorAll('.directory-card:not([hidden]) .directory-card-link')];visible[before]?.focus({preventScroll:true});});
 addEventListener('popstate',()=>{stateFromURL();limit=24;render(false);});stateFromURL();render();
})();
