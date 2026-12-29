const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const D=window.WA_DATA,money=n=>'$'+Math.round(n).toLocaleString();
const store={get(k,f){try{return JSON.parse(localStorage.getItem('wildatlas_'+k))??f}catch{return f}},set(k,v){localStorage.setItem('wildatlas_'+k,JSON.stringify(v))}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const destBy=s=>D.destinations.find(d=>d.slug===s),tourBy=s=>D.tours.find(t=>t.slug===s);
let toastTimer;function toast(msg){let t=$('.toast');if(!t){t=document.createElement('div');t.className='toast';t.setAttribute('role','status');document.body.append(t)}t.textContent=msg;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),2800)}
function favs(){return store.get('favs',[])}function isFav(id){return favs().includes(id)}
function toggleFav(id,label){let f=favs();if(f.includes(id)){f=f.filter(x=>x!==id);toast(label+' removed from favourites')}else{f.push(id);toast(label+' saved to favourites')}store.set('favs',f);$$('[data-fav="'+id+'"]').forEach(b=>{b.classList.toggle('on',f.includes(id));b.setAttribute('aria-pressed',f.includes(id))})}
function favBtn(id,label){return `<button class="fav ${isFav(id)?'on':''}" data-fav="${id}" aria-label="Save ${esc(label)} to favourites" aria-pressed="${isFav(id)}" onclick="toggleFav('${id}','${esc(label).replace(/'/g,"\\'")}')">♥</button>`}
function destCard(d,i=0){return `<article class="card reveal" style="--d:${i*0.08}s"><div class="card-img clip-reveal">${favBtn('dest:'+d.slug,d.name)}<img src="${d.img}" alt="${esc(d.name)} landscape" loading="lazy"></div><div class="card-body"><span class="pill">${d.region} · ${d.terrain}</span><h3 style="margin-top:14px">${d.name}</h3><p class="muted">${d.desc}</p><div class="meta"><span>◷ ${d.days}</span><span>☀ ${d.season}</span></div><div class="card-foot"><a class="btn small" href="destination.html?slug=${d.slug}">Explore →</a></div></div></article>`}
function tourCard(t,i=0){const d=destBy(t.dest);return `<article class="card reveal" style="--d:${i*0.08}s"><div class="card-img clip-reveal">${favBtn('tour:'+t.slug,t.name)}<img src="${t.img}" alt="${esc(t.name)}" loading="lazy"></div><div class="card-body"><span class="pill">${d?d.name:''}</span><h3 style="margin-top:14px">${t.name}</h3><p class="muted">${t.desc}</p><div class="meta"><span>◷ ${t.days} days</span><span>👥 Max ${t.group}</span></div><div class="card-foot"><div><span class="muted">From</span><div class="price">${money(t.price)}</div></div><a class="btn small" href="tour.html?slug=${t.slug}">View journey</a></div></div></article>`}
function expCard(e,i=0){const itin=store.get('itinerary',[]);return `<article class="card reveal" style="--d:${i*0.07}s"><div class="card-img clip-reveal"><img src="${e.img}" alt="${esc(e.name)}" loading="lazy"></div><div class="card-body"><span class="pill">${e.cat}</span><h3 style="margin-top:14px">${e.name}</h3><p class="muted">${e.desc}</p><div class="meta"><span>◷ ${e.dur}</span><span>${money(e.price)} per person</span></div><div class="card-foot"><button class="btn small ${itin.includes(e.id)?'ghost':''}" onclick="toggleItin('${e.id}',this)">${itin.includes(e.id)?'✓ In itinerary':'Add to itinerary'}</button></div></div></article>`}
function articleCard(a,i=0){return `<article class="card reveal" style="--d:${i*0.08}s"><div class="card-img clip-reveal"><img src="${a.img}" alt="${esc(a.title)}" loading="lazy"></div><div class="card-body"><span class="pill">${a.cat} · ${a.read}</span><h3 style="margin-top:14px">${a.title}</h3><p class="muted">${a.excerpt}</p><div class="card-foot"><a class="btn small ghost" href="article.html?slug=${a.slug}">Read story →</a></div></div></article>`}
window.toggleFav=toggleFav;
window.toggleItin=(id,btn)=>{let it=store.get('itinerary',[]);const e=D.experiences.find(x=>x.id===id);if(it.includes(id)){it=it.filter(x=>x!==id);toast(e.name+' removed from itinerary')}else{it.push(id);toast(e.name+' added to your itinerary')}store.set('itinerary',it);if(btn){btn.textContent=it.includes(id)?'✓ In itinerary':'Add to itinerary';btn.classList.toggle('ghost',it.includes(id))}if(document.body.dataset.page==='dashboard')renderDashboard()};
function observeReveals(){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});$$('.reveal,.clip-reveal,.route-box').forEach(el=>io.observe(el))}
function counters(){const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);const end=+e.target.dataset.count,pre=e.target.dataset.prefix||'',suf=e.target.dataset.suffix||'';let start;const tick=t=>{start??=t;const p=Math.min((t-start)/1400,1),ease=1-Math.pow(1-p,3);e.target.textContent=pre+Math.round(end*ease).toLocaleString()+suf;if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)}),{threshold:.5});$$('[data-count]').forEach(el=>io.observe(el))}
function initChrome(){
 const header=$('header'),drawer=$('.drawer'),scrim=$('.scrim');
 const onScroll=()=>header.classList.toggle('scrolled',scrollY>40);addEventListener('scroll',onScroll,{passive:true});onScroll();
 $('.burger')?.addEventListener('click',()=>{drawer.classList.add('open');scrim.classList.add('show')});
 const close=()=>{drawer.classList.remove('open');scrim.classList.remove('show')};$('.drawer .close')?.addEventListener('click',close);scrim?.addEventListener('click',close);
 addEventListener('keydown',e=>{if(e.key==='Escape'){close();$$('.modal.open').forEach(m=>m.classList.remove('open'))}});
 // parallax hero
 const hero=$('.hero');if(hero&&matchMedia('(pointer:fine)').matches){hero.addEventListener('pointermove',e=>{const x=(e.clientX/innerWidth-.5)*18,y=(e.clientY/innerHeight-.5)*12;hero.style.setProperty('--px',x+'px');hero.style.setProperty('--py',y+'px')})}
 // magnetic buttons
 if(matchMedia('(pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){$$('.magnetic').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.28}px)`});b.addEventListener('pointerleave',()=>b.style.transform='')})}
 // page transitions
 $$('a[href$=".html"],a[href*=".html?"]').forEach(a=>a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||matchMedia('(prefers-reduced-motion: reduce)').matches)return;e.preventDefault();document.body.classList.add('leaving');setTimeout(()=>location.href=a.href,320)}));
 // accordions (delegated)
 document.addEventListener('click',e=>{const b=e.target.closest('.acc-btn');if(!b)return;const p=b.nextElementSibling,open=b.getAttribute('aria-expanded')==='true';b.setAttribute('aria-expanded',!open);p.style.maxHeight=open?'0':p.scrollHeight+'px';b.querySelector('span:last-child').textContent=open?'+':'−'});
 // drag horizontal scroll
 $$('.hscroll').forEach(el=>{let down=false,x=0,sl=0;el.addEventListener('pointerdown',e=>{down=true;x=e.clientX;sl=el.scrollLeft});addEventListener('pointermove',e=>{if(down)el.scrollLeft=sl-(e.clientX-x)});addEventListener('pointerup',()=>down=false)});
}
function openModal(html){let m=$('#modal');if(!m){m=document.createElement('div');m.id='modal';m.className='modal';document.body.append(m)}m.innerHTML=`<div class="modal-box" role="dialog" aria-modal="true"><button class="close" aria-label="Close" onclick="document.querySelector('#modal').classList.remove('open')">×</button>${html}</div>`;requestAnimationFrame(()=>m.classList.add('open'));m.addEventListener('click',e=>{if(e.target===m)m.classList.remove('open')})}
window.openLightbox=(src,alt)=>{openModal(`<div class="lightbox"><img src="${src}" alt="${esc(alt)}"></div>`);$('#modal .modal-box').style.maxWidth='1000px'};
function carousel(){const slides=$$('.slide');if(!slides.length)return;let i=0,timer;const show=n=>{i=(n+slides.length)%slides.length;slides.forEach((s,k)=>s.classList.toggle('active',k===i))};const auto=()=>{clearInterval(timer);timer=setInterval(()=>show(i+1),5200)};$('#carPrev')?.addEventListener('click',()=>{show(i-1);auto()});$('#carNext')?.addEventListener('click',()=>{show(i+1);auto()});show(0);auto()}
function renderHome(){
 const hd=$('#homeDestinations');if(hd)hd.innerHTML=D.destinations.map(destCard).join('');
 const ht=$('#homeTours');if(ht)ht.innerHTML=D.tours.slice(0,3).map(tourCard).join('');
 const car=$('#carousel');if(car){car.innerHTML=D.experiences.slice(0,4).map((e,i)=>`<div class="slide ${i?'':'active'}"><img src="${e.img}" alt="${esc(e.name)}"><div class="slide-copy"><span class="pill">${e.cat} · ${e.dur}</span><h2 style="margin-top:16px">${e.name}</h2><p>${e.desc}</p><div><a class="btn light magnetic" href="experiences.html">Explore experiences</a></div></div></div>`).join('')+`<div class="carousel-btns"><button id="carPrev" aria-label="Previous experience">←</button><button id="carNext" aria-label="Next experience">→</button></div>`;carousel()}
 const mar=$('#marqueeTrack');if(mar){const items=D.destinations.map(d=>`<span>${d.name.split(',')[0]} ✦</span>`).join('');mar.innerHTML=items+items}
}
function renderDestinations(){
 const grid=$('#destGrid');if(!grid)return;
 const draw=()=>{const q=$('#destSearch').value.toLowerCase(),r=$('#destRegion').value,t=$('#destTerrain').value;const list=D.destinations.filter(d=>(!q||(d.name+d.desc).toLowerCase().includes(q))&&(!r||d.region===r)&&(!t||d.terrain===t));grid.innerHTML=list.length?list.map(destCard).join(''):'<div class="empty"><h3>No destinations match</h3><p>Try a different region or terrain.</p></div>';observeReveals()};
 ['destSearch','destRegion','destTerrain'].forEach(id=>$('#'+id).addEventListener('input',draw));draw();
}
function renderDestinationDetail(){
 const slug=new URLSearchParams(location.search).get('slug'),d=destBy(slug)||D.destinations[0];
 document.title=d.name+' — Wild Atlas';
 $('#destHero').innerHTML=`<img class="bg" src="${d.img}" alt="${esc(d.name)}"><div class="wrap"><p class="eyebrow">Destination</p><h1>${d.name}</h1><p class="lead" style="color:#fff">${d.desc}</p><div class="meta" style="color:#fff"><span>◷ ${d.days}</span><span>☀ Best ${d.season}</span><span>${d.region} · ${d.terrain}</span></div></div>`;
 $('#destLong').textContent=d.long;
 $('#destGallery').innerHTML=d.gallery.map((g,i)=>`<button onclick="openLightbox('${g}','${esc(d.name)} gallery image ${i+1}')"><img src="${g}" alt="${esc(d.name)} gallery image ${i+1}" loading="lazy"></button>`).join('');
 const related=D.tours.filter(t=>t.dest===d.slug);$('#destTours').innerHTML=(related.length?related:D.tours.slice(0,3)).map(tourCard).join('');
 $('#destFav').innerHTML=favBtn('dest:'+d.slug,d.name);
}
function renderTours(){
 const grid=$('#tourGrid');if(!grid)return;
 const draw=()=>{const q=$('#tourSearch').value.toLowerCase(),dur=$('#tourDur').value,grp=$('#tourGroup').value,sort=$('#tourSort').value;
 let list=D.tours.filter(t=>(!q||(t.name+t.desc).toLowerCase().includes(q))&&(!dur||(dur==='short'?t.days<=6:dur==='mid'?t.days>=7&&t.days<=8:t.days>=9))&&(!grp||t.group<=+grp));
 if(sort==='low')list.sort((a,b)=>a.price-b.price);if(sort==='high')list.sort((a,b)=>b.price-a.price);if(sort==='days')list.sort((a,b)=>a.days-b.days);
 grid.innerHTML=list.length?list.map(tourCard).join(''):'<div class="empty"><h3>No journeys match</h3><p>Adjust duration or group size.</p></div>';observeReveals()};
 ['tourSearch','tourDur','tourGroup','tourSort'].forEach(id=>$('#'+id).addEventListener('input',draw));draw();
}
function renderTourDetail(){
 const slug=new URLSearchParams(location.search).get('slug'),t=tourBy(slug)||D.tours[0],d=destBy(t.dest);
 document.title=t.name+' — Wild Atlas';
 $('#tourHero').innerHTML=`<img class="bg" src="${t.img}" alt="${esc(t.name)}"><div class="wrap"><p class="eyebrow">${d?d.name:''}</p><h1>${t.name}</h1><p class="lead" style="color:#fff">${t.desc}</p><div class="meta" style="color:#fff"><span>◷ ${t.days} days</span><span>👥 Max ${t.group} travellers</span><span>From ${money(t.price)} per person</span></div></div>`;
 const acts=['Guided exploration with your expert host, paced around light, weather and wildlife.','Slow morning, scenic transfer and time to settle into the landscape.','A full day in the field with picnic stops and photography time.','Community and conservation insight alongside guided activities.','Flexible day: join the guided plan or rest and enjoy the lodge.'];
 $('#itinerary').innerHTML=Array.from({length:t.days},(_,i)=>{const stop=t.stops[Math.min(i,t.stops.length-1)];return `<div class="acc-item"><button class="acc-btn" aria-expanded="false"><span>Day ${i+1} — ${stop}</span><span>+</span></button><div class="acc-panel"><div>${acts[i%acts.length]} Overnight in carefully chosen accommodation with dinner and a briefing for tomorrow.</div></div></div>`}).join('');
 $('#includes').innerHTML=t.includes.map(x=>`<li>${x}</li>`).join('');
 $('#tourPrice').textContent=money(t.price);$('#tourMeta').textContent=`${t.days} days · max ${t.group} travellers`;
 $('#bookBtn').href='booking.html?tour='+t.slug;$('#tourFav').innerHTML=favBtn('tour:'+t.slug,t.name);
 const rel=D.tours.filter(x=>x.slug!==t.slug).slice(0,3);$('#relatedTours').innerHTML=rel.map(tourCard).join('');
}
function renderExperiences(){
 const grid=$('#expGrid');if(!grid)return;
 const draw=()=>{const q=$('#expSearch').value.toLowerCase(),c=$('#expCat').value;const list=D.experiences.filter(e=>(!q||(e.name+e.desc).toLowerCase().includes(q))&&(!c||e.cat===c));grid.innerHTML=list.length?list.map(expCard).join(''):'<div class="empty"><h3>No experiences match</h3></div>';observeReveals()};
 ['expSearch','expCat'].forEach(id=>$('#'+id).addEventListener('input',draw));draw();
}
function renderJournal(){
 const grid=$('#journalGrid');if(!grid)return;
 const draw=()=>{const q=$('#jSearch').value.toLowerCase(),c=$('#jCat').value;const list=D.articles.filter(a=>(!q||(a.title+a.excerpt).toLowerCase().includes(q))&&(!c||a.cat===c));grid.innerHTML=list.length?list.map(articleCard).join(''):'<div class="empty"><h3>No stories match</h3></div>';observeReveals()};
 ['jSearch','jCat'].forEach(id=>$('#'+id).addEventListener('input',draw));draw();
}
function renderArticle(){
 const slug=new URLSearchParams(location.search).get('slug'),a=D.articles.find(x=>x.slug===slug)||D.articles[0];
 document.title=a.title+' — Wild Atlas Journal';
 $('#articleBox').innerHTML=`<p class="eyebrow">${a.cat} · ${a.read} read</p><h1 style="font-size:clamp(2.4rem,6vw,4.6rem)">${a.title}</h1><p class="lead">${a.excerpt}</p><img src="${a.img}" alt="${esc(a.title)}">${a.body.map(p=>`<p>${p}</p>`).join('')}<p><button class="btn ghost" id="copyLink">Copy article link</button></p>`;
 $('#copyLink').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(location.href);toast('Article link copied')}catch{toast('Copy this URL from your browser bar')}});
 $('#relatedArticles').innerHTML=D.articles.filter(x=>x.slug!==a.slug).slice(0,3).map(articleCard).join('');
}
const EXTRAS=[{id:'guide',name:'Private specialist guide upgrade',price:450,per:'booking'},{id:'photo',name:'Photography coaching session',price:280,per:'booking'},{id:'spa',name:'Lodge spa & wellness afternoon',price:160,per:'person'},{id:'flex',name:'Flexible date-change cover',price:120,per:'person'}];
function bookingCalc(t,travellers,extraIds){const base=t.price*travellers;const extras=EXTRAS.filter(e=>extraIds.includes(e.id)).reduce((s,e)=>s+(e.per==='person'?e.price*travellers:e.price),0);const park=120*travellers;const tax=(base+extras+park)*0.08;return{base,extras,park,tax,total:base+extras+park+tax}}
function renderBooking(){
 const form=$('#bookingForm');if(!form)return;
 const sel=$('#bkTour');sel.innerHTML=D.tours.map(t=>`<option value="${t.slug}">${t.name} — ${t.days} days · ${money(t.price)} pp</option>`).join('');
 const q=new URLSearchParams(location.search).get('tour');if(q&&tourBy(q))sel.value=q;
 $('#bkDate').min=new Date().toISOString().slice(0,10);
 $('#extrasBox').innerHTML=EXTRAS.map(e=>`<label class="extra"><input type="checkbox" name="extra" value="${e.id}"><span><strong>${e.name}</strong><br><span class="muted">${money(e.price)} per ${e.per}</span></span></label>`).join('');
 let step=1;
 const state=()=>({tour:tourBy(sel.value),date:$('#bkDate').value,travellers:Math.max(1,+$('#bkTravellers').value||1),extras:$$('input[name=extra]:checked').map(x=>x.value)});
 const summary=()=>{const s=state(),c=bookingCalc(s.tour,s.travellers,s.extras);
  $('#bkSummary').innerHTML=`<h3>${s.tour.name}</h3><p class="muted">${s.tour.days} days · ${s.date||'Choose a date'} · ${s.travellers} traveller(s)</p>
  <div class="summary-row"><span>Journey (${money(s.tour.price)} × ${s.travellers})</span><strong>${money(c.base)}</strong></div>
  <div class="summary-row"><span>Extras</span><strong>${money(c.extras)}</strong></div>
  <div class="summary-row"><span>Park & conservation fees</span><strong>${money(c.park)}</strong></div>
  <div class="summary-row"><span>Taxes (8%)</span><strong>${money(c.tax)}</strong></div>
  <div class="summary-row total"><span>Total</span><span>${money(c.total)}</span></div>
  <p class="muted">Demo booking — no payment is taken.</p>`;return{...s,calc:c}};
 const show=n=>{step=n;$$('.step').forEach((el,i)=>el.classList.toggle('on',i===n-1));$$('.steps span').forEach((el,i)=>el.classList.toggle('on',i<n));$('#bkBack').style.visibility=n===1?'hidden':'visible';$('#bkNext').textContent=n===4?'Confirm booking ✓':'Continue →';summary();scrollTo({top:0,behavior:'smooth'})};
 const valid=()=>{const err=$('#bkError');err.textContent='';
  if(step===2){if(!$('#bkDate').value){err.textContent='Please choose a departure date.';return false}if(new Date($('#bkDate').value)<new Date(new Date().toDateString())){err.textContent='Departure date must be in the future.';return false}}
  if(step===4){const name=$('#bkName').value.trim(),email=$('#bkEmail').value.trim();if(name.length<2){err.textContent='Please enter your full name.';return false}if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){err.textContent='Please enter a valid email address.';return false}if(!$('#bkConsent').checked){err.textContent='Please confirm you understand this is a demo booking.';return false}}
  return true};
 form.addEventListener('input',summary);
 $('#bkBack').addEventListener('click',()=>show(Math.max(1,step-1)));
 $('#bkNext').addEventListener('click',()=>{if(!valid())return;if(step<4){show(step+1);return}
  const s=summary(),ref='WA-'+Math.random().toString(36).slice(2,8).toUpperCase();
  const booking={ref,tour:s.tour.slug,tourName:s.tour.name,date:s.date,travellers:s.travellers,extras:s.extras,total:Math.round(s.calc.total),name:$('#bkName').value.trim(),email:$('#bkEmail').value.trim(),created:new Date().toISOString()};
  const all=store.get('bookings',[]);all.push(booking);store.set('bookings',all);
  openModal(`<span class="pill">Booking confirmed</span><h2 style="margin-top:16px">Your journey begins.</h2><p>Reference <strong>${ref}</strong> · ${esc(s.tour.name)} · ${s.date} · ${s.travellers} traveller(s)</p><p class="price">${money(booking.total)}</p><p class="muted">Saved to your dashboard in this browser. This is a portfolio demo, so no payment was taken and no real reservation was made.</p><a class="btn" href="dashboard.html">View dashboard</a>`);
  toast('Booking '+ref+' saved')});
 show(1);
}
function renderContact(){
 const form=$('#contactForm');if(!form)return;
 form.addEventListener('submit',e=>{e.preventDefault();const name=$('#ctName').value.trim(),email=$('#ctEmail').value.trim(),msg=$('#ctMsg').value.trim(),err=$('#ctError');
 if(name.length<2||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)||msg.length<10){err.textContent='Please add your name, a valid email and a message of at least 10 characters.';return}
 err.textContent='';const all=store.get('enquiries',[]);all.push({name,email,interest:$('#ctInterest').value,msg,created:new Date().toISOString()});store.set('enquiries',all);form.reset();toast('Enquiry saved — see it in your dashboard');openModal('<span class="pill">Message received</span><h2 style="margin-top:16px">Thank you.</h2><p>Your demo enquiry has been saved locally. In a live client version this would route to the travel team’s inbox/CRM.</p><a class="btn" href="dashboard.html">View dashboard</a>')});
}
window.cancelBooking=ref=>{store.set('bookings',store.get('bookings',[]).filter(b=>b.ref!==ref));toast('Booking '+ref+' cancelled');renderDashboard()};
window.removeItin=id=>{store.set('itinerary',store.get('itinerary',[]).filter(x=>x!==id));renderDashboard()};
window.clearDemo=()=>{['bookings','enquiries','itinerary','favs'].forEach(k=>localStorage.removeItem('wildatlas_'+k));toast('Demo data cleared');renderDashboard()};
function renderDashboard(){
 const box=$('#dashBox');if(!box)return;
 const bookings=store.get('bookings',[]),itin=store.get('itinerary',[]),fav=favs(),enq=store.get('enquiries',[]);
 const itinItems=itin.map(id=>D.experiences.find(e=>e.id===id)).filter(Boolean);
 const itinTotal=itinItems.reduce((s,e)=>s+e.price,0);
 $('#dashStats').innerHTML=`<div class="stat"><span>Saved bookings</span><strong>${bookings.length}</strong></div><div class="stat"><span>Itinerary experiences</span><strong>${itinItems.length}</strong><span>${money(itinTotal)} estimated</span></div><div class="stat"><span>Favourites</span><strong>${fav.length}</strong></div>`;
 const favCards=fav.map(id=>{const [type,slug]=id.split(':');return type==='tour'?tourCard(tourBy(slug)):destCard(destBy(slug))}).join('');
 box.innerHTML=`
 <h2>Your bookings</h2><div class="list">${bookings.length?bookings.map(b=>`<div class="list-item"><div><strong>${esc(b.tourName)}</strong><div class="muted">${b.ref} · ${b.date} · ${b.travellers} traveller(s) · ${money(b.total)}</div></div><button class="btn small ghost" onclick="cancelBooking('${b.ref}')">Cancel</button></div>`).join(''):'<div class="empty"><h3>No bookings yet</h3><p>Plan a journey and it will appear here.</p><a class="btn" href="tours.html">Browse tours</a></div>'}</div>
 <h2 style="margin-top:60px">Itinerary builder</h2><div class="list">${itinItems.length?itinItems.map(e=>`<div class="list-item"><div><strong>${e.name}</strong><div class="muted">${e.cat} · ${e.dur} · ${money(e.price)} per person</div></div><button class="btn small ghost" onclick="removeItin('${e.id}')">Remove</button></div>`).join('')+`<div class="list-item"><strong>Estimated experiences total</strong><span class="price">${money(itinTotal)}</span></div>`:'<div class="empty"><h3>Your itinerary is empty</h3><p>Add experiences to build your perfect journey.</p><a class="btn" href="experiences.html">Add experiences</a></div>'}</div>
 <h2 style="margin-top:60px">Favourites</h2>${fav.length?`<div class="grid">${favCards}</div>`:'<div class="empty"><h3>No favourites yet</h3><p>Tap the heart on any destination or tour.</p></div>'}
 <h2 style="margin-top:60px">Enquiries</h2><div class="list">${enq.length?enq.map(e=>`<div class="list-item"><div><strong>${esc(e.interest)}</strong><div class="muted">${esc(e.name)} · ${esc(e.email)}</div><div>${esc(e.msg)}</div></div></div>`).join(''):'<div class="empty"><h3>No enquiries yet</h3><a class="btn" href="contact.html">Contact us</a></div>'}</div>
 <p style="margin-top:50px"><button class="btn ghost" onclick="clearDemo()">Clear all demo data</button></p>`;
 observeReveals();
}
document.addEventListener('DOMContentLoaded',()=>{
 initChrome();
 const page=document.body.dataset.page;
 ({home:renderHome,destinations:renderDestinations,destination:renderDestinationDetail,tours:renderTours,tour:renderTourDetail,experiences:renderExperiences,journal:renderJournal,article:renderArticle,booking:renderBooking,contact:renderContact,dashboard:renderDashboard}[page]||(()=>{}))();
 observeReveals();counters();
});
