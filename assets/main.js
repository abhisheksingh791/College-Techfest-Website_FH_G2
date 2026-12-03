
document.addEventListener('DOMContentLoaded',()=>{
 const menu=document.querySelector('.menu-btn'),links=document.querySelector('.links');
 if(menu&&links)menu.addEventListener('click',()=>{links.classList.toggle('open');menu.setAttribute('aria-expanded',links.classList.contains('open'));menu.textContent=links.classList.contains('open')?'✕':'☰';menu.setAttribute('aria-label',links.classList.contains('open')?'Close menu':'Open menu')});
 document.querySelectorAll('.links a').forEach(a=>a.addEventListener('click',()=>links?.classList.remove('open')));
 document.querySelectorAll('[data-copy]').forEach(btn=>btn.addEventListener('click',async()=>{const code=btn.parentElement.querySelector('code')?.textContent||'';try{await navigator.clipboard.writeText(code);btn.textContent='Copied ✓'}catch{const r=document.createRange();r.selectNodeContents(btn.parentElement.querySelector('code'));const sel=getSelection();sel.removeAllRanges();sel.addRange(r);btn.textContent='Press Ctrl+C'}setTimeout(()=>btn.textContent='Copy',1600)}));
 const reg=document.querySelector('#registration-form');if(reg)reg.addEventListener('submit',e=>{e.preventDefault();const msg=document.querySelector('#form-message');msg.textContent='Thanks! This is a front-end demo. Your details have not been saved because the project has no database yet.';msg.className='form-note ok';reg.reset()});
 const contact=document.querySelector('#contact-form');if(contact)contact.addEventListener('submit',e=>{e.preventDefault();document.querySelector('#contact-message').textContent='Message preview submitted locally. No data was stored.';contact.reset()});
 const taskGrid=document.querySelector('#task-grid');if(taskGrid){
  const cards=[...taskGrid.querySelectorAll('.task')],search=document.querySelector('#task-search'),filters=[...document.querySelectorAll('[data-filter]')];
  let active='all';const update=()=>{const q=(search?.value||'').toLowerCase();cards.forEach(c=>{const show=(active==='all'||c.dataset.category===active)&&c.innerText.toLowerCase().includes(q);c.hidden=!show});const vis=cards.some(c=>!c.hidden);let em=document.querySelector('.empty');if(!vis&&!em){em=document.createElement('div');em.className='empty';em.textContent='No tasks match your search.';taskGrid.appendChild(em)}else if(vis&&em)em.remove()};
  search?.addEventListener('input',update);filters.forEach(f=>f.addEventListener('click',()=>{active=f.dataset.filter;filters.forEach(x=>x.classList.toggle('active',x===f));update()}));
  const boxes=[...document.querySelectorAll('.task-check')],key='techfest-task-checks-v1';let saved={};try{saved=JSON.parse(localStorage.getItem(key)||'{}')}catch{}
  const render=()=>{let n=0;boxes.forEach(b=>{b.checked=!!saved[b.value];b.closest('.task').classList.toggle('done',b.checked);if(b.checked)n++});const count=document.querySelector('#done-count');if(count)count.textContent=`${n} / 34 completed`;const bar=document.querySelector('#progress-bar');if(bar)bar.style.width=(n/34*100)+'%'};
  boxes.forEach(b=>b.addEventListener('change',()=>{saved[b.value]=b.checked;localStorage.setItem(key,JSON.stringify(saved));render()}));render();
 }
 // preselect event from card
 document.querySelectorAll('[data-event]').forEach(a=>a.addEventListener('click',()=>{const sel=document.querySelector('#event');if(sel)sel.value=a.dataset.event}));
 // scroll-spy on homepage
 const spy=[...document.querySelectorAll('.links a[href^="#"]')];
 if(spy.length&&'IntersectionObserver' in window){const map=new Map(spy.map(a=>[a.getAttribute('href').slice(1),a]));
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){spy.forEach(a=>a.classList.remove('active'));map.get(e.target.id)?.classList.add('active')}}),{rootMargin:'-45% 0px -50% 0px'});
  map.forEach((a,id)=>{const el=document.getElementById(id);if(el)io.observe(el)})}
 // back to top
 const bt=document.createElement('button');bt.className='backtop';bt.setAttribute('aria-label','Back to top');bt.textContent='↑';bt.onclick=()=>scrollTo({top:0,behavior:'smooth'});document.body.appendChild(bt);
 addEventListener('scroll',()=>bt.classList.toggle('show',scrollY>700),{passive:true});
  // close menu with Escape
 addEventListener('keydown',e=>{if(e.key==='Escape'&&links?.classList.contains('open')){links.classList.remove('open');menu?.focus()}});
 // lightweight top progress bar on page load (no artificial delay)
 const bar=document.createElement('div');bar.className='page-progress active';bar.setAttribute('aria-hidden','true');document.body.appendChild(bar);
 const finishLoad=()=>{bar.classList.remove('active');bar.classList.add('done');setTimeout(()=>bar.remove(),320)};
 if(document.readyState==='complete')requestAnimationFrame(finishLoad);else addEventListener('load',finishLoad,{once:true});
 // subtle section reveal transitions
 const sections=[...document.querySelectorAll('main .section')];
 const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(sections.length&&'IntersectionObserver' in window&&!reduceMotion){
  document.documentElement.classList.add('reveal-ready');
  const rev=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');rev.unobserve(e.target)}}),{threshold:0.06,rootMargin:'0px 0px -30px 0px'});
  sections.forEach(s=>rev.observe(s));
 }
 // event search, category filter & friendly empty state
 const eventsGrid=document.querySelector('#events-grid');
 if(eventsGrid){
  const eventCards=[...eventsGrid.querySelectorAll('.event-card')];
  const eventSearch=document.querySelector('#event-search');
  const eventFilters=[...document.querySelectorAll('[data-event-filter]')];
  const eventCount=document.querySelector('#event-count');
  let activeCat='all';
  const buildEmptyState=(query,cat)=>{
   const wrap=document.createElement('div');wrap.className='empty-state';wrap.setAttribute('role','status');
   const icon=document.createElement('div');icon.className='empty-icon';icon.setAttribute('aria-hidden','true');icon.textContent='⌕';
   const title=document.createElement('h3');title.textContent='No matching events found';
   const desc=document.createElement('p');
   const parts=[];
   if(query)parts.push(`"${query}"`);
   if(cat!=='all'){const activeBtn=eventFilters.find(b=>b.dataset.eventFilter===cat);parts.push(`the ${activeBtn?activeBtn.textContent:cat} category`)}
   desc.textContent=parts.length?`We couldn't find any events matching ${parts.join(' in ')}. Try another keyword or reset your filters.`:'No events match your current selection. Reset filters to see all challenges.';
   const resetBtn=document.createElement('button');resetBtn.type='button';resetBtn.className='btn btn-ghost';resetBtn.textContent='Reset filters';
   resetBtn.addEventListener('click',()=>{
    if(eventSearch)eventSearch.value='';
    activeCat='all';
    eventFilters.forEach(b=>{const on=b.dataset.eventFilter==='all';b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on))});
    updateEvents();
    eventSearch?.focus();
   });
   wrap.append(icon,title,desc,resetBtn);
   return wrap;
  };
  const updateEvents=()=>{
   const raw=(eventSearch?.value||'').trim();
   const q=raw.toLowerCase();
   let visible=0;
   eventsGrid.classList.add('is-updating');
   eventCards.forEach(card=>{
    const matchesCat=activeCat==='all'||card.dataset.category===activeCat;
    const matchesQuery=!q||card.innerText.toLowerCase().includes(q);
    const show=matchesCat&&matchesQuery;
    card.hidden=!show;
    if(show)visible++;
   });
   if(eventCount)eventCount.textContent=`Showing ${visible} of ${eventCards.length} events`;
   const existingEmpty=eventsGrid.querySelector('.empty-state');
   if(existingEmpty)existingEmpty.remove();
   if(visible===0)eventsGrid.appendChild(buildEmptyState(raw,activeCat));
   requestAnimationFrame(()=>eventsGrid.classList.remove('is-updating'));
  };
  eventSearch?.addEventListener('input',updateEvents);
  eventFilters.forEach(btn=>btn.addEventListener('click',()=>{
   activeCat=btn.dataset.eventFilter;
   eventFilters.forEach(b=>{const on=b===btn;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on))});
   updateEvents();
  }));
 }
});
