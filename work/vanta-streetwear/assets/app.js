/* VANTA — demo store logic. All data lives in localStorage only. */
(function(){
"use strict";
var U=function(id,w){return "https://images.unsplash.com/photo-"+id+"?q=80&w="+(w||1000)+"&auto=format&fit=crop";};
var PRODUCTS=[
 {id:"static-hoodie",code:"VT-001",name:"Static Hoodie",cat:"Hoodies",price:148,tag:"New",sizes:["XS","S","M","L","XL"],out:["XS"],img:"1556821840-3a63f95609a7",alt:"1529139574466-a303027c1d8b",desc:"Heavyweight brushed-back fleece with a dropped shoulder, double-lined hood and a tonal chest tag. Cut boxy, worn loud.",fabric:"480gsm cotton / recycled poly fleece",fit:"Boxy, dropped shoulder"},
 {id:"acid-tag-tee",code:"VT-002",name:"Acid Tag Tee",cat:"Tees",price:68,tag:"New",sizes:["XS","S","M","L","XL"],out:[],img:"1521572163474-6864f9cf17ab",alt:"1583743814966-8936f5b7be1a",desc:"Garment-dyed tee with the VANTA tag printed oversized at the back. Ribbed collar that keeps its shape wash after wash.",fabric:"240gsm combed cotton jersey",fit:"Regular, slightly cropped"},
 {id:"grid-cargo",code:"VT-003",name:"Grid Cargo Pant",cat:"Bottoms",price:132,tag:"Low stock",sizes:["XS","S","M","L","XL"],out:["XL"],img:"1541099649105-f69ad21f3246",alt:"1542272604-787c3835535d",desc:"Six-pocket cargo in rigid twill with articulated knees, bungee hems and contrast bartacks at every stress point.",fabric:"Cotton twill, garment washed",fit:"Wide leg, tapered hem"},
 {id:"riot-shell",code:"VT-004",name:"Riot Shell Jacket",cat:"Outerwear",price:264,tag:"New",sizes:["S","M","L","XL"],out:[],img:"1591047139829-d91aecb6caea",alt:"1551028719-00167b16eac5",desc:"Matte three-layer shell with taped seams, storm placket and a two-way zip. Built for wet pavements and late trains.",fabric:"3-layer recycled nylon, taped seams",fit:"Relaxed, layering room"},
 {id:"mono-crew",code:"VT-005",name:"Mono Crewneck",cat:"Hoodies",price:118,tag:"",sizes:["XS","S","M","L","XL"],out:[],img:"1576566588028-4147f3842f27",alt:"1562157873-818bc0726f68",desc:"Loopback crewneck with raglan sleeves and a woven index label at the hem. The quiet one in the line-up.",fabric:"400gsm loopback cotton",fit:"Classic, true to size"},
 {id:"index-tee",code:"VT-006",name:"Index 006 Tee",cat:"Tees",price:62,tag:"",sizes:["XS","S","M","L","XL"],out:["M"],img:"1620799140408-edc6dcb6d633",alt:"1620799139507-2a76f79a2f4d",desc:"Numbered like everything we make. Small chest index, full spec sheet printed inside the back neck.",fabric:"220gsm cotton jersey",fit:"Regular"},
 {id:"concrete-denim",code:"VT-007",name:"Concrete Denim",cat:"Bottoms",price:156,tag:"",sizes:["S","M","L","XL"],out:[],img:"1542272604-787c3835535d",alt:"1541099649105-f69ad21f3246",desc:"14oz Japanese-style selvedge-look denim in a washed concrete grey. Straight through the leg, stacked at the shoe.",fabric:"14oz cotton denim",fit:"Straight, mid rise"},
 {id:"tag-cap",code:"VT-008",name:"Tag Cap",cat:"Accessories",price:44,tag:"New",sizes:["OS"],out:[],img:"1588850561407-ed78c282e89b",alt:"1521369909029-2afed882baee",desc:"Six-panel cap in dry canvas with an embroidered tag and adjustable webbing strap. One size, no apologies.",fabric:"Cotton canvas",fit:"One size, adjustable"},
 {id:"courier-pack",code:"VT-009",name:"Courier Pack",cat:"Accessories",price:124,tag:"",sizes:["OS"],out:[],img:"1553062407-98eeb64c6a62",alt:"1548036328-c9fa89d128fa",desc:"22L roll-top pack with a padded 15-inch laptop sleeve, side bottle pocket and reflective index print.",fabric:"Ballistic nylon, matte coating",fit:"22 litres"},
 {id:"night-runner",code:"VT-010",name:"Night Runner",cat:"Accessories",price:172,tag:"Low stock",sizes:["S","M","L"],out:["S"],img:"1549298916-b41d501d3772",alt:"1600185365483-26d7a4cc7519",desc:"Chunky-soled runner in monochrome mesh and suede with an acid heel tab. Sizes shown as S / M / L in this demo.",fabric:"Mesh, suede, EVA sole",fit:"True to size"},
 {id:"stencil-coat",code:"VT-011",name:"Stencil Overcoat",cat:"Outerwear",price:318,tag:"Sold out",sizes:["S","M","L","XL"],out:["S","M","L","XL"],soldOut:true,img:"1488161628813-04466f872be2",alt:"1520975954732-35dd22299614",desc:"Longline wool-blend overcoat with stencil lining and hidden snaps. This demo style is marked sold out.",fabric:"Wool blend, satin lining",fit:"Longline, oversized"},
 {id:"raw-hem-short",code:"VT-012",name:"Raw Hem Short",cat:"Bottoms",price:84,tag:"",sizes:["XS","S","M","L"],out:[],img:"1594633312681-425c7b97ccd1",alt:"1523381210434-271e8be1f52b",desc:"Knee-length short in dry canvas with a raw, fraying hem and oversized patch pockets.",fabric:"Dry cotton canvas",fit:"Wide, knee length"}
];
var POSTS=[
 {id:"drop-04-notes",no:"J-01",cat:"Drops",mins:4,date:"2026-12-18",title:"Inside Drop 04: grid lines & garment dye",img:"1441984904996-e0b6ba687e04",ex:"Why the new capsule is built on a 72-pixel grid, and what garment dye does to black cotton.",body:["Every VANTA capsule starts as a grid. Drop 04 takes the raw layout lines from our studio wall — tape, marker, measurements — and prints them straight onto cloth. Nothing is decorative for its own sake; each line marks where a pocket, seam or tag actually sits.","Garment dye is the second half of the story. Pieces are sewn first, then dyed as a finished garment, so seams take colour differently from flat panels. The result is black that reads as charcoal at the edges and ink at the centre — depth you cannot get from piece-dyed fabric.","The trade-off is control. Shrinkage has to be engineered into the pattern before dyeing, and every batch shifts slightly. We would rather ship that variation honestly than flatten it out. No two hoodies in the drop are pixel-identical, and that is the point."]},
 {id:"fit-guide",no:"J-02",cat:"Guides",mins:5,date:"2026-12-09",title:"How VANTA fits: boxy, wide, longline",img:"1445205170230-053b83016050",ex:"A plain-English guide to our three silhouettes, with the measurements that actually matter.",body:["Streetwear sizing is a mess, so here is ours in plain terms. Boxy means a dropped shoulder and a chest that runs roughly one size generous. Wide means volume through the leg with a controlled hem. Longline means length first — coats and tees cut to stack, not sit.","The measurement that matters most is chest width, taken flat under the armhole. Shoulder points lie on dropped styles; chest width does not. Every product page lists its fit in the spec table, and the size guide modal gives the full grid.","Between sizes? For hoodies and outerwear, size down for a cleaner line or stay true for the intended drape. For cargos and denim, stay true — the waist is engineered, the leg is where the volume lives."]},
 {id:"fabric-weights",no:"J-03",cat:"Fabric",mins:6,date:"2026-11-27",title:"480gsm: why heavyweight fleece wins",img:"1558769132-cb1aea458c5e",ex:"Grams per square metre, explained without the marketing fog.",body:["GSM is simply fabric weight: grams per square metre. A standard tee sits near 160gsm. Our tees run 220–240gsm, and the Static Hoodie uses 480gsm brushed-back fleece — roughly three tees thick.","Weight buys structure. Heavy fleece holds a hood shape, resists the sagging pocket problem, and drapes in folds instead of clinging. It also costs more to ship and takes longer to dry. We think the trade is worth it, and we print the weight on every spec sheet so you can judge for yourself.","Care matters more at this weight: wash cold, inside out, and dry flat or on a line. Tumble heat is what kills brushed fleece, not washing."]},
 {id:"studio-visit",no:"J-04",cat:"Studio",mins:4,date:"2026-11-14",title:"Studio notes: tags, stickers & index numbers",img:"1567401893414-76b7b1e5a7a5",ex:"The visual system behind the labels — borrowed from warehouse shelving and gig posters.",body:["VANTA's graphics come from two places: warehouse shelving labels and photocopied gig posters. Index numbers, hard borders, one acid accent, nothing rounded. If it cannot survive being printed in one colour on a sticker, it does not ship.","That constraint keeps us honest. A design that needs gradients and shadows to work is usually hiding a weak idea. The tag, the grid and the number have to carry it alone.","You will see the same system across this site: hard edges, mono labels, sticker motifs. It is a demo storefront, but the design rules are the real ones we would hand to a client."]},
 {id:"care-guide",no:"J-05",cat:"Guides",mins:3,date:"2026-10-30",title:"Make black stay black: a care guide",img:"1544441893-675973e31985",ex:"Cold water, inside out, no tumble. The short version, plus the why.",body:["Black fades because dye leaves the fibre a little more each wash, and heat speeds it up. Cold water, a gentle cycle and turning garments inside out slows that loss dramatically.","Skip fabric softener on fleece and technical shells — it coats fibres and dulls both softness and water resistance. A small amount of liquid detergent is enough; powder can leave residue on dark cloth.","Dry in shade. Direct sun bleaches black faster than any wash. Follow those three rules and a heavyweight hoodie will still look intentional in three years."]},
 {id:"drop-calendar",no:"J-06",cat:"Drops",mins:3,date:"2026-10-16",title:"How our drop calendar works",img:"1483985988355-763728e1935b",ex:"Small capsules, fixed dates, no fake scarcity theatre.",body:["We release small capsules on fixed dates rather than endless seasonal ranges. Each drop is numbered, dated and archived when it sells through — the journal keeps the record.","What we will not do is fake scarcity: no invented countdown pressure beyond the real release date, no made-up sell-out claims, no inflated 'was' prices. If a style is marked sold out, it is sold out.","The drops page on this concept site shows the format: a real countdown to the next release and a notify list. In production that list would connect to an email provider; here it saves to your browser only, and says so."]}
];
var LOOKS=[
 {img:"1515886657613-9f3515b0c78f",title:"Look 01 — Static / Grid",note:"Static Hoodie + Grid Cargo"},
 {img:"1529139574466-a303027c1d8b",title:"Look 02 — Acid Tag",note:"Acid Tag Tee, worn oversized"},
 {img:"1488161628813-04466f872be2",title:"Look 03 — Longline",note:"Stencil Overcoat, archive"},
 {img:"1552374196-1ab2a1c593e8",title:"Look 04 — Mono",note:"Mono Crewneck + Concrete Denim"},
 {img:"1539109136881-3be0616acf4b",title:"Look 05 — Riot Shell",note:"Riot Shell Jacket, storm fit"},
 {img:"1509631179647-0177331693ae",title:"Look 06 — Night Runner",note:"Night Runner + Raw Hem Short"},
 {img:"1496747611176-843222e1e57c",title:"Look 07 — Index",note:"Index 006 Tee, full spec print"}
];
/* storage */
function load(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d;}catch(e){return d;}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
var cart=load("vanta_cart",[]), wishlist=load("vanta_wishlist",[]);
function byId(id){return PRODUCTS.filter(function(p){return p.id===id;})[0];}
function money(n){return "$"+n.toFixed(2);}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
/* toast */
var toastEl;
function toast(msg){if(!toastEl){toastEl=document.createElement("div");toastEl.className="toast";toastEl.setAttribute("role","status");document.body.appendChild(toastEl);}toastEl.textContent=msg;toastEl.classList.add("show");clearTimeout(toastEl._t);toastEl._t=setTimeout(function(){toastEl.classList.remove("show");},3200);}
/* header counts + drawers */
function cartCount(){return cart.reduce(function(a,l){return a+l.qty;},0);}
function syncCounts(){document.querySelectorAll("[data-cart-count]").forEach(function(e){e.textContent=cartCount();});document.querySelectorAll("[data-wish-count]").forEach(function(e){e.textContent=wishlist.length;});}
var lastFocus=null;
function openDrawer(id){var d=document.getElementById(id);if(!d)return;lastFocus=document.activeElement;d.classList.add("open");d.setAttribute("aria-hidden","false");var b=document.querySelector('[aria-controls="'+id+'"]');if(b)b.setAttribute("aria-expanded","true");var f=d.querySelector("button,a");if(f)f.focus();}
function closeDrawer(d){d.classList.remove("open");d.setAttribute("aria-hidden","true");var b=document.querySelector('[aria-controls="'+d.id+'"]');if(b)b.setAttribute("aria-expanded","false");if(lastFocus&&lastFocus.focus)lastFocus.focus();}
function renderCart(){
 var box=document.getElementById("cartLines");if(!box)return;
 var foot=document.getElementById("cartFoot");
 if(!cart.length){box.innerHTML='<div style="padding:36px 22px;text-align:center"><p class="mono">Cart is empty</p><p style="margin:12px 0 20px">Nothing tagged yet. The shop is that way.</p><a class="btn" href="shop.html">Shop the drop</a></div>';if(foot)foot.style.display="none";return;}
 if(foot)foot.style.display="";
 box.innerHTML=cart.map(function(l,i){var p=byId(l.id);if(!p)return"";
  return '<div class="cart-line"><img src="'+U(p.img,300)+'" alt="'+esc(p.name)+'"><div style="flex:1"><h3>'+esc(p.name)+'</h3><p class="mono" style="font-size:.7rem">'+p.code+' · Size '+esc(l.size)+'</p><p class="price" style="margin:6px 0">'+money(p.price*l.qty)+'</p><span class="mini-qty"><button type="button" data-dec="'+i+'" aria-label="Decrease quantity of '+esc(p.name)+'">−</button><output aria-label="Quantity">'+l.qty+'</output><button type="button" data-inc="'+i+'" aria-label="Increase quantity of '+esc(p.name)+'">+</button></span> <button type="button" class="linklike" data-rm="'+i+'">Remove</button></div></div>';}).join("");
 var sub=cart.reduce(function(a,l){var p=byId(l.id);return a+(p?p.price*l.qty:0);},0);
 var el=document.getElementById("cartSubtotal");if(el)el.textContent=money(sub);
 box.querySelectorAll("[data-inc]").forEach(function(b){b.onclick=function(){cart[+b.dataset.inc].qty=Math.min(9,cart[+b.dataset.inc].qty+1);persistCart();};});
 box.querySelectorAll("[data-dec]").forEach(function(b){b.onclick=function(){var i=+b.dataset.dec;cart[i].qty--;if(cart[i].qty<1)cart.splice(i,1);persistCart();};});
 box.querySelectorAll("[data-rm]").forEach(function(b){b.onclick=function(){cart.splice(+b.dataset.rm,1);persistCart();toast("Removed from cart.");};});
}
function persistCart(){save("vanta_cart",cart);syncCounts();renderCart();}
function addToCart(id,size,qty){
 var line=cart.filter(function(l){return l.id===id&&l.size===size;})[0];
 if(line)line.qty=Math.min(9,line.qty+qty);else cart.push({id:id,size:size,qty:qty});
 persistCart();toast("Added to cart — "+byId(id).name+" ("+size+"). Demo cart, saved in your browser.");
 openDrawer("cartDrawer");
}
function toggleWish(id,btn){
 var i=wishlist.indexOf(id);
 if(i>-1){wishlist.splice(i,1);toast("Removed from wishlist.");}else{wishlist.push(id);toast("Saved to wishlist (this browser only).");}
 save("vanta_wishlist",wishlist);syncCounts();
 document.querySelectorAll('[data-wish="'+id+'"]').forEach(function(b){b.setAttribute("aria-pressed",wishlist.indexOf(id)>-1?"true":"false");b.textContent=wishlist.indexOf(id)>-1?"♥":"♡";});
}
/* product card */
function cardHTML(p){
 var wished=wishlist.indexOf(p.id)>-1;
 var tag=p.soldOut?'<span class="sticker red tag">Sold out</span>':(p.tag?'<span class="sticker tag">'+esc(p.tag)+'</span>':"");
 return '<article class="card reveal"><div class="card-media">'+tag+
 '<button type="button" class="wish" data-wish="'+p.id+'" aria-pressed="'+wished+'" aria-label="Save '+esc(p.name)+' to wishlist">'+(wished?"♥":"♡")+'</button>'+
 '<a href="product.html?id='+p.id+'" aria-label="View '+esc(p.name)+'"><img class="main" src="'+U(p.img,800)+'" alt="'+esc(p.name)+' — '+esc(p.cat)+' product photo" loading="lazy"><img class="alt" src="'+U(p.alt,800)+'" alt="" aria-hidden="true" loading="lazy"></a>'+
 (p.soldOut?'<div class="soldout-veil"><span>SOLD OUT</span></div>':"")+
 '<span class="code">'+p.code+'</span></div><div class="card-body"><p class="mono" style="font-size:.68rem;color:var(--grey)">'+esc(p.cat)+' · '+esc(p.fit)+'</p>'+
 '<h3><a href="product.html?id='+p.id+'">'+esc(p.name)+'</a></h3><div class="card-row"><p class="price">'+money(p.price)+'<small>Demo price</small></p>'+
 (p.soldOut?'<button class="quick" type="button" disabled>Sold out</button>':'<a class="quick" href="product.html?id='+p.id+'">View / sizes</a>')+
 '</div></div></article>';
}
function bindCards(scope){
 (scope||document).querySelectorAll("[data-wish]").forEach(function(b){b.onclick=function(){toggleWish(b.dataset.wish,b);};});
 observeReveals(scope);
}
/* reveals */
var io=("IntersectionObserver" in window&&!reduced)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}});},{threshold:.12}):null;
function observeReveals(scope){(scope||document).querySelectorAll(".reveal:not(.in),.clip:not(.in)").forEach(function(el){if(io)io.observe(el);else el.classList.add("in");});}
/* countdown: next Friday at least 7 days out, 18:00 local — computed in JS */
function dropDate(){var d=new Date();d.setHours(18,0,0,0);var add=(5-d.getDay()+7)%7;if(add<7)add+=7;d.setDate(d.getDate()+add);return d;}
var DROP=dropDate();
function pad(n){return (n<10?"0":"")+n;}
function tickCountdown(){
 var els=document.querySelectorAll("[data-countdown]");if(!els.length)return;
 var diff=Math.max(0,DROP-new Date());
 var dd=Math.floor(diff/864e5),hh=Math.floor(diff/36e5)%24,mm=Math.floor(diff/6e4)%60,ss=Math.floor(diff/1e3)%60;
 els.forEach(function(el){
  var set=function(k,v){var n=el.querySelector('[data-cd="'+k+'"]');if(n)n.textContent=pad(v);};
  set("d",dd);set("h",hh);set("m",mm);set("s",ss);
 });
 document.querySelectorAll("[data-drop-date]").forEach(function(el){el.textContent=DROP.toLocaleDateString(undefined,{weekday:"long",day:"numeric",month:"long",year:"numeric"})+" · 18:00 local time";});
 var sr=document.getElementById("cdSr");if(sr)sr.textContent="Next demo drop in "+dd+" days, "+hh+" hours and "+mm+" minutes.";
}
/* validation helpers */
function setInvalid(input,bad){var f=input.closest(".field");if(f)f.classList.toggle("invalid",bad);input.setAttribute("aria-invalid",bad?"true":"false");return !bad;}
function validEmail(v){return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());}
function req(input,min){return setInvalid(input,input.value.trim().length<(min||2));}
function emailField(input){return setInvalid(input,!validEmail(input.value));}
/* ---------- page modules ---------- */
function initHome(){
 var feat=document.getElementById("featuredGrid");
 if(feat){feat.innerHTML=PRODUCTS.filter(function(p){return !p.soldOut;}).slice(0,4).map(cardHTML).join("");bindCards(feat);}
 var j=document.getElementById("journalTeaser");
 if(j)j.innerHTML=POSTS.slice(0,3).map(postHTML).join("");
}
function postHTML(p){
 return '<article class="post reveal"><img src="'+U(p.img,900)+'" alt="'+esc(p.title)+' — journal image" loading="lazy"><div><p class="mono" style="font-size:.7rem"><span class="idx">'+p.no+'</span> '+esc(p.cat)+' · '+p.mins+' min read</p><h3><a href="article.html?id='+p.id+'">'+esc(p.title)+'</a></h3><p>'+esc(p.ex)+'</p><p style="margin-top:auto"><a class="linklike" href="article.html?id='+p.id+'">Read article →</a></p></div></article>';
}
function initShop(){
 var grid=document.getElementById("shopGrid");if(!grid)return;
 var q=document.getElementById("shopSearch"),sizeSel=document.getElementById("sizeFilter"),sortSel=document.getElementById("sortSel"),count=document.getElementById("resultCount");
 var cat="All";
 var params=new URLSearchParams(location.search);if(params.get("cat"))cat=params.get("cat");
 document.querySelectorAll("[data-cat]").forEach(function(b){
   b.setAttribute("aria-pressed",b.dataset.cat===cat?"true":"false");
   b.onclick=function(){cat=b.dataset.cat;document.querySelectorAll("[data-cat]").forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false");});render();};
 });
 function render(){
  var term=q.value.trim().toLowerCase(),size=sizeSel.value;
  var list=PRODUCTS.filter(function(p){
    if(cat!=="All"&&p.cat!==cat)return false;
    if(size!=="All"&&(p.sizes.indexOf(size)<0||p.out.indexOf(size)>-1))return false;
    if(term&&(p.name+" "+p.cat+" "+p.code).toLowerCase().indexOf(term)<0)return false;
    return true;
  });
  if(sortSel.value==="low")list.sort(function(a,b){return a.price-b.price;});
  if(sortSel.value==="high")list.sort(function(a,b){return b.price-a.price;});
  if(sortSel.value==="name")list.sort(function(a,b){return a.name.localeCompare(b.name);});
  count.textContent=list.length+" of "+PRODUCTS.length+" styles (demo catalogue)";
  grid.innerHTML=list.length?list.map(cardHTML).join(""):'<div class="empty" style="grid-column:1/-1"><h3>No matches</h3><p>Nothing in the demo catalogue fits that combination.</p><p style="margin-top:18px"><button class="btn ghost" type="button" id="clearFilters">Clear search &amp; filters</button></p></div>';
  bindCards(grid);
  var c=document.getElementById("clearFilters");
  if(c)c.onclick=function(){q.value="";sizeSel.value="All";sortSel.value="featured";cat="All";document.querySelectorAll("[data-cat]").forEach(function(x){x.setAttribute("aria-pressed",x.dataset.cat==="All"?"true":"false");});render();};
 }
 [q,sizeSel,sortSel].forEach(function(el){el.addEventListener("input",render);el.addEventListener("change",render);});
 render();
}
function initProduct(){
 var root=document.getElementById("pdpRoot");if(!root)return;
 var id=new URLSearchParams(location.search).get("id")||PRODUCTS[0].id;
 var p=byId(id)||PRODUCTS[0];
 document.title=p.name+" ("+p.code+") — VANTA | Novelle Media Portfolio Concept";
 var chosen=null,qty=1,wished=wishlist.indexOf(p.id)>-1;
 root.innerHTML=
 '<div class="pdp-media clip"><span class="sticker" style="position:absolute;top:14px;left:14px;z-index:3">'+p.code+'</span>'+(p.soldOut?'<div class="soldout-veil"><span>SOLD OUT</span></div>':"")+'<img id="pdpImg" src="'+U(p.img,1200)+'" alt="'+esc(p.name)+' — main product photo"></div>'+
 '<div><p class="mono"><span class="idx">'+p.code+'</span> '+esc(p.cat)+' · Demo product</p>'+
 '<h1><span class="glitch" data-text="'+esc(p.name)+'">'+esc(p.name)+'</span></h1>'+
 '<p class="price" style="font-size:1.5rem">'+money(p.price)+' <small style="display:inline">Demo price — no real sale</small></p>'+
 '<p style="margin:18px 0;max-width:52ch">'+esc(p.desc)+'</p>'+
 '<div class="field" id="sizeField"><label id="sizeLabel">Select size '+(p.soldOut?"(sold out)":"— required")+'</label><div class="sizes" role="group" aria-labelledby="sizeLabel">'+
 p.sizes.map(function(s){var out=p.out.indexOf(s)>-1;return '<button type="button" class="size-btn" data-size="'+s+'" aria-pressed="false" '+(out?"disabled":"")+' aria-label="Size '+s+(out?" — sold out":"")+'">'+s+'</button>';}).join("")+
 '</div><p class="err" role="alert">Choose a size before adding to cart.</p></div>'+
 '<p><button type="button" class="linklike" id="sizeGuideBtn" aria-haspopup="dialog">Size guide</button></p>'+
 '<div style="display:flex;gap:14px;flex-wrap:wrap;align-items:center;margin:22px 0"><span class="qty"><button type="button" id="qDec" aria-label="Decrease quantity">−</button><output id="qOut" aria-label="Quantity">1</output><button type="button" id="qInc" aria-label="Increase quantity">+</button></span>'+
 '<button type="button" class="btn" id="addBtn" '+(p.soldOut?"disabled":"")+'>'+(p.soldOut?"Sold out":"Add to cart")+'</button>'+
 '<button type="button" class="btn ghost" data-wish="'+p.id+'" aria-pressed="'+wished+'">'+(wished?"♥ Wishlisted":"♡ Wishlist")+'</button></div>'+
 '<dl class="spec"><div><dt>Fabric</dt><dd>'+esc(p.fabric)+'</dd></div><div><dt>Fit</dt><dd>'+esc(p.fit)+'</dd></div><div><dt>Style code</dt><dd>'+p.code+'</dd></div><div><dt>Availability</dt><dd>'+(p.soldOut?"Sold out (demo state)":"In stock (demo state)")+'</dd></div></dl></div>';
 /* thumbs row under media */
 var media=root.querySelector(".pdp-media");
 var thumbs=document.createElement("div");thumbs.className="pdp-thumbs";
 thumbs.innerHTML='<button type="button" aria-pressed="true" data-src="'+U(p.img,1200)+'"><img src="'+U(p.img,500)+'" alt="View main photo of '+esc(p.name)+'"></button><button type="button" aria-pressed="false" data-src="'+U(p.alt,1200)+'"><img src="'+U(p.alt,500)+'" alt="View alternate photo of '+esc(p.name)+'"></button>';
 media.parentNode.insertBefore(thumbs,media.nextSibling);
 var col=document.createElement("div");media.parentNode.insertBefore(col,media);col.appendChild(media);col.appendChild(thumbs);
 thumbs.querySelectorAll("button").forEach(function(b){b.onclick=function(){document.getElementById("pdpImg").src=b.dataset.src;thumbs.querySelectorAll("button").forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false");});};});
 root.querySelectorAll(".size-btn:not([disabled])").forEach(function(b){b.onclick=function(){chosen=b.dataset.size;root.querySelectorAll(".size-btn").forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false");});document.getElementById("sizeField").classList.remove("invalid");};});
 var qOut=document.getElementById("qOut");
 document.getElementById("qInc").onclick=function(){qty=Math.min(9,qty+1);qOut.textContent=qty;};
 document.getElementById("qDec").onclick=function(){qty=Math.max(1,qty-1);qOut.textContent=qty;};
 var add=document.getElementById("addBtn");
 if(add&&!p.soldOut)add.onclick=function(){
   if(!chosen){document.getElementById("sizeField").classList.add("invalid");var f=root.querySelector(".size-btn:not([disabled])");if(f)f.focus();toast("Pick a size first.");return;}
   addToCart(p.id,chosen,qty);
 };
 bindCards(root);
 var rel=document.getElementById("relatedGrid");
 if(rel){rel.innerHTML=PRODUCTS.filter(function(x){return x.cat===p.cat&&x.id!==p.id;}).concat(PRODUCTS.filter(function(x){return x.cat!==p.cat;})).slice(0,4).map(cardHTML).join("");bindCards(rel);}
 var modal=document.getElementById("sizeModal");
 document.getElementById("sizeGuideBtn").onclick=function(){lastFocus=document.activeElement;modal.classList.add("open");modal.querySelector(".xbtn").focus();};
 modal.querySelectorAll("[data-close-modal]").forEach(function(b){b.onclick=function(){modal.classList.remove("open");if(lastFocus)lastFocus.focus();};});
 observeReveals(document);
}
function initLookbook(){
 var track=document.getElementById("lbTrack");if(!track)return;
 track.innerHTML=LOOKS.map(function(l,i){return '<figure class="lb-slide"><img src="'+U(l.img,1400)+'" alt="'+esc(l.title)+' — lookbook photo" draggable="false"><figcaption class="lb-cap"><div><p>Drop 04 · '+(i+1)+' / '+LOOKS.length+'</p><h3>'+esc(l.title)+'</h3></div><span class="sticker">'+esc(l.note)+'</span></figcaption></figure>';}).join("");
 var idx=0,vp=document.getElementById("lbViewport"),bar=document.getElementById("lbBar"),label=document.getElementById("lbLabel");
 function slideW(){var s=track.children[0];return s?s.getBoundingClientRect().width:vp.clientWidth;}
 function go(i){idx=Math.max(0,Math.min(LOOKS.length-1,i));track.style.transform="translateX("+(-idx*slideW())+"px)";bar.style.width=((idx+1)/LOOKS.length*100)+"%";label.textContent="Look "+(idx+1)+" of "+LOOKS.length+" — "+LOOKS[idx].title;}
 document.getElementById("lbPrev").onclick=function(){go(idx-1);};
 document.getElementById("lbNext").onclick=function(){go(idx+1);};
 vp.addEventListener("keydown",function(e){if(e.key==="ArrowRight"){e.preventDefault();go(idx+1);}if(e.key==="ArrowLeft"){e.preventDefault();go(idx-1);}});
 var startX=null,dx=0;
 vp.addEventListener("pointerdown",function(e){startX=e.clientX;dx=0;track.classList.add("dragging");vp.setPointerCapture(e.pointerId);});
 vp.addEventListener("pointermove",function(e){if(startX===null)return;dx=e.clientX-startX;track.style.transform="translateX("+(-idx*slideW()+dx)+"px)";});
 function endDrag(){if(startX===null)return;track.classList.remove("dragging");if(dx<-60)go(idx+1);else if(dx>60)go(idx-1);else go(idx);startX=null;dx=0;}
 vp.addEventListener("pointerup",endDrag);vp.addEventListener("pointercancel",endDrag);
 window.addEventListener("resize",function(){go(idx);});
 go(0);
 var grid=document.getElementById("lookGrid");
 if(grid)grid.innerHTML=LOOKS.map(function(l,i){return '<button type="button" class="card" data-look="'+i+'" style="text-align:left;padding:0"><span class="card-media" style="display:block"><img class="main" src="'+U(l.img,700)+'" alt="'+esc(l.title)+' thumbnail" loading="lazy"><span class="code">0'+(i+1)+'</span></span><span class="card-body"><h3 style="font-size:1.1rem">'+esc(l.title)+'</h3><span class="mono" style="font-size:.68rem">'+esc(l.note)+'</span></span></button>';}).join("");
 if(grid)grid.querySelectorAll("[data-look]").forEach(function(b){b.onclick=function(){go(+b.dataset.look);vp.scrollIntoView({behavior:reduced?"auto":"smooth",block:"center"});vp.focus();};});
}
function initDrops(){
 var form=document.getElementById("notifyForm");if(!form)return;
 var grid=document.getElementById("dropGrid");
 if(grid){grid.innerHTML=PRODUCTS.filter(function(p){return p.tag==="New"||p.tag==="Low stock";}).slice(0,4).map(cardHTML).join("");bindCards(grid);}
 form.addEventListener("submit",function(e){
  e.preventDefault();
  var name=document.getElementById("nName"),email=document.getElementById("nEmail"),pref=document.getElementById("nPref");
  var ok=[req(name),emailField(email)].every(Boolean);
  if(!ok){form.querySelector(".invalid input").focus();return;}
  var list=load("vanta_notify",[]);
  if(list.some(function(n){return n.email===email.value.trim().toLowerCase();})){toast("That email is already on the demo notify list.");return;}
  list.push({id:"N-"+Date.now().toString(36).toUpperCase(),name:name.value.trim(),email:email.value.trim().toLowerCase(),pref:pref.value,drop:"Drop 04 — "+DROP.toDateString(),at:new Date().toISOString()});
  save("vanta_notify",list);
  form.reset();
  document.getElementById("notifyDone").hidden=false;
  toast("You're on the demo notify list. Saved in this browser only.");
 });
}
function initJournal(){
 var grid=document.getElementById("journalGrid");if(!grid)return;
 var cat="All";
 function render(){var list=POSTS.filter(function(p){return cat==="All"||p.cat===cat;});
  grid.innerHTML=list.map(postHTML).join("");bindCards(grid);
  document.getElementById("journalCount").textContent=list.length+" article"+(list.length===1?"":"s");}
 document.querySelectorAll("[data-jcat]").forEach(function(b){b.onclick=function(){cat=b.dataset.jcat;document.querySelectorAll("[data-jcat]").forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false");});render();};});
 render();
}
function initArticle(){
 var root=document.getElementById("articleRoot");if(!root)return;
 var id=new URLSearchParams(location.search).get("id")||POSTS[0].id;
 var p=POSTS.filter(function(x){return x.id===id;})[0]||POSTS[0];
 document.title=p.title+" — VANTA Journal | Novelle Media Portfolio Concept";
 var d=new Date(p.date+"T12:00:00").toLocaleDateString(undefined,{day:"numeric",month:"long",year:"numeric"});
 root.innerHTML='<div class="wrap" style="padding-top:clamp(36px,6vw,64px);padding-bottom:28px"><p class="mono"><span class="idx">'+p.no+'</span> '+esc(p.cat)+' · '+d+' · '+p.mins+' min read</p><h1 style="font-family:var(--disp);font-size:clamp(2.8rem,7vw,6rem);line-height:.92;text-transform:uppercase;max-width:14ch;margin-top:14px">'+esc(p.title)+'</h1><p style="max-width:58ch;margin-top:18px;font-size:1.1rem">'+esc(p.ex)+'</p></div>'+
 '<div class="article-hero clip"><img src="'+U(p.img,1600)+'" alt="'+esc(p.title)+' — article header image"></div>'+
 '<div class="prose"><p>'+esc(p.body[0])+'</p><div class="pull">Hard edges. One acid accent. Nothing rounded.</div><h2>The detail</h2><p>'+esc(p.body[1])+'</p><p>'+esc(p.body[2])+'</p><p class="mono" style="margin-top:36px"><a class="linklike" href="journal.html">← Back to journal</a></p></div>';
 var rel=document.getElementById("articleRelated");
 if(rel){rel.innerHTML=POSTS.filter(function(x){return x.id!==p.id;}).slice(0,3).map(postHTML).join("");bindCards(rel);}
 observeReveals(document);
}
/* checkout */
function totals(promo,delivery){
 var sub=cart.reduce(function(a,l){var p=byId(l.id);return a+(p?p.price*l.qty:0);},0);
 var disc=promo==="VANTA10"?sub*0.10:0;
 var ship=delivery==="express"?14:(sub-disc>=150||sub===0?0:6);
 var tax=(sub-disc)*0.08;
 return{sub:sub,disc:disc,ship:ship,tax:tax,total:sub-disc+ship+tax};
}
function initCheckout(){
 var root=document.getElementById("checkoutRoot");if(!root)return;
 if(!cart.length){root.innerHTML='<div class="empty"><h3>Cart is empty</h3><p>Add something from the demo shop before checking out.</p><p style="margin-top:20px"><a class="btn" href="shop.html">Go to shop</a></p></div>';return;}
 var step=1,promo="";
 function summaryHTML(){
  var del=(document.querySelector('input[name="delivery"]:checked')||{}).value||"standard";
  var t=totals(promo,del);
  return '<h2>Order summary</h2>'+cart.map(function(l){var p=byId(l.id);return '<div class="sum-row"><span>'+esc(p.name)+' <span class="mono" style="font-size:.68rem">('+esc(l.size)+' × '+l.qty+')</span></span><span>'+money(p.price*l.qty)+'</span></div>';}).join("")+
  '<div class="field" style="margin-top:18px"><label for="promo">Promo code (try VANTA10)</label><div style="display:flex;gap:10px"><input id="promo" type="text" placeholder="VANTA10" value="'+esc(promo)+'" autocomplete="off"><button type="button" class="quick" id="applyPromo" style="flex:none">Apply</button></div><p class="err" id="promoErr">That code is not recognised in this demo.</p></div>'+
  '<div class="sum-row"><span>Subtotal (demo prices)</span><span>'+money(t.sub)+'</span></div>'+
  (t.disc?'<div class="sum-row"><span>Promo VANTA10 (−10%)</span><span>−'+money(t.disc)+'</span></div>':"")+
  '<div class="sum-row"><span>Delivery</span><span>'+(t.ship===0?"Free":money(t.ship))+'</span></div>'+
  '<div class="sum-row"><span>Tax (8% demo rate)</span><span>'+money(t.tax)+'</span></div>'+
  '<div class="sum-row total"><span>Total</span><span>'+money(t.total)+'</span></div>'+
  '<p class="mono" style="font-size:.68rem;margin-top:12px">Demo checkout — no payment is taken, nothing is shipped. Order saves to this browser only.</p>';
 }
 function paintSummary(){var s=document.getElementById("summaryBox");s.innerHTML=summaryHTML();
  document.getElementById("applyPromo").onclick=function(){
   var v=document.getElementById("promo").value.trim().toUpperCase();
   if(v==="VANTA10"||v===""){promo=v;paintSummary();if(v)toast("VANTA10 applied — 10% off demo subtotal.");}
   else{var f=document.getElementById("promo").closest(".field");f.classList.add("invalid");}
  };}
 function showStep(n){
  step=n;
  document.querySelectorAll("[data-step-panel]").forEach(function(p){p.hidden=+p.dataset.stepPanel!==n;});
  document.querySelectorAll("[data-step-tab]").forEach(function(t){var i=+t.dataset.stepTab;t.className=i===n?"on":(i<n?"done":"");});
  paintSummary();
  var h=document.querySelector('[data-step-panel="'+n+'"] h2');if(h){h.setAttribute("tabindex","-1");h.focus({preventScroll:true});}
  window.scrollTo({top:0,behavior:reduced?"auto":"smooth"});
 }
 document.getElementById("toStep2").onclick=function(){
  var ok=[req(document.getElementById("cName")),emailField(document.getElementById("cEmail")),req(document.getElementById("cPhone"),7)].every(Boolean);
  if(ok)showStep(2);else document.querySelector('[data-step-panel="1"] .invalid input').focus();
 };
 document.getElementById("back1").onclick=function(){showStep(1);};
 document.getElementById("toStep3").onclick=function(){
  var ok=[req(document.getElementById("cAddr"),6),req(document.getElementById("cCity")),req(document.getElementById("cPost"),3),req(document.getElementById("cCountry"))].every(Boolean);
  if(ok){buildReview();showStep(3);}else document.querySelector('[data-step-panel="2"] .invalid input').focus();
 };
 document.getElementById("back2").onclick=function(){showStep(2);};
 document.querySelectorAll('input[name="delivery"]').forEach(function(r){r.addEventListener("change",paintSummary);});
 function buildReview(){
  var del=document.querySelector('input[name="delivery"]:checked').value;
  document.getElementById("reviewBox").innerHTML='<div class="notice plain" style="margin-top:0"><strong>Review (demo):</strong> '+esc(document.getElementById("cName").value)+' · '+esc(document.getElementById("cEmail").value)+'<br>'+esc(document.getElementById("cAddr").value)+', '+esc(document.getElementById("cCity").value)+' '+esc(document.getElementById("cPost").value)+', '+esc(document.getElementById("cCountry").value)+'<br>Delivery: '+(del==="express"?"Express (demo)":"Standard (demo)")+'</div>';
 }
 document.getElementById("placeOrder").onclick=function(){
  var card=document.getElementById("payCard"),exp=document.getElementById("payExp"),cvc=document.getElementById("payCvc");
  var okCard=setInvalid(card,card.value.replace(/\D/g,"").length<12);
  var okExp=setInvalid(exp,!/^(0[1-9]|1[0-2])\/\d{2}$/.test(exp.value.trim()));
  var okCvc=setInvalid(cvc,!/^\d{3,4}$/.test(cvc.value.trim()));
  if(![okCard,okExp,okCvc].every(Boolean)){document.querySelector('[data-step-panel="3"] .invalid input').focus();return;}
  var del=document.querySelector('input[name="delivery"]:checked').value;
  var t=totals(promo,del);
  var ref="VT-"+Math.random().toString(36).slice(2,8).toUpperCase();
  var orders=load("vanta_orders",[]);
  orders.unshift({ref:ref,status:"Confirmed (demo)",at:new Date().toISOString(),name:document.getElementById("cName").value.trim(),email:document.getElementById("cEmail").value.trim(),city:document.getElementById("cCity").value.trim(),delivery:del,promo:promo||"—",items:cart.map(function(l){var p=byId(l.id);return{name:p.name,code:p.code,size:l.size,qty:l.qty,price:p.price};}),subtotal:+t.sub.toFixed(2),discount:+t.disc.toFixed(2),shipping:+t.ship.toFixed(2),tax:+t.tax.toFixed(2),total:+t.total.toFixed(2)});
  save("vanta_orders",orders);
  cart=[];persistCart();
  root.innerHTML='<div class="panel-box" style="text-align:center;padding:56px 28px"><span class="sticker" style="font-size:.85rem">Demo order confirmed</span><h2 style="font-size:clamp(2.4rem,6vw,4rem);margin:20px 0 10px">Tagged. <span class="acid">Done.</span></h2><p>Your demo reference is <strong class="mono" style="font-size:1.15rem">'+ref+'</strong></p><p style="max-width:52ch;margin:16px auto">No payment was taken and nothing will be shipped — this is a Novelle Media portfolio concept. The order is saved in this browser and appears on your dashboard.</p><p style="display:flex;gap:14px;justify-content:center;flex-wrap:wrap;margin-top:24px"><a class="btn" href="dashboard.html">View dashboard</a><a class="btn ghost" href="shop.html">Keep shopping</a></p></div>';
  window.scrollTo({top:0,behavior:reduced?"auto":"smooth"});
 };
 showStep(1);
}
function initContact(){
 var form=document.getElementById("contactForm");if(!form)return;
 form.addEventListener("submit",function(e){
  e.preventDefault();
  var name=document.getElementById("kName"),email=document.getElementById("kEmail"),topic=document.getElementById("kTopic"),msg=document.getElementById("kMsg");
  var ok=[req(name),emailField(email),req(msg,10)].every(Boolean);
  if(!ok){form.querySelector(".invalid input,.invalid textarea").focus();return;}
  var list=load("vanta_enquiries",[]);
  var ref="ENQ-"+Math.random().toString(36).slice(2,7).toUpperCase();
  list.unshift({ref:ref,name:name.value.trim(),email:email.value.trim(),topic:topic.value,message:msg.value.trim(),at:new Date().toISOString()});
  save("vanta_enquiries",list);form.reset();
  var done=document.getElementById("contactDone");done.hidden=false;done.innerHTML="<strong>Enquiry saved (demo).</strong> Reference "+ref+". In production this would email the studio; here it is stored in your browser and listed on the dashboard.";
  toast("Enquiry saved — "+ref);
 });
}
function fmtDate(iso){return new Date(iso).toLocaleString(undefined,{day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"});}
function initDashboard(){
 var root=document.getElementById("dashRoot");if(!root)return;
 var tab="orders";
 function data(){return{orders:load("vanta_orders",[]),notify:load("vanta_notify",[]),enquiries:load("vanta_enquiries",[]),wishlist:wishlist};}
 function empty(title,text,href,label){return '<div class="empty"><h3>'+title+'</h3><p>'+text+'</p>'+(href?'<p style="margin-top:18px"><a class="btn" href="'+href+'">'+label+'</a></p>':"")+'</div>';}
 function render(){
  var d=data();
  document.getElementById("statOrders").textContent=d.orders.length;
  document.getElementById("statNotify").textContent=d.notify.length;
  document.getElementById("statEnq").textContent=d.enquiries.length;
  document.getElementById("statWish").textContent=d.wishlist.length;
  document.querySelectorAll("[data-tab]").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.tab===tab?"true":"false");});
  var html="";
  if(tab==="orders"){
   html=d.orders.length?d.orders.map(function(o,i){
    return '<article class="record"><div class="record-head"><h3>'+esc(o.ref)+'</h3><span class="status'+(o.status.indexOf("Cancelled")>-1?" cancelled":"")+'">'+esc(o.status)+'</span></div><p class="mono" style="font-size:.72rem">'+fmtDate(o.at)+' · '+esc(o.name)+' · '+esc(o.city)+' · '+esc(o.delivery)+' delivery · promo '+esc(o.promo)+'</p><div style="margin:12px 0">'+o.items.map(function(it){return '<div class="sum-row"><span>'+esc(it.name)+' <span class="mono" style="font-size:.68rem">'+esc(it.code)+' · '+esc(it.size)+' × '+it.qty+'</span></span><span>'+money(it.price*it.qty)+'</span></div>';}).join("")+'<div class="sum-row"><span>Delivery / tax (demo)</span><span>'+money(o.shipping)+' / '+money(o.tax)+'</span></div><div class="sum-row total"><span>Total (demo)</span><span>'+money(o.total)+'</span></div></div>'+(o.status.indexOf("Cancelled")<0?'<button type="button" class="danger" data-cancel="'+i+'">Cancel demo order</button>':"")+'</article>';
   }).join(""):empty("No orders yet","Demo orders you place at checkout will appear here, saved in this browser only.","shop.html","Shop the demo drop");
  }
  if(tab==="notify"){
   html=d.notify.length?d.notify.map(function(n){return '<article class="record"><div class="record-head"><h3>'+esc(n.name)+'</h3><span class="status">'+esc(n.pref)+'</span></div><p>'+esc(n.email)+'</p><p class="mono" style="font-size:.72rem">'+esc(n.drop)+' · signed up '+fmtDate(n.at)+'</p></article>';}).join(""):empty("No notify signups","Join the drop notify list and your signup will be listed here.","drops.html","Go to drops");
  }
  if(tab==="enquiries"){
   html=d.enquiries.length?d.enquiries.map(function(e){return '<article class="record"><div class="record-head"><h3>'+esc(e.topic)+'</h3><span class="status">'+esc(e.ref)+'</span></div><p class="mono" style="font-size:.72rem">'+esc(e.name)+' · '+esc(e.email)+' · '+fmtDate(e.at)+'</p><p style="margin-top:10px">'+esc(e.message)+'</p></article>';}).join(""):empty("No enquiries","Messages sent through the contact form will appear here.","contact.html","Contact the studio");
  }
  if(tab==="wishlist"){
   var items=d.wishlist.map(byId).filter(Boolean);
   html=items.length?'<div class="grid">'+items.map(cardHTML).join("")+'</div>':empty("Wishlist is empty","Tap the heart on any product to save it here.","shop.html","Browse products");
  }
  root.innerHTML=html;bindCards(root);
  root.querySelectorAll("[data-cancel]").forEach(function(b){b.onclick=function(){var orders=load("vanta_orders",[]);orders[+b.dataset.cancel].status="Cancelled (demo)";save("vanta_orders",orders);render();toast("Demo order cancelled.");};});
 }
 document.querySelectorAll("[data-tab]").forEach(function(b){b.onclick=function(){tab=b.dataset.tab;render();};});
 document.querySelectorAll("[data-clear]").forEach(function(b){b.onclick=function(){
   var key=b.dataset.clear;
   if(key==="vanta_wishlist"){wishlist=[];save(key,wishlist);syncCounts();}
   else if(key==="vanta_cart"){cart=[];persistCart();}
   else save(key,[]);
   render();toast("Cleared from this browser.");
 };});
 render();
}
/* global init */
document.addEventListener("DOMContentLoaded",function(){
 syncCounts();renderCart();observeReveals(document);
 tickCountdown();if(document.querySelector("[data-countdown]"))setInterval(tickCountdown,1000);
 document.querySelectorAll("[data-open-cart]").forEach(function(b){b.onclick=function(){renderCart();openDrawer("cartDrawer");};});
 document.querySelectorAll("[data-open-nav]").forEach(function(b){b.onclick=function(){openDrawer("navDrawer");};});
 document.querySelectorAll(".drawer").forEach(function(d){
   d.querySelectorAll("[data-close-drawer]").forEach(function(b){b.onclick=function(){closeDrawer(d);};});
 });
 document.addEventListener("keydown",function(e){
   if(e.key==="Escape"){document.querySelectorAll(".drawer.open").forEach(closeDrawer);document.querySelectorAll(".modal.open").forEach(function(m){m.classList.remove("open");});}
 });
 /* page transition on internal links */
 if(!reduced)document.querySelectorAll('a[href$=".html"],a[href*=".html?"]').forEach(function(a){
   a.addEventListener("click",function(e){
     if(e.metaKey||e.ctrlKey||e.shiftKey||a.target==="_blank")return;
     e.preventDefault();document.body.classList.add("leaving");
     setTimeout(function(){location.href=a.getAttribute("href");},170);
   });
 });
 initHome();initShop();initProduct();initLookbook();initDrops();initJournal();initArticle();initCheckout();initContact();initDashboard();
 observeReveals(document);
});
})();
