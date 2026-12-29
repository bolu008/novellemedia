
const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
const money=n=>'$'+Math.round(n).toLocaleString('en-US');
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){localStorage.setItem(k,JSON.stringify(v))}};
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const params=new URLSearchParams(location.search);
function toast(msg){const t=$('#toast');if(!t)return;t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),3200)}
function favs(){return store.get('vm_favs',[])}
function isFav(id){return favs().includes(id)}
function toggleFav(id){let f=favs();const on=f.includes(id);f=on?f.filter(x=>x!==id):[...f,id];store.set('vm_favs',f);$$(`[data-fav="${id}"]`).forEach(b=>{b.classList.toggle('on',!on);b.setAttribute('aria-pressed',String(!on))});toast(on?'Removed from favourites':'Saved to favourites');return !on}
document.addEventListener('click',e=>{const b=e.target.closest('[data-fav]');if(b){e.preventDefault();toggleFav(b.dataset.fav)}});
function carCard(c){return `<article class="card"><div class="thumb"><img src="${c.img}" alt="${c.name}" loading="lazy"><button class="fav ${isFav(c.id)?'on':''}" data-fav="${c.id}" aria-label="Save ${c.name} to favourites" aria-pressed="${isFav(c.id)}">♥</button></div><div class="body"><span class="badge">${c.cls}</span><h3 style="margin:12px 0 4px;font-size:1.35rem">${c.name}</h3><div class="specs"><span>${c.seats} seats</span><span>${c.trans}</span><span>${c.hp} hp</span><span>0–100 ${c.zero}</span></div><div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px"><div class="price">${money(c.price)}<small> / day</small></div></div><div class="card-actions"><a class="btn small" href="booking.html?car=${c.id}">Book</a><a class="btn small ghost" href="car.html?slug=${c.id}">Details</a><button class="btn small ghost" data-quick="${c.id}">Quick view</button></div></div></article>`}
/* header + drawer */
const header=$('header');addEventListener('scroll',()=>header.classList.toggle('scrolled',scrollY>40),{passive:true});
const burger=$('.burger'),drawer=$('.drawer');
if(burger){burger.addEventListener('click',()=>{const open=drawer.classList.toggle('open');burger.classList.toggle('open',open);burger.setAttribute('aria-expanded',open);document.body.style.overflow=open?'hidden':''});
$$('.drawer a').forEach((a,i)=>{a.style.transitionDelay=(0.08*i+0.15)+'s';a.addEventListener('click',()=>{drawer.classList.remove('open');burger.classList.remove('open');document.body.style.overflow=''})})}
/* page transition */
const trans=$('#transition');
requestAnimationFrame(()=>setTimeout(()=>trans&&trans.classList.add('done'),reduced?0:350));
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||reduced||e.metaKey||e.ctrlKey||e.shiftKey)return;const href=a.getAttribute('href');if(!href||href.startsWith('#')||href.startsWith('http')||href.startsWith('mailto:')||a.target==='_blank')return;e.preventDefault();trans.classList.remove('done');trans.classList.add('leaving');setTimeout(()=>location.href=href,620)});
/* cursor glow + magnetic */
const glow=$('#glow');
if(glow&&matchMedia('(pointer:fine)').matches&&!reduced){addEventListener('mousemove',e=>{glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px';glow.classList.add('on')},{passive:true})}
if(matchMedia('(pointer:fine)').matches&&!reduced){$$('.magnetic').forEach(el=>{el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect();el.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.22}px,${(e.clientY-r.top-r.height/2)*.32}px)`});el.addEventListener('mouseleave',()=>el.style.transform='')})}
/* reveal + counters + route */
const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);
$$('[data-count]',en.target.parentElement===document.body?document:en.target).forEach(runCounter);if(en.target.dataset.count)runCounter(en.target)}}),{threshold:.14});
$$('.reveal,.stagger,.route-svg').forEach(el=>io.observe(el));
function runCounter(el){if(el._done)return;el._done=true;const end=+el.dataset.count;if(reduced){el.textContent=end;return}const t0=performance.now();const tick=t=>{const p=Math.min(1,(t-t0)/1600);el.textContent=Math.round(end*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)}
$$('[data-count]').forEach(el=>io.observe(el));
/* parallax */
const px=$$('.parallax-wrap img,.hero-bg img,.page-hero .bg img');
if(px.length&&!reduced){let ticking=false;const upd=()=>{px.forEach(img=>{const r=img.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const p=(r.top+r.height/2-innerHeight/2)/innerHeight;img.style.transform=`translateY(${p*-34}px) scale(1.06)`});ticking=false};
addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(upd);ticking=true}},{passive:true});upd()}
/* accordion */
$$('.acc').forEach(acc=>{const btn=$('.acc-btn',acc),panel=$('.acc-panel',acc);btn.addEventListener('click',()=>{const open=acc.classList.toggle('open');btn.setAttribute('aria-expanded',open);panel.style.maxHeight=open?panel.scrollHeight+'px':'0'})});
/* modal */
const modal=$('#carModal');
function openModal(c){if(!modal)return;$('#modalBody').innerHTML=`<img class="hero-img" src="${c.img}" alt="${c.name}"><div class="inner"><span class="badge">${c.cls}</span><h2 style="margin:12px 0;font-size:2rem">${c.name}</h2><p class="lede">${c.desc}</p><div class="specs"><span>${c.seats} seats</span><span>${c.trans}</span><span>${c.hp} hp</span><span>0–100 km/h ${c.zero}</span><span>Deposit hold ${money(c.deposit)}</span></div><ul style="list-style:none;display:grid;grid-template-columns:1fr 1fr;gap:8px;color:var(--muted);margin:16px 0">${c.features.map(f=>`<li>✦ ${f}</li>`).join('')}</ul><div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px"><div class="price">${money(c.price)}<small> / day</small></div><div class="card-actions" style="margin:0"><a class="btn" href="booking.html?car=${c.id}">Book this car</a><a class="btn ghost" href="car.html?slug=${c.id}">Full details</a></div></div></div>`;
modal.classList.add('open');document.body.style.overflow='hidden'}
function closeModal(){if(modal){modal.classList.remove('open');document.body.style.overflow=''}}
document.addEventListener('click',e=>{const q=e.target.closest('[data-quick]');if(q)openModal(CARS.find(c=>c.id===q.dataset.quick));if(e.target.closest('[data-close-modal]')||e.target.classList.contains('scrim'))closeModal()});
addEventListener('keydown',e=>{if(e.key==='Escape'){closeModal();if(drawer)drawer.classList.remove('open');document.body.style.overflow=''}});
/* featured carousel */
const track=$('#featuredTrack');
if(track){track.innerHTML=CARS.slice(0,6).map(carCard).join('');let idx=0;const perView=()=>innerWidth<=760?1:innerWidth<=1020?2:3;const maxIdx=()=>Math.max(0,6-perView());
const dots=$('#carDots');function renderDots(){dots.innerHTML='';for(let i=0;i<=maxIdx();i++){const b=document.createElement('button');b.setAttribute('aria-label','Go to slide '+(i+1));b.className=i===idx?'on':'';b.onclick=()=>{idx=i;go()};dots.appendChild(b)}}
function go(){idx=Math.max(0,Math.min(idx,maxIdx()));const card=track.children[0];const w=card.getBoundingClientRect().width+24;track.style.transform=`translateX(${-idx*w}px)`;renderDots()}
$('#carPrev').onclick=()=>{idx=idx<=0?maxIdx():idx-1;go()};$('#carNext').onclick=()=>{idx=idx>=maxIdx()?0:idx+1;go()};
let auto=reduced?null:setInterval(()=>{idx=idx>=maxIdx()?0:idx+1;go()},5200);
track.parentElement.addEventListener('mouseenter',()=>auto&&clearInterval(auto));
addEventListener('resize',go);go()}
/* fleet */
const fleetGrid=$('#fleetGrid');
if(fleetGrid){let cls=params.get('class')||'All';
$$('.chip[data-class]').forEach(ch=>{ch.classList.toggle('on',ch.dataset.class===cls);ch.onclick=()=>{cls=ch.dataset.class;$$('.chip[data-class]').forEach(x=>x.classList.toggle('on',x===ch));renderFleet()}});
['fleetSearch','seatsFilter','transFilter','sortSelect'].forEach(id=>$('#'+id).addEventListener('input',renderFleet));
$('#clearFilters').onclick=()=>{$('#fleetSearch').value='';$('#seatsFilter').value='0';$('#transFilter').value='All';$('#sortSelect').value='featured';cls='All';$$('.chip[data-class]').forEach(x=>x.classList.toggle('on',x.dataset.class==='All'));renderFleet()};
function renderFleet(){const q=$('#fleetSearch').value.toLowerCase(),seats=+$('#seatsFilter').value,tr=$('#transFilter').value,sort=$('#sortSelect').value;
let list=CARS.filter(c=>(cls==='All'||c.cls===cls)&&c.seats>=seats&&(tr==='All'||c.trans===tr)&&(c.name+' '+c.cls).toLowerCase().includes(q));
if(sort==='low')list.sort((a,b)=>a.price-b.price);if(sort==='high')list.sort((a,b)=>b.price-a.price);if(sort==='power')list.sort((a,b)=>b.hp-a.hp);
$('#fleetCount').textContent=list.length+' of '+CARS.length+' cars';
fleetGrid.innerHTML=list.length?list.map(carCard).join(''):'<div class="empty" style="grid-column:1/-1">No cars match those filters yet. <button class="btn small ghost" onclick="document.getElementById(\'clearFilters\').click()">Clear filters</button></div>';
fleetGrid.classList.remove('in');requestAnimationFrame(()=>fleetGrid.classList.add('in'))}
renderFleet()}
/* car detail */
const carWrap=$('#carDetail');
if(carWrap){const c=CARS.find(x=>x.id===params.get('slug'))||CARS[0];document.title=c.name+' — VELOCITY Motors';
const others=CARS.filter(x=>x.id!==c.id&&x.cls===c.cls).concat(CARS.filter(x=>x.id!==c.id&&x.cls!==c.cls)).slice(0,3);
carWrap.innerHTML=`<div class="split"><div class="parallax-wrap reveal clip"><img src="${c.img}" alt="${c.name}"></div>
<div class="reveal right"><span class="badge">${c.cls}</span><h1 style="font-size:clamp(2.2rem,5vw,3.8rem);text-transform:uppercase;margin:14px 0">${c.name}</h1><p class="lede">${c.desc}</p>
<div class="stats" style="grid-template-columns:repeat(4,1fr);margin:30px 0;text-align:left"><div class="stat"><b style="font-size:1.7rem">${c.hp}</b><span>Horsepower</span></div><div class="stat"><b style="font-size:1.7rem">${c.zero}</b><span>0–100 km/h</span></div><div class="stat"><b style="font-size:1.7rem">${c.seats}</b><span>Seats</span></div><div class="stat"><b style="font-size:1.7rem">${c.trans==='Manual'?'MT':'AT'}</b><span>${c.trans}</span></div></div>
<h3 style="margin-bottom:12px">Included features</h3><ul style="list-style:none;display:grid;grid-template-columns:1fr 1fr;gap:9px;color:var(--muted);margin-bottom:28px">${c.features.map(f=>`<li>✦ ${f}</li>`).join('')}</ul>
<div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap"><div class="price">${money(c.price)}<small> / day · ${money(c.deposit)} deposit hold</small></div></div>
<div class="card-actions"><a class="btn magnetic" href="booking.html?car=${c.id}">Book this car</a><button class="btn ghost ${isFav(c.id)?'':''}" data-fav="${c.id}" aria-pressed="${isFav(c.id)}">♥ Favourite</button><a class="btn ghost" href="fleet.html">Back to fleet</a></div></div></div>
<h2 style="text-transform:uppercase;font-size:2rem;margin:80px 0 30px" class="reveal">You may also like</h2><div class="grid g3 stagger">${others.map(carCard).join('')}</div>`;
$$('.reveal,.stagger',carWrap).forEach(el=>io.observe(el))}
/* pricing calculator */
function calcTotals(car,days,extraIds){const base=car.price*days;const disc=days>=30?.2:days>=7?.1:0;const discount=base*disc;
const extras=EXTRAS.filter(e=>extraIds.includes(e.id)).reduce((s,e)=>s+(e.per==='day'?e.price*days:e.price),0);
const subtotal=base-discount+extras;const tax=subtotal*.08;return{base,discount,extras,subtotal,tax,total:subtotal+tax,deposit:car.deposit}}
window.VM={calcTotals,CARS,EXTRAS};
const calcCar=$('#calcCar');
if(calcCar){calcCar.innerHTML=CARS.map(c=>`<option value="${c.id}">${c.name} — ${money(c.price)}/day</option>`).join('');
const upd=()=>{const car=CARS.find(c=>c.id===calcCar.value);const days=+$('#calcDays').value;$('#calcDaysOut').textContent=days+(days===1?' day':' days');
const t=calcTotals(car,days,$$('.calc-extra:checked').map(x=>x.value));
$('#calcBase').textContent=money(t.base);$('#calcDiscount').textContent='−'+money(t.discount);$('#calcExtras').textContent=money(t.extras);
$('#calcTax').textContent=money(t.tax);$('#calcDeposit').textContent=money(t.deposit);
const el=$('#calcTotal');const from=parseFloat(el.dataset.v||0);el.dataset.v=t.total;
if(reduced){el.textContent=money(t.total)}else{const t0=performance.now();const tick=now=>{const p=Math.min(1,(now-t0)/550);el.textContent=money(from+(t.total-from)*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)}
$('#calcBook').href=`booking.html?car=${car.id}`};
[calcCar,$('#calcDays'),...$$('.calc-extra')].forEach(el=>el.addEventListener('input',upd));upd()}
/* booking */
const bookForm=$('#bookingForm');
if(bookForm){let step=1;const fmtLocal=d=>{const p=n=>String(n).padStart(2,'0');return `${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`};
const now=new Date();const pu=new Date(now.getTime()+864e5);pu.setHours(10,0,0,0);const dr=new Date(pu.getTime()+3*864e5);
$('#pickupLoc').innerHTML=LOCATIONS.map(l=>`<option>${l}</option>`).join('');$('#dropoffLoc').innerHTML=LOCATIONS.map(l=>`<option>${l}</option>`).join('');
if(params.get('pickupLoc'))$('#pickupLoc').value=params.get('pickupLoc');
$('#pickupAt').value=params.get('pickupAt')||fmtLocal(pu);$('#dropoffAt').value=params.get('dropoffAt')||fmtLocal(dr);
let selectedCar=params.get('car')&&CARS.some(c=>c.id===params.get('car'))?params.get('car'):CARS[0].id;
$('#carOptions').innerHTML=CARS.map(c=>`<button type="button" class="pick ${c.id===selectedCar?'on':''}" data-pick="${c.id}" aria-pressed="${c.id===selectedCar}"><img src="${c.img}" alt="${c.name}"><div class="p-body"><span class="badge">${c.cls}</span><h3 style="margin:10px 0 2px">${c.name}</h3><div class="specs"><span>${c.seats} seats</span><span>${c.trans}</span></div><div class="price" style="font-size:1.2rem">${money(c.price)}<small> / day</small></div></div></button>`).join('');
$$('[data-pick]').forEach(b=>b.onclick=()=>{selectedCar=b.dataset.pick;$$('[data-pick]').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});summary()});
if(params.get('experience')){$('#expNote').textContent='Experience selected: '+params.get('experience')+'. We will confirm the details with your booking.';$('#expNote').style.display='block';
if(params.get('experience').toLowerCase().includes('chauffeur')){const ch=$('.book-extra[value="chauffeur"]');if(ch)ch.checked=true}}
const days=()=>{const a=new Date($('#pickupAt').value),b=new Date($('#dropoffAt').value);return Math.max(0,Math.ceil((b-a)/864e5))};
function summary(){const car=CARS.find(c=>c.id===selectedCar);const d=days();const t=calcTotals(car,Math.max(d,0),$$('.book-extra:checked').map(x=>x.value));
$('#sumCar').textContent=car.name;$('#sumRoute').textContent=$('#pickupLoc').value+' → '+$('#dropoffLoc').value;
$('#sumDays').textContent=d?d+(d===1?' day':' days'):'Select valid dates';$('#sumBase').textContent=money(t.base);
$('#sumDiscount').textContent='−'+money(t.discount);$('#sumExtras').textContent=money(t.extras);$('#sumTax').textContent=money(t.tax);
$('#sumDeposit').textContent=money(t.deposit);$('#sumTotal').textContent=money(t.total);return{car,d,t}}
['pickupLoc','dropoffLoc','pickupAt','dropoffAt'].forEach(id=>$('#'+id).addEventListener('input',summary));
$$('.book-extra').forEach(x=>x.addEventListener('change',summary));
function err(msg){const e=$('#bookError');e.textContent=msg;e.classList.toggle('show',!!msg);if(msg)e.scrollIntoView({behavior:reduced?'auto':'smooth',block:'center'})}
function showStep(n){step=n;$$('.bpanel').forEach(p=>p.classList.toggle('on',+p.dataset.panel===n));
$$('.step').forEach(s=>{s.classList.toggle('on',+s.dataset.step===n);s.classList.toggle('done',+s.dataset.step<n)});
$('#prevBtn').style.visibility=n===1?'hidden':'visible';$('#nextBtn').textContent=n===4?'Confirm booking':'Continue';err('');summary()}
function validate(){if(step===1){const a=new Date($('#pickupAt').value),b=new Date($('#dropoffAt').value);
if(!$('#pickupAt').value||!$('#dropoffAt').value)return err('Please choose pickup and return date/time.'),false;
if(a<new Date(Date.now()-36e5))return err('Pickup time must be in the future.'),false;
if(b<=a)return err('Return must be after pickup — please adjust your dates.'),false}
if(step===4){const name=$('#dName').value.trim(),email=$('#dEmail').value.trim(),phone=$('#dPhone').value.trim(),age=+$('#dAge').value;
if(name.length<2)return err('Please enter the driver’s full name.'),false;
if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))return err('Please enter a valid email address.'),false;
if(phone.replace(/\D/g,'').length<7)return err('Please enter a valid phone number.'),false;
if(!(age>=25&&age<=90))return err('Drivers must be aged 25 or over for this fleet.'),false;
if(!$('#dLicence').checked)return err('Please confirm the driver holds a valid licence.'),false}
err('');return true}
$('#prevBtn').onclick=()=>showStep(Math.max(1,step-1));
$('#nextBtn').onclick=()=>{if(!validate())return;if(step<4)return showStep(step+1);
const{car,d,t}=summary();const ref='VM-'+Math.random().toString(36).slice(2,8).toUpperCase();
const booking={ref,carId:car.id,carName:car.name,pickupLoc:$('#pickupLoc').value,dropoffLoc:$('#dropoffLoc').value,pickupAt:$('#pickupAt').value,dropoffAt:$('#dropoffAt').value,days:d,extras:$$('.book-extra:checked').map(x=>x.value),total:Math.round(t.total),deposit:t.deposit,name:$('#dName').value.trim(),email:$('#dEmail').value.trim(),createdAt:new Date().toISOString()};
const all=store.get('vm_bookings',[]);all.unshift(booking);store.set('vm_bookings',all);
bookForm.style.display='none';$('#bookSuccess').style.display='block';
$('#successText').innerHTML=`<b>${booking.ref}</b> — ${car.name}, ${d} ${d===1?'day':'days'}, total due <b>${money(t.total)}</b> plus a refundable ${money(t.deposit)} deposit hold at pickup. A confirmation would normally be emailed to ${booking.email}; in this portfolio demo the booking is saved in your browser and visible in the dashboard.`;
toast('Booking confirmed: '+ref);scrollTo({top:0,behavior:reduced?'auto':'smooth'})};
showStep(1)}
/* journal + article */
const journalGrid=$('#journalGrid');
if(journalGrid){let cat='All';$$('.chip[data-cat]').forEach(ch=>ch.onclick=()=>{cat=ch.dataset.cat;$$('.chip[data-cat]').forEach(x=>x.classList.toggle('on',x===ch));render()});
$('#journalSearch').addEventListener('input',render);
function render(){const q=$('#journalSearch').value.toLowerCase();const list=ARTICLES.filter(a=>(cat==='All'||a.cat===cat)&&(a.title+' '+a.excerpt).toLowerCase().includes(q));
journalGrid.innerHTML=list.length?list.map(a=>`<article class="card"><div class="thumb"><img src="${a.img}" alt="" loading="lazy"></div><div class="body"><span class="badge">${a.cat}</span><span style="color:var(--muted);margin-left:10px;font-size:.85rem">${a.mins} min read</span><h3 style="margin:14px 0 8px;font-size:1.3rem">${a.title}</h3><p style="color:var(--muted)">${a.excerpt}</p><div class="card-actions"><a class="btn small ghost" href="article.html?slug=${a.slug}">Read article</a></div></div></article>`).join(''):'<div class="empty" style="grid-column:1/-1">No articles match that search.</div>';
journalGrid.classList.remove('in');requestAnimationFrame(()=>journalGrid.classList.add('in'))}
render()}
const articleWrap=$('#articleWrap');
if(articleWrap){const a=ARTICLES.find(x=>x.slug===params.get('slug'))||ARTICLES[0];document.title=a.title+' — VELOCITY Motors';
$('#articleHero').innerHTML=`<span class="badge">${a.cat}</span><h1>${a.title}</h1><p class="lede">${a.excerpt}</p><p style="color:var(--muted);margin-top:14px">${a.mins} min read · VELOCITY Journal</p>`;
articleWrap.innerHTML=a.body.map((p,i)=>i===1?`<h2>The details</h2><p>${p}</p>`:`<p>${p}</p>`).join('')+
`<div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:36px"><button class="btn ghost" id="copyLink">Copy article link</button><a class="btn" href="fleet.html">Browse the fleet</a></div>`;
$('#copyLink').onclick=async()=>{try{await navigator.clipboard.writeText(location.href);toast('Link copied')}catch(e){toast('Copy this link from the address bar')}};
$('#relatedGrid').innerHTML=ARTICLES.filter(x=>x.slug!==a.slug).slice(0,3).map(x=>`<article class="card"><div class="thumb"><img src="${x.img}" alt="" loading="lazy"></div><div class="body"><span class="badge">${x.cat}</span><h3 style="margin:12px 0 8px">${x.title}</h3><p style="color:var(--muted)">${x.excerpt}</p><div class="card-actions"><a class="btn small ghost" href="article.html?slug=${x.slug}">Read</a></div></div></article>`).join('')}
/* contact */
const contactForm=$('#contactForm');
if(contactForm){contactForm.addEventListener('submit',e=>{e.preventDefault();const name=$('#cName').value.trim(),email=$('#cEmail').value.trim(),msg=$('#cMsg').value.trim();
const errEl=$('#contactError');const bad=m=>{errEl.textContent=m;errEl.classList.add('show')};
if(name.length<2)return bad('Please enter your name.');
if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))return bad('Please enter a valid email address.');
if(msg.length<10)return bad('Please tell us a little more (10+ characters).');
errEl.classList.remove('show');const ref='VM-E-'+Math.random().toString(36).slice(2,7).toUpperCase();
const all=store.get('vm_enquiries',[]);all.unshift({ref,name,email,topic:$('#cTopic').value,msg,createdAt:new Date().toISOString()});store.set('vm_enquiries',all);
contactForm.reset();$('#contactSuccess').style.display='block';$('#contactSuccess').innerHTML=`<b>Enquiry received — ${ref}.</b> In this portfolio demo it is saved in your browser and visible in the dashboard; a live version would email the VELOCITY team.`;toast('Enquiry sent: '+ref)})}
/* dashboard */
const dash=$('#dashBookings');
if(dash){function renderDash(){const bookings=store.get('vm_bookings',[]),enq=store.get('vm_enquiries',[]),fv=favs();
$('#statBookings').textContent=bookings.length;$('#statFavs').textContent=fv.length;$('#statEnq').textContent=enq.length;
$('#statSpend').textContent=money(bookings.reduce((s,b)=>s+b.total,0));
dash.innerHTML=bookings.length?`<div style="overflow:auto"><table><thead><tr><th>Reference</th><th>Car</th><th>Pickup</th><th>Return</th><th>Total</th><th></th></tr></thead><tbody>${bookings.map(b=>`<tr><td><b>${b.ref}</b><br><span style="color:var(--muted)">${b.pickupLoc} → ${b.dropoffLoc}</span></td><td>${b.carName}</td><td>${new Date(b.pickupAt).toLocaleString()}</td><td>${new Date(b.dropoffAt).toLocaleString()}</td><td>${money(b.total)}</td><td><button class="btn small ghost" data-cancel="${b.ref}">Cancel</button></td></tr>`).join('')}</tbody></table></div>`
:'<div class="empty">No bookings yet in this browser.<br><br><a class="btn" href="booking.html">Book a car</a></div>';
const favCars=CARS.filter(c=>fv.includes(c.id));
$('#dashFavs').innerHTML=favCars.length?favCars.map(carCard).join(''):'<div class="empty" style="grid-column:1/-1">No favourites yet — tap ♥ on any car in the fleet.<br><br><a class="btn ghost" href="fleet.html">Browse fleet</a></div>';
$('#dashEnquiries').innerHTML=enq.length?enq.map(e=>`<div class="panel" style="padding:20px;margin-bottom:12px"><b>${e.ref}</b> · ${e.topic}<p style="color:var(--muted);margin-top:6px">${e.msg}</p></div>`).join(''):'<div class="empty">No enquiries saved yet.</div>';
$$('[data-cancel]').forEach(b=>b.onclick=()=>{store.set('vm_bookings',store.get('vm_bookings',[]).filter(x=>x.ref!==b.dataset.cancel));toast('Booking cancelled');renderDash()})}
$('#clearDemo').onclick=()=>{['vm_bookings','vm_enquiries','vm_favs'].forEach(k=>localStorage.removeItem(k));toast('Demo data cleared');renderDash()};
renderDash()}
