(function(){
'use strict';
const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const store={
 get(k,f){try{const v=localStorage.getItem('shl_'+k);return v?JSON.parse(v):f}catch(e){return f}},
 set(k,v){try{localStorage.setItem('shl_'+k,JSON.stringify(v))}catch(e){}}
};
const practiceName=id=>(PRACTICES.find(p=>p.id===id)||{}).name||id;
const attorneyName=id=>id==='no-preference'?'No preference':((ATTORNEYS.find(a=>a.id===id)||{}).name||id);
function toast(msg){let t=$('.toast');if(!t){t=document.createElement('div');t.className='toast';t.setAttribute('role','status');document.body.appendChild(t)}t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),3200)}

/* Nav */
const burger=$('.burger'),drawer=$('.drawer');
if(burger&&drawer){burger.addEventListener('click',()=>{const open=drawer.classList.toggle('open');burger.setAttribute('aria-expanded',open)})}
const page=document.body.dataset.page;
$$('nav.main a,.drawer a').forEach(a=>{if(a.dataset.nav===page)a.classList.add('active')});

/* Reveal */
const io=('IntersectionObserver' in window)?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12}):null;
$$('.reveal').forEach(el=>io?io.observe(el):el.classList.add('in'));

/* Modal */
const modal=$('#modal');
function openModal(html){if(!modal)return;$('#modalContent').innerHTML=html;modal.classList.add('open');document.body.style.overflow='hidden';$('.close',modal).focus()}
function closeModal(){if(!modal)return;modal.classList.remove('open');document.body.style.overflow=''}
if(modal){$('.close',modal).addEventListener('click',closeModal);modal.addEventListener('click',e=>{if(e.target===modal)closeModal()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()})}

/* Card builders */
const practiceCard=p=>`<article class="card reveal in"><img class="thumb" src="${IMG(p.img,900)}" alt="${esc(p.name)}" loading="lazy"><div class="pad"><span class="tag">${esc(p.cat)}</span><h3>${esc(p.name)}</h3><p class="muted">${esc(p.short)}</p><p><button class="btn ghost small" data-practice="${p.id}">View details</button> <a class="btn small" href="consultation.html?practice=${p.id}">Book consultation</a></p></div></article>`;
const attorneyCard=a=>`<article class="card reveal in"><img class="thumb" src="${IMG(a.img,800)}" alt="Portrait of ${esc(a.name)}" loading="lazy"><div class="pad"><span class="tag">${esc(practiceName(a.practice))}</span><span class="tag">${esc(a.office)}</span><h3>${esc(a.name)}</h3><p class="meta"><strong>${esc(a.role)}</strong></p><p class="muted">${esc(a.focus)}</p><p><button class="btn ghost small" data-attorney="${a.id}">View profile</button> <a class="btn small" href="consultation.html?attorney=${a.id}&practice=${a.practice}">Book consultation</a></p></div></article>`;
const insightCard=a=>`<article class="card reveal in"><img class="thumb" src="${IMG(a.img,900)}" alt="" loading="lazy"><div class="pad"><span class="tag">${esc(a.cat)}</span><p class="meta">${esc(a.date)} · ${esc(a.read)}</p><h3><a href="article.html?slug=${a.slug}">${esc(a.title)}</a></h3><p class="muted">${esc(a.excerpt)}</p><a class="btn ghost small" href="article.html?slug=${a.slug}">Read insight</a></div></article>`;

document.addEventListener('click',e=>{
 const pb=e.target.closest('[data-practice]');
 if(pb){const p=PRACTICES.find(x=>x.id===pb.dataset.practice);if(p)openModal(`<img src="${IMG(p.img,1200)}" alt="${esc(p.name)}"><span class="tag">${esc(p.cat)}</span><h2>${esc(p.name)}</h2><p class="lead">${esc(p.short)}</p><h3>How we can help</h3><ul class="checklist">${p.services.map(s=>`<li>${esc(s)}</li>`).join('')}</ul><h3>Who this is for</h3><p class="muted">${esc(p.who)}</p><div class="notice">General information only — not legal advice. A consultation helps us understand your specific circumstances.</div><a class="btn gold" href="consultation.html?practice=${p.id}">Book a consultation</a>`)}
 const ab=e.target.closest('[data-attorney]');
 if(ab){const a=ATTORNEYS.find(x=>x.id===ab.dataset.attorney);if(a)openModal(`<img src="${IMG(a.img,1000)}" alt="Portrait of ${esc(a.name)}"><span class="tag">${esc(practiceName(a.practice))}</span><span class="tag">${esc(a.office)} office</span><h2>${esc(a.name)}</h2><p class="meta"><strong>${esc(a.role)}</strong> · Languages: ${esc(a.langs)}</p><p>${esc(a.bio)}</p><p class="muted"><strong>Focus:</strong> ${esc(a.focus)}</p><a class="btn gold" href="consultation.html?attorney=${a.id}&practice=${a.practice}">Book a consultation with ${esc(a.name.split(' ')[0])}</a>`)}
});

/* Home previews */
const hp=$('#homePractices');if(hp)hp.innerHTML=PRACTICES.slice(0,3).map(practiceCard).join('');
const ha=$('#homeAttorneys');if(ha)ha.innerHTML=ATTORNEYS.slice(0,4).map(attorneyCard).join('');
const hi=$('#homeInsights');if(hi)hi.innerHTML=INSIGHTS.slice(0,3).map(insightCard).join('');

/* Practice areas page */
const pGrid=$('#practiceGrid');
if(pGrid){
 const search=$('#practiceSearch'),cat=$('#practiceCat'),count=$('#practiceCount');
 function render(){const q=(search.value||'').toLowerCase(),c=cat.value;
  const list=PRACTICES.filter(p=>(c==='all'||p.cat===c)&&(p.name+' '+p.short+' '+p.services.join(' ')).toLowerCase().includes(q));
  pGrid.innerHTML=list.length?list.map(practiceCard).join(''):'<div class="empty">No practice areas match your search. Try a different term or category.</div>';
  count.textContent=`Showing ${list.length} of ${PRACTICES.length} practice areas`;}
 search.addEventListener('input',render);cat.addEventListener('change',render);render();
}

/* Attorneys page */
const aGrid=$('#attorneyGrid');
if(aGrid){
 const search=$('#attorneySearch'),pr=$('#attorneyPractice'),off=$('#attorneyOffice'),count=$('#attorneyCount');
 pr.innerHTML='<option value="all">All practice areas</option>'+PRACTICES.map(p=>`<option value="${p.id}">${esc(p.name)}</option>`).join('');
 function render(){const q=(search.value||'').toLowerCase();
  const list=ATTORNEYS.filter(a=>(pr.value==='all'||a.practice===pr.value)&&(off.value==='all'||a.office===off.value)&&(a.name+' '+a.role+' '+a.focus).toLowerCase().includes(q));
  aGrid.innerHTML=list.length?list.map(attorneyCard).join(''):'<div class="empty">No attorneys match those filters.</div>';
  count.textContent=`Showing ${list.length} of ${ATTORNEYS.length} attorneys`;}
 [search,pr,off].forEach(el=>el.addEventListener('input',render));render();
}

/* Insights page */
const iGrid=$('#insightGrid');
if(iGrid){
 const search=$('#insightSearch'),count=$('#insightCount');let cat='all';
 function render(){const q=(search.value||'').toLowerCase();
  const list=INSIGHTS.filter(a=>(cat==='all'||a.cat===cat)&&(a.title+' '+a.excerpt).toLowerCase().includes(q));
  iGrid.innerHTML=list.length?list.map(insightCard).join(''):'<div class="empty">No insights match your search.</div>';
  count.textContent=`Showing ${list.length} of ${INSIGHTS.length} insights`;}
 search.addEventListener('input',render);
 $$('[data-insight-cat]').forEach(b=>b.addEventListener('click',()=>{cat=b.dataset.insightCat;$$('[data-insight-cat]').forEach(x=>x.setAttribute('aria-pressed',x===b));render()}));
 render();
}

/* Article page */
const articleEl=$('#articleBody');
if(articleEl){
 const slug=new URLSearchParams(location.search).get('slug');
 const a=INSIGHTS.find(x=>x.slug===slug)||INSIGHTS[0];
 document.title=a.title+' | Sterling Hart LLP';
 $('#articleCat').textContent=a.cat;$('#articleTitle').textContent=a.title;
 $('#articleMeta').textContent=`${a.date} · ${a.read} · ${practiceName(a.practice)}`;
 $('#articleImg').src=IMG(a.img,1600);$('#articleImg').alt=a.title;
 articleEl.innerHTML=`<p class="lead">${esc(a.excerpt)}</p>`+a.body.map(([h,p])=>`<h2>${esc(h)}</h2><p>${esc(p)}</p>`).join('')+
 `<div class="notice"><strong>Legal information disclaimer:</strong> This article is general information about legal topics, not legal advice for your situation. Laws vary by jurisdiction and change over time. Please seek advice on your specific circumstances before acting.</div>
  <p><a class="btn gold" href="consultation.html?practice=${a.practice}">Discuss this topic in a consultation</a></p>`;
 const rel=INSIGHTS.filter(x=>x.slug!==a.slug&&(x.cat===a.cat||x.practice===a.practice)).concat(INSIGHTS.filter(x=>x.slug!==a.slug)).filter((v,i,arr)=>arr.indexOf(v)===i).slice(0,3);
 $('#relatedInsights').innerHTML=rel.map(insightCard).join('');
 const copyBtn=$('#copyLink');
 if(copyBtn)copyBtn.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(location.href);toast('Article link copied')}catch(e){toast('Copy this link: '+location.href)}});
}

/* Consultation booking */
const bookingForm=$('#bookingForm');
if(bookingForm){
 const params=new URLSearchParams(location.search);
 const state={step:1,practice:params.get('practice')||'',attorney:params.get('attorney')||'no-preference',date:'',time:'',name:'',email:'',phone:'',matter:'',urgency:'Standard',consent:false};
 if(state.attorney!=='no-preference'&&!state.practice){const at=ATTORNEYS.find(a=>a.id===state.attorney);if(at)state.practice=at.practice}
 const steps=$$('.bstep'),progress=$$('.progress span'),err=$('#bookingError');
 $('#practiceOptions').innerHTML=PRACTICES.map(p=>`<button type="button" class="option" data-pick-practice="${p.id}" aria-pressed="${state.practice===p.id}"><strong>${esc(p.name)}</strong><span>${esc(p.short)}</span></button>`).join('');
 function attorneyOptions(){
  const list=ATTORNEYS.filter(a=>!state.practice||a.practice===state.practice);
  $('#attorneyOptions').innerHTML=`<button type="button" class="option" data-pick-attorney="no-preference" aria-pressed="${state.attorney==='no-preference'}"><strong>No preference</strong><span>We will match you with a suitable attorney.</span></button>`+
   list.map(a=>`<button type="button" class="option" data-pick-attorney="${a.id}" aria-pressed="${state.attorney===a.id}"><strong>${esc(a.name)}</strong><span>${esc(a.role)} · ${esc(a.office)} · ${esc(a.focus)}</span></button>`).join('');
 }
 function slots(){
  const wrap=$('#timeSlots');if(!state.date){wrap.innerHTML='<p class="hint">Choose a date to see available times.</p>';return}
  const d=new Date(state.date+'T12:00:00');const day=d.getDay();
  if(day===0||day===6){wrap.innerHTML='<p class="error">Consultations are not available at weekends. Please choose a weekday.</p>';state.time='';return}
  const seed=[...state.date].reduce((n,c)=>n+c.charCodeAt(0),0);
  const times=['09:00','09:45','10:30','11:15','13:00','13:45','14:30','15:15','16:00'];
  wrap.innerHTML=times.map((t,i)=>{const taken=(seed+i*3)%4===0;return `<button type="button" class="slot" data-time="${t}" aria-pressed="${state.time===t}" ${taken?'disabled':''}>${t}${taken?' · booked':''}</button>`}).join('');
 }
 function summary(){
  $('#sumPractice').textContent=state.practice?practiceName(state.practice):'Not selected';
  $('#sumAttorney').textContent=attorneyName(state.attorney);
  $('#sumWhen').textContent=state.date?new Date(state.date+'T12:00:00').toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'})+(state.time?' at '+state.time:''):'Not selected';
  $('#sumName').textContent=state.name||'—';$('#sumUrgency').textContent=state.urgency;
 }
 function show(step){state.step=step;steps.forEach(s=>s.hidden=+s.dataset.step!==step);progress.forEach((p,i)=>p.classList.toggle('on',i<step));err.textContent='';summary();window.scrollTo({top:0,behavior:'smooth'})}
 function valid(step){
  if(step===1&&!state.practice)return 'Please choose a practice area.';
  if(step===3){if(!state.date)return 'Please choose a date.';const d=new Date(state.date+'T12:00:00');const today=new Date();today.setHours(0,0,0,0);if(d<today)return 'Please choose a future date.';if(d.getDay()===0||d.getDay()===6)return 'Please choose a weekday.';if(!state.time)return 'Please choose a time slot.'}
  if(step===4){
   state.name=$('#bkName').value.trim();state.email=$('#bkEmail').value.trim();state.phone=$('#bkPhone').value.trim();state.matter=$('#bkMatter').value.trim();state.urgency=$('#bkUrgency').value;state.consent=$('#bkConsent').checked;
   if(state.name.length<2)return 'Please enter your full name.';
   if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email))return 'Please enter a valid email address.';
   if(state.matter.length<20)return 'Please briefly describe your matter (at least 20 characters). Please do not include highly sensitive details in this demo form.';
   if(!state.consent)return 'Please confirm you understand this demo does not create an attorney-client relationship.';
  }
  return '';
 }
 bookingForm.addEventListener('click',e=>{
  const pp=e.target.closest('[data-pick-practice]');if(pp){state.practice=pp.dataset.pickPractice;$$('[data-pick-practice]').forEach(b=>b.setAttribute('aria-pressed',b===pp));attorneyOptions();summary()}
  const pa=e.target.closest('[data-pick-attorney]');if(pa){state.attorney=pa.dataset.pickAttorney;$$('[data-pick-attorney]').forEach(b=>b.setAttribute('aria-pressed',b===pa));summary()}
  const sl=e.target.closest('[data-time]');if(sl&&!sl.disabled){state.time=sl.dataset.time;$$('[data-time]').forEach(b=>b.setAttribute('aria-pressed',b===sl));summary()}
  if(e.target.closest('[data-next]')){const v=valid(state.step);if(v){err.textContent=v;return}if(state.step===4){$('#reviewBox').innerHTML=`<dl><dt>Practice area</dt><dd>${esc(practiceName(state.practice))}</dd><dt>Attorney</dt><dd>${esc(attorneyName(state.attorney))}</dd><dt>When</dt><dd>${esc($('#sumWhen').textContent)}</dd><dt>Name</dt><dd>${esc(state.name)}</dd><dt>Email</dt><dd>${esc(state.email)}</dd><dt>Urgency</dt><dd>${esc(state.urgency)}</dd></dl><p><strong>Matter summary:</strong> ${esc(state.matter)}</p>`}show(Math.min(5,state.step+1))}
  if(e.target.closest('[data-back]'))show(Math.max(1,state.step-1));
 });
 $('#bkDate').addEventListener('change',e=>{state.date=e.target.value;state.time='';slots();summary()});
 const today=new Date();$('#bkDate').min=today.toISOString().slice(0,10);
 bookingForm.addEventListener('submit',e=>{
  e.preventDefault();const v=valid(4);if(v){err.textContent=v;show(4);return}
  const ref='SH-'+Math.random().toString(36).slice(2,8).toUpperCase();
  const list=store.get('consultations',[]);
  list.unshift({ref,practice:state.practice,attorney:state.attorney,date:state.date,time:state.time,name:state.name,email:state.email,phone:state.phone,matter:state.matter,urgency:state.urgency,created:new Date().toISOString()});
  store.set('consultations',list);
  $('#bookingMain').hidden=true;$('#bookingDone').hidden=false;
  $('#doneText').innerHTML=`Your consultation request reference is <strong>${ref}</strong> for <strong>${esc(practiceName(state.practice))}</strong> on <strong>${esc($('#sumWhen').textContent)}</strong>. This is a portfolio demo: the request is saved only in this browser and no attorney has been instructed.`;
  toast('Consultation request saved');
 });
 attorneyOptions();slots();summary();
}

/* Contact form */
const contactForm=$('#contactForm');
if(contactForm){
 contactForm.addEventListener('submit',e=>{
  e.preventDefault();
  const name=$('#ctName').value.trim(),email=$('#ctEmail').value.trim(),topic=$('#ctTopic').value,msg=$('#ctMessage').value.trim(),err=$('#contactError');
  if(name.length<2){err.textContent='Please enter your name.';return}
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){err.textContent='Please enter a valid email address.';return}
  if(msg.length<10){err.textContent='Please include a short message.';return}
  const list=store.get('enquiries',[]);list.unshift({name,email,topic,message:msg,created:new Date().toISOString()});store.set('enquiries',list);
  contactForm.reset();err.textContent='';$('#contactSuccess').hidden=false;toast('Enquiry saved');
 });
}

/* Dashboard */
const dash=$('#dashboardMain');
if(dash){
 const CHECKS=['Government-issued photo ID','Proof of address','Key contracts or agreements','Relevant correspondence and timeline','Court or tribunal documents (if any)','List of questions for your attorney'];
 function render(){
  const cons=store.get('consultations',[]),enqs=store.get('enquiries',[]),checks=store.get('checklist',[]);
  $('#statCons').textContent=cons.length;$('#statEnq').textContent=enqs.length;
  $('#statCheck').textContent=checks.length+' / '+CHECKS.length;
  $('#checkBar').style.width=(checks.length/CHECKS.length*100)+'%';
  $('#checkList').innerHTML=CHECKS.map((c,i)=>`<label class="check-item ${checks.includes(i)?'done':''}"><input type="checkbox" data-check="${i}" ${checks.includes(i)?'checked':''}><span>${esc(c)}</span></label>`).join('');
  $('#consList').innerHTML=cons.length?cons.map((c,i)=>`<div class="record"><div><span class="tag">${esc(c.ref)}</span><h3>${esc(practiceName(c.practice))}</h3><p class="muted">${esc(attorneyName(c.attorney))} · ${esc(c.date)} at ${esc(c.time)} · ${esc(c.urgency)}<br>${esc(c.name)} · ${esc(c.email)}</p><p>${esc(c.matter)}</p></div><button class="btn ghost small" data-cancel="${i}">Cancel consultation</button></div>`).join('')
   :'<div class="empty"><h3>No consultations yet</h3><p>Book a consultation and it will appear here in your demo client portal.</p><a class="btn gold" href="consultation.html">Book a consultation</a></div>';
  $('#enqList').innerHTML=enqs.length?enqs.map(q=>`<div class="record"><div><span class="tag">${esc(q.topic)}</span><h3>${esc(q.name)}</h3><p class="muted">${esc(q.email)} · ${new Date(q.created).toLocaleDateString('en-GB')}</p><p>${esc(q.message)}</p></div></div>`).join('')
   :'<div class="empty"><h3>No enquiries yet</h3><p>Messages sent through the contact page will appear here.</p><a class="btn ghost" href="contact.html">Contact the firm</a></div>';
 }
 dash.addEventListener('click',e=>{
  const cancel=e.target.closest('[data-cancel]');
  if(cancel){const list=store.get('consultations',[]);list.splice(+cancel.dataset.cancel,1);store.set('consultations',list);render();toast('Consultation cancelled')}
  if(e.target.closest('#clearData')){['consultations','enquiries','checklist'].forEach(k=>localStorage.removeItem('shl_'+k));render();toast('Demo data cleared')}
 });
 dash.addEventListener('change',e=>{
  const cb=e.target.closest('[data-check]');if(!cb)return;
  let checks=store.get('checklist',[]);const i=+cb.dataset.check;
  checks=cb.checked?[...new Set([...checks,i])]:checks.filter(x=>x!==i);
  store.set('checklist',checks);render();
 });
 render();
}
})();
