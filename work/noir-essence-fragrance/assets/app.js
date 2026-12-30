(function(){
"use strict";
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
const money=n=>"£"+n.toFixed(2);
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){localStorage.setItem(k,JSON.stringify(v))}};
const P=window.NOIR_PRODUCTS||[],A=window.NOIR_ARTICLES||[];
const byId=id=>P.find(p=>p.id===id);
const sizePrice=(p,size)=>Math.round(p.price*({30:.68,50:1,100:1.45}[size]||1));
let toastTimer;
function toast(msg){let t=$(".toast");if(!t){t=document.createElement("div");t.className="toast";t.setAttribute("role","status");document.body.appendChild(t)}t.textContent=msg;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),3200)}
/* ---------- cart / favourites ---------- */
const getCart=()=>store.get("noir_cart",[]),getFavs=()=>store.get("noir_favs",[]);
function saveCart(c){store.set("noir_cart",c);renderCart()}
function addToCart(id,size,qty){const c=getCart(),key=id+"_"+size,ex=c.find(i=>i.key===key);if(ex)ex.qty+=qty;else c.push({key,id,size,qty});saveCart(c);toast(byId(id).name+" ("+size+"ml) added to your bag.");openDrawer()}
function cartTotals(){const c=getCart();let sub=0,count=0;c.forEach(i=>{const p=byId(i.id);if(p){sub+=sizePrice(p,i.size)*i.qty;count+=i.qty}});return{sub,count}}
function renderCart(){const c=getCart(),{sub,count}=cartTotals();$$(".cart-count").forEach(el=>el.textContent=count);
 const box=$("#drawer-items");if(!box)return;
 box.innerHTML=c.length?c.map(i=>{const p=byId(i.id);return `<div class="cart-item"><img src="${p.img}" alt="${p.alt}"><div><h4>${p.name}</h4><small>${i.size}ml · demo price</small><div class="qty" style="margin-top:.4rem"><button data-dec="${i.key}" aria-label="Decrease quantity">−</button><output>${i.qty}</output><button data-inc="${i.key}" aria-label="Increase quantity">+</button></div></div><div><strong>${money(sizePrice(p,i.size)*i.qty)}</strong><br><button class="link-btn" data-remove="${i.key}">Remove</button></div></div>`}).join("")
 :`<div class="empty"><h3>Your bag is empty</h3><p>Begin with a signature scent.</p><a class="btn small" href="shop.html">Shop fragrances</a></div>`;
 const st=$("#drawer-subtotal");if(st)st.textContent=money(sub);
 $$("[data-inc]",box).forEach(b=>b.onclick=()=>{const c=getCart();c.find(i=>i.key===b.dataset.inc).qty++;saveCart(c)});
 $$("[data-dec]",box).forEach(b=>b.onclick=()=>{let c=getCart();const it=c.find(i=>i.key===b.dataset.dec);it.qty--;if(it.qty<1)c=c.filter(i=>i.key!==it.key);saveCart(c)});
 $$("[data-remove]",box).forEach(b=>b.onclick=()=>saveCart(getCart().filter(i=>i.key!==b.dataset.remove)));}
function openDrawer(){$("#drawer")?.classList.add("open");$("#scrim")?.classList.add("open");$("#drawer")?.setAttribute("aria-hidden","false");$("#close-drawer")?.focus()}
function closeDrawer(){$("#drawer")?.classList.remove("open");$("#scrim")?.classList.remove("open");$("#drawer")?.setAttribute("aria-hidden","true")}
function toggleFav(id,btn){let f=getFavs();const on=f.includes(id);f=on?f.filter(x=>x!==id):[...f,id];store.set("noir_favs",f);if(btn){btn.setAttribute("aria-pressed",String(!on));btn.textContent=!on?"♥":"♡"}toast(on?"Removed from favourites.":"Saved to favourites.");if($("#dashboard"))renderDashboard()}
/* ---------- product card ---------- */
function card(p){const fav=getFavs().includes(p.id);const notes=[...p.notes.top,...p.notes.heart].join(" · ");
 return `<article class="card reveal"><div class="bottle"><span class="badge">${p.tag}</span><button class="fav" data-fav="${p.id}" aria-pressed="${fav}" aria-label="Save ${p.name} to favourites">${fav?"♥":"♡"}</button><a href="product.html?id=${p.id}"><img src="${p.img}" alt="${p.alt}" loading="lazy"></a></div><div class="card-body"><p class="eyebrow">${p.family} family</p><h3><a href="product.html?id=${p.id}">${p.name}</a></h3><p class="notes-line">${notes}</p><div class="price-row"><span class="price">${money(p.price)} <small>50ml · demo</small></span><button class="btn small" data-add="${p.id}">Add to bag</button></div></div></article>`}
function bindCards(scope=document){$$("[data-add]",scope).forEach(b=>b.onclick=()=>addToCart(b.dataset.add,50,1));$$("[data-fav]",scope).forEach(b=>b.onclick=()=>toggleFav(b.dataset.fav,b));observeReveals(scope)}
/* ---------- chrome ---------- */
function initChrome(){const burger=$(".burger"),links=$(".links");
 burger?.addEventListener("click",()=>{const open=links.classList.toggle("open");burger.setAttribute("aria-expanded",String(open))});
 $$("[data-open-cart]").forEach(b=>b.addEventListener("click",openDrawer));
 $("#close-drawer")?.addEventListener("click",closeDrawer);$("#scrim")?.addEventListener("click",closeDrawer);
 document.addEventListener("keydown",e=>{if(e.key==="Escape")closeDrawer()});
 const yr=$("#year");if(yr)yr.textContent=new Date().getFullYear();
 if(!reduced){$$("a[href$='.html'],a[href*='.html?']").forEach(a=>a.addEventListener("click",e=>{if(e.metaKey||e.ctrlKey)return;e.preventDefault();document.body.classList.add("leaving");setTimeout(()=>location.href=a.href,280)}));
  $$(".btn").forEach(b=>{b.addEventListener("mousemove",e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.12}px,${(e.clientY-r.top-r.height/2)*.22}px)`});b.addEventListener("mouseleave",()=>b.style.transform="")});}
 renderCart()}
/* ---------- reveal / parallax / mist ---------- */
let io;function observeReveals(scope=document){if(reduced||!("IntersectionObserver"in window)){$$(".reveal",scope).forEach(el=>el.classList.add("in"));return}
 io=io||new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
 $$(".reveal:not(.in)",scope).forEach(el=>io.observe(el))}
function initParallax(){if(reduced)return;const els=$$("[data-parallax]");if(!els.length)return;
 addEventListener("scroll",()=>{els.forEach(el=>{const r=el.parentElement.getBoundingClientRect();el.style.transform=`translateY(${(r.top+r.height/2-innerHeight/2)*-.08}px)`})},{passive:true})}
function initMist(){const cv=$("#mist");if(!cv||reduced)return;const ctx=cv.getContext("2d");let w,h,parts=[];
 function size(){w=cv.width=cv.offsetWidth;h=cv.height=cv.offsetHeight}size();addEventListener("resize",size);
 for(let i=0;i<70;i++)parts.push({x:Math.random(),y:Math.random(),r:30+Math.random()*110,s:.00012+Math.random()*.0004,o:.03+Math.random()*.09,ph:Math.random()*6.28});
 (function loop(t){ctx.clearRect(0,0,w,h);parts.forEach(p=>{p.y-=p.s;if(p.y<-.15){p.y=1.15;p.x=Math.random()}const x=(p.x+Math.sin(t/2600+p.ph)*.02)*w,y=p.y*h;const g=ctx.createRadialGradient(x,y,0,x,y,p.r);g.addColorStop(0,`rgba(214,189,138,${p.o})`);g.addColorStop(1,"rgba(214,189,138,0)");ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,p.r,0,6.29);ctx.fill()});requestAnimationFrame(loop)})(0)}
/* ---------- carousel ---------- */
function initCarousel(){const root=$("#carousel");if(!root)return;const track=$(".slides",root),slides=$$(".slide",root),dots=$(".dots",root);let i=0,timer;
 slides.forEach((_,n)=>{const d=document.createElement("button");d.setAttribute("aria-label","Go to slide "+(n+1));d.onclick=()=>go(n);dots.appendChild(d)});
 function go(n){i=(n+slides.length)%slides.length;track.style.transform=`translateX(-${i*100}%)`;$$("button",dots).forEach((d,k)=>d.setAttribute("aria-current",String(k===i)))}
 function play(){if(reduced)return;clearInterval(timer);timer=setInterval(()=>go(i+1),5200)}
 $("#car-prev").onclick=()=>{go(i-1);play()};$("#car-next").onclick=()=>{go(i+1);play()};
 root.addEventListener("mouseenter",()=>clearInterval(timer));root.addEventListener("mouseleave",play);
 root.addEventListener("focusin",()=>clearInterval(timer));root.addEventListener("focusout",play);
 go(0);play()}
/* ---------- home ---------- */
function initHome(){const f=$("#featured");if(f){f.innerHTML=P.slice(0,4).map(card).join("");bindCards(f)}
 const best=$("#bestsellers");if(best){best.innerHTML=[P[0],P[3],P[1]].map(card).join("");bindCards(best)}}
/* ---------- shop ---------- */
function initShop(){const grid=$("#shop-grid");if(!grid)return;const q=$("#q"),fam=$("#family"),note=$("#note"),sort=$("#sort"),count=$("#result-count");
 const params=new URLSearchParams(location.search);if(params.get("family"))fam.value=params.get("family");
 const notes=[...new Set(P.flatMap(p=>[...p.notes.top,...p.notes.heart,...p.notes.base]))].sort();
 notes.forEach(n=>{const o=document.createElement("option");o.value=n;o.textContent=n;note.appendChild(o)});
 function render(){let list=P.filter(p=>{
   const hay=(p.name+" "+p.family+" "+[...p.notes.top,...p.notes.heart,...p.notes.base].join(" ")).toLowerCase();
   return(!q.value||hay.includes(q.value.toLowerCase()))&&(!fam.value||p.family===fam.value)&&(!note.value||[...p.notes.top,...p.notes.heart,...p.notes.base].includes(note.value))});
  if(sort.value==="price-asc")list.sort((a,b)=>a.price-b.price);if(sort.value==="price-desc")list.sort((a,b)=>b.price-a.price);
  if(sort.value==="name")list.sort((a,b)=>a.name.localeCompare(b.name));
  grid.innerHTML=list.length?list.map(card).join(""):`<div class="empty" style="grid-column:1/-1"><h3>No fragrance matches</h3><p>Try widening your search or clearing the filters.</p></div>`;
  count.textContent=list.length+" fragrance"+(list.length===1?"":"s")+" · demo prices";bindCards(grid)}
 [q,fam,note,sort].forEach(el=>el.addEventListener("input",render));
 $("#clear-filters").onclick=()=>{q.value="";fam.value="";note.value="";sort.value="featured";render()};render()}
/* ---------- product ---------- */
function initProduct(){const root=$("#product-detail");if(!root)return;
 const p=byId(new URLSearchParams(location.search).get("id"))||P[0];document.title=p.name+" — Noir Essence (Portfolio Concept)";
 let size=50,qty=1;const fav=getFavs().includes(p.id);
 root.innerHTML=`<div class="product-media"><span class="badge">${p.tag}</span><img id="p-img" src="${p.img}" alt="${p.alt}"></div>
 <div><p class="eyebrow">${p.family} family · Eau de parfum</p><h1 style="font-size:clamp(3rem,6vw,5rem)">${p.name}</h1><p class="lead">${p.desc}</p>
 <p class="price" style="font-size:1.6rem"><span id="p-price">${money(sizePrice(p,size))}</span> <small>demo price</small></p>
 <p><label id="size-label">Bottle size</label></p><div class="size-row" role="group" aria-labelledby="size-label">${[30,50,100].map(s=>`<button class="size-btn" data-size="${s}" aria-pressed="${s===50}">${s}ml — ${money(sizePrice(p,s))}</button>`).join("")}</div>
 <div style="display:flex;gap:1rem;align-items:center;margin:1.6rem 0;flex-wrap:wrap"><span class="qty"><button id="q-dec" aria-label="Decrease quantity">−</button><output id="q-out" aria-label="Quantity">1</output><button id="q-inc" aria-label="Increase quantity">+</button></span>
 <button class="btn" id="p-add">Add to bag</button><button class="btn ghost" id="p-fav" aria-pressed="${fav}">${fav?"♥ Saved":"♡ Favourite"}</button></div>
 <div class="sec-num">The notes pyramid — tap a layer</div><div class="pyramid">
 ${[["Top notes · first 15 minutes",p.notes.top],["Heart notes · the character",p.notes.heart],["Base notes · the memory",p.notes.base]].map(([l,n],i)=>`<button class="layer${i===0?" active":""}" aria-pressed="${i===0}"><b>${l}</b><span>${n.join(" · ")}</span></button>`).join("")}</div>
 <p id="layer-note" aria-live="polite" style="color:var(--muted);font-style:italic;font-family:var(--serif);font-size:1.1rem">The opening: ${p.notes.top.join(" and ")} — bright, volatile, gone within the quarter hour.</p>
 <hr class="rule" style="margin:1.6rem 0"><p style="color:var(--muted);font-size:.92rem">Demo product page for a Novelle Media portfolio concept. No real orders are taken; your bag is stored only in this browser (localStorage).</p></div>`;
 $$(".size-btn",root).forEach(b=>b.onclick=()=>{size=+b.dataset.size;$$(".size-btn",root).forEach(x=>x.setAttribute("aria-pressed",String(x===b)));$("#p-price").textContent=money(sizePrice(p,size))});
 $("#q-inc").onclick=()=>{$("#q-out").textContent=++qty};$("#q-dec").onclick=()=>{if(qty>1)$("#q-out").textContent=--qty};
 $("#p-add").onclick=()=>addToCart(p.id,size,qty);
 $("#p-fav").onclick=e=>{toggleFav(p.id,null);const on=getFavs().includes(p.id);e.currentTarget.setAttribute("aria-pressed",String(on));e.currentTarget.textContent=on?"♥ Saved":"♡ Favourite"};
 const layerText=[`The opening: ${p.notes.top.join(" and ")} — bright, volatile, gone within the quarter hour.`,`The heart: ${p.notes.heart.join(" and ")} — the character you will live with all day.`,`The dry-down: ${p.notes.base.join(" and ")} — what remains on skin and fabric by night.`];
 $$(".layer",root).forEach((l,i)=>l.onclick=()=>{$$(".layer",root).forEach(x=>{x.classList.remove("active");x.setAttribute("aria-pressed","false")});l.classList.add("active");l.setAttribute("aria-pressed","true");$("#layer-note").textContent=layerText[i]});
 const img=$("#p-img");if(!reduced)img.parentElement.addEventListener("mousemove",e=>{const r=img.parentElement.getBoundingClientRect();img.style.transform=`scale(1.06) rotateY(${(e.clientX-r.left)/r.width*6-3}deg) rotateX(${3-(e.clientY-r.top)/r.height*6}deg)`});
 const rel=$("#related");if(rel){rel.innerHTML=P.filter(x=>x.id!==p.id&&(x.family===p.family||x.tags.some(t=>p.tags.includes(t)))).slice(0,3).map(card).join("");bindCards(rel)}}
/* ---------- journal / article ---------- */
function initJournal(){const g=$("#journal-grid");if(!g)return;
 g.innerHTML=A.map(a=>`<article class="card article-card reveal"><a href="article.html?id=${a.id}"><img src="${a.img}" alt="${a.alt}" loading="lazy"></a><div class="card-body"><p class="eyebrow">${a.cat} · ${a.mins} min read</p><h3><a href="article.html?id=${a.id}">${a.title}</a></h3><p class="notes-line">${a.intro}</p><p><a href="article.html?id=${a.id}">Read the article →</a></p></div></article>`).join("");observeReveals(g)}
function initArticle(){const root=$("#article-body");if(!root)return;const a=A.find(x=>x.id===new URLSearchParams(location.search).get("id"))||A[0];
 document.title=a.title+" — Noir Essence Journal (Portfolio Concept)";
 $("#article-title").textContent=a.title;$("#article-meta").textContent=a.cat+" · "+a.mins+" minute read · Noir Essence Journal";
 const im=$("#article-img");im.src=a.img;im.alt=a.alt;
 root.innerHTML=`<p class="lead">${a.intro}</p>`+a.body.map((t,i)=>`<p class="${i===0?"drop":""}">${t}</p>`).join("")+`<hr class="rule" style="margin:2.5rem 0"><p><a class="btn ghost" href="journal.html">← Back to the journal</a> <a class="btn" href="scent-finder.html">Find your scent</a></p>`}
/* ---------- quiz ---------- */
const QUIZ=[
 {q:"How do you want to feel?",opts:[["Bold & magnetic","An entrance, not an arrival","bold"],["Calm & composed","Quiet confidence, tailored","calm"],["Warm & enveloping","Golden hour, close company","warm"],["Fresh & luminous","Daylight and clean air","fresh"]]},
 {q:"Where will you wear it most?",opts:[["Evenings out","Dinner, theatre, after dark","evening"],["Every day","Work, errands, daylight","day"],["Close company","Intimate, discovered not announced","soft"],["Big occasions","When it has to be remembered","intense"]]},
 {q:"Which notes call to you?",opts:[["Woods & smoke","Cedar, vetiver, incense","woody"],["Flowers","Rose, iris, peony","floral"],["Citrus & green","Bergamot, fig leaf, tea","citrus"],["Amber & vanilla","Tonka, labdanum, spice","amber"]]},
 {q:"How present should it be?",opts:[["A whisper","Only those close will know","soft"],["A signature","Noticeable, never loud","calm"],["Unmistakable","Leaves a trail behind you","intense"],["Bright & sparkling","Energy in the first hour","fresh"]]}];
function initQuiz(){const root=$("#quiz");if(!root)return;let step=0,answers=[];
 function render(){if(step>=QUIZ.length)return result();const item=QUIZ[step];
  root.innerHTML=`<p class="eyebrow">Question ${step+1} of ${QUIZ.length}</p><div class="progress" role="progressbar" aria-valuenow="${step+1}" aria-valuemin="1" aria-valuemax="${QUIZ.length}"><i style="width:${(step+1)/QUIZ.length*100}%"></i></div>
  <h2 style="margin-bottom:1.8rem">${item.q}</h2><div class="opt-grid">${item.opts.map(o=>`<button class="opt" aria-pressed="false" data-tag="${o[2]}"><b>${o[0]}</b><span>${o[1]}</span></button>`).join("")}</div>
  ${step?`<p style="margin-top:1.6rem"><button class="link-btn" id="quiz-back">← Previous question</button></p>`:""}`;
  $$(".opt",root).forEach(b=>b.onclick=()=>{b.setAttribute("aria-pressed","true");answers[step]=b.dataset.tag;setTimeout(()=>{step++;render()},reduced?0:260)});
  const back=$("#quiz-back");if(back)back.onclick=()=>{step--;render()}}
 function result(){const scores=P.map(p=>({p,s:answers.reduce((n,t)=>n+(p.tags.includes(t)?1:0),0)})).sort((a,b)=>b.s-a.s);
  const best=scores[0].p,alt=scores[1].p;store.set("noir_quiz",{productId:best.id,answers,date:new Date().toISOString()});
  root.innerHTML=`<p class="eyebrow">Your scent match</p><h2 style="margin:.6rem 0 1.4rem">${best.name}</h2>
  <div class="split" style="gap:2rem"><img src="${best.img}" alt="${best.alt}" style="height:380px;width:100%;object-fit:cover"><div><p class="lead">${best.desc}</p>
  <p class="notes-line">${[...best.notes.top,...best.notes.heart,...best.notes.base].join(" · ")}</p>
  <p class="price">${money(best.price)} <small>50ml · demo price</small></p>
  <p style="display:flex;gap:.8rem;flex-wrap:wrap"><a class="btn" href="product.html?id=${best.id}">View ${best.name}</a><button class="btn ghost" id="quiz-add">Add to bag</button></p>
  <p style="color:var(--muted)">Also consider <a href="product.html?id=${alt.id}">${alt.name}</a> (${alt.family}). Your result is saved in this browser and shown on your <a href="dashboard.html">dashboard</a>.</p>
  <button class="link-btn" id="quiz-restart">Retake the quiz</button></div></div>`;
  $("#quiz-add").onclick=()=>addToCart(best.id,50,1);
  $("#quiz-restart").onclick=()=>{step=0;answers=[];render()}}
 render()}
/* ---------- checkout ---------- */
function initCheckout(){const root=$("#checkout");if(!root)return;let step=1,promo=0,delivery="standard";
 const fees={standard:6.95,express:14.95,collect:0};
 function totals(){const{sub}=cartTotals();const disc=sub*promo;const del=sub===0?0:(delivery==="standard"&&sub-disc>=150?0:fees[delivery]);const vat=(sub-disc)*0.2/1.2;return{sub,disc,del,vat,total:sub-disc+del}}
 function summary(){const t=totals();const items=getCart();
  $("#summary-items").innerHTML=items.length?items.map(i=>{const p=byId(i.id);return`<div class="row"><span>${p.name} ${i.size}ml × ${i.qty}</span><span>${money(sizePrice(p,i.size)*i.qty)}</span></div>`}).join(""):"<p>Your bag is empty.</p>";
  $("#sum-sub").textContent=money(t.sub);$("#sum-disc").textContent="−"+money(t.disc);$("#sum-del").textContent=t.del===0?"Free":money(t.del);
  $("#sum-vat").textContent=money(t.vat);$("#sum-total").textContent=money(t.total)}
 function showStep(n){step=n;$$(".checkout-step").forEach(s=>s.hidden=+s.dataset.step!==n);
  $$(".step").forEach(s=>{s.classList.toggle("active",+s.dataset.step===n);s.classList.toggle("done",+s.dataset.step<n)});summary();root.scrollIntoView({behavior:reduced?"auto":"smooth",block:"start"})}
 function valid(form){let ok=true;$$("[required]",form).forEach(f=>{const err=$("#err-"+f.id);let msg="";
   if(!f.value.trim())msg="This field is required.";
   else if(f.type==="email"&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value))msg="Enter a valid email address.";
   else if(f.id==="postcode"&&f.value.trim().length<3)msg="Enter a valid postcode.";
   else if(f.id==="card"&&f.value.replace(/\s/g,"").length<12)msg="Enter the demo card number (any 12+ digits).";
   else if(f.id==="expiry"&&!/^\d{2}\/\d{2}$/.test(f.value.trim()))msg="Use MM/YY.";
   else if(f.id==="cvc"&&!/^\d{3}$/.test(f.value.trim()))msg="Enter the 3-digit code.";
   if(err)err.textContent=msg;f.setAttribute("aria-invalid",String(!!msg));if(msg)ok=false});return ok}
 if(!getCart().length){$("#checkout-empty").hidden=false;$("#checkout-main").hidden=true;return}
 $$("[data-next]").forEach(b=>b.onclick=()=>{const form=b.closest(".checkout-step");if(valid(form))showStep(step+1)});
 $$("[data-back]").forEach(b=>b.onclick=()=>showStep(step-1));
 $$("input[name=delivery]").forEach(r=>r.onchange=()=>{delivery=r.value;summary()});
 $("#apply-promo").onclick=()=>{const code=$("#promo").value.trim().toUpperCase();
  if(code==="NOIR10"){promo=.1;toast("Promo applied — 10% off (demo).")}else{promo=0;toast("That code isn't recognised. Try NOIR10.")}summary()};
 $("#place-order").onclick=()=>{const form=$('.checkout-step[data-step="3"]');if(!valid(form))return;
  const t=totals();const ref="NE-"+Math.random().toString(36).slice(2,8).toUpperCase();
  const order={ref,date:new Date().toISOString(),status:"Confirmed (demo)",items:getCart().map(i=>({...i,name:byId(i.id).name,price:sizePrice(byId(i.id),i.size)})),total:+t.total.toFixed(2),delivery,email:$("#email").value,name:$("#fname").value+" "+$("#lname").value};
  store.set("noir_orders",[order,...store.get("noir_orders",[])]);store.set("noir_cart",[]);renderCart();
  $("#checkout-main").hidden=true;const c=$("#confirmation");c.hidden=false;
  $("#conf-ref").textContent=ref;$("#conf-total").textContent=money(t.total);c.scrollIntoView({behavior:reduced?"auto":"smooth"})};
 showStep(1)}
/* ---------- contact ---------- */
function initContact(){const form=$("#contact-form");if(!form)return;
 form.addEventListener("submit",e=>{e.preventDefault();let ok=true;
  $$("[required]",form).forEach(f=>{const err=$("#err-"+f.id);let msg=!f.value.trim()?"This field is required.":(f.type==="email"&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value)?"Enter a valid email address.":"");
   if(err)err.textContent=msg;if(msg)ok=false});
  if(!ok)return;const enq={id:Date.now(),name:$("#c-name").value,email:$("#c-email").value,topic:$("#c-topic").value,message:$("#c-message").value,date:new Date().toISOString()};
  store.set("noir_enquiries",[enq,...store.get("noir_enquiries",[])]);form.reset();
  $("#contact-success").hidden=false;toast("Enquiry saved (demo) — see it on your dashboard.")})}
/* ---------- dashboard ---------- */
function renderDashboard(){const root=$("#dashboard");if(!root)return;
 const orders=store.get("noir_orders",[]),enqs=store.get("noir_enquiries",[]),favs=getFavs().map(byId).filter(Boolean),quiz=store.get("noir_quiz",null);
 $("#dash-orders").innerHTML=orders.length?orders.map(o=>`<div class="record"><span class="pill">${o.status}</span><h3>Order ${o.ref}</h3>
  <p style="color:var(--muted)">${new Date(o.date).toLocaleString()} · ${o.delivery} delivery · demo total ${money(o.total)}</p>
  <ul>${o.items.map(i=>`<li>${i.name} — ${i.size}ml × ${i.qty} (${money(i.price*i.qty)})</li>`).join("")}</ul>
  ${o.status.startsWith("Confirmed")?`<button class="btn small ghost" data-cancel="${o.ref}">Cancel order</button>`:""}</div>`).join("")
  +`<button class="link-btn" id="clear-orders">Clear all orders</button>`
  :`<div class="empty"><h3>No orders yet</h3><p>Demo orders you place at checkout will appear here.</p><a class="btn small" href="shop.html">Shop fragrances</a></div>`;
 $("#dash-enquiries").innerHTML=enqs.length?enqs.map(e=>`<div class="record"><span class="pill">${e.topic}</span><h3>${e.name}</h3><p style="color:var(--muted)">${new Date(e.date).toLocaleString()} · ${e.email}</p><p>${e.message}</p><button class="link-btn" data-del-enq="${e.id}">Delete enquiry</button></div>`).join("")
  +`<button class="link-btn" id="clear-enquiries">Clear all enquiries</button>`
  :`<div class="empty"><h3>No enquiries yet</h3><p>Messages sent through the contact form will appear here.</p><a class="btn small" href="contact.html">Contact the house</a></div>`;
 const fg=$("#dash-favs");fg.innerHTML=favs.length?favs.map(card).join(""):`<div class="empty" style="grid-column:1/-1"><h3>No favourites yet</h3><p>Tap the heart on any fragrance to save it here.</p><a class="btn small" href="shop.html">Browse the shop</a></div>`;
 bindCards(fg);
 const qp=quiz?byId(quiz.productId):null;
 $("#dash-quiz").innerHTML=qp?`<div class="record"><span class="pill">Scent finder result</span><h3>${qp.name}</h3><p style="color:var(--muted)">Matched on ${new Date(quiz.date).toLocaleDateString()} · ${qp.family} family</p><p>${qp.desc}</p><p style="display:flex;gap:.8rem;flex-wrap:wrap"><a class="btn small" href="product.html?id=${qp.id}">View fragrance</a><a class="btn small ghost" href="scent-finder.html">Retake quiz</a><button class="link-btn" id="clear-quiz">Clear result</button></p></div>`
  :`<div class="empty"><h3>No scent match yet</h3><p>Answer four questions and we'll match you to a fragrance.</p><a class="btn small" href="scent-finder.html">Take the scent finder</a></div>`;
 $$("[data-cancel]").forEach(b=>b.onclick=()=>{const os=store.get("noir_orders",[]);os.find(o=>o.ref===b.dataset.cancel).status="Cancelled (demo)";store.set("noir_orders",os);renderDashboard();toast("Order cancelled (demo).")});
 $$("[data-del-enq]").forEach(b=>b.onclick=()=>{store.set("noir_enquiries",store.get("noir_enquiries",[]).filter(e=>e.id!=b.dataset.delEnq));renderDashboard()});
 const co=$("#clear-orders");if(co)co.onclick=()=>{store.set("noir_orders",[]);renderDashboard();toast("Orders cleared.")};
 const ce=$("#clear-enquiries");if(ce)ce.onclick=()=>{store.set("noir_enquiries",[]);renderDashboard();toast("Enquiries cleared.")};
 const cq=$("#clear-quiz");if(cq)cq.onclick=()=>{localStorage.removeItem("noir_quiz");renderDashboard()}}
/* ---------- boot ---------- */
document.addEventListener("DOMContentLoaded",()=>{initChrome();observeReveals();initParallax();initMist();initCarousel();initHome();initShop();initProduct();initJournal();initArticle();initQuiz();initCheckout();initContact();renderDashboard()});
})();
