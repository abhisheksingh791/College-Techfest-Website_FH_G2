
document.addEventListener('DOMContentLoaded',()=>{
 const menu=document.querySelector('.menu-btn'),links=document.querySelector('.links');
 if(menu&&links)menu.addEventListener('click',()=>{links.classList.toggle('open');menu.setAttribute('aria-expanded',links.classList.contains('open'));menu.textContent=links.classList.contains('open')?'✕':'☰';menu.setAttribute('aria-label',links.classList.contains('open')?'Close menu':'Open menu')});
 document.querySelectorAll('.links a').forEach(a=>a.addEventListener('click',()=>links?.classList.remove('open')));
 const copyShareUrl=async url=>{
  let clipboardError;
  if(navigator.clipboard?.writeText){try{await navigator.clipboard.writeText(url);return}catch(error){clipboardError=error}}
  const field=document.createElement('textarea');field.value=url;field.setAttribute('readonly','');field.style.position='fixed';field.style.opacity='0';
  let copied=false;
  try{document.body.appendChild(field);field.select();copied=document.execCommand('copy')}finally{field.remove()}
  if(!copied)throw clipboardError||new Error('Clipboard copy was not available');
 };
 document.querySelectorAll('[data-share-button]').forEach(button=>button.addEventListener('click',async()=>{
  const status=document.getElementById(button.getAttribute('aria-describedby'));
  const shareData={title:document.title,text:'Join me at College TechFest!',url:window.location.href};
  if(navigator.share){
   try{await navigator.share(shareData);if(status)status.textContent='Thanks for sharing TechFest!';return}
   catch(error){if(error?.name==='AbortError')return}
  }
  try{await copyShareUrl(shareData.url);if(status)status.textContent='Link copied to clipboard.'}
  catch{if(status)status.textContent='Sharing is unavailable. Copy the page URL from your browser.'}
 }));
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
});
