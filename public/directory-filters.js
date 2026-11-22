(()=>{
 const province=document.querySelector('#browse-province'),search=document.querySelector('#browse-town');if(!province||!search)return;
 const cards=[...document.querySelectorAll('.destination-index-card')],summary=document.querySelector('#directory-results');
 function filter(){const text=search.value.trim().toLowerCase(),selected=province.value;let shown=0;
  for(const card of cards){const matches=(selected==='all'||(card.dataset.provinces||'').split('|').includes(selected))&&(!text||(card.dataset.search||card.textContent).toLowerCase().includes(text));card.hidden=!matches;if(matches)shown++;}
  for(const section of document.querySelectorAll('[data-directory-region]'))section.hidden=![...section.querySelectorAll('.destination-index-card')].some(card=>!card.hidden);
  summary.textContent=`Showing ${shown} of ${cards.length} destinations${selected!=='all'?' in '+selected:''}`;document.querySelector('#directory-empty').hidden=shown>0;
  const url=new URL(location.href);if(selected==='all')url.searchParams.delete('province');else url.searchParams.set('province',selected);if(text)url.searchParams.set('q',search.value);else url.searchParams.delete('q');history.replaceState(null,'',url);
 }
 province.addEventListener('change',filter);search.addEventListener('input',filter);document.querySelector('#directory-reset').addEventListener('click',()=>{province.value='all';search.value='';filter()});
 const params=new URLSearchParams(location.search),requested=params.get('province');if([...province.options].some(option=>option.value===requested))province.value=requested;search.value=params.get('q')||'';filter();
})();
