const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const money=n=>"$"+n.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){localStorage.setItem(k,JSON.stringify(v))}};
const P=window.MC_PRODUCTS||[],COLS=window.MC_COLLECTIONS||[],ARTS=window.MC_ARTICLES||[];
const byId=id=>P.find(p=>p.id===id);
let cart=store.get("mc_cart",[]),favs=store.get("mc_favs",[]);
function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("show");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("show"),2800)}
function saveCart(){store.set("mc_cart",cart);renderCart();updateBadges()}
function updateBadges(){const n=cart.reduce((a,i)=>a+i.qty,0);$$(".cart-count").forEach(e=>e.textContent=n)}
function addToCart(id,opts={}){const p=byId(id);const key=id+"|"+(opts.metal||p.metal)+"|"+(opts.size||p.sizes[0]);
 const ex=cart.find(i=>i.key===key);const unit=opts.unit||p.price;
 if(ex)ex.qty+=opts.qty||1;else cart.push({key,id,name:p.name,img:p.img,metal:opts.metal||p.metal,size:opts.size||p.sizes[0],unit,qty:opts.qty||1});
 saveCart();toast(p.name+" added to your bag");openCart()}
function toggleFav(id,btn){favs=favs.includes(id)?favs.filter(f=>f!==id):[...favs,id];store.set("mc_favs",favs);
 if(btn){btn.classList.toggle("on",favs.includes(id));btn.textContent=favs.includes(id)?"♥":"♡"}toast(favs.includes(id)?"Saved to favourites":"Removed from favourites")}
function openCart(){$("#cartDrawer").classList.add("open");$("#veil2").classList.add("on")}
function closeCart(){$("#cartDrawer").classList.remove("open");$("#veil2").classList.remove("on")}
function cartTotals(promo){const sub=cart.reduce((a,i)=>a+i.unit*i.qty,0);const disc=promo?sub*.10:0;
 const ship=sub===0?0:(sub-disc>=500?0:35);const tax=(sub-disc)*.08;return{sub,disc,ship,tax,total:sub-disc+ship+tax}}
function renderCart(){const box=$("#cartItems");if(!box)return;
 box.innerHTML=cart.length?cart.map((i,x)=>`<div class="cart-item"><img src="${i.img}" alt="${i.name}"><div style="flex:1"><b style="font-family:var(--serif);font-size:1.15rem">${i.name}</b><div class="meta">${i.metal} · Size ${i.size}</div><div class="price">${money(i.unit)}</div><div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px"><span class="qty"><button data-dec="${x}" aria-label="Decrease">−</button><span>${i.qty}</span><button data-inc="${x}" aria-label="Increase">+</button></span><button data-del="${x}" class="meta">Remove</button></div></div></div>`).join("")
 :`<div class="empty" style="border:0"><p>Your bag is empty.</p><a class="btn dark" href="shop.html" style="margin-top:16px">Explore the shop</a></div>`;
 const t=cartTotals(false);$("#cartSub").textContent=money(t.sub);
 $$("[data-inc]",box).forEach(b=>b.onclick=()=>{cart[+b.dataset.inc].qty++;saveCart()});
 $$("[data-dec]",box).forEach(b=>b.onclick=()=>{const i=cart[+b.dataset.dec];i.qty--;if(i.qty<1)cart.splice(+b.dataset.dec,1);saveCart()});
 $$("[data-del]",box).forEach(b=>b.onclick=()=>{cart.splice(+b.dataset.del,1);saveCart()});}
function cardHTML(p,i=0){return `<article class="card reveal" style="transition-delay:${(i%4)*90}ms"><div class="ph"><a href="product.html?slug=${p.id}"><img src="${p.img}" alt="${p.name}" loading="lazy"></a><button class="fav ${favs.includes(p.id)?"on":""}" data-fav="${p.id}" aria-label="Save ${p.name} to favourites">${favs.includes(p.id)?"♥":"♡"}</button></div><div class="bd"><div class="meta">${p.cat} · ${p.metal}</div><h3>${p.name}</h3><div class="price">${money(p.price)}</div><div class="actions"><button class="btn dark" data-quick="${p.id}">Quick view</button><button class="btn solid shine" data-add="${p.id}">Add to bag</button></div></div></article>`}
function bindCards(c=document){$$("[data-add]",c).forEach(b=>b.onclick=()=>addToCart(b.dataset.add));
 $$("[data-fav]",c).forEach(b=>b.onclick=()=>toggleFav(b.dataset.fav,b));
 $$("[data-quick]",c).forEach(b=>b.onclick=()=>quickView(b.dataset.quick));observeReveals()}
function quickView(id){const p=byId(id);$("#qvBox").innerHTML=`<button class="x" data-close aria-label="Close">×</button><div class="split" style="gap:34px"><div class="main-img"><img src="${p.img}" alt="${p.name}"></div><div><div class="meta">${p.cat} · ${p.stone} · ${p.carat}</div><h2 style="font-size:2.4rem;margin:10px 0">${p.name}</h2><p style="color:var(--muted)">${p.desc}</p><div class="price" style="font-size:1.5rem;margin:18px 0">${money(p.price)}</div><p class="meta">${p.metal}</p><div style="display:flex;gap:10px;margin-top:24px;flex-wrap:wrap"><button class="btn solid shine" id="qvAdd">Add to bag</button><a class="btn dark" href="product.html?slug=${p.id}">Full details</a></div></div></div>`;
 $("#qvModal").classList.add("open");$("#qvAdd").onclick=()=>{$("#qvModal").classList.remove("open");addToCart(id)};
 $$("[data-close]",$("#qvBox")).forEach(b=>b.onclick=()=>$("#qvModal").classList.remove("open"))}
let io;
function observeReveals(){if(!io)io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
 $$(".reveal:not(.in)").forEach(el=>io.observe(el))}
/* chrome */
document.addEventListener("DOMContentLoaded",()=>{
 document.body.classList.add("page-enter");
 const header=$("header");const onScroll=()=>header.classList.toggle("solid",scrollY>40);addEventListener("scroll",onScroll,{passive:true});onScroll();
 const page=location.pathname.split("/").pop()||"index.html";
 $$(".nav nav a").forEach(a=>{if(a.getAttribute("href")===page)a.classList.add("active")});
 $("#burger")?.addEventListener("click",()=>$("#drawer").classList.add("open"));
 $("#drawerClose")?.addEventListener("click",()=>$("#drawer").classList.remove("open"));
 $$("[data-open-cart]").forEach(b=>b.onclick=openCart);$("#cartClose").onclick=closeCart;$("#veil2").onclick=closeCart;
 addEventListener("keydown",e=>{if(e.key==="Escape"){closeCart();$$(".modal.open").forEach(m=>m.classList.remove("open"));$("#drawer").classList.remove("open")}});
 $$(".modal").forEach(m=>m.addEventListener("click",e=>{if(e.target.classList.contains("veil"))m.classList.remove("open")}));
 /* page transition */
 $$('a[href$=".html"],a[href*=".html?"]').forEach(a=>a.addEventListener("click",e=>{if(e.metaKey||e.ctrlKey)return;
   const href=a.getAttribute("href");if(href.startsWith("http"))return;e.preventDefault();document.body.classList.add("page-leave");setTimeout(()=>location.href=href,260)}));
 /* parallax */
 const px=$$("[data-parallax]");if(px.length&&!matchMedia("(prefers-reduced-motion: reduce)").matches){
  addEventListener("scroll",()=>px.forEach(el=>{const r=el.parentElement.getBoundingClientRect();el.style.transform=`translateY(${r.top*-.12}px)`}),{passive:true})}
 /* magnetic */
 if(matchMedia("(pointer:fine)").matches)$$(".magnetic").forEach(el=>{el.addEventListener("mousemove",e=>{const r=el.getBoundingClientRect();
   el.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.28}px)`});
  el.addEventListener("mouseleave",()=>el.style.transform="")});
 /* cursor glow + sparkles */
 if(matchMedia("(pointer:fine)").matches&&!matchMedia("(prefers-reduced-motion: reduce)").matches){
  const glow=$("#cursorGlow");addEventListener("mousemove",e=>{glow.style.left=e.clientX+"px";glow.style.top=e.clientY+"px"});
  const cv=$("#sparkles"),ctx=cv.getContext("2d");let W,H,parts=[];
  const size=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight};size();addEventListener("resize",size);
  for(let i=0;i<55;i++)parts.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*1.8+.4,s:Math.random()*.35+.08,p:Math.random()*6.28});
  (function tick(t){ctx.clearRect(0,0,W,H);parts.forEach(p=>{p.y-=p.s;p.x+=Math.sin(t/1600+p.p)*.25;if(p.y<-6){p.y=H+6;p.x=Math.random()*W}
    const a=.25+.55*Math.abs(Math.sin(t/700+p.p));ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,6.28);ctx.fillStyle=`rgba(201,164,92,${a})`;ctx.fill()});
   requestAnimationFrame(tick)})(0)}
 /* accordion */
 $$(".acc>button").forEach(b=>b.onclick=()=>{const panel=b.nextElementSibling,open=panel.style.maxHeight&&panel.style.maxHeight!=="0px";
  $$(".acc .panel").forEach(p=>p.style.maxHeight="0px");panel.style.maxHeight=open?"0px":panel.scrollHeight+"px";
  b.setAttribute("aria-expanded",String(!open))});
 /* tabs */
 $$("[data-tabs]").forEach(group=>{const btns=$$("[data-tab]",group);
  btns.forEach(b=>b.onclick=()=>{btns.forEach(x=>x.classList.remove("on"));b.classList.add("on");
   $$(".tab-panel",group.parentElement).forEach(p=>p.classList.toggle("on",p.id===b.dataset.tab))})});
 renderCart();updateBadges();observeReveals();bindCards();
 initHome();initShop();initProduct();initCollections();initBespoke();initJournal();initArticle();initCheckout();initContact();initDashboard();
});
function initHome(){const feat=$("#featured");if(feat){feat.innerHTML=P.slice(0,4).map(cardHTML).join("");bindCards(feat)}
 const cols=$("#homeCols");if(cols)cols.innerHTML=COLS.slice(0,3).map((c,i)=>`<article class="card reveal" style="transition-delay:${i*110}ms"><div class="ph"><a href="collections.html"><img src="${c.img}" alt="${c.name}" loading="lazy"></a></div><div class="bd"><div class="meta">${c.tag}</div><h3>${c.name}</h3><p style="color:var(--muted)">${c.desc}</p></div></article>`).join("");
 const track=$("#carTrack");if(track){let idx=0;const slides=$$(".car-slide",track),dots=$("#carDots");
  dots.innerHTML=slides.map((_,i)=>`<i class="${i===0?"on":""}"></i>`).join("");
  const go=n=>{idx=(n+slides.length)%slides.length;track.style.transform=`translateX(-${idx*100}%)`;$$("i",dots).forEach((d,i)=>d.classList.toggle("on",i===idx))};
  $("#carPrev").onclick=()=>go(idx-1);$("#carNext").onclick=()=>go(idx+1);
  if(!matchMedia("(prefers-reduced-motion: reduce)").matches)setInterval(()=>go(idx+1),5200)}}
function initShop(){const grid=$("#shopGrid");if(!grid)return;
 const params=new URLSearchParams(location.search);if(params.get("cat"))$("#fCat").value=params.get("cat");
 function render(){const q=$("#fSearch").value.toLowerCase(),cat=$("#fCat").value,metal=$("#fMetal").value,stone=$("#fStone").value,sort=$("#fSort").value;
  let list=P.filter(p=>(!q||(p.name+p.cat+p.metal+p.stone).toLowerCase().includes(q))&&(!cat||p.cat===cat)&&(!metal||p.metal===metal)&&(!stone||p.stone===stone));
  if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);if(sort==="name")list.sort((a,b)=>a.name.localeCompare(b.name));
  $("#shopCount").textContent=list.length+" piece"+(list.length===1?"":"s");
  grid.innerHTML=list.length?list.map(cardHTML).join(""):`<div class="empty" style="grid-column:1/-1">No pieces match those filters.<br><button class="btn dark" id="clearF" style="margin-top:16px">Clear filters</button></div>`;
  bindCards(grid);const cf=$("#clearF");if(cf)cf.onclick=()=>{$("#fSearch").value="";$("#fCat").value="";$("#fMetal").value="";$("#fStone").value="";render()}}
 ["fSearch","fCat","fMetal","fStone","fSort"].forEach(id=>$("#"+id).addEventListener("input",render));render();
 /* ring guide */
 const range=$("#ringRange");if(range){const sizes=["H","I","J","K","L","M","N","O","P","Q"];const mm=[14.9,15.3,15.7,16.1,16.5,16.9,17.3,17.7,18.1,18.5];
  const upd=()=>{const i=+range.value;$("#ringSizeLabel").textContent="Size "+sizes[i];$("#ringMm").textContent=mm[i].toFixed(1)+" mm inner diameter";
   const px=70+i*9;const c=$("#ringCircle");c.style.width=px+"px";c.style.height=px+"px"};
  range.addEventListener("input",upd);upd()}
 $("#openRingGuide")?.addEventListener("click",()=>$("#ringModal").classList.add("open"));
 $$("[data-close-ring]").forEach(b=>b.onclick=()=>$("#ringModal").classList.remove("open"))}
function initProduct(){const box=$("#productBox");if(!box)return;
 const slug=new URLSearchParams(location.search).get("slug");const p=byId(slug)||P[0];
 document.title=p.name+" — Maison Céleste";
 const metals=[["18k Yellow Gold",0],["18k White Gold",120],["18k Rose Gold",60],["Platinum",480]];
 let metal=p.metal,size=p.sizes[Math.min(3,p.sizes.length-1)],qty=1;
 const unit=()=>p.price+(metals.find(m=>m[0]===metal)?.[1]||0)-(metals.find(m=>m[0]===p.metal)?.[1]||0);
 box.innerHTML=`<div><div class="main-img"><img id="pMain" src="${p.gallery[0]}" alt="${p.name}"></div>
  <div class="thumbs">${p.gallery.map((g,i)=>`<img src="${g}" alt="${p.name} view ${i+1}" class="${i===0?"on":""}" data-thumb="${g}">`).join("")}</div></div>
 <div><div class="meta">${p.cat} · ${p.stone} · ${p.carat}</div><h1 style="font-size:clamp(2.4rem,5vw,3.8rem);margin:12px 0">${p.name}</h1>
 <p style="color:var(--muted);font-size:1.08rem">${p.desc}</p>
 <div class="price" id="pPrice" style="font-size:1.9rem;margin:22px 0"></div>
 <label>Metal</label><div class="size-row" id="metalRow">${metals.map(m=>`<button data-metal="${m[0]}" class="${m[0]===metal?"on":""}">${m[0]}</button>`).join("")}</div>
 <label>Size ${p.cat==="Rings"?'<button type="button" id="pRingGuide" style="text-decoration:underline;letter-spacing:0;text-transform:none">(ring size guide)</button>':""}</label>
 <div class="size-row" id="sizeRow">${p.sizes.map(s=>`<button data-size="${s}" class="${s===size?"on":""}">${s}</button>`).join("")}</div>
 <label>Quantity</label><span class="qty"><button id="qDec" aria-label="Decrease quantity">−</button><span id="qVal">1</span><button id="qInc" aria-label="Increase quantity">+</button></span>
 <div style="display:flex;gap:12px;margin-top:32px;flex-wrap:wrap"><button class="btn solid shine magnetic" id="pAdd">Add to bag</button>
 <button class="btn dark" id="pFav">${favs.includes(p.id)?"♥ Saved":"♡ Save to favourites"}</button></div>
 <div style="margin-top:38px">
  <div class="acc"><button aria-expanded="false">Details & materials <span>+</span></button><div class="panel"><p>Hand-finished in our atelier. ${p.stone!=="None"?p.stone+" · "+p.carat+".":""} Recycled precious metals, conflict-free stones, presented in the signature Céleste coffret with certificate.</p></div></div>
  <div class="acc"><button aria-expanded="false">Delivery & returns <span>+</span></button><div class="panel"><p>Insured complimentary delivery on orders over $500. 30-day returns on unworn pieces; bespoke and engraved pieces are final sale.</p></div></div>
  <div class="acc"><button aria-expanded="false">Lifetime care <span>+</span></button><div class="panel"><p>Complimentary annual inspection, cleaning and claw check for the life of the piece.</p></div></div>
 </div></div>`;
 const upd=()=>{$("#pPrice").textContent=money(unit()*qty)};upd();
 $$("[data-thumb]",box).forEach(t=>t.onclick=()=>{$("#pMain").src=t.dataset.thumb;$$("[data-thumb]",box).forEach(x=>x.classList.remove("on"));t.classList.add("on")});
 $$("[data-metal]",box).forEach(b=>b.onclick=()=>{metal=b.dataset.metal;$$("[data-metal]",box).forEach(x=>x.classList.toggle("on",x===b));upd()});
 $$("[data-size]",box).forEach(b=>b.onclick=()=>{size=b.dataset.size;$$("[data-size]",box).forEach(x=>x.classList.toggle("on",x===b))});
 $("#qInc").onclick=()=>{qty=Math.min(9,qty+1);$("#qVal").textContent=qty;upd()};
 $("#qDec").onclick=()=>{qty=Math.max(1,qty-1);$("#qVal").textContent=qty;upd()};
 $("#pAdd").onclick=()=>addToCart(p.id,{metal,size,qty,unit:unit()});
 $("#pFav").onclick=e=>{toggleFav(p.id);e.target.textContent=favs.includes(p.id)?"♥ Saved":"♡ Save to favourites"};
 const rg=$("#pRingGuide");if(rg)rg.onclick=()=>$("#ringModal")?.classList.add("open");
 $$(".acc>button",box).forEach(b=>b.onclick=()=>{const panel=b.nextElementSibling,open=panel.style.maxHeight&&panel.style.maxHeight!=="0px";
  $$(".acc .panel",box).forEach(x=>x.style.maxHeight="0px");panel.style.maxHeight=open?"0px":panel.scrollHeight+"px"});
 const rel=$("#related");if(rel){rel.innerHTML=P.filter(x=>x.cat===p.cat&&x.id!==p.id).concat(P.filter(x=>x.cat!==p.cat)).slice(0,4).map(cardHTML).join("");bindCards(rel)}}
function initCollections(){const g=$("#colGrid");if(!g)return;
 g.innerHTML=COLS.map((c,i)=>`<article class="card reveal" style="transition-delay:${i*100}ms"><div class="ph"><img src="${c.img}" alt="${c.name}" loading="lazy"></div><div class="bd"><div class="meta">${c.tag}</div><h3>${c.name}</h3><p style="color:var(--muted)">${c.desc}</p><div class="actions"><a class="btn dark" href="shop.html?cat=${encodeURIComponent(c.filter)}">Shop ${c.filter}</a></div></div></article>`).join("");observeReveals()}
const BESPOKE={metal:{"18k Yellow Gold":1450,"18k White Gold":1580,"18k Rose Gold":1490,"Platinum":2100},
 stone:{"Diamond 0.50ct":1800,"Diamond 1.00ct":4200,"Diamond 1.50ct":7800,"Sapphire 1.50ct":1650,"Emerald 1.00ct":1950,"Pearl":420},
 setting:{"Classic Solitaire":650,"Halo":980,"Pavé Band":1150,"Three-Stone":890,"Bezel":720}};
function bespokeTotal(s){return BESPOKE.metal[s.metal]+BESPOKE.stone[s.stone]+BESPOKE.setting[s.setting]+(s.engraving?95:0)}
function initBespoke(){const form=$("#bespokeForm");if(!form)return;
 const state={metal:"18k Yellow Gold",stone:"Diamond 1.00ct",setting:"Classic Solitaire",engraving:""};
 function group(id,key,dict){const el=$("#"+id);el.innerHTML=Object.entries(dict).map(([k,v])=>`<button type="button" class="opt ${state[key]===k?"on":""}" data-v="${k}"><b>${k}</b><span class="meta">from ${money(v)}</span></button>`).join("");
  $$(".opt",el).forEach(b=>b.onclick=()=>{state[key]=b.dataset.v;$$(".opt",el).forEach(x=>x.classList.toggle("on",x===b));upd()})}
 group("bMetal","metal",BESPOKE.metal);group("bStone","stone",BESPOKE.stone);group("bSetting","setting",BESPOKE.setting);
 const eng=$("#bEngraving");eng.addEventListener("input",()=>{state.engraving=eng.value.trim();$("#engPreview").textContent=state.engraving?`“${state.engraving}”`:"Your engraving preview";upd()});
 function upd(){const t=bespokeTotal(state);$("#bSummary").innerHTML=
  `<div class="row"><span>Metal</span><span>${state.metal}</span></div><div class="row"><span>Stone</span><span>${state.stone}</span></div><div class="row"><span>Setting</span><span>${state.setting}</span></div><div class="row"><span>Engraving</span><span>${state.engraving?money(95):"—"}</span></div><div class="row total"><span>Estimate</span><span>${money(t)}</span></div><p style="color:#cfc4ae;font-size:.88rem;margin-top:12px">Indicative estimate. Final quotation follows your consultation and stone selection.</p>`}
 upd();
 form.addEventListener("submit",e=>{e.preventDefault();const name=$("#bName").value.trim(),email=$("#bEmail").value.trim();
  if(name.length<2||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){toast("Please add your name and a valid email");return}
  const ref="MC-B"+Math.random().toString(36).slice(2,8).toUpperCase();
  const list=store.get("mc_bespoke",[]);list.push({ref,name,email,...state,estimate:bespokeTotal(state),date:new Date().toISOString()});store.set("mc_bespoke",list);
  form.innerHTML=`<div class="empty"><h2 style="font-size:2.2rem">Merci, ${name.split(" ")[0]}.</h2><p>Your bespoke enquiry <b>${ref}</b> is saved. Our atelier would reply within one business day to arrange your consultation.</p><a class="btn dark" href="dashboard.html" style="margin-top:18px">View in dashboard</a></div>`;toast("Bespoke enquiry saved")})}
function initJournal(){const g=$("#journalGrid");if(!g)return;
 function render(){const q=$("#jSearch").value.toLowerCase(),cat=$("#jCat").value;
  const list=ARTS.filter(a=>(!q||(a.title+a.cat).toLowerCase().includes(q))&&(!cat||a.cat===cat));
  g.innerHTML=list.length?list.map((a,i)=>`<article class="card reveal" style="transition-delay:${i*80}ms"><div class="ph"><a href="article.html?slug=${a.slug}"><img src="${a.img}" alt="${a.title}" loading="lazy"></a></div><div class="bd"><div class="meta">${a.cat} · ${a.mins} min read</div><h3>${a.title}</h3><div class="actions"><a class="btn dark" href="article.html?slug=${a.slug}">Read article</a></div></div></article>`).join("")
  :`<div class="empty" style="grid-column:1/-1">No articles match your search.</div>`;observeReveals()}
 $("#jSearch").addEventListener("input",render);$("#jCat").addEventListener("input",render);render()}
function initArticle(){const box=$("#articleBox");if(!box)return;
 const slug=new URLSearchParams(location.search).get("slug");const a=ARTS.find(x=>x.slug===slug)||ARTS[0];
 document.title=a.title+" — Maison Céleste Journal";
 box.innerHTML=`<div class="meta" style="text-align:center">${a.cat} · ${a.mins} min read</div><h1 style="text-align:center;font-size:clamp(2.4rem,6vw,4.4rem);margin:18px 0 34px">${a.title}</h1><img src="${a.img}" alt="${a.title}" style="width:100%;height:520px;object-fit:cover;margin-bottom:44px"><div class="article-body">${a.body.map(p=>`<p>${p}</p>`).join("")}<div style="text-align:center;margin-top:44px"><button class="btn dark" id="copyLink">Copy article link</button> <a class="btn solid shine" href="shop.html">Shop the collection</a></div></div>`;
 $("#copyLink").onclick=async()=>{try{await navigator.clipboard.writeText(location.href);toast("Link copied")}catch{toast("Copy this page URL to share")}};
 const rel=$("#relatedArticles");rel.innerHTML=ARTS.filter(x=>x.slug!==a.slug).slice(0,3).map(x=>`<article class="card reveal"><div class="ph"><a href="article.html?slug=${x.slug}"><img src="${x.img}" alt="${x.title}" loading="lazy"></a></div><div class="bd"><div class="meta">${x.cat}</div><h3>${x.title}</h3></div></article>`).join("");observeReveals()}
function initCheckout(){const box=$("#checkoutBox");if(!box)return;let promo=false;
 function render(){if(!cart.length){box.innerHTML=`<div class="empty"><h2 style="font-size:2.2rem">Your bag is empty</h2><p>Add a piece before checkout.</p><a class="btn dark" href="shop.html" style="margin-top:18px">Explore the shop</a></div>`;return}
  const t=cartTotals(promo);
  box.innerHTML=`<div class="split" style="align-items:start"><form class="form-card" id="coForm" novalidate>
   <h2 style="font-size:2.2rem">Delivery details</h2>
   <label for="coName">Full name</label><input id="coName" autocomplete="name" required>
   <label for="coEmail">Email</label><input id="coEmail" type="email" autocomplete="email" required>
   <label for="coAddr">Address</label><input id="coAddr" autocomplete="street-address" required>
   <label for="coCity">City</label><input id="coCity" required>
   <label for="coPromo">Promo code <span style="text-transform:none;letter-spacing:0">(try CELESTE10)</span></label>
   <div style="display:flex;gap:10px"><input id="coPromo" style="flex:1" value="${promo?"CELESTE10":""}"><button type="button" class="btn dark" id="applyPromo">Apply</button></div>
   <p style="color:var(--muted);margin:20px 0">Demo checkout — no card details are collected and no payment is taken.</p>
   <button class="btn solid shine" style="width:100%">Place demo order · ${money(t.total)}</button></form>
   <aside class="summary"><h3 style="font-family:var(--serif);font-size:1.7rem;margin-bottom:14px">Your order</h3>
   ${cart.map(i=>`<div class="row"><span>${i.name} × ${i.qty}<br><small style="color:#cfc4ae">${i.metal} · ${i.size}</small></span><span>${money(i.unit*i.qty)}</span></div>`).join("")}
   <div class="row"><span>Subtotal</span><span>${money(t.sub)}</span></div>
   ${t.disc?`<div class="row"><span>CELESTE10 (−10%)</span><span>−${money(t.disc)}</span></div>`:""}
   <div class="row"><span>Insured shipping</span><span>${t.ship?money(t.ship):"Complimentary"}</span></div>
   <div class="row"><span>Tax (8%)</span><span>${money(t.tax)}</span></div>
   <div class="row total"><span>Total</span><span>${money(t.total)}</span></div></aside></div>`;
  $("#applyPromo").onclick=()=>{const v=$("#coPromo").value.trim().toUpperCase();
   if(v==="CELESTE10"){promo=true;toast("CELESTE10 applied — 10% off")}else{promo=false;toast("That code is not valid")}render()};
  $("#coForm").addEventListener("submit",e=>{e.preventDefault();
   const name=$("#coName").value.trim(),email=$("#coEmail").value.trim(),addr=$("#coAddr").value.trim(),city=$("#coCity").value.trim();
   if(name.length<2||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)||addr.length<5||!city){toast("Please complete name, valid email, address and city");return}
   const ref="MC-"+Math.random().toString(36).slice(2,8).toUpperCase();
   const orders=store.get("mc_orders",[]);orders.push({ref,name,email,items:cart,total:cartTotals(promo).total,date:new Date().toISOString()});store.set("mc_orders",orders);
   cart=[];saveCart();
   box.innerHTML=`<div class="empty"><div class="eyebrow" style="color:#9a7a34">Order confirmed</div><h2 style="margin:14px 0">Merci, ${name.split(" ")[0]}.</h2><p>Demo order <b>${ref}</b> · ${money(orders[orders.length-1].total)}<br>A confirmation would be sent to ${email}.</p><div style="margin-top:24px;display:flex;gap:12px;justify-content:center;flex-wrap:wrap"><a class="btn dark" href="dashboard.html">View dashboard</a><a class="btn solid shine" href="shop.html">Continue shopping</a></div></div>`;
   toast("Demo order placed")})}
 render()}
function initContact(){const form=$("#apptForm");if(!form)return;
 const date=$("#aDate");date.min=new Date().toISOString().split("T")[0];
 form.addEventListener("submit",e=>{e.preventDefault();
  const name=$("#aName").value.trim(),email=$("#aEmail").value.trim(),d=date.value,time=$("#aTime").value,type=$("#aType").value;
  if(name.length<2||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)||!d||!time){toast("Please complete name, email, date and time");return}
  if(new Date(d+"T12:00").getDay()===0){toast("The boutique is closed on Sundays — please choose another day");return}
  const ref="MC-V"+Math.random().toString(36).slice(2,8).toUpperCase();
  const list=store.get("mc_appts",[]);list.push({ref,name,email,date:d,time,type});store.set("mc_appts",list);
  form.innerHTML=`<div class="empty"><h2 style="font-size:2.2rem">Appointment requested</h2><p><b>${ref}</b> · ${type}<br>${new Date(d+"T12:00").toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long",year:"numeric"})} at ${time}</p><a class="btn dark" href="dashboard.html" style="margin-top:18px">View in dashboard</a></div>`;
  toast("Boutique appointment saved")});
 const enq=$("#enquiryForm");if(enq)enq.addEventListener("submit",e=>{e.preventDefault();
  const name=$("#eName").value.trim(),email=$("#eEmail").value.trim(),msg=$("#eMsg").value.trim();
  if(name.length<2||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)||msg.length<8){toast("Please complete name, valid email and a short message");return}
  const list=store.get("mc_enquiries",[]);list.push({name,email,msg,date:new Date().toISOString()});store.set("mc_enquiries",list);
  enq.innerHTML=`<div class="empty"><h2 style="font-size:2rem">Message received</h2><p>Thank you, ${name.split(" ")[0]}. We would reply within one business day.</p></div>`})}
function initDashboard(){const box=$("#dashBox");if(!box)return;
 function render(){const orders=store.get("mc_orders",[]),bespoke=store.get("mc_bespoke",[]),appts=store.get("mc_appts",[]),enq=store.get("mc_enquiries",[]);
  const favProducts=favs.map(byId).filter(Boolean);
  box.innerHTML=`<div class="grid g4" style="margin-bottom:44px">
   <div class="stat reveal in"><b>${orders.length}</b>Orders</div><div class="stat reveal in"><b>${favProducts.length}</b>Favourites</div>
   <div class="stat reveal in"><b>${bespoke.length}</b>Bespoke enquiries</div><div class="stat reveal in"><b>${appts.length}</b>Appointments</div></div>
  <h2 style="font-size:2.4rem;margin:36px 0 18px">Orders</h2>
  ${orders.length?`<table><tr><th>Reference</th><th>Pieces</th><th>Total</th><th>Date</th></tr>${orders.map(o=>`<tr><td>${o.ref}</td><td>${o.items.map(i=>i.name+" × "+i.qty).join(", ")}</td><td>${money(o.total)}</td><td>${new Date(o.date).toLocaleDateString("en-GB")}</td></tr>`).join("")}</table>`:`<div class="empty">No orders yet. <a href="shop.html" style="text-decoration:underline">Shop the collection</a></div>`}
  <h2 style="font-size:2.4rem;margin:44px 0 18px">Favourites</h2>
  ${favProducts.length?`<div class="grid g4">${favProducts.map(cardHTML).join("")}</div>`:`<div class="empty">Nothing saved yet — tap ♡ on any piece.</div>`}
  <h2 style="font-size:2.4rem;margin:44px 0 18px">Bespoke enquiries</h2>
  ${bespoke.length?`<table><tr><th>Reference</th><th>Design</th><th>Estimate</th></tr>${bespoke.map(b=>`<tr><td>${b.ref}</td><td>${b.metal} · ${b.stone} · ${b.setting}${b.engraving?" · “"+b.engraving+"”":""}</td><td>${money(b.estimate)}</td></tr>`).join("")}</table>`:`<div class="empty">No bespoke enquiries yet. <a href="bespoke.html" style="text-decoration:underline">Design your piece</a></div>`}
  <h2 style="font-size:2.4rem;margin:44px 0 18px">Boutique appointments</h2>
  ${appts.length?`<table><tr><th>Reference</th><th>Type</th><th>When</th><th></th></tr>${appts.map((a,i)=>`<tr><td>${a.ref}</td><td>${a.type}</td><td>${a.date} · ${a.time}</td><td><button class="meta" data-cancel="${i}">Cancel</button></td></tr>`).join("")}</table>`:`<div class="empty">No appointments booked. <a href="contact.html" style="text-decoration:underline">Book a viewing</a></div>`}
  ${enq.length?`<h2 style="font-size:2.4rem;margin:44px 0 18px">Messages</h2><table><tr><th>Name</th><th>Message</th></tr>${enq.map(e=>`<tr><td>${e.name}</td><td>${e.msg}</td></tr>`).join("")}</table>`:""}
  <div style="margin-top:48px"><button class="btn dark" id="clearDemo">Clear all demo data</button></div>`;
  bindCards(box);
  $$("[data-cancel]",box).forEach(b=>b.onclick=()=>{const l=store.get("mc_appts",[]);l.splice(+b.dataset.cancel,1);store.set("mc_appts",l);toast("Appointment cancelled");render()});
  $("#clearDemo").onclick=()=>{["mc_cart","mc_favs","mc_orders","mc_bespoke","mc_appts","mc_enquiries"].forEach(k=>localStorage.removeItem(k));cart=[];favs=[];saveCart();toast("Demo data cleared");render()}}
 render()}
