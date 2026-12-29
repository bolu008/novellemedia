(function(){
"use strict";
const D = window.NOOR, $ = (s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
const money = n => "$" + n.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});
const money0 = n => "$" + Math.round(n).toLocaleString("en-US");
const esc = s => String(s??"").replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));
const store = {
  get(k,f){ try{ const v=localStorage.getItem("noor_"+k); return v?JSON.parse(v):f; }catch(e){ return f; } },
  set(k,v){ try{ localStorage.setItem("noor_"+k,JSON.stringify(v)); }catch(e){} },
  del(k){ try{ localStorage.removeItem("noor_"+k); }catch(e){} }
};
const ref = p => p + "-" + Math.random().toString(36).slice(2,8).toUpperCase();
let toastTimer;
function toast(msg){ let t=$(".toast"); if(!t){ t=document.createElement("div"); t.className="toast"; t.setAttribute("role","status"); document.body.appendChild(t);} t.textContent=msg; t.classList.add("show"); clearTimeout(toastTimer); toastTimer=setTimeout(()=>t.classList.remove("show"),3200); }

/* ---------- favourites ---------- */
const favs = () => store.get("favs",{projects:[],products:[]});
function isFav(kind,id){ return favs()[kind].includes(id); }
function toggleFav(kind,id){
  const f=favs(), i=f[kind].indexOf(id);
  if(i>=0){ f[kind].splice(i,1); toast("Removed from favourites"); } else { f[kind].push(id); toast("Saved to favourites ♥"); }
  store.set("favs",f); syncFavButtons();
}
function syncFavButtons(){ $$("[data-fav]").forEach(b=>{ const [k,id]=b.dataset.fav.split(":"); b.setAttribute("aria-pressed",isFav(k,id)); b.textContent=isFav(k,id)?"♥":"♡"; }); }
document.addEventListener("click",e=>{ const b=e.target.closest("[data-fav]"); if(b){ e.preventDefault(); const [k,id]=b.dataset.fav.split(":"); toggleFav(k,id);} });

/* ---------- cart ---------- */
const cart = () => store.get("cart",{});
const cartCount = () => Object.values(cart()).reduce((a,b)=>a+b,0);
const cartSubtotal = () => Object.entries(cart()).reduce((sum,[id,q])=>{ const p=D.products.find(x=>x.id===id); return sum+(p?p.price*q:0); },0);
function setQty(id,q){ const c=cart(); if(q<=0) delete c[id]; else c[id]=Math.min(q,9); store.set("cart",c); renderCart(); syncCartBadge(); if(document.body.dataset.page==="checkout") renderCheckout(); }
function addToCart(id,q=1){ const c=cart(); c[id]=Math.min((c[id]||0)+q,9); store.set("cart",c); renderCart(); syncCartBadge(); const p=D.products.find(x=>x.id===id); toast((p?p.name:"Item")+" added to cart"); openCart(); }
function syncCartBadge(){ $$(".cart-count").forEach(el=>{ el.textContent=cartCount(); el.style.display=cartCount()?"grid":"none"; }); }
function openCart(){ $(".cart-drawer")?.classList.add("open"); $(".scrim")?.classList.add("open"); }
function closePanels(){ $$(".cart-drawer,.drawer").forEach(el=>el.classList.remove("open")); $(".scrim")?.classList.remove("open"); }
function renderCart(){
  const box=$("#cartItems"); if(!box) return; const c=cart(), ids=Object.keys(c);
  if(!ids.length){ box.innerHTML=`<div class="empty"><h3>Your cart is empty</h3><p class="muted">Beautiful rooms start with one considered piece.</p><a class="btn clay" href="shop.html">Browse the shop</a></div>`; }
  else box.innerHTML = ids.map(id=>{ const p=D.products.find(x=>x.id===id); if(!p) return ""; return `
    <div class="cart-item"><img src="${p.img}" alt="${esc(p.name)}">
      <div><strong>${esc(p.name)}</strong><div class="muted small">${esc(p.finish)}</div>
      <div class="row" style="margin-top:8px"><span class="qty"><button data-qty="${id}|-1" aria-label="Decrease quantity">−</button><span>${c[id]}</span><button data-qty="${id}|1" aria-label="Increase quantity">+</button></span>
      <strong>${money(p.price*c[id])}</strong></div>
      <button class="small" data-remove="${id}" style="background:none;border:none;color:var(--clay-d);cursor:pointer;padding:6px 0;font-weight:650">Remove</button></div></div>`; }).join("");
  const sub=$("#cartSubtotal"); if(sub) sub.textContent=money(cartSubtotal());
  const ship=$("#cartShipNote"); if(ship) ship.textContent = cartSubtotal()>=1500 ? "Standard delivery is free on this order." : `Add ${money(1500-cartSubtotal())} more for free standard delivery.`;
}
document.addEventListener("click",e=>{
  const add=e.target.closest("[data-add]"); if(add) addToCart(add.dataset.add);
  const q=e.target.closest("[data-qty]"); if(q){ const [id,d]=q.dataset.qty.split("|"); setQty(id,(cart()[id]||0)+Number(d)); }
  const r=e.target.closest("[data-remove]"); if(r) setQty(r.dataset.remove,0);
  if(e.target.closest("[data-open-cart]")) openCart();
  if(e.target.closest("[data-close-panels]")||e.target.classList.contains("scrim")) closePanels();
  if(e.target.closest("[data-open-drawer]")){ $(".drawer")?.classList.add("open"); $(".scrim")?.classList.add("open"); }
});

/* ---------- cards ---------- */
const projectCard = p => `<article class="card reveal"><div class="media"><img src="${p.img}" alt="${esc(p.title)} interior" loading="lazy">
  <button class="fav" data-fav="projects:${p.slug}" aria-pressed="${isFav("projects",p.slug)}" aria-label="Save ${esc(p.title)} to favourites">${isFav("projects",p.slug)?"♥":"♡"}</button></div>
  <div class="body"><span class="tag">${p.type}</span><span class="tag">${p.style}</span><h3>${esc(p.title)}</h3>
  <p class="muted">${esc(p.summary)}</p><div class="row"><span class="small muted">${esc(p.room)} · ${p.year}</span>
  <a class="btn sm ghost" href="project.html?slug=${p.slug}">View project</a></div></div></article>`;
const productCard = p => `<article class="card reveal"><div class="media"><img src="${p.img}" alt="${esc(p.name)}" loading="lazy">
  <button class="fav" data-fav="products:${p.id}" aria-pressed="${isFav("products",p.id)}" aria-label="Save ${esc(p.name)} to favourites">${isFav("products",p.id)?"♥":"♡"}</button></div>
  <div class="body"><span class="tag">${p.cat}</span><h3>${esc(p.name)}</h3><p class="muted">${esc(p.desc)}</p>
  <div class="row"><span class="price">${money0(p.price)}</span>
  <span><button class="btn sm ghost" data-quick="${p.id}">Quick view</button> <button class="btn sm clay" data-add="${p.id}">Add to cart</button></span></div></div></article>`;
const articleCard = a => `<article class="card reveal"><div class="media"><img src="${a.img}" alt="${esc(a.title)}" loading="lazy"></div>
  <div class="body"><span class="tag">${a.cat}</span><span class="small muted">${a.mins} min read</span><h3>${esc(a.title)}</h3>
  <p class="muted">${esc(a.excerpt)}</p><a class="btn sm ghost" href="article.html?slug=${a.slug}">Read article</a></div></article>`;
function reveal(){ const io=new IntersectionObserver(es=>es.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target);} }),{threshold:.08}); $$(".reveal:not(.in)").forEach(el=>io.observe(el)); }
function faqHTML(){ return D.faqs.map(([q,a])=>`<div class="faq"><button aria-expanded="false">${esc(q)}<span aria-hidden="true">+</span></button><div class="a">${esc(a)}</div></div>`).join(""); }
document.addEventListener("click",e=>{ const b=e.target.closest(".faq button"); if(b){ const f=b.parentElement, open=f.classList.toggle("open"); b.setAttribute("aria-expanded",open); b.lastElementChild.textContent=open?"−":"+"; } });

/* ---------- modal / lightbox ---------- */
function openModal(html){ let m=$("#modal"); if(!m){ m=document.createElement("div"); m.id="modal"; m.className="modal"; document.body.appendChild(m);} 
  m.innerHTML=`<div class="modal-box" role="dialog" aria-modal="true"><button class="close-x" data-close-modal aria-label="Close">✕</button>${html}</div>`;
  m.classList.add("open"); m.querySelector("[data-close-modal]").focus(); }
function closeModal(){ $("#modal")?.classList.remove("open"); }
document.addEventListener("click",e=>{ if(e.target.closest("[data-close-modal]")||e.target.id==="modal") closeModal();
  const q=e.target.closest("[data-quick]"); if(q){ const p=D.products.find(x=>x.id===q.dataset.quick); if(p) openModal(`
    <img class="hero-img" src="${p.img}" alt="${esc(p.name)}"><div style="margin-top:20px"><span class="tag">${p.cat}</span>
    <h2>${esc(p.name)}</h2><p class="lead">${esc(p.desc)}</p>
    <div class="sum-row"><span>Finish</span><strong>${esc(p.finish)}</strong></div>
    <div class="sum-row"><span>Dimensions</span><strong>${esc(p.dims)}</strong></div>
    <div class="sum-row"><span>Delivery</span><strong>Standard free over $1,500</strong></div>
    <div class="row" style="margin-top:20px"><span class="price">${money0(p.price)}</span>
    <span><button class="btn ghost" data-fav="products:${p.id}" aria-pressed="${isFav("products",p.id)}">♡ Favourite</button>
    <button class="btn clay" data-add="${p.id}">Add to cart</button></span></div></div>`); syncFavButtons(); }
});
document.addEventListener("keydown",e=>{ if(e.key==="Escape"){ closeModal(); closePanels(); } });
function lightbox(src,alt){ openModal(`<div class="lightbox"><img src="${src}" alt="${esc(alt)}"></div>`); }

/* ---------- page inits ---------- */
const page = document.body.dataset.page;
const params = new URLSearchParams(location.search);

if(page==="home"){
  $("#homeProjects").innerHTML = D.projects.slice(0,3).map(projectCard).join("");
  $("#homeShop").innerHTML = D.products.slice(0,4).map(productCard).join("");
  $("#homeJournal").innerHTML = D.articles.slice(0,3).map(articleCard).join("");
}
if(page==="projects"){
  const render=()=>{
    const q=($("#pSearch").value||"").toLowerCase(), type=$("#pType").value, room=$("#pRoom").value, style=$("#pStyle").value;
    const list=D.projects.filter(p=>(!q||(p.title+p.summary+p.type+p.room+p.style).toLowerCase().includes(q))&&(!type||p.type===type)&&(!room||p.room===room)&&(!style||p.style===style));
    $("#projectGrid").innerHTML=list.length?list.map(projectCard).join(""):`<div class="empty" style="grid-column:1/-1"><h3>No projects match</h3><p class="muted">Try clearing a filter.</p></div>`;
    $("#pCount").textContent=`Showing ${list.length} of ${D.projects.length} projects`; reveal(); syncFavButtons();
  };
  ["pSearch","pType","pRoom","pStyle"].forEach(id=>$("#"+id).addEventListener("input",render)); render();
}
if(page==="project"){
  const i=Math.max(0,D.projects.findIndex(p=>p.slug===params.get("slug"))), p=D.projects[i];
  document.title=p.title+" — Atelier Noor Interiors";
  $("#projectDetail").innerHTML=`
    <p class="eyebrow">${p.type} · ${p.style}</p><h1>${esc(p.title)}</h1><p class="lead">${esc(p.summary)}</p>
    <div class="row" style="margin:18px 0"><span class="muted">${esc(p.location)} · ${esc(p.room)} · ${p.year}</span>
    <button class="btn ghost sm" data-fav="projects:${p.slug}" aria-pressed="${isFav("projects",p.slug)}">♡ Save to favourites</button></div>
    <img id="galleryMain" src="${p.gallery[0]}" alt="${esc(p.title)} main view" style="width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:var(--radius);cursor:zoom-in" tabindex="0" role="button" aria-label="Open image in lightbox">
    <div class="thumbs">${p.gallery.map((g,gi)=>`<button data-thumb="${g}" aria-pressed="${gi===0}" aria-label="View image ${gi+1}"><img src="${g}" alt=""></button>`).join("")}</div>
    <div class="split" style="margin-top:56px;align-items:start"><div><h2>Scope of work</h2><ul class="checks">${p.scope.map(s=>`<li>${esc(s)}</li>`).join("")}</ul></div>
    <div><h2>Palette</h2><p>${p.palette.map(c=>`<span class="tag">${esc(c)}</span>`).join("")}</p>
    <p class="muted">Concept case study created for the Novelle Media portfolio. Scope, palette and imagery show the design direction a client project would follow.</p>
    <a class="btn clay" href="consultation.html">Start a project like this</a></div></div>
    <div class="row" style="margin-top:64px;border-top:1px solid var(--line);padding-top:28px">
      <a class="btn ghost" href="project.html?slug=${D.projects[(i-1+D.projects.length)%D.projects.length].slug}">← Previous project</a>
      <a class="btn ghost" href="project.html?slug=${D.projects[(i+1)%D.projects.length].slug}">Next project →</a></div>`;
  const main=$("#galleryMain");
  $$("[data-thumb]").forEach(b=>b.addEventListener("click",()=>{ main.src=b.dataset.thumb; $$("[data-thumb]").forEach(x=>x.setAttribute("aria-pressed",x===b)); }));
  main.addEventListener("click",()=>lightbox(main.src,p.title));
  main.addEventListener("keydown",e=>{ if(e.key==="Enter") lightbox(main.src,p.title); });
  syncFavButtons();
}
if(page==="services"){
  const calc=()=>{
    const room=Number($("#estRoom").value), size=Math.max(40,Number($("#estSize").value)||0), finish=Number($("#estFinish").value);
    const extras=$$(".est-extra:checked").reduce((a,c)=>a+Number(c.value),0);
    const base=size*room*finish+extras, lo=base*0.9, hi=base*1.15;
    $("#estOut").innerHTML=`<div class="sum-row"><span>Estimated project range</span><strong>${money0(lo)} – ${money0(hi)}</strong></div>
      <div class="sum-row"><span>Design fee guidance (12%)</span><strong>${money0(base*0.12)}</strong></div>
      <p class="hint">Indicative concept estimate for furniture, finishes and styling. Construction, bespoke joinery and taxes vary by site and are confirmed after consultation.</p>`;
  };
  ["estRoom","estSize","estFinish"].forEach(id=>$("#"+id).addEventListener("input",calc));
  $$(".est-extra").forEach(c=>c.addEventListener("change",calc)); calc();
}
if(page==="process"){ $("#faqBox").innerHTML=faqHTML(); }
if(page==="shop"){
  const render=()=>{
    const q=($("#sSearch").value||"").toLowerCase(), cat=$("#sCat").value, sort=$("#sSort").value;
    let list=D.products.filter(p=>(!q||(p.name+p.desc+p.cat).toLowerCase().includes(q))&&(!cat||p.cat===cat));
    if(sort==="low") list=[...list].sort((a,b)=>a.price-b.price);
    if(sort==="high") list=[...list].sort((a,b)=>b.price-a.price);
    if(sort==="name") list=[...list].sort((a,b)=>a.name.localeCompare(b.name));
    $("#shopGrid").innerHTML=list.length?list.map(productCard).join(""):`<div class="empty" style="grid-column:1/-1"><h3>Nothing matches that search</h3><p class="muted">Try another category or term.</p></div>`;
    $("#sCount").textContent=`Showing ${list.length} of ${D.products.length} pieces`; reveal(); syncFavButtons();
  };
  ["sSearch","sCat","sSort"].forEach(id=>$("#"+id).addEventListener("input",render)); render();
}
let promoApplied=false;
function checkoutTotals(){
  const sub=cartSubtotal(), discount=promoApplied?sub*0.10:0;
  const deliveryEl=$('input[name="delivery"]:checked'), method=deliveryEl?deliveryEl.value:"standard";
  const shipping = sub===0?0 : method==="express"?299 : method==="whiteglove"?499 : (sub-discount>=1500?0:149);
  const tax=(sub-discount)*0.08, total=sub-discount+shipping+tax;
  return {sub,discount,shipping,tax,total,method};
}
function renderCheckout(){
  const box=$("#checkoutItems"); if(!box) return; const c=cart(), ids=Object.keys(c);
  if(!ids.length){ box.innerHTML=`<div class="empty"><h3>Your cart is empty</h3><p class="muted">Add a piece from the shop to see checkout work.</p><a class="btn clay" href="shop.html">Browse the shop</a></div>`; }
  else box.innerHTML=ids.map(id=>{ const p=D.products.find(x=>x.id===id); return `<div class="cart-item"><img src="${p.img}" alt="${esc(p.name)}">
    <div><strong>${esc(p.name)}</strong><div class="muted small">${money0(p.price)} each</div>
    <div class="row" style="margin-top:8px"><span class="qty"><button type="button" data-qty="${id}|-1" aria-label="Decrease">−</button><span>${c[id]}</span><button type="button" data-qty="${id}|1" aria-label="Increase">+</button></span>
    <strong>${money(p.price*c[id])}</strong></div></div></div>`; }).join("");
  const t=checkoutTotals();
  $("#checkoutSummary").innerHTML=`
    <div class="sum-row"><span>Subtotal</span><strong>${money(t.sub)}</strong></div>
    ${t.discount?`<div class="sum-row"><span>Promo NOOR10 (−10%)</span><strong>−${money(t.discount)}</strong></div>`:""}
    <div class="sum-row"><span>Delivery (${t.method})</span><strong>${t.shipping?money(t.shipping):"Free"}</strong></div>
    <div class="sum-row"><span>Tax (8%)</span><strong>${money(t.tax)}</strong></div>
    <div class="sum-row total"><span>Total</span><span>${money(t.total)}</span></div>`;
  const btn=$("#placeOrder"); if(btn) btn.disabled=!ids.length;
}
if(page==="checkout"){
  $$('input[name="delivery"]').forEach(r=>r.addEventListener("change",renderCheckout));
  $("#applyPromo").addEventListener("click",()=>{
    const code=$("#promo").value.trim().toUpperCase();
    if(code==="NOOR10"){ promoApplied=true; $("#promoMsg").textContent="NOOR10 applied — 10% off your subtotal."; $("#promoMsg").className="hint"; }
    else { promoApplied=false; $("#promoMsg").textContent="That code is not valid. Try NOOR10 for this concept demo."; $("#promoMsg").className="error"; }
    renderCheckout();
  });
  $("#checkoutForm").addEventListener("submit",e=>{
    e.preventDefault(); const f=e.target;
    if(!Object.keys(cart()).length){ toast("Your cart is empty"); return; }
    if(!f.checkValidity()){ f.reportValidity(); return; }
    const t=checkoutTotals(), order={ ref:ref("AN"), date:new Date().toISOString(), items:{...cart()}, total:t.total, method:t.method,
      name:$("#coName").value.trim(), email:$("#coEmail").value.trim(), city:$("#coCity").value.trim() };
    const orders=store.get("orders",[]); orders.unshift(order); store.set("orders",orders);
    store.set("cart",{}); promoApplied=false; renderCart(); syncCartBadge();
    $("#checkoutWrap").innerHTML=`<div class="success"><p class="eyebrow">Order confirmed</p><h2>Thank you, ${esc(order.name.split(" ")[0])}.</h2>
      <p>Your demo order reference is <strong>${order.ref}</strong> · Total <strong>${money(order.total)}</strong> · Delivery to ${esc(order.city)} (${esc(order.method)}).</p>
      <p class="muted">No payment was taken — this is a portfolio concept checkout. Your order is saved in the client dashboard on this device.</p>
      <div class="row"><a class="btn clay" href="dashboard.html">View dashboard</a><a class="btn ghost" href="shop.html">Continue shopping</a></div></div>`;
    window.scrollTo({top:0,behavior:"smooth"});
  });
  renderCheckout();
}
if(page==="journal"){
  const render=()=>{
    const q=($("#jSearch").value||"").toLowerCase(), cat=$("#jCat").value;
    const list=D.articles.filter(a=>(!q||(a.title+a.excerpt+a.cat).toLowerCase().includes(q))&&(!cat||a.cat===cat));
    $("#journalGrid").innerHTML=list.length?list.map(articleCard).join(""):`<div class="empty" style="grid-column:1/-1"><h3>No articles match</h3></div>`;
    $("#jCount").textContent=`Showing ${list.length} of ${D.articles.length} articles`; reveal();
  };
  ["jSearch","jCat"].forEach(id=>$("#"+id).addEventListener("input",render)); render();
}
if(page==="article"){
  const a=D.articles.find(x=>x.slug===params.get("slug"))||D.articles[0];
  document.title=a.title+" — Atelier Noor Journal";
  $("#articleDetail").innerHTML=`<p class="eyebrow">${a.cat} · ${a.mins} min read</p><h1>${esc(a.title)}</h1>
    <p class="lead">${esc(a.excerpt)}</p><img src="${a.img}" alt="${esc(a.title)}" style="width:100%;aspect-ratio:16/8;object-fit:cover;border-radius:var(--radius);margin:30px 0">
    <div class="article-body">${a.body.map(p=>`<p>${esc(p)}</p>`).join("")}</div>`;
  $("#related").innerHTML=D.articles.filter(x=>x.slug!==a.slug).slice(0,3).map(articleCard).join("");
}
if(page==="consultation"){
  let step=1; const total=5, chosen={};
  const dateInput=$("#cDate"); const tmr=new Date(Date.now()+864e5); dateInput.min=tmr.toISOString().slice(0,10);
  const slotsBox=$("#cSlots");
  function renderSlots(){
    const seed=(dateInput.value||"").split("").reduce((a,c)=>a+c.charCodeAt(0),0);
    const times=["09:00","10:30","12:00","14:00","15:30","17:00"];
    slotsBox.innerHTML=times.map((t,i)=>{ const off=((seed+i*3)%5===0); return `<button type="button" class="slot" data-slot="${t}" aria-pressed="${chosen.time===t}" ${off?"disabled":""}>${t}${off?" · booked":""}</button>`; }).join("");
    $$("[data-slot]",slotsBox).forEach(b=>b.addEventListener("click",()=>{ chosen.time=b.dataset.slot; renderSlots(); syncSummary(); }));
  }
  dateInput.addEventListener("change",()=>{ chosen.time=""; renderSlots(); syncSummary(); }); renderSlots();
  function collect(){
    chosen.type=$('input[name="ctype"]:checked')?.value||"";
    chosen.rooms=$("#cRooms").value; chosen.budget=$("#cBudget").value;
    chosen.date=dateInput.value; chosen.mode=$('input[name="cmode"]:checked')?.value||"";
    chosen.name=$("#cName").value.trim(); chosen.email=$("#cEmail").value.trim(); chosen.phone=$("#cPhone").value.trim(); chosen.notes=$("#cNotes").value.trim();
  }
  function syncSummary(){ collect();
    $("#cSummary").innerHTML=`
      <div class="sum-row"><span>Project</span><strong>${esc(chosen.type||"—")}</strong></div>
      <div class="sum-row"><span>Rooms</span><strong>${esc(chosen.rooms||"—")}</strong></div>
      <div class="sum-row"><span>Budget</span><strong>${esc(chosen.budget||"—")}</strong></div>
      <div class="sum-row"><span>When</span><strong>${chosen.date?esc(chosen.date):"—"} ${chosen.time?esc(chosen.time):""}</strong></div>
      <div class="sum-row"><span>Format</span><strong>${esc(chosen.mode||"—")}</strong></div>
      <p class="hint">Concept booking — saved only in this browser and shown in your dashboard.</p>`;
  }
  function show(){ $$(".wizard-step").forEach(s=>s.style.display=Number(s.dataset.step)===step?"block":"none");
    $$("#cProgress span").forEach((s,i)=>s.classList.toggle("on",i<step));
    $("#cStepLabel").textContent=`Step ${step} of ${total}`;
    $("#cBack").style.visibility=step===1?"hidden":"visible";
    $("#cNext").textContent=step===total?"Confirm consultation":"Continue";
    if(step===5){ collect(); $("#cReview").innerHTML=`
      <div class="sum-row"><span>Project type</span><strong>${esc(chosen.type)}</strong></div>
      <div class="sum-row"><span>Rooms</span><strong>${esc(chosen.rooms)}</strong></div>
      <div class="sum-row"><span>Budget range</span><strong>${esc(chosen.budget)}</strong></div>
      <div class="sum-row"><span>Date & time</span><strong>${esc(chosen.date)} · ${esc(chosen.time)}</strong></div>
      <div class="sum-row"><span>Format</span><strong>${esc(chosen.mode)}</strong></div>
      <div class="sum-row"><span>Name</span><strong>${esc(chosen.name)}</strong></div>
      <div class="sum-row"><span>Email</span><strong>${esc(chosen.email)}</strong></div>
      ${chosen.notes?`<p class="muted" style="margin-top:14px">${esc(chosen.notes)}</p>`:""}`; }
    syncSummary(); }
  function valid(){
    collect(); const err=$("#cError"); err.textContent="";
    if(step===1&&!chosen.type) err.textContent="Choose a project type to continue.";
    else if(step===2&&(!chosen.rooms||!chosen.budget)) err.textContent="Choose the rooms and a budget range.";
    else if(step===3&&(!chosen.date||!chosen.time||!chosen.mode)) err.textContent="Pick a date, an available time and a format.";
    else if(step===4&&(!chosen.name||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(chosen.email))) err.textContent="Add your name and a valid email address.";
    return !err.textContent;
  }
  $("#cNext").addEventListener("click",()=>{
    if(!valid()) return;
    if(step<total){ step++; show(); window.scrollTo({top:0,behavior:"smooth"}); return; }
    collect(); const booking={...chosen,ref:ref("AN-C"),created:new Date().toISOString()};
    store.set("consultation",booking);
    $("#consultWrap").innerHTML=`<div class="success"><p class="eyebrow">Consultation booked</p><h2>See you soon, ${esc(booking.name.split(" ")[0])}.</h2>
      <p>Reference <strong>${booking.ref}</strong> · ${esc(booking.type)} · ${esc(booking.date)} at ${esc(booking.time)} (${esc(booking.mode)}).</p>
      <p class="muted">Saved to your client dashboard on this device. A live studio version would email this confirmation and sync the studio calendar.</p>
      <div class="row"><a class="btn clay" href="dashboard.html">Open dashboard</a><a class="btn ghost" href="projects.html">Browse projects</a></div></div>`;
    window.scrollTo({top:0,behavior:"smooth"});
  });
  $("#cBack").addEventListener("click",()=>{ if(step>1){ step--; show(); } });
  document.addEventListener("input",e=>{ if(e.target.closest("#consultWrap")) syncSummary(); });
  show();
}
if(page==="contact"){
  $("#faqBox").innerHTML=faqHTML();
  $("#contactForm").addEventListener("submit",e=>{ e.preventDefault(); const f=e.target;
    if(!f.checkValidity()){ f.reportValidity(); return; }
    const list=store.get("enquiries",[]); list.unshift({ref:ref("AN-E"),name:$("#ctName").value.trim(),email:$("#ctEmail").value.trim(),subject:$("#ctSubject").value,message:$("#ctMessage").value.trim(),date:new Date().toISOString()});
    store.set("enquiries",list); f.reset();
    $("#contactMsg").innerHTML=`<div class="success"><strong>Enquiry sent.</strong> Reference ${list[0].ref}. In this concept it is saved to your dashboard on this device.</div>`;
    toast("Enquiry saved");
  });
}
if(page==="dashboard"){
  const render=()=>{
    const consult=store.get("consultation",null), orders=store.get("orders",[]), enq=store.get("enquiries",[]), f=favs();
    const stage=store.get("stage",0), stages=["Consultation","Concept","Design development","Procurement","Install & styling"];
    $("#dashStats").innerHTML=`
      <div class="step"><b class="num">${consult?1:0}</b><strong>Consultation</strong><p class="muted small">${consult?esc(consult.date)+" · "+esc(consult.time):"None booked yet"}</p></div>
      <div class="step"><b class="num">${orders.length}</b><strong>Shop orders</strong><p class="muted small">${orders.length?money(orders.reduce((a,o)=>a+o.total,0))+" total":"No orders yet"}</p></div>
      <div class="step"><b class="num">${f.projects.length+f.products.length}</b><strong>Favourites</strong><p class="muted small">${f.projects.length} projects · ${f.products.length} pieces</p></div>
      <div class="step"><b class="num">${enq.length}</b><strong>Enquiries</strong><p class="muted small">${enq.length?"Latest "+esc(enq[0].ref):"None sent yet"}</p></div>`;
    $("#dashTracker").innerHTML=stages.map((s,i)=>`<span class="${i<stage?"done":i===stage?"now":""}">${s}</span>`).join("");
    $("#dashConsult").innerHTML=consult?`
      <div class="sum-row"><span>Reference</span><strong>${esc(consult.ref)}</strong></div>
      <div class="sum-row"><span>Project</span><strong>${esc(consult.type)} · ${esc(consult.rooms)}</strong></div>
      <div class="sum-row"><span>Budget</span><strong>${esc(consult.budget)}</strong></div>
      <div class="sum-row"><span>When</span><strong>${esc(consult.date)} · ${esc(consult.time)} · ${esc(consult.mode)}</strong></div>
      <button class="btn ghost sm" id="cancelConsult" style="margin-top:16px">Cancel consultation</button>`
      :`<div class="empty"><h3>No consultation booked</h3><p class="muted">Book a design consultation and it will appear here.</p><a class="btn clay" href="consultation.html">Book consultation</a></div>`;
    const favProjects=D.projects.filter(p=>f.projects.includes(p.slug)), favProducts=D.products.filter(p=>f.products.includes(p.id));
    $("#dashFavs").innerHTML=(favProjects.length||favProducts.length)
      ? `<div class="grid g3">${favProjects.map(projectCard).join("")}${favProducts.map(productCard).join("")}</div>`
      : `<div class="empty"><h3>No favourites yet</h3><p class="muted">Tap the heart on any project or shop piece to save it here.</p><div class="row" style="justify-content:center"><a class="btn ghost" href="projects.html">Browse projects</a><a class="btn clay" href="shop.html">Browse shop</a></div></div>`;
    $("#dashOrders").innerHTML=orders.length?`<table><thead><tr><th>Reference</th><th>Items</th><th>Delivery</th><th>Total</th></tr></thead><tbody>
      ${orders.map(o=>`<tr><td><strong>${esc(o.ref)}</strong><br><span class="small muted">${new Date(o.date).toLocaleDateString()}</span></td>
      <td>${Object.entries(o.items).map(([id,q])=>{const p=D.products.find(x=>x.id===id);return esc(p?p.name:id)+" × "+q;}).join("<br>")}</td>
      <td>${esc(o.method)} · ${esc(o.city)}</td><td><strong>${money(o.total)}</strong></td></tr>`).join("")}</tbody></table>`
      :`<div class="empty"><h3>No orders yet</h3><p class="muted">Complete the demo checkout and your order will be listed here.</p><a class="btn clay" href="shop.html">Visit the shop</a></div>`;
    $("#dashEnq").innerHTML=enq.length?enq.map(e=>`<div class="sum-row"><span><strong>${esc(e.subject)}</strong><br><span class="small muted">${esc(e.message)}</span></span><strong>${esc(e.ref)}</strong></div>`).join("")
      :`<p class="muted">No enquiries sent from this device yet. <a href="contact.html">Contact the studio</a>.</p>`;
    $("#cancelConsult")?.addEventListener("click",()=>{ store.del("consultation"); toast("Consultation cancelled"); render(); });
    reveal(); syncFavButtons();
  };
  $("#stageNext").addEventListener("click",()=>{ const s=Math.min(4,store.get("stage",0)+1); store.set("stage",s); render(); });
  $("#stageReset").addEventListener("click",()=>{ store.set("stage",0); render(); });
  $("#clearData").addEventListener("click",()=>{ ["cart","favs","orders","enquiries","consultation","stage"].forEach(k=>store.del(k)); renderCart(); syncCartBadge(); render(); toast("Demo data cleared"); });
  render();
}

/* ---------- shared init ---------- */
renderCart(); syncCartBadge(); syncFavButtons(); reveal();
const yearEl=$("#year"); if(yearEl) yearEl.textContent=new Date().getFullYear();
})();
