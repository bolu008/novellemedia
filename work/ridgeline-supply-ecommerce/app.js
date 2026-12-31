
const BRAND={"slug": "ridgeline-supply-ecommerce", "name": "RIDGELINE SUPPLY", "promo": "RIDGE10", "variants": ["S", "M", "L", "XL"], "variantLabel": "Size", "signature": "elevation"};
const PRODUCTS=[{"id": "r1", "name": "Summit Shell Jacket", "price": 189, "cat": "Layers", "tag": "Climbing", "img": "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=80", "alt": "Jacket hanging against a wall", "desc": "A three-layer waterproof shell with a helmet-compatible hood."}, {"id": "r2", "name": "Ridgeline 45L Pack", "price": 145, "cat": "Packs", "tag": "Hiking", "img": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80", "alt": "Brown backpack on a plain background", "desc": "A ventilated 45-litre pack for multi-day routes."}, {"id": "r3", "name": "Basecamp 2P Tent", "price": 329, "cat": "Shelter", "tag": "Camping", "img": "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=900&q=80", "alt": "Tent pitched under a starry night sky", "desc": "A two-person, three-season tent that pitches in minutes."}, {"id": "r4", "name": "Merino Trail Crew", "price": 79, "cat": "Layers", "tag": "Hiking", "img": "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=900&q=80", "alt": "Folded colourful t-shirts in a stack", "desc": "A breathable merino mid-layer for changing temperatures."}, {"id": "r5", "name": "Approach Trail Shoes", "price": 124, "cat": "Footwear", "tag": "Hiking", "img": "https://images.unsplash.com/photo-1533240332313-0db49b459ad6?auto=format&fit=crop&w=900&q=80", "alt": "Hiker standing on a mountain summit", "desc": "Grippy approach shoes for scree, slabs and long descents."}, {"id": "r6", "name": "Alpine Insulated Parka", "price": 249, "cat": "Layers", "tag": "Climbing", "img": "https://images.unsplash.com/photo-1508672019048-805c876b67e2?auto=format&fit=crop&w=900&q=80", "alt": "Person standing by a mountain lake at dusk", "desc": "High-loft insulation for cold belays and summit nights."}, {"id": "r7", "name": "Forest Camp Hammock", "price": 98, "cat": "Shelter", "tag": "Camping", "img": "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=900&q=80", "alt": "Sunlight through tall forest trees", "desc": "A packable hammock with tree-friendly straps included."}, {"id": "r8", "name": "Summit Day Pack 22L", "price": 89, "cat": "Packs", "tag": "Climbing", "img": "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=900&q=80", "alt": "Hikers walking a forest trail", "desc": "A light 22-litre summit pack with rope carry."}];
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const money=n=>"$"+n.toFixed(2);
const store={get(k,d){try{return JSON.parse(localStorage.getItem(BRAND.slug+"-"+k))??d}catch(e){return d}},
 set(k,v){localStorage.setItem(BRAND.slug+"-"+k,JSON.stringify(v))}};
let cart=store.get("cart",[]), promo=store.get("promo","");
function saveCart(){store.set("cart",cart);store.set("promo",promo);renderBadge();renderDrawer();}
function renderBadge(){$$(".cart-count").forEach(e=>e.textContent=cart.reduce((a,i)=>a+i.qty,0));}
function totals(){const sub=cart.reduce((a,i)=>a+i.price*i.qty,0);
 const disc=promo===BRAND.promo?sub*0.10:0; const ship=sub===0?0:(sub-disc>=75?0:6.95);
 return{sub,disc,ship,total:sub-disc+ship};}
function toast(msg){const t=$(".toast");if(!t)return;t.textContent=msg;t.classList.add("show");
 clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("show"),2600);}
function addToCart(id,variant,qty){const p=PRODUCTS.find(x=>x.id===id);if(!p)return;
 variant=variant||BRAND.variants[0];qty=qty||1;
 const ex=cart.find(i=>i.id===id&&i.variant===variant);
 if(ex)ex.qty+=qty;else cart.push({id,name:p.name,price:p.price,img:p.img,alt:p.alt,variant,qty});
 saveCart();toast(p.name+" added to cart");openDrawer();}
function lineHTML(i,idx){return `<div class="line-item"><img src="${i.img}" alt="${i.alt}">
 <div style="flex:1"><strong>${i.name}</strong><br><small>${BRAND.variantLabel}: ${i.variant} · ${money(i.price)} demo</small><br>
 <span class="qty"><button aria-label="Decrease quantity" data-dec="${idx}">−</button>${i.qty}
 <button aria-label="Increase quantity" data-inc="${idx}">+</button></span>
 <button class="chip" data-remove="${idx}" style="margin-left:.5rem">Remove</button></div>
 <strong>${money(i.price*i.qty)}</strong></div>`;}
function totalsHTML(){const t=totals();return `<div class="totals">
 <div class="row"><span>Subtotal (demo)</span><span>${money(t.sub)}</span></div>
 ${t.disc?`<div class="row"><span>Promo ${promo} (−10%)</span><span>−${money(t.disc)}</span></div>`:""}
 <div class="row"><span>Shipping ${t.ship===0&&t.sub?"(free over $75)":""}</span><span>${t.ship?money(t.ship):"Free"}</span></div>
 <div class="row grand"><span>Total (demo, no real payment)</span><span>${money(t.total)}</span></div></div>`;}
function bindLines(root){root.querySelectorAll("[data-inc]").forEach(b=>b.onclick=()=>{cart[+b.dataset.inc].qty++;saveCart();refreshCartViews();});
 root.querySelectorAll("[data-dec]").forEach(b=>b.onclick=()=>{const i=+b.dataset.dec;cart[i].qty--;if(cart[i].qty<1)cart.splice(i,1);saveCart();refreshCartViews();});
 root.querySelectorAll("[data-remove]").forEach(b=>b.onclick=()=>{cart.splice(+b.dataset.remove,1);saveCart();refreshCartViews();toast("Removed from cart");});}
function renderDrawer(){const el=$("#drawer-items");if(!el)return;
 el.innerHTML=cart.length?cart.map(lineHTML).join(""):`<div class="empty"><p>Your cart is empty.</p><a class="btn" href="shop.html">Start shopping</a></div>`;
 const ft=$("#drawer-foot");if(ft)ft.innerHTML=cart.length?totalsHTML()+`<a class="btn" href="checkout.html" style="display:block;text-align:center">Demo checkout</a><a class="btn ghost" href="cart.html" style="display:block;text-align:center">View cart</a>`:"";
 bindLines(el);}
function openDrawer(){const d=$(".drawer");if(d){d.classList.add("open");d.setAttribute("aria-hidden","false");}}
function closeDrawer(){const d=$(".drawer");if(d){d.classList.remove("open");d.setAttribute("aria-hidden","true");}}
function refreshCartViews(){renderDrawer();const c=$("#cart-items");if(c)renderCartPage();const s=$("#summary");if(s)renderSummary();}
function cardHTML(p){return `<article class="card reveal in"><a class="ph" href="product.html?id=${p.id}">
 <img src="${p.img}" alt="${p.alt}" loading="lazy"></a><div class="body">
 <span class="tag">${p.cat} · ${p.tag}</span><h3><a href="product.html?id=${p.id}" style="text-decoration:none">${p.name}</a></h3>
 <p class="desc">${p.desc}</p><p class="price">${money(p.price)} <small>demo price</small></p>
 <button class="add" data-add="${p.id}">Add to cart</button></div></article>`;}
function bindAdds(root){(root||document).querySelectorAll("[data-add]").forEach(b=>b.onclick=()=>addToCart(b.dataset.add));}
/* header / nav / reveal */
addEventListener("scroll",()=>{const h=$("header");if(h)h.classList.toggle("compact",scrollY>40);
 const path=$("#elev-path");if(path){const len=path.getTotalLength();
  const pr=Math.min(1,scrollY/Math.max(1,document.body.scrollHeight-innerHeight));
  path.style.strokeDasharray=len;path.style.strokeDashoffset=len*(1-pr);
  const alt=$("#alt");if(alt)alt.textContent="ELEVATION "+Math.round(420+pr*2380)+" M";}},{passive:true});
document.addEventListener("DOMContentLoaded",()=>{
 renderBadge();renderDrawer();bindAdds();
 const burger=$(".burger"),nav=$("nav.main");
 if(burger)burger.onclick=()=>{const open=nav.classList.toggle("open");burger.setAttribute("aria-expanded",open);};
 $$(".cart-btn").forEach(b=>b.onclick=openDrawer);
 const scrim=$(".drawer .scrim");if(scrim)scrim.onclick=closeDrawer;
 const dc=$("#drawer-close");if(dc)dc.onclick=closeDrawer;
 addEventListener("keydown",e=>{if(e.key==="Escape")closeDrawer();});
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}}),{threshold:.12});
 $$(".reveal,.paw").forEach(el=>io.observe(el));
 /* carousel */
 const car=$(".carousel");if(car){const imgs=JSON.parse(car.dataset.imgs);let i=0;const img=car.querySelector("img");
  const show=n=>{i=(n+imgs.length)%imgs.length;img.src=imgs[i].src;img.alt=imgs[i].alt;};
  car.querySelector("[data-prev]").onclick=()=>show(i-1);car.querySelector("[data-next]").onclick=()=>show(i+1);
  if(!matchMedia("(prefers-reduced-motion: reduce)").matches)setInterval(()=>show(i+1),5200);}
 /* featured */
 const feat=$("#featured");if(feat){feat.innerHTML=PRODUCTS.slice(0,4).map(cardHTML).join("");bindAdds(feat);}
 initShop();initProduct();initCartPage();initCheckout();initAccount();initContact();initQuiz();initFinder();
});
/* shop */
function initShop(){const grid=$("#shop-grid");if(!grid)return;
 const q=new URLSearchParams(location.search);let cat=q.get("cat")||"All",tag=q.get("tag")||"All";
 const search=$("#search"),sort=$("#sort");
 function render(){const term=(search.value||"").toLowerCase();
  let list=PRODUCTS.filter(p=>(cat==="All"||p.cat===cat)&&(tag==="All"||p.tag===tag)&&
   (p.name+" "+p.desc+" "+p.cat+" "+p.tag).toLowerCase().includes(term));
  if(sort.value==="low")list.sort((a,b)=>a.price-b.price);
  if(sort.value==="high")list.sort((a,b)=>b.price-a.price);
  if(sort.value==="name")list.sort((a,b)=>a.name.localeCompare(b.name));
  grid.innerHTML=list.length?list.map(cardHTML).join(""):
   `<div class="empty" style="grid-column:1/-1"><h3>Nothing matches that search</h3><p>Try a different term or clear the filters.</p><button class="btn" id="clear-f">Clear filters</button></div>`;
  bindAdds(grid);$("#count").textContent=list.length+" product"+(list.length===1?"":"s")+" (demo catalogue)";
  const cf=$("#clear-f");if(cf)cf.onclick=()=>{cat="All";tag="All";search.value="";syncChips();render();};}
 function syncChips(){$$("[data-cat]").forEach(c=>c.setAttribute("aria-pressed",c.dataset.cat===cat));
  $$("[data-tag]").forEach(c=>c.setAttribute("aria-pressed",c.dataset.tag===tag));}
 $$("[data-cat]").forEach(c=>c.onclick=()=>{cat=c.dataset.cat;syncChips();render();});
 $$("[data-tag]").forEach(c=>c.onclick=()=>{tag=c.dataset.tag;syncChips();render();});
 search.oninput=render;sort.onchange=render;syncChips();render();}
/* product */
function initProduct(){const el=$("#product-detail");if(!el)return;
 const id=new URLSearchParams(location.search).get("id")||PRODUCTS[0].id;
 const p=PRODUCTS.find(x=>x.id===id)||PRODUCTS[0];document.title=p.name+" — "+BRAND.name;
 const glazeColors={Oat:"#E8DCC8",Terracotta:"#B4552D",Sage:"#8A9B7E",Charcoal:"#3A3A3A"};
 el.innerHTML=`<div class="glaze-stage"><img src="${p.img}" alt="${p.alt}"><div class="glaze-tint" id="tint"></div></div>
 <div><span class="tag">${p.cat} · ${p.tag}</span><h1 style="font-size:clamp(2rem,5vw,3.2rem)">${p.name}</h1>
 <p class="lede">${p.desc}</p><p class="price" style="font-size:1.5rem;margin-top:1rem">${money(p.price)} <small>demo price</small></p>
 <div class="field" style="margin-top:1.2rem"><label for="variant">${BRAND.variantLabel}</label>
 <select id="variant">${BRAND.variants.map(v=>`<option>${v}</option>`).join("")}</select></div>
 ${BRAND.signature==="glaze"?`<p style="margin-top:1rem"><strong>Glaze customiser</strong> — preview a colourway:</p>
 <div class="swatches">${BRAND.variants.map(v=>`<button class="swatch" data-glaze="${v}" aria-label="Preview ${v} glaze" aria-pressed="${v===BRAND.variants[0]}" style="background:${glazeColors[v]}"></button>`).join("")}</div>
 <p id="glaze-name">Glaze: ${BRAND.variants[0]}</p><div class="wheel" aria-hidden="true"></div>`:""}
 <div class="field" style="margin-top:1rem"><label for="qty">Quantity</label>
 <input id="qty" type="number" min="1" max="9" value="1" style="width:110px"></div>
 <button class="btn" id="add-detail">Add to cart</button>
 <p style="color:var(--muted);margin-top:1rem">Demo product. In production this page would show live stock, delivery estimates and care details.</p></div>`;
 const sel=$("#variant");
 $$("[data-glaze]").forEach(s=>s.onclick=()=>{sel.value=s.dataset.glaze;
  $("#tint").style.background=glazeColors[s.dataset.glaze];
  $("#glaze-name").textContent="Glaze: "+s.dataset.glaze;
  $$("[data-glaze]").forEach(x=>x.setAttribute("aria-pressed",x===s));});
 if(BRAND.signature==="glaze")$("#tint").style.background=glazeColors[BRAND.variants[0]];
 $("#add-detail").onclick=()=>addToCart(p.id,sel.value,Math.max(1,Math.min(9,+$("#qty").value||1)));
 const rel=$("#related");if(rel){rel.innerHTML=PRODUCTS.filter(x=>x.id!==p.id).slice(0,4).map(cardHTML).join("");bindAdds(rel);}}
/* cart page */
function renderCartPage(){const el=$("#cart-items");if(!el)return;
 el.innerHTML=cart.length?cart.map(lineHTML).join(""):
  `<div class="empty"><h3>Your cart is empty</h3><p>Add something from the shop and it will appear here, saved in your browser.</p><a class="btn" href="shop.html">Browse the shop</a></div>`;
 bindLines(el);const s=$("#cart-summary");if(s)s.innerHTML=cart.length?totalsHTML():"";}
function initCartPage(){if(!$("#cart-items"))return;renderCartPage();
 const apply=$("#promo-apply");if(apply)apply.onclick=()=>{const v=$("#promo").value.trim().toUpperCase();
  if(v===BRAND.promo){promo=v;saveCart();refreshCartViews();toast("Promo applied: 10% off (demo)");}
  else{$("#promo-msg").textContent="That code is not valid. Hint: try "+BRAND.promo+" for this demo.";}};}
/* checkout */
function renderSummary(){const s=$("#summary");if(!s)return;
 s.innerHTML=cart.length?cart.map(i=>`<div class="row" style="display:flex;justify-content:space-between"><span>${i.name} (${i.variant}) × ${i.qty}</span><span>${money(i.price*i.qty)}</span></div>`).join("")+totalsHTML()
 :`<div class="empty"><p>Your cart is empty.</p><a class="btn" href="shop.html">Browse the shop</a></div>`;}
function initCheckout(){const form=$("#checkout-form");if(!form)return;renderSummary();let step=1;
 const show=n=>{step=n;$$(".checkout-step").forEach((s,i)=>s.hidden=i!==n-1);
  $$(".step").forEach((s,i)=>s.classList.toggle("active",i===n-1));};
 const valid=ids=>{let ok=true;ids.forEach(id=>{const f=$("#"+id);const bad=!f.value.trim()||(f.type==="email"&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.value));
   f.setAttribute("aria-invalid",bad);if(bad)ok=false;});
  $("#form-err").textContent=ok?"":"Please complete the highlighted fields with valid details.";return ok;};
 $("#to-step2").onclick=()=>{if(valid(["name","email"]))show(2);};
 $("#to-step3").onclick=()=>{if(valid(["address","city","postcode"]))show(3);};
 $("#back1").onclick=()=>show(1);$("#back2").onclick=()=>show(2);
 form.onsubmit=e=>{e.preventDefault();if(!cart.length){$("#form-err").textContent="Your cart is empty.";return;}
  if(!valid(["card","expiry","cvc"]))return;
  const ref="NM-"+Math.random().toString(36).slice(2,8).toUpperCase();
  const orders=store.get("orders",[]);const t=totals();
  orders.unshift({ref,date:new Date().toISOString().slice(0,10),name:$("#name").value,items:cart,total:t.total,status:"Demo order placed"});
  store.set("orders",orders);cart=[];promo="";saveCart();
  form.hidden=true;$("#summary-wrap").hidden=true;
  const c=$("#confirmation");c.hidden=false;
  c.innerHTML=`<span class="badge">Demo confirmation</span><h2 style="margin-top:1rem">Thank you — demo order ${ref}</h2>
  <p class="lede">No real payment was taken and nothing will be shipped. This order is saved in your browser so you can see it on the account page.</p>
  <a class="btn" href="account.html">View demo orders</a> <a class="btn ghost" href="shop.html">Keep browsing</a>`;};}
/* account */
function initAccount(){const el=$("#orders");if(!el)return;
 function render(){const orders=store.get("orders",[]);
  el.innerHTML=orders.length?orders.map((o,i)=>`<div class="order">
   <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:.6rem">
   <strong>Order ${o.ref}</strong><span class="badge">${o.status}</span></div>
   <p style="color:var(--muted)">${o.date} · ${o.name} · Total ${money(o.total)} (demo)</p>
   <ul>${o.items.map(x=>`<li>${x.name} (${x.variant}) × ${x.qty}</li>`).join("")}</ul>
   ${o.status!=="Cancelled"?`<button class="chip" data-cancel="${i}" style="margin-top:.7rem">Cancel demo order</button>`:""}
   </div>`).join("")+`<button class="btn ghost" id="clear-orders">Clear all demo orders</button>`
  :`<div class="empty"><h3>No demo orders yet</h3><p>Complete the demo checkout and your order will appear here, read back from localStorage.</p><a class="btn" href="shop.html">Browse the shop</a></div>`;
  el.querySelectorAll("[data-cancel]").forEach(b=>b.onclick=()=>{const o=store.get("orders",[]);
   o[+b.dataset.cancel].status="Cancelled";store.set("orders",o);render();toast("Demo order cancelled");});
  const cl=$("#clear-orders");if(cl)cl.onclick=()=>{store.set("orders",[]);render();toast("Demo orders cleared");};}
 render();}
/* contact */
function initContact(){const f=$("#contact-form");if(!f)return;
 f.onsubmit=e=>{e.preventDefault();const name=$("#c-name"),email=$("#c-email"),msg=$("#c-msg");
  if(!name.value.trim()||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value)||!msg.value.trim()){
   $("#c-err").textContent="Please add your name, a valid email and a message.";return;}
  const msgs=store.get("messages",[]);msgs.push({name:name.value,email:email.value,msg:msg.value,at:Date.now()});
  store.set("messages",msgs);f.reset();$("#c-err").textContent="";
  toast("Message saved in your browser (demo — nothing was sent)");};}
/* signatures */
function initQuiz(){const q=$("#quiz");if(!q)return;let pet="",need="";
 q.querySelectorAll("[data-pet]").forEach(b=>b.onclick=()=>{pet=b.dataset.pet;
  q.querySelectorAll("[data-pet]").forEach(x=>x.setAttribute("aria-pressed",x===b));update();});
 q.querySelectorAll("[data-need]").forEach(b=>b.onclick=()=>{need=b.dataset.need;
  q.querySelectorAll("[data-need]").forEach(x=>x.setAttribute("aria-pressed",x===b));update();});
 function update(){const go=$("#quiz-go");if(pet&&need){go.href=`shop.html?tag=${encodeURIComponent(pet)}&cat=${encodeURIComponent(need)}`;
  go.textContent=`Show ${need.toLowerCase()} picks for my ${pet.toLowerCase()}`;go.removeAttribute("aria-disabled");}
  else{go.textContent="Answer both questions to see picks";}}}
function initFinder(){const f=$("#finder");if(!f)return;
 $("#finder-go").onclick=()=>{const a=$("#f-activity").value,w=$("#f-weather").value;
  const cat=w==="Wet"?"Layers":w==="Cold"?"Layers":a==="Camping"?"Shelter":a==="Climbing"?"Packs":"Footwear";
  location.href=`shop.html?tag=${encodeURIComponent(a)}&cat=${encodeURIComponent(cat)}`;};} 
