"use strict";
const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
const money=n=>"$"+n.toFixed(2);
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){localStorage.setItem(k,JSON.stringify(v))}};
const IMG=id=>`https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;
const PRODUCTS=[
{id:"midnight-espresso",name:"Midnight Espresso",origin:"Brazil",roast:"Dark",notes:["dark chocolate","hazelnut","molasses"],price:18,img:"photo-1514432324607-a09d9b4aefdd",desc:"A heavy, syrupy espresso blend built for milk drinks and slow mornings alike.",alt:"Dark espresso being poured into a cup"},
{id:"yirgacheffe-dawn",name:"Yirgacheffe Dawn",origin:"Ethiopia",roast:"Light",notes:["bergamot","peach","jasmine"],price:22,img:"photo-1495474472287-4d71bcdd2085",desc:"Bright and floral, with a tea-like finish that rewards a careful pour-over.",alt:"Cup of light-roast filter coffee on a saucer"},
{id:"huila-caramel",name:"Huila Caramel",origin:"Colombia",roast:"Medium",notes:["caramel","red apple","cocoa nib"],price:19,img:"photo-1447933601403-0c6688de566e",desc:"Round and sweet, the everyday cup that never argues back.",alt:"Freshly roasted coffee beans in a roaster"},
{id:"antigua-ember",name:"Antigua Ember",origin:"Guatemala",roast:"Medium-Dark",notes:["smoked toffee","orange peel","spice"],price:20,img:"photo-1509042239860-f550ce710b93",desc:"Warm spice and toffee depth with a clean citrus lift at the end.",alt:"Latte art in a ceramic cup"},
{id:"nyeri-berry",name:"Nyeri Berry",origin:"Kenya",roast:"Light",notes:["blackcurrant","grapefruit","brown sugar"],price:23,img:"photo-1498804103079-a6351b050096",desc:"Electric acidity and berry sweetness for drinkers who like their coffee awake.",alt:"Coffee cup surrounded by roasted beans"},
{id:"cerrado-nut",name:"Cerrado Nut",origin:"Brazil",roast:"Medium",notes:["peanut brittle","milk chocolate","fig"],price:17,img:"photo-1524350876685-274059332603",desc:"Soft, nutty and forgiving — a friendly first step into specialty coffee.",alt:"Pour-over coffee being brewed by hand"},
{id:"sumatra-earth",name:"Sumatra Earth",origin:"Indonesia",roast:"Dark",notes:["cedar","dark cocoa","clove"],price:19,img:"photo-1442512595331-e89e73853f31",desc:"Earthy and bold with a long, spiced finish. Not a shy cup.",alt:"Barista preparing coffee at an espresso machine"},
{id:"tarrazu-honey",name:"Tarrazú Honey",origin:"Costa Rica",roast:"Medium",notes:["honey","apricot","vanilla"],price:21,img:"photo-1497636577773-f1231844b336",desc:"Honey-process sweetness with a silky body and gentle stone-fruit notes.",alt:"Hands holding freshly harvested coffee cherries and beans"}];
const ARTICLES=[
{id:"ratio-guide",cat:"Brew Guide",title:"The 1:15 starting point (and when to break it)",mins:5,img:"photo-1524350876685-274059332603",alt:"Pour-over brewing in progress",body:["Most filter recipes start near one part coffee to fifteen parts water. It is not a law — it is a reliable first guess that lands most coffees in a balanced place.","If the cup tastes sharp and thin, grind finer or use a little less water. If it tastes flat and bitter, grind coarser or add water. Change one variable at a time and taste the difference.","Our brew calculator on this site lets you play with the ratio before you boil the kettle."]},
{id:"roast-levels",cat:"Roasting",title:"Light, medium, dark: what roast level actually changes",mins:6,img:"photo-1447933601403-0c6688de566e",alt:"Coffee beans during roasting",body:["Roast level trades origin character for roast character. Lighter roasts keep more of the fruit and floral notes of the bean; darker roasts build chocolate, smoke and body.","Neither is 'stronger' in caffeine terms in any meaningful way — darkness is about flavour, not potency.","Pick by the cup you enjoy: bright and tea-like, or round and chocolatey."]},
{id:"grind-size",cat:"Brew Guide",title:"Grind size: the cheapest upgrade in coffee",mins:4,img:"photo-1512568400610-62da28bc8a13",alt:"Ground coffee beside whole beans",body:["A consistent grind extracts evenly. Too fine and water struggles through, pulling bitter flavours; too coarse and it rushes past, leaving the cup sour and thin.","Match grind to method: fine for espresso, medium for pour-over, coarse for French press.","Grinding fresh, just before brewing, protects the aromatics that make specialty coffee worth it."]},
{id:"subscription-math",cat:"Subscriptions",title:"How much coffee do you actually drink?",mins:3,img:"photo-1495774856032-8b90bbb32b32",alt:"Inside a warm coffee shop",body:["A 250g bag makes roughly twelve to fifteen filter brews. One cup a day means a bag lasts about two weeks.","Two drinkers, or a double-cup habit, and weekly delivery of a larger bag keeps things fresh without stockpiling.","Our subscription builder does this maths live as you choose."]}];
const ORIGINS=[
{name:"Ethiopia — Yirgacheffe",img:"photo-1447933601403-0c6688de566e",alt:"Roasted coffee beans close up",text:"Highland lots with floral, citrus-led cups. In this concept range: Yirgacheffe Dawn."},
{name:"Colombia — Huila",img:"photo-1497636577773-f1231844b336",alt:"Hands holding coffee cherries",text:"Sweet, balanced coffees with caramel depth. In this concept range: Huila Caramel."},
{name:"Kenya — Nyeri",img:"photo-1498804103079-a6351b050096",alt:"Cup of coffee with beans",text:"Vivid acidity and berry sweetness. In this concept range: Nyeri Berry."},
{name:"Brazil — Cerrado",img:"photo-1514432324607-a09d9b4aefdd",alt:"Espresso extraction",text:"Nutty, chocolatey bases for espresso. In this concept range: Cerrado Nut and Midnight Espresso."}];
let cart=store.get("koffa_cart",[]), favs=store.get("koffa_favs",[]);
function toast(m){let t=$(".toast");if(!t){t=document.createElement("div");t.className="toast";t.setAttribute("role","status");document.body.append(t)}t.textContent=m;t.classList.add("show");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("show"),2800)}
function cartCount(){return cart.reduce((a,i)=>a+i.qty,0)} function cartSubtotal(){return cart.reduce((a,i)=>a+i.price*i.qty,0)}
function saveCart(){store.set("koffa_cart",cart);renderCart()}
function addToCart(item){const key=item.id+"|"+item.size+"|"+item.grind;const ex=cart.find(i=>i.key===key);if(ex)ex.qty+=item.qty||1;else cart.push({key,qty:item.qty||1,...item});saveCart();toast(item.name+" added to your demo cart ☕");openDrawer()}
function renderCart(){$$(".cart-count").forEach(e=>e.textContent=cartCount());const box=$("#cartItems");if(!box)return;
 if(!cart.length){box.innerHTML='<div class="empty"><h3>Your cart is empty</h3><p class="muted">Demo cart — nothing is charged, ever.</p><a class="btn" href="shop.html">Browse beans</a></div>'}
 else box.innerHTML=cart.map((i,x)=>`<div class="cartline"><img src="${IMG(i.img)}" alt=""><div style="flex:1"><strong>${i.name}</strong><br><span class="small muted">${i.size} · ${i.grind}</span><br><span class="qty"><button data-dec="${x}" aria-label="Decrease quantity">−</button>${i.qty}<button data-inc="${x}" aria-label="Increase quantity">+</button></span> <strong>${money(i.price*i.qty)}</strong></div><button class="iconbtn" data-del="${x}" aria-label="Remove ${i.name}">✕</button></div>`).join("");
 const sub=cartSubtotal();const el=$("#cartSubtotal");if(el)el.textContent=money(sub);
 $$("[data-inc]").forEach(b=>b.onclick=()=>{cart[+b.dataset.inc].qty++;saveCart()});
 $$("[data-dec]").forEach(b=>b.onclick=()=>{const i=cart[+b.dataset.dec];i.qty--;if(i.qty<1)cart.splice(+b.dataset.dec,1);saveCart()});
 $$("[data-del]").forEach(b=>b.onclick=()=>{cart.splice(+b.dataset.del,1);saveCart()});}
function openDrawer(){const d=$(".drawer-wrap");if(d){d.classList.add("open");$(".drawer",d).focus()}}
function closeDrawer(){const d=$(".drawer-wrap");if(d)d.classList.remove("open")}
function toggleFav(id,btn){if(favs.includes(id)){favs=favs.filter(f=>f!==id);toast("Removed from favourites")}else{favs.push(id);toast("Saved to favourites ♥")}store.set("koffa_favs",favs);if(btn)btn.setAttribute("aria-pressed",favs.includes(id))}
function productCard(p){return `<article class="card pcard reveal"><div class="ph"><img src="${IMG(p.img)}" alt="${p.alt}" loading="lazy"><button class="fav" data-fav="${p.id}" aria-pressed="${favs.includes(p.id)}" aria-label="Save ${p.name} to favourites">♥</button></div><div class="body"><span class="tag">${p.roast} roast</span><span class="tag">${p.origin}</span><h3><a href="product.html?id=${p.id}">${p.name}</a></h3><p class="muted small">${p.notes.join(" · ")}</p><p><span class="price">${money(p.price)}</span> <span class="muted small">demo price / 250g</span></p><button class="btn copper" data-add="${p.id}">Add to cart</button> <a class="btn alt" href="product.html?id=${p.id}">Details</a></div></article>`}
function bindCards(scope=document){$$("[data-add]",scope).forEach(b=>b.onclick=()=>{const p=PRODUCTS.find(x=>x.id===b.dataset.add);addToCart({id:p.id,name:p.name,img:p.img,size:"250g",grind:"Whole bean",price:p.price})});
 $$("[data-fav]",scope).forEach(b=>b.onclick=()=>toggleFav(b.dataset.fav,b));observeReveals(scope)}
function observeReveals(scope=document){const els=$$(".reveal:not(.in)",scope);if(matchMedia("(prefers-reduced-motion: reduce)").matches){els.forEach(e=>e.classList.add("in"));return}
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});els.forEach(e=>io.observe(e))}
function ref(prefix){return prefix+"-"+Math.random().toString(36).slice(2,8).toUpperCase()}
/* ---------- page modules ---------- */
function initShop(){const grid=$("#shopGrid");if(!grid)return;
 const roastSel=$("#fRoast"),origSel=$("#fOrigin");
 [...new Set(PRODUCTS.map(p=>p.roast))].forEach(r=>roastSel.insertAdjacentHTML("beforeend",`<option>${r}</option>`));
 [...new Set(PRODUCTS.map(p=>p.origin))].forEach(r=>origSel.insertAdjacentHTML("beforeend",`<option>${r}</option>`));
 function run(){const q=$("#q").value.toLowerCase(),r=roastSel.value,o=origSel.value,s=$("#sort").value;
  let list=PRODUCTS.filter(p=>(!q||(p.name+" "+p.origin+" "+p.notes.join(" ")).toLowerCase().includes(q))&&(!r||p.roast===r)&&(!o||p.origin===o));
  if(s==="low")list.sort((a,b)=>a.price-b.price);if(s==="high")list.sort((a,b)=>b.price-a.price);if(s==="name")list.sort((a,b)=>a.name.localeCompare(b.name));
  grid.innerHTML=list.length?list.map(productCard).join(""):'<div class="empty" style="grid-column:1/-1"><h3>No beans match that</h3><p class="muted">Try clearing a filter.</p></div>';
  $("#resultCount").textContent=list.length+" coffee"+(list.length===1?"":"s")+" (demo catalogue)";bindCards(grid)}
 ["q","fRoast","fOrigin","sort"].forEach(id=>$("#"+id).addEventListener("input",run));run()}
function initProduct(){const box=$("#productDetail");if(!box)return;
 const p=PRODUCTS.find(x=>x.id===new URLSearchParams(location.search).get("id"))||PRODUCTS[0];document.title=p.name+" — KOFFA RESERVE (Portfolio Concept)";
 let size="250g",grind="Whole bean",qty=1;const sizeMult={"250g":1,"500g":1.7,"1kg":3.1},grindAdd={"Whole bean":0,"Ground — filter":1,"Ground — espresso":1.5};
 box.innerHTML=`<div class="split"><div class="hero-img"><img src="${IMG(p.img)}" alt="${p.alt}"><div class="steam" aria-hidden="true"><span></span><span></span><span></span></div><div class="stamp">Small-batch<br>concept<br>roast</div></div>
 <div><p class="eyebrow">${p.origin} · ${p.roast} roast</p><h1 style="font-size:clamp(2.2rem,5vw,3.6rem)">${p.name}</h1><p>${p.desc}</p>
 <p>${p.notes.map(n=>`<span class="tag">${n}</span>`).join("")}</p>
 <label id="sizeLbl">Bag size</label><div class="optgrid" role="group" aria-labelledby="sizeLbl">${Object.keys(sizeMult).map(s=>`<button class="opt" data-size="${s}" aria-pressed="${s===size}"><strong>${s}</strong><br><span class="small muted">${money(p.price*sizeMult[s])} demo</span></button>`).join("")}</div>
 <label id="grindLbl">Grind</label><div class="optgrid" role="group" aria-labelledby="grindLbl">${Object.keys(grindAdd).map(g=>`<button class="opt" data-grind="${g}" aria-pressed="${g===grind}"><strong>${g}</strong><br><span class="small muted">${grindAdd[g]?"+ "+money(grindAdd[g]):"included"}</span></button>`).join("")}</div>
 <label for="qty">Quantity</label><input id="qty" type="number" min="1" max="20" value="1" style="max-width:120px">
 <p style="margin-top:1rem"><span class="price" id="livePrice"></span> <span class="muted small">demo price, updates live</span></p>
 <button class="btn copper" id="addBtn">Add to cart</button> <button class="btn alt" id="favBtn" aria-pressed="${favs.includes(p.id)}">♥ Favourite</button>
 <div class="notice small">Portfolio concept product. Origin story is brand fiction for demonstration; no certifications or awards are claimed.</div></div></div>`;
 const unit=()=>Math.round((p.price*sizeMult[size]+grindAdd[grind])*100)/100;
 const upd=()=>{$("#livePrice").textContent=money(unit()*qty)};
 $$("[data-size]",box).forEach(b=>b.onclick=()=>{size=b.dataset.size;$$("[data-size]",box).forEach(x=>x.setAttribute("aria-pressed",x===b));upd()});
 $$("[data-grind]",box).forEach(b=>b.onclick=()=>{grind=b.dataset.grind;$$("[data-grind]",box).forEach(x=>x.setAttribute("aria-pressed",x===b));upd()});
 $("#qty").oninput=e=>{qty=Math.max(1,Math.min(20,+e.target.value||1));upd()};upd();
 $("#addBtn").onclick=()=>addToCart({id:p.id,name:p.name,img:p.img,size,grind,price:unit(),qty});
 $("#favBtn").onclick=e=>toggleFav(p.id,e.currentTarget);
 const rel=$("#related");if(rel){rel.innerHTML=PRODUCTS.filter(x=>x.id!==p.id).slice(0,3).map(productCard).join("");bindCards(rel)}}
function initBrew(){const c=$("#coffeeG");if(!c)return;const w=$("#waterMl"),m=$("#method");
 const targets={"Pour-over":15,"French press":12,"Espresso":2,"AeroPress":13};
 function run(){const coffee=+c.value,water=+w.value,ratio=water/coffee,t=targets[m.value];
  $("#coffeeVal").textContent=coffee+" g";$("#waterVal").textContent=water+" ml";
  $("#ratioOut").textContent="1 : "+ratio.toFixed(1);
  const diff=ratio-t;let label,guide;
  if(Math.abs(diff)<=1){label="Balanced zone";guide=`Right around the classic 1:${t} starting point for ${m.value}. Taste, then adjust grind first.`}
  else if(diff<0){label="Strong / concentrated";guide=`Stronger than the usual 1:${t} for ${m.value}. Expect intensity; if bitter, add water or grind coarser.`}
  else{label="Light / delicate";guide=`Lighter than the usual 1:${t} for ${m.value}. Expect a tea-like cup; if sour or thin, use less water.`}
  $("#strengthOut").textContent=label;$("#guideOut").textContent=guide;
  $("#suggestOut").textContent=`For ${coffee}g at 1:${t}, use ${Math.round(coffee*t)} ml water.`;
  $("#meterFill").style.width=Math.max(6,Math.min(100,(1/ratio)*220))+"%"}
 [c,w,m].forEach(el=>el.addEventListener("input",run));run()}
function initSubscription(){const root=$("#subBuilder");if(!root)return;
 const state={bean:PRODUCTS[2].name,freq:"Every 2 weeks",grind:"Whole bean",qty:1,size:"250g"};let step=0;
 const base=()=>PRODUCTS.find(p=>p.name===state.bean).price*({"250g":1,"500g":1.7,"1kg":3.1}[state.size])*state.qty;
 const freqMult={"Weekly":4,"Every 2 weeks":2,"Monthly":1};
 function summary(){const per=base(),disc=per*0.1;$("#subSummary").innerHTML=`<h3>Your plan (demo)</h3>
  <div class="row"><span>Beans</span><strong>${state.bean}</strong></div><div class="row"><span>Size × qty</span><strong>${state.size} × ${state.qty}</strong></div>
  <div class="row"><span>Grind</span><strong>${state.grind}</strong></div><div class="row"><span>Frequency</span><strong>${state.freq}</strong></div>
  <div class="row"><span>Per delivery</span><strong>${money(per)}</strong></div><div class="row"><span>Subscription saving (10% demo)</span><strong>−${money(disc)}</strong></div>
  <div class="row"><span>You pay per delivery</span><strong>${money(per-disc)}</strong></div>
  <p class="small">≈ ${money((per-disc)*freqMult[state.freq])} per month, demo pricing. No real subscription is created.</p>`}
 const steps=[
  {t:"Choose your beans",html:()=>`<div class="optgrid">${PRODUCTS.map(p=>`<button class="opt" data-k="bean" data-v="${p.name}" aria-pressed="${state.bean===p.name}"><strong>${p.name}</strong><br><span class="small muted">${p.origin} · ${p.roast} · ${money(p.price)}</span></button>`).join("")}</div>`},
  {t:"How often?",html:()=>`<div class="optgrid">${Object.keys(freqMult).map(f=>`<button class="opt" data-k="freq" data-v="${f}" aria-pressed="${state.freq===f}"><strong>${f}</strong><br><span class="small muted">${f==="Weekly"?"For two-cup households":f==="Monthly"?"One gentle bag a month":"The classic pace"}</span></button>`).join("")}</div>`},
  {t:"Grind & size",html:()=>`<label>Grind</label><div class="optgrid">${["Whole bean","Ground — filter","Ground — espresso"].map(g=>`<button class="opt" data-k="grind" data-v="${g}" aria-pressed="${state.grind===g}"><strong>${g}</strong></button>`).join("")}</div><label>Bag size</label><div class="optgrid">${["250g","500g","1kg"].map(s=>`<button class="opt" data-k="size" data-v="${s}" aria-pressed="${state.size===s}"><strong>${s}</strong></button>`).join("")}</div>`},
  {t:"Quantity & confirm",html:()=>`<label for="subQty">Bags per delivery</label><input id="subQty" type="number" min="1" max="10" value="${state.qty}" style="max-width:140px"><div class="notice">Demo builder — confirming saves the plan to this browser only (localStorage). Nothing is billed or shipped.</div>`}];
 function render(){$$("#subSteps span").forEach((s,i)=>s.classList.toggle("on",i===step));
  $("#subStepTitle").textContent="Step "+(step+1)+" of 4 — "+steps[step].t;$("#subBody").innerHTML=steps[step].html();
  $$("[data-k]",$("#subBody")).forEach(b=>b.onclick=()=>{state[b.dataset.k]=b.dataset.v;render()});
  const q=$("#subQty");if(q)q.oninput=()=>{state.qty=Math.max(1,Math.min(10,+q.value||1));summary()};
  $("#subBack").disabled=step===0;$("#subNext").textContent=step===3?"Confirm demo plan ✓":"Continue →";summary()}
 $("#subBack").onclick=()=>{if(step>0){step--;render()}};
 $("#subNext").onclick=()=>{if(step<3){step++;render();return}
  const plan={...state,perDelivery:Math.round(base()*0.9*100)/100,reference:ref("KOFFA-SUB"),created:new Date().toISOString(),status:"Active (demo)"};
  store.set("koffa_subscription",plan);
  root.innerHTML=`<div class="empty"><div class="stamp">Plan<br>saved<br>✓</div><h2>Subscription saved (demo)</h2><p>Reference <strong>${plan.reference}</strong><br>${plan.bean} · ${plan.size} × ${plan.qty} · ${plan.freq} · ${money(plan.perDelivery)} per delivery (demo).</p><p class="muted">Stored only in this browser. View or cancel it any time on your dashboard.</p><a class="btn" href="dashboard.html">Go to dashboard</a> <a class="btn alt" href="shop.html">Keep shopping</a></div>`};
 render()}
function totals(promo,delivery){const sub=cartSubtotal(),disc=promo==="KOFFA10"?sub*0.1:0;
 const del=sub===0?0:(delivery==="express"?9.95:(sub-disc>=50?0:4.95));const tax=(sub-disc)*0.08;
 return{sub,disc,del,tax,total:sub-disc+del+tax}}
function initCheckout(){const root=$("#checkoutRoot");if(!root)return;let step=0,promo="";
 if(!cart.length){root.innerHTML='<div class="empty"><h2>Nothing to check out yet</h2><p class="muted">Add some beans first — demo checkout, no real payment.</p><a class="btn" href="shop.html">Browse the shop</a></div>';return}
 function summary(){const d=($('input[name=delivery]:checked')||{}).value||"standard";const t=totals(promo,d);
  $("#coSummary").innerHTML=`<h3>Order summary (demo)</h3>${cart.map(i=>`<div class="row"><span>${i.name} ${i.size} ×${i.qty}</span><strong>${money(i.price*i.qty)}</strong></div>`).join("")}
  <div class="row"><span>Subtotal</span><strong>${money(t.sub)}</strong></div>
  ${t.disc?`<div class="row"><span>Promo KOFFA10 (−10%)</span><strong>−${money(t.disc)}</strong></div>`:""}
  <div class="row"><span>Delivery</span><strong>${t.del===0?"Free":money(t.del)}</strong></div>
  <div class="row"><span>Tax (8% demo)</span><strong>${money(t.tax)}</strong></div>
  <div class="row" style="font-size:1.2rem"><span>Total</span><strong>${money(t.total)}</strong></div>
  <p class="small">Demo totals only. Free standard delivery over $50 after discount.</p>`;return t}
 function show(){$$(".co-step").forEach((s,i)=>s.hidden=i!==step);$$("#coSteps span").forEach((s,i)=>s.classList.toggle("on",i===step));
  $("#coBack").disabled=step===0;$("#coNext").textContent=step===2?"Place demo order ✓":"Continue →";summary()}
 const emailOk=v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
 function valid(){const err=$("#coError");err.textContent="";
  if(step===0){if(!$("#coName").value.trim()){err.textContent="Please add your name.";return false}
   if(!emailOk($("#coEmail").value)){err.textContent="Please add a valid email.";return false}
   if(!$("#coAddr").value.trim()||!$("#coCity").value.trim()||!$("#coZip").value.trim()){err.textContent="Please complete your delivery address.";return false}}
  if(step===2){const num=$("#cardNum").value.replace(/\s/g,"");
   if(!/^\d{12,19}$/.test(num)){err.textContent="Demo card number needs 12–19 digits (try 4242 4242 4242 4242).";return false}
   if(!/^\d{2}\/\d{2}$/.test($("#cardExp").value)){err.textContent="Expiry must be MM/YY.";return false}
   if(!/^\d{3,4}$/.test($("#cardCvc").value)){err.textContent="CVC must be 3–4 digits.";return false}}
  return true}
 $("#applyPromo").onclick=()=>{promo=$("#promo").value.trim().toUpperCase();toast(promo==="KOFFA10"?"KOFFA10 applied — 10% off (demo)":"That promo code is not recognised");summary()};
 $$('input[name=delivery]').forEach(r=>r.onchange=summary);
 $("#coBack").onclick=()=>{if(step>0){step--;show()}};
 $("#coNext").onclick=()=>{if(!valid())return;if(step<2){step++;show();return}
  const t=summary();const order={reference:ref("KOFFA"),date:new Date().toISOString(),items:cart,total:Math.round(t.total*100)/100,name:$("#coName").value.trim(),email:$("#coEmail").value.trim(),status:"Confirmed (demo)"};
  const orders=store.get("koffa_orders",[]);orders.unshift(order);store.set("koffa_orders",orders);cart=[];saveCart();
  root.innerHTML=`<div class="empty"><div class="stamp">Order<br>placed<br>✓</div><h2>Thank you — demo order confirmed</h2><p>Reference <strong>${order.reference}</strong> · Total <strong>${money(order.total)}</strong> (demo, nothing charged).</p><p class="muted">Saved to this browser only. See it on your dashboard.</p><a class="btn" href="dashboard.html">View dashboard</a> <a class="btn alt" href="shop.html">Back to shop</a></div>`};
 show()}
function initContact(){const f=$("#contactForm");if(!f)return;
 f.onsubmit=e=>{e.preventDefault();const err=$("#contactError");err.textContent="";
  const name=$("#cName").value.trim(),email=$("#cEmail").value.trim(),msg=$("#cMsg").value.trim();
  if(!name){err.textContent="Please add your name.";return}
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){err.textContent="Please add a valid email.";return}
  if(msg.length<10){err.textContent="Please write a little more (10+ characters).";return}
  const list=store.get("koffa_enquiries",[]);const enq={reference:ref("KOFFA-MSG"),name,email,topic:$("#cTopic").value,message:msg,date:new Date().toISOString()};
  list.unshift(enq);store.set("koffa_enquiries",list);
  f.innerHTML=`<div class="empty"><h2>Message saved (demo)</h2><p>Reference <strong>${enq.reference}</strong>. This concept form stores enquiries in your browser only — no email is sent.</p><a class="btn" href="dashboard.html">See it on your dashboard</a></div>`}}
function initJournal(){const g=$("#journalGrid");if(!g)return;
 function run(cat){const list=ARTICLES.filter(a=>!cat||a.cat===cat);
  g.innerHTML=list.map(a=>`<article class="card pcard reveal"><div class="ph"><img src="${IMG(a.img)}" alt="${a.alt}" loading="lazy"></div><div class="body"><span class="tag">${a.cat}</span><span class="tag">${a.mins} min read</span><h3><a href="article.html?id=${a.id}">${a.title}</a></h3><a class="btn alt" href="article.html?id=${a.id}">Read article</a></div></article>`).join("");observeReveals(g)}
 $$("[data-cat]").forEach(b=>b.onclick=()=>{$$("[data-cat]").forEach(x=>x.setAttribute("aria-pressed",x===b));run(b.dataset.cat)});run("")}
function initArticle(){const box=$("#articleBody");if(!box)return;
 const a=ARTICLES.find(x=>x.id===new URLSearchParams(location.search).get("id"))||ARTICLES[0];document.title=a.title+" — KOFFA RESERVE Journal";
 box.innerHTML=`<p class="eyebrow">${a.cat} · ${a.mins} min read</p><h1 style="font-size:clamp(2.1rem,5vw,3.6rem)">${a.title}</h1><img src="${IMG(a.img)}" alt="${a.alt}" style="border-radius:28px;height:380px;width:100%;object-fit:cover;margin:1rem 0">${a.body.map(p=>`<p style="font-size:1.12rem">${p}</p>`).join("")}<div class="notice small">Concept journal article written for this Novelle Media portfolio piece.</div><a class="btn" href="journal.html">← All articles</a> <a class="btn copper" href="brew-guide.html">Try the brew calculator</a>`}
function initCarousel(){const box=$("#originCarousel");if(!box)return;let i=0,timer;
 function show(n){i=(n+ORIGINS.length)%ORIGINS.length;const o=ORIGINS[i];
  $("#carImg").src=IMG(o.img);$("#carImg").alt=o.alt;$("#carTitle").textContent=o.name;$("#carText").textContent=o.text;
  $$("#carDots button").forEach((d,x)=>d.setAttribute("aria-pressed",x===i))}
 $("#carDots").innerHTML=ORIGINS.map((o,x)=>`<button aria-label="Show ${o.name}" aria-pressed="${x===0}"></button>`).join("");
 $$("#carDots button").forEach((d,x)=>d.onclick=()=>{show(x);restart()});
 $("#carPrev").onclick=()=>{show(i-1);restart()};$("#carNext").onclick=()=>{show(i+1);restart()};
 function restart(){clearInterval(timer);if(!matchMedia("(prefers-reduced-motion: reduce)").matches)timer=setInterval(()=>show(i+1),5200)}
 show(0);restart()}
function initDashboard(){const root=$("#dashRoot");if(!root)return;
 function render(){const orders=store.get("koffa_orders",[]),sub=store.get("koffa_subscription",null),enqs=store.get("koffa_enquiries",[]);
  const favProducts=PRODUCTS.filter(p=>favs.includes(p.id));
  root.innerHTML=`
  <section class="card" style="margin-bottom:1.4rem"><h2>Demo orders</h2>${orders.length?orders.map(o=>`<p><strong>${o.reference}</strong> · ${new Date(o.date).toLocaleDateString()} · ${money(o.total)} · ${o.status}<br><span class="small muted">${o.items.map(i=>i.name+" ×"+i.qty).join(", ")}</span></p>`).join("")+'<button class="btn alt" id="clearOrders">Clear orders</button>':'<div class="empty"><p>No demo orders yet.</p><a class="btn" href="shop.html">Browse beans</a></div>'}</section>
  <section class="card" style="margin-bottom:1.4rem"><h2>Subscription plan</h2>${sub?`<p><strong>${sub.reference}</strong> · ${sub.status}<br>${sub.bean} · ${sub.size} × ${sub.qty} · ${sub.grind} · ${sub.freq}<br><span class="price">${money(sub.perDelivery)}</span> <span class="muted small">per delivery (demo)</span></p><button class="btn alt" id="cancelSub">Cancel demo plan</button>`:'<div class="empty"><p>No subscription plan saved.</p><a class="btn" href="subscription.html">Build a plan</a></div>'}</section>
  <section class="grid g2"><div class="card"><h2>Favourites</h2>${favProducts.length?favProducts.map(p=>`<p><a href="product.html?id=${p.id}"><strong>${p.name}</strong></a> <span class="muted small">${p.origin} · ${money(p.price)} demo</span></p>`).join("")+'<button class="btn alt" id="clearFavs">Clear favourites</button>':'<div class="empty"><p>No favourites yet — tap ♥ on any coffee.</p></div>'}</div>
  <div class="card"><h2>Enquiries</h2>${enqs.length?enqs.map(e=>`<p><strong>${e.reference}</strong> · ${e.topic}<br><span class="small muted">${e.message}</span></p>`).join("")+'<button class="btn alt" id="clearEnqs">Clear enquiries</button>':'<div class="empty"><p>No enquiries saved.</p><a class="btn" href="contact.html">Contact us</a></div>'}</div></section>
  <div class="notice">Everything on this dashboard lives only in this browser (localStorage). A production build would read from a real account, order system and CRM.</div>`;
  const bind=(id,fn)=>{const el=$(id);if(el)el.onclick=fn};
  bind("#clearOrders",()=>{store.set("koffa_orders",[]);toast("Demo orders cleared");render()});
  bind("#cancelSub",()=>{localStorage.removeItem("koffa_subscription");toast("Demo subscription cancelled");render()});
  bind("#clearFavs",()=>{favs=[];store.set("koffa_favs",[]);toast("Favourites cleared");render()});
  bind("#clearEnqs",()=>{store.set("koffa_enquiries",[]);toast("Enquiries cleared");render()})}
 render()}
document.addEventListener("DOMContentLoaded",()=>{
 const burger=$(".burger"),links=$("nav.links");
 if(burger)burger.onclick=()=>{const open=links.classList.toggle("open");burger.setAttribute("aria-expanded",open)};
 $$("[data-open-cart]").forEach(b=>b.onclick=openDrawer);
 $$("[data-close-cart]").forEach(b=>b.onclick=closeDrawer);
 document.addEventListener("keydown",e=>{if(e.key==="Escape")closeDrawer()});
 const feat=$("#featuredGrid");if(feat){feat.innerHTML=PRODUCTS.slice(0,3).map(productCard).join("");bindCards(feat)}
 const hs=$("#journeyScroll");if(hs)hs.onscroll=()=>{const p=hs.scrollLeft/(hs.scrollWidth-hs.clientWidth||1);$("#journeyBar").style.width=(12+p*88)+"%"};
 if(!matchMedia("(prefers-reduced-motion: reduce)").matches){
  $$(".btn").forEach(b=>{b.addEventListener("mousemove",e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.12}px,${(e.clientY-r.top-r.height/2)*.22}px)`});b.addEventListener("mouseleave",()=>b.style.transform="")});
  $$("a[href$='.html'],a[href*='.html?']").forEach(a=>a.addEventListener("click",e=>{if(e.metaKey||e.ctrlKey)return;e.preventDefault();document.body.classList.add("leaving");setTimeout(()=>location.href=a.href,240)}));}
 initShop();initProduct();initBrew();initSubscription();initCheckout();initContact();initJournal();initArticle();initCarousel();initDashboard();
 renderCart();observeReveals();});
