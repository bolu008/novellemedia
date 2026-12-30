/* SOLENNE — Novelle Media portfolio concept. Demo data lives in localStorage only.
   Cosmetic language only: no medical, cure, treatment or clinical claims. */
(function(){
"use strict";
var U=function(id,w){return "https://images.unsplash.com/"+id+"?w="+(w||900)+"&q=80&auto=format&fit=crop";};
var IMG={
  hero:"photo-1570172619644-dfd03ed5d881", ritual1:"photo-1556228720-195a672e8a03",
  ritual2:"photo-1620916566398-39f1143ab7be", ritual3:"photo-1616394584738-fc6e612e71b9",
  ritual4:"photo-1515377905703-c4788e51af15", leaves:"photo-1501004318641-b39e6451bec6",
  leaf:"photo-1518531933037-91b2f5f229cc", sunlight:"photo-1466692476868-aef1dfb1e735",
  spa:"photo-1540555700478-4be289fbecef", texture:"photo-1608248543803-ba4f8c70ae0b",
  bottles:"photo-1596755389378-c31d21fd1273", pink:"photo-1571781926291-c477ebfd024b"
};
var PRODUCTS=[
 {slug:"dewfall-cleansing-milk",name:"Dewfall Gentle Cleansing Milk",step:"Cleanse",concerns:["dry","comfort"],price:34,
  sizes:[{label:"150 ml",price:34},{label:"250 ml",price:48}],img:"photo-1556228453-efd6c1ff04f6",
  alt:"Amber pump bottle of cleansing milk on a soft neutral background",
  short:"A cushiony milk that melts away the day and leaves skin feeling soft, never tight.",
  desc:"Dewfall is the quiet start to the Solenne ritual. The silky milk glides over skin, lifting away sunscreen, makeup and the day's city air, then rinses to a comfortable, cushioned finish. Skin feels clean and calm-feeling, ready for whatever comes next in your routine.",
  ingredients:["oat","panthenol","squalane"],texture:"Silky milk",scent:"Faint oat & vanilla",
  how:["Warm two pumps between damp palms.","Massage over face and neck for about a minute, breathing slowly.","Rinse with lukewarm water or sweep away with a soft damp cloth.","Pat dry — leave skin very slightly damp for your next step."]},
 {slug:"petal-cloud-cleanser",name:"Petal Cloud Foaming Cleanser",step:"Cleanse",concerns:["shine","dull"],price:32,
  sizes:[{label:"150 ml",price:32},{label:"250 ml",price:46}],img:"photo-1556228578-8c89e6adf883",
  alt:"Minimal skincare bottle beside soft botanical shadows",
  short:"A whipped, airy foam for skin that feels fresh and bouncy after cleansing.",
  desc:"Petal Cloud whips into a soft, cloud-like foam that rinses clean without that squeaky feeling. It is the morning cleanse for skin that wakes up feeling a little shiny, and the second cleanse after a long day. Skin feels fresh, smooth and comfortable.",
  ingredients:["green-tea","panthenol","aloe"],texture:"Whipped foam",scent:"Green tea & neroli",
  how:["Dispense two pumps into wet hands.","Work the foam over face in small circles for 30–60 seconds.","Rinse thoroughly with lukewarm water.","Follow with mist or toner while skin is still damp."]},
 {slug:"meadow-mist-toner",name:"Meadow Mist Hydrating Toner",step:"Tone",concerns:["dry","dull","comfort"],price:28,
  sizes:[{label:"100 ml",price:28},{label:"200 ml",price:42}],img:"photo-1556229010-6c3f2c9ca5f8",
  alt:"Fine mist skincare bottle in soft daylight",
  short:"A featherlight mist that helps skin feel hydrated and preps it for serum.",
  desc:"A few spritzes of Meadow Mist leave skin feeling dewy and refreshed, like stepping into a garden after rain. Layer it once for a light refresh, or press in two or three layers when skin feels thirsty. It helps the steps that follow spread more evenly.",
  ingredients:["aloe","hyaluronic","rosehip"],texture:"Featherlight mist",scent:"Rose water & cucumber",
  how:["Hold 20 cm from face and mist 3–4 spritzes.","Press gently into skin with warm palms.","Repeat for extra layers on dry-feeling days.","Use any time of day over makeup for a fresher-looking finish."]},
 {slug:"first-light-serum",name:"First Light Vitamin C Serum",step:"Serums",concerns:["dull","tone"],price:58,
  sizes:[{label:"30 ml",price:58},{label:"50 ml",price:82}],img:"photo-1620916566398-39f1143ab7be",
  alt:"Glass dropper releasing golden serum",
  short:"A morning serum for a fresher-looking, more luminous glow.",
  desc:"First Light is the sunrise step: a light, watery serum that layers beautifully under moisturiser and makeup. With regular morning use, skin looks fresher and more even-toned in appearance, with that just-woken glow. A little goes a long way — three or four drops is plenty.",
  ingredients:["vitamin-c","hyaluronic","green-tea"],texture:"Watery gel-serum",scent:"Soft citrus peel",
  how:["Apply 3–4 drops to clean, slightly damp skin each morning.","Press over face and neck, avoiding the eye area.","Wait a breath, then follow with moisturiser.","Always finish your morning routine with your preferred sun protection."]},
 {slug:"quiet-water-serum",name:"Quiet Water Hyaluronic Serum",step:"Serums",concerns:["dry","comfort"],price:52,
  sizes:[{label:"30 ml",price:52},{label:"50 ml",price:74}],img:"photo-1625772452859-1c03d5bf1137",
  alt:"Clear serum dropper over a soft beige backdrop",
  short:"A drink of water for skin — helps it feel plump, bouncy and hydrated.",
  desc:"Quiet Water is the layer skin drinks up. The bouncy gel-serum helps skin feel deeply hydrated and look plumper and smoother, and it plays well with everything else in your routine. Layer it under cream on dry-feeling days, or wear it solo when the weather is warm.",
  ingredients:["hyaluronic","panthenol","aloe"],texture:"Bouncy gel-serum",scent:"Fragrance-free",
  how:["Smooth 3–4 drops over damp skin, morning and/or evening.","Press in gently — no rubbing needed.","Seal with moisturiser or a few drops of face oil.","Reapply a thin layer whenever skin feels thirsty."]},
 {slug:"night-garden-serum",name:"Night Garden Renewal Serum",step:"Serums",concerns:["tone","dull"],price:64,
  sizes:[{label:"30 ml",price:64},{label:"50 ml",price:90}],img:"photo-1631729371254-42c2892f0e6e",
  alt:"Evening serum bottle in warm low light",
  short:"An evening serum that helps skin look smoother and more even by morning.",
  desc:"Night Garden is the slow, evening step. The cushiony serum sinks in while you sleep, so skin looks smoother, fresher and more even in tone when you wake. Start with two or three evenings a week and build up as your skin enjoys it.",
  ingredients:["bakuchiol","squalane","niacinamide"],texture:"Cushiony oil-serum",scent:"Night jasmine, very faint",
  how:["In the evening, press 3–4 drops over clean skin.","Start 2–3 nights a week; increase gradually if skin feels happy.","Follow with moisturiser or overnight balm.","Use sun protection the following morning, as always."]},
 {slug:"porcelain-whip-moisturiser",name:"Porcelain Whip Moisturiser",step:"Moisturise",concerns:["dry","comfort"],price:56,
  sizes:[{label:"50 ml",price:56},{label:"100 ml",price:84}],img:"photo-1616683693504-3ea7e9ad6fec",
  alt:"Open jar of whipped moisturiser with a smooth swirled surface",
  short:"A whipped cream that wraps skin in comfort and a soft, satin finish.",
  desc:"Porcelain Whip feels like its name: airy in the jar, cocooning on skin. It helps dry-feeling skin feel cushioned and comfortable all day, with a satin finish that sits happily under makeup. Massage it in slowly — this is the step to savour.",
  ingredients:["ceramides","squalane","oat"],texture:"Whipped cream",scent:"Warm almond milk",
  how:["Warm a pea-to-almond-sized amount between palms.","Press and smooth over face and neck.","Add a second thin layer over dry-feeling areas.","Morning and evening, as the last step before sun protection or sleep."]},
 {slug:"sage-balance-gel-cream",name:"Sage Balance Gel Cream",step:"Moisturise",concerns:["shine","dull"],price:48,
  sizes:[{label:"50 ml",price:48},{label:"100 ml",price:72}],img:"photo-1608248543803-ba4f8c70ae0b",
  alt:"Swirl of light gel cream texture in sage and cream tones",
  short:"A cool, water-light gel cream for a fresh, balanced-feeling finish.",
  desc:"Sage Balance is the moisturiser for skin that prefers things light. The cooling gel-cream hydrates without heaviness, leaving a fresh, soft-matte-looking finish that makeup loves. Keep it in the fridge in summer for an extra-cool morning ritual.",
  ingredients:["niacinamide","green-tea","hyaluronic"],texture:"Cooling gel-cream",scent:"Sage & bergamot",
  how:["Smooth a pea-sized amount over face and neck.","Press gently until it melts in.","Layer a little extra over dry-feeling patches.","Morning and evening; lovely chilled in warm weather."]},
 {slug:"clay-oat-comfort-mask",name:"Clay & Oat Comfort Mask",step:"Mask & extras",concerns:["comfort","shine"],price:42,
  sizes:[{label:"75 ml",price:42},{label:"150 ml",price:64}],img:"photo-1598440947619-2c35fc9aa908",
  alt:"Soft clay mask texture being smoothed with a spatula",
  short:"A creamy clay mask for a weekly reset — skin feels smooth and settled.",
  desc:"Once or twice a week, Clay & Oat is the pause button. The creamy clay never dries tight or crackly; it stays soft while it works, then rinses away to skin that feels smooth, fresh and comfortable. Light a candle. Put your phone in another room.",
  ingredients:["oat","aloe","panthenol"],texture:"Creamy clay",scent:"Oat & honey",
  how:["Smooth a generous layer over clean skin, avoiding eyes and lips.","Rest for 10 minutes — it stays creamy, no cracking.","Rinse with lukewarm water and a soft cloth.","Follow with serum and moisturiser. Use 1–2 times weekly."]},
 {slug:"rosehip-glow-oil",name:"Rosehip Glow Face Oil",step:"Mask & extras",concerns:["dry","dull","tone"],price:54,
  sizes:[{label:"30 ml",price:54},{label:"50 ml",price:76}],img:"photo-1596755389378-c31d21fd1273",
  alt:"Golden face oil bottles arranged in warm light",
  short:"A few golden drops for a lit-from-within, dewy-looking finish.",
  desc:"Rosehip Glow is the finishing touch: a dry-touch oil that leaves skin looking dewy and luminous, never greasy. Press two or three drops over moisturiser at night, or mix one drop into foundation for a fresher-looking glow during the day.",
  ingredients:["rosehip","squalane","vitamin-c"],texture:"Dry-touch oil",scent:"Rosehip & apricot",
  how:["Warm 2–3 drops between palms.","Press over moisturiser as the final evening step.","Or mix 1 drop into foundation for daytime glow.","A little goes a long way — start small."]},
 {slug:"soft-focus-eye-cream",name:"Soft Focus Eye Cream",step:"Mask & extras",concerns:["dry","dull"],price:44,
  sizes:[{label:"15 ml",price:44},{label:"30 ml",price:68}],img:"photo-1556227702-d1e4e7b5c232",
  alt:"Small eye cream tube on a porcelain surface",
  short:"A cushioning cream that helps the eye area feel hydrated and look rested.",
  desc:"The skin around the eyes is delicate, and Soft Focus handles it gently. The cushioning cream helps the area feel hydrated and look smoother and more rested, and it layers under concealer without pilling. Tap, don't rub — ring finger only.",
  ingredients:["ceramides","panthenol","hyaluronic"],texture:"Cushioning cream",scent:"Fragrance-free",
  how:["Use a rice-grain amount per eye.","Tap gently along the orbital bone with your ring finger.","Morning and evening, before moisturiser.","Keep it in the fridge for a cooling morning touch."]},
 {slug:"overnight-comfort-balm",name:"Overnight Comfort Balm",step:"Mask & extras",concerns:["dry","comfort"],price:46,
  sizes:[{label:"50 ml",price:46},{label:"100 ml",price:70}],img:"photo-1585652757141-8837d676fac8",
  alt:"Rich balm jar beside soft evening light",
  short:"A cocooning last step for nights when skin feels like it needs a hug.",
  desc:"Some nights call for the cocoon. Overnight Comfort Balm melts from balm to oil to a soft veil, sealing in your evening layers so you wake to skin that feels supple and comfortable. Also lovely on dry-feeling hands, elbows and cuticles.",
  ingredients:["ceramides","oat","squalane"],texture:"Melt-in balm",scent:"Vanilla bean & oat",
  how:["Warm a small amount between palms until it melts.","Press over your evening routine as the final step.","Use nightly in winter, or whenever skin feels dry.","Try it on hands and cuticles before bed, too."]},
 {slug:"petal-polish",name:"Petal Polish Gentle Exfoliant",step:"Mask & extras",concerns:["dull","shine"],price:38,
  sizes:[{label:"75 ml",price:38},{label:"150 ml",price:56}],img:"photo-1571781926291-c477ebfd024b",
  alt:"Pastel skincare products arranged on a soft pink background",
  short:"A gentle polish that helps skin feel smoother and look brighter.",
  desc:"Petal Polish is exfoliation at a whisper. Fine, rounded particles in a creamy base buff away dull-feeling surface skin so your face feels smoother and looks fresher. Twice a week is plenty — gentle and regular beats strong and rare.",
  ingredients:["oat","aloe","niacinamide"],texture:"Creamy polish",scent:"Petal & rice milk",
  how:["On damp skin, massage a coin-sized amount in gentle circles.","Avoid the eye area; let the product do the work.","Rinse well and pat dry.","Use up to twice weekly, in the evening."]}
];
var CONCERNS={dry:"Dry-feeling",dull:"Dull-looking",shine:"Shine-prone feel",comfort:"Comfort",tone:"Uneven-looking tone"};
var STEPS=["Cleanse","Tone","Serums","Moisturise","Mask & extras"];
var INGREDIENTS=[
 {id:"hyaluronic",name:"Hyaluronic acid",tag:"The water magnet",img:"photo-1625772452859-1c03d5bf1137",
  alt:"Clear serum dropper releasing a droplet",
  what:"A humectant that draws water toward the skin's surface and holds it there, helping skin feel hydrated, plump and bouncy.",
  feels:"Weightless and bouncy; layers under everything without pilling.",
  note:"Apply to slightly damp skin, then seal with cream or oil to keep the hydration where you want it."},
 {id:"niacinamide",name:"Niacinamide",tag:"The balancer",img:"photo-1608248543803-ba4f8c70ae0b",
  alt:"Swirl of light gel cream texture",
  what:"A form of vitamin B3 loved in everyday formulas. It helps skin look more even in tone and feel balanced and comfortable.",
  feels:"Invisible in a formula — no scent, no residue, just a smoother-feeling finish.",
  note:"Pairs happily with most other steps in a routine, morning or evening."},
 {id:"squalane",name:"Squalane",tag:"The silk veil",img:"photo-1596755389378-c31d21fd1273",
  alt:"Golden oil bottles in warm light",
  what:"A lightweight emollient similar to oils skin makes itself. It softens and smooths, leaving a silky, non-greasy finish.",
  feels:"Like a silk veil — cushioned, never heavy or shiny.",
  note:"A good final layer at night, or mixed into moisturiser on dry-feeling days."},
 {id:"oat",name:"Oat extract",tag:"The comforter",img:"photo-1598440947619-2c35fc9aa908",
  alt:"Creamy oat-toned mask texture",
  what:"A gentle, food-grade botanical extract used for centuries in comfort-focused formulas. It helps skin feel soothed and settled.",
  feels:"Creamy and calming-feeling; the ingredient equivalent of a warm drink.",
  note:"Look for it in cleansers and masks when skin feels out of sorts."},
 {id:"rosehip",name:"Rosehip oil",tag:"The glow giver",img:"photo-1497250681960-ef046c08a56e",
  alt:"Soft green leaves in gentle light",
  what:"A golden botanical oil pressed from rosehip seeds, naturally rich in fatty acids. It nourishes and leaves a dewy-looking glow.",
  feels:"Dry-touch and luminous; two or three drops is plenty.",
  note:"Press over moisturiser rather than rubbing in, for the prettiest finish."},
 {id:"panthenol",name:"Panthenol",tag:"The softener",img:"photo-1556228453-efd6c1ff04f6",
  alt:"Amber pump bottle on a neutral background",
  what:"Also known as pro-vitamin B5. It helps skin feel soft, smooth and comfortably hydrated, and supports a happy-feeling skin surface.",
  feels:"Nothing at all — it quietly makes formulas feel kinder.",
  note:"A friendly ingredient for layering; found across the Solenne range."},
 {id:"green-tea",name:"Green tea",tag:"The freshener",img:"photo-1518531933037-91b2f5f229cc",
  alt:"Single green leaf with soft backlight",
  what:"A botanical extract from tea leaves, included for a fresh, balanced-feeling finish — especially welcome in morning formulas.",
  feels:"Cool and clean; the scent alone feels like a deep breath.",
  note:"Lovely in morning cleansers and gel creams for shine-prone-feeling skin."},
 {id:"bakuchiol",name:"Bakuchiol",tag:"The evening botanical",img:"photo-1631729371254-42c2892f0e6e",
  alt:"Evening serum bottle in warm light",
  what:"A plant-derived ingredient used in evening formulas to help skin look smoother and more even in tone over time.",
  feels:"Cushiony and calm; designed for slow evenings, not quick fixes.",
  note:"Introduce gradually, a few evenings a week, and use sun protection by day."},
 {id:"ceramides",name:"Ceramides",tag:"The cushion",img:"photo-1616683693504-3ea7e9ad6fec",
  alt:"Whipped cream texture in an open jar",
  what:"Lipids that occur naturally in skin's surface. In creams and balms they help skin feel cushioned, comfortable and less dry-feeling.",
  feels:"Rich and cocooning — the hug in a jar.",
  note:"Best in your moisturiser and overnight steps, especially in colder months."},
 {id:"aloe",name:"Aloe vera",tag:"The refresher",img:"photo-1501004318641-b39e6451bec6",
  alt:"Hand holding a young green plant in sunlight",
  what:"The classic cooling botanical. Aloe helps skin feel refreshed and lightly hydrated, with an instantly cooling touch.",
  feels:"Cool, watery and refreshing — keep aloe formulas in the fridge in summer.",
  note:"Wonderful after a warm day; layer under serum for extra hydration-feel."},
 {id:"vitamin-c",name:"Vitamin C",tag:"The sunrise step",img:"photo-1620916566398-39f1143ab7be",
  alt:"Dropper of golden morning serum",
  what:"A well-known cosmetic ingredient used in morning serums to help skin look fresher, brighter and more even in tone.",
  feels:"Light and watery; made for layering under moisturiser and makeup.",
  note:"Morning is its moment — always follow with your preferred sun protection."}
];
var ARTICLES=[
 {slug:"the-two-minute-ritual",title:"The two-minute ritual: a calmer way to start the day",cat:"Rituals",read:"4 min read",
  img:"photo-1515377905703-c4788e51af15",alt:"Spa towels and orchid in soft morning light",
  excerpt:"You don't need ten steps or an hour. You need two unhurried minutes and products you actually enjoy using.",
  body:["Most routines fail for a simple reason: they are built for a version of you with unlimited mornings. The two-minute ritual is built for the real one — the one with a train to catch, a child to dress, a inbox already filling up.","Start with water, not product. Splash your face, take one slow breath, and let that be the signal that the day has begun on your terms. Then cleanse if your skin feels like it needs it, mist or press in a hydrating layer, moisturise, and finish with sun protection. Four steps, two minutes, done.","The secret is not the steps — it is the pace. Two slow minutes beat ten rushed ones, every time. Skin responds to consistency, and consistency comes from routines that fit your actual life.","Try it for a week: same two minutes, same order, phone in another room. Notice how the rest of the morning feels. That feeling is the real product."]},
 {slug:"layering-without-pilling",title:"Layering without pilling: the order that just works",cat:"Guides",read:"5 min read",
  img:"photo-1596755389378-c31d21fd1273",alt:"Skincare bottles arranged in a row",
  excerpt:"Watery before creamy, thin before thick, and give each layer a breath. Here's the simple logic of a routine that sits beautifully.",
  body:["Pilling — those little rolls of product that appear under makeup — is almost never about quality. It is about order and patience. Layers need to go from thinnest to thickest, and each one needs a moment to settle before the next arrives.","A reliable order: cleanser, mist or toner, watery serum, gel or cream moisturiser, then oil or balm if you use one. Sun protection is always the final morning step, and makeup goes on after that has had a minute to set.","If something still pills, use less. Most of us apply double what we need. Three or four drops of serum, a pea of moisturiser — skin can only take so much at once, and the excess is what rolls up.","And when in doubt, press rather than rub. Warm palms, gentle pressure, slow movements. Your routine becomes a ritual and your layers behave. Everyone wins."]},
 {slug:"hydration-vs-moisture",title:"Hydration vs moisture: what your skin is actually asking for",cat:"Ingredient notes",read:"4 min read",
  img:"photo-1625772452859-1c03d5bf1137",alt:"Serum droplet falling from a dropper",
  excerpt:"They sound like the same thing. They aren't — and knowing the difference makes choosing products much easier.",
  body:["Hydration is about water. Moisture is about oil. Skin can be thirsty for one, the other, or both — and the fix is different each time.","If skin feels tight after cleansing but still gets shiny by midday, it is often asking for hydration: watery layers like a mist or a hyaluronic serum that help it feel plump and comfortable without adding oiliness.","If skin feels rough, flaky or generally uncomfortable no matter how much serum you apply, it may be asking for moisture: the cushiony creams and balms that seal everything in and leave skin feeling supple.","Most routines need a little of both — a hydrating layer, then a moisturising layer to keep it there. Think of it as a drink of water, then a lid on the glass."]},
 {slug:"the-evening-wind-down",title:"The evening wind-down: skincare as a full stop",cat:"Rituals",read:"3 min read",
  img:"photo-1540555700478-4be289fbecef",alt:"Calm spa setting with soft towels and candlelight",
  excerpt:"Your evening routine is not just about skin. It's the moment the day ends and rest begins. Here's how to make it count.",
  body:["There is a particular kind of tired that only arrives at the bathroom sink at 11pm. The evening routine done in that state is a chore. Done twenty minutes earlier, it is a ritual — and the difference matters more than any product.","Try moving your routine to just after dinner, before the sofa claims you. Cleanse slowly. Take the full minute. Let warm water and familiar scents tell your nervous system that work is over.","Evening is also when richer textures shine: the renewal serum, the whipped cream, the overnight balm. Skin gets hours of uninterrupted contact, and you get a sensory signal that the day is complete.","Lights low, phone away, three slow steps. That is the whole prescription."]},
 {slug:"reading-an-ingredient-list",title:"Reading an ingredient list without a chemistry degree",cat:"Guides",read:"6 min read",
  img:"photo-1501004318641-b39e6451bec6",alt:"Hand holding a young plant in sunlight",
  excerpt:"Long Latin names, percentages, marketing claims — here's how to skim a label and actually learn something useful.",
  body:["An ingredient list is ordered by quantity, highest first. The first five or so ingredients make up most of what's in the jar; everything after that is present in smaller amounts. That single fact cuts through most label confusion.","Look for the ingredients that match your goal. Want hydration-feel? Hyaluronic acid, glycerin, panthenol and aloe are your friends. Want comfort? Oat, ceramides and squalane. Want a fresher-looking glow? Vitamin C and niacinamide are the usual morning suspects.","Be sceptical of percentages without context. A higher number is not automatically better — formulation matters more than a single figure, and gentle, consistent use beats strong, occasional use for most people.","Finally, patch test anything new: a little product behind the ear or on the inner arm for a few days. It takes thirty seconds and saves a week of regret."]},
 {slug:"seasonal-switches",title:"Seasonal switches: adjusting your routine as the weather turns",cat:"Guides",read:"4 min read",
  img:"photo-1466692476868-aef1dfb1e735",alt:"Sunlight through young green leaves",
  excerpt:"The routine that loved you in July may not suit you in January. Small seasonal swaps keep skin feeling comfortable all year.",
  body:["Skin is not a fixed type; it is a moving target that responds to weather, heating, travel and sleep. The routine that felt perfect in summer — light gel, one serum — can feel like not enough by November.","In colder months, add a layer rather than replacing everything: a hydrating serum under your usual cream, or swap the gel cream for a whipped moisturiser in the evening. An overnight balm a few nights a week is the winter equivalent of a thicker blanket.","In warm months, lighten up. A gel cream in the morning, mist in the fridge, oil only at night or not at all. Skin that feels fresh is skin you'll actually look after.","The rule is simple: change one thing at a time, give it two weeks, and listen to how your skin feels — not how a chart says it should."]}
];

/* ---------- storage ---------- */
var KEYS={cart:"solenne_cart",fav:"solenne_favourites",orders:"solenne_orders",enq:"solenne_enquiries",routine:"solenne_routine"};
function load(k,f){try{var v=localStorage.getItem(k);return v?JSON.parse(v):f;}catch(e){return f;}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
function money(n){return "$"+n.toFixed(2);}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function product(slug){for(var i=0;i<PRODUCTS.length;i++)if(PRODUCTS[i].slug===slug)return PRODUCTS[i];return null;}
function ingredient(id){for(var i=0;i<INGREDIENTS.length;i++)if(INGREDIENTS[i].id===id)return INGREDIENTS[i];return null;}
var reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- cart ---------- */
function getCart(){return load(KEYS.cart,[]);}
function cartCount(){return getCart().reduce(function(a,i){return a+i.qty;},0);}
function cartSubtotal(){return getCart().reduce(function(a,i){return a+i.price*i.qty;},0);}
function addToCart(slug,sizeLabel,price,qty){
  var cart=getCart(),found=null;
  cart.forEach(function(i){if(i.slug===slug&&i.size===sizeLabel)found=i;});
  if(found)found.qty+=qty;else cart.push({slug:slug,size:sizeLabel,price:price,qty:qty});
  save(KEYS.cart,cart);renderCart();toast("Added to your ritual bag ✿");
}
function setQty(idx,qty){var cart=getCart();if(qty<1)cart.splice(idx,1);else cart[idx].qty=qty;save(KEYS.cart,cart);renderCart();if(window.__onCartChange)window.__onCartChange();}
function renderCart(){
  var badge=document.getElementById("cart-count");
  if(badge){var c=cartCount();badge.textContent=c;badge.style.display=c?"grid":"none";}
  var body=document.getElementById("drawer-body"),foot=document.getElementById("drawer-foot");
  if(!body)return;
  var cart=getCart();
  if(!cart.length){
    body.innerHTML='<div class="empty-state"><span class="big" aria-hidden="true">❀</span><h3>Your ritual bag is empty</h3><p class="muted">Beautiful skin starts with a single step.</p><a class="btn small" href="shop.html">Browse the collection</a></div>';
    foot.innerHTML='<p class="small muted center" style="margin:0">Demo shop — no real payment is taken. Bag contents stay in your browser.</p>';
    return;
  }
  body.innerHTML=cart.map(function(i,idx){var p=product(i.slug);if(!p)return"";
    return '<div class="line-item"><img src="'+U(p.img,200)+'" alt="'+esc(p.alt)+'"><div class="grow"><strong>'+esc(p.name)+'</strong><br><span class="small muted">'+esc(i.size)+' · '+money(i.price)+'</span><div class="qty" style="margin-top:.4rem"><button type="button" data-dec="'+idx+'" aria-label="Decrease quantity of '+esc(p.name)+'">−</button><output aria-label="Quantity">'+i.qty+'</output><button type="button" data-inc="'+idx+'" aria-label="Increase quantity of '+esc(p.name)+'">+</button></div></div><div style="text-align:right"><strong>'+money(i.price*i.qty)+'</strong><br><button type="button" class="small" data-remove="'+idx+'" style="background:none;border:none;color:var(--clay-deep);cursor:pointer;font-weight:700;padding:.3rem 0">Remove</button></div></div>';
  }).join("");
  var sub=cartSubtotal(),freeAt=75,pct=Math.min(100,Math.round(sub/freeAt*100));
  foot.innerHTML='<p class="small" style="margin:0">'+(sub>=freeAt?"✿ You've unlocked <strong>free standard delivery</strong> (demo).":"Add <strong>"+money(freeAt-sub)+"</strong> more for free standard delivery (demo).")+'</p><div class="ship-progress" role="progressbar" aria-valuenow="'+pct+'" aria-valuemin="0" aria-valuemax="100" aria-label="Progress to free standard delivery"><div style="width:'+pct+'%"></div></div><div class="summary-row total" style="margin:0;padding-top:.2rem"><span>Subtotal</span><span>'+money(sub)+'</span></div><a class="btn clay" href="checkout.html" style="width:100%;justify-content:center;margin-top:.8rem">Demo checkout</a><p class="small muted center" style="margin:.7rem 0 0">Demo prices. No real payment is taken.</p>';
  body.querySelectorAll("[data-inc]").forEach(function(b){b.addEventListener("click",function(){var i=+b.dataset.inc;setQty(i,getCart()[i].qty+1);});});
  body.querySelectorAll("[data-dec]").forEach(function(b){b.addEventListener("click",function(){var i=+b.dataset.dec;setQty(i,getCart()[i].qty-1);});});
  body.querySelectorAll("[data-remove]").forEach(function(b){b.addEventListener("click",function(){setQty(+b.dataset.remove,0);});});
}
function openDrawer(open){
  var d=document.getElementById("cart-drawer"),b=document.getElementById("drawer-backdrop"),btn=document.getElementById("cart-btn");
  if(!d)return;
  d.classList.toggle("open",open);b.classList.toggle("open",open);
  d.setAttribute("aria-hidden",open?"false":"true");
  if(btn)btn.setAttribute("aria-expanded",open?"true":"false");
  if(open){var c=document.getElementById("drawer-close");if(c)c.focus();}
  document.body.style.overflow=open?"hidden":"";
}
var toastTimer=null;
function toast(msg){
  var t=document.getElementById("toast");if(!t)return;
  t.textContent=msg;t.classList.add("show");
  clearTimeout(toastTimer);toastTimer=setTimeout(function(){t.classList.remove("show");},3200);
}

/* ---------- favourites ---------- */
function getFavs(){return load(KEYS.fav,[]);}
function isFav(slug){return getFavs().indexOf(slug)>-1;}
function toggleFav(slug,btn){
  var favs=getFavs(),i=favs.indexOf(slug);
  if(i>-1){favs.splice(i,1);toast("Removed from favourites");}else{favs.push(slug);toast("Saved to favourites ♡");}
  save(KEYS.fav,favs);
  document.querySelectorAll('[data-fav="'+slug+'"]').forEach(function(b){
    b.setAttribute("aria-pressed",isFav(slug)?"true":"false");
    b.innerHTML=isFav(slug)?"♥":"♡";
  });
  if(window.__onFavChange)window.__onFavChange();
}
function favBtn(p){return '<button type="button" class="fav-btn" data-fav="'+p.slug+'" aria-pressed="'+isFav(p.slug)+'" aria-label="Save '+esc(p.name)+' to favourites">'+(isFav(p.slug)?"♥":"♡")+'</button>';}
function bindFavs(root){(root||document).querySelectorAll("[data-fav]").forEach(function(b){if(b.__bound)return;b.__bound=true;b.addEventListener("click",function(){toggleFav(b.dataset.fav,b);});});}
function bindAddButtons(root){
  (root||document).querySelectorAll("[data-add]").forEach(function(b){
    if(b.__bound)return;b.__bound=true;
    b.addEventListener("click",function(){var p=product(b.dataset.add);if(p)addToCart(p.slug,p.sizes[0].label,p.sizes[0].price,1);});
  });
}
function productCard(p){
  return '<article class="card product-card reveal in"><div class="media"><span class="pill step-tag">'+esc(p.step)+'</span><a href="product.html?slug='+p.slug+'" aria-label="View '+esc(p.name)+'"><img src="'+U(p.img,700)+'" alt="'+esc(p.alt)+'" loading="lazy"></a></div><div class="body"><p class="small muted" style="margin-bottom:.3rem">'+p.concerns.map(function(c){return CONCERNS[c];}).join(" · ")+'</p><h3 style="margin-bottom:.4rem"><a href="product.html?slug='+p.slug+'" style="text-decoration:none;color:inherit">'+esc(p.name)+'</a></h3><p class="muted small">'+esc(p.short)+'</p><div class="card-actions"><span class="price">'+money(p.price)+'</span><span class="small muted">demo price</span><span style="flex:1"></span>'+favBtn(p)+'<button type="button" class="btn small" data-add="'+p.slug+'">Add to bag</button></div></div></article>';
}

/* ---------- shared chrome behaviour ---------- */
function initChrome(){
  renderCart();
  var burger=document.getElementById("burger"),mnav=document.getElementById("mobile-nav");
  if(burger&&mnav)burger.addEventListener("click",function(){
    var open=mnav.classList.toggle("open");
    burger.setAttribute("aria-expanded",open?"true":"false");
    burger.setAttribute("aria-label",open?"Close menu":"Open menu");
  });
  var cartBtn=document.getElementById("cart-btn");
  if(cartBtn)cartBtn.addEventListener("click",function(){openDrawer(true);});
  var close=document.getElementById("drawer-close"),back=document.getElementById("drawer-backdrop");
  if(close)close.addEventListener("click",function(){openDrawer(false);});
  if(back)back.addEventListener("click",function(){openDrawer(false);});
  document.addEventListener("keydown",function(e){if(e.key==="Escape")openDrawer(false);});
  /* page transition veil */
  if(!reduced){
    document.querySelectorAll('a[href$=".html"],a[href*=".html?"]').forEach(function(a){
      a.addEventListener("click",function(e){
        if(e.metaKey||e.ctrlKey||e.shiftKey||a.target==="_blank")return;
        var veil=document.getElementById("page-veil");if(!veil)return;
        e.preventDefault();veil.classList.add("on");
        setTimeout(function(){window.location.href=a.getAttribute("href");},360);
      });
    });
  }
  /* scroll reveals */
  var els=document.querySelectorAll(".reveal");
  if("IntersectionObserver" in window&&!reduced){
    var io=new IntersectionObserver(function(entries){entries.forEach(function(en){if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target);}});},{threshold:.12});
    els.forEach(function(el){io.observe(el);});
  }else els.forEach(function(el){el.classList.add("in");});
  /* soft parallax */
  if(!reduced){
    var px=document.querySelectorAll("[data-parallax]");
    if(px.length){
      var ticking=false;
      window.addEventListener("scroll",function(){
        if(ticking)return;ticking=true;
        requestAnimationFrame(function(){
          px.forEach(function(el){
            var r=el.parentElement.getBoundingClientRect();
            var off=(r.top+r.height/2-window.innerHeight/2)*parseFloat(el.dataset.parallax||"0.06");
            el.style.transform="translateY("+off.toFixed(1)+"px)";
          });ticking=false;
        });
      },{passive:true});
    }
  }
  initParticles();
}
/* floating droplets + leaves */
function initParticles(){
  var canvas=document.getElementById("particles");
  if(!canvas||reduced)return;
  var ctx=null;try{ctx=canvas.getContext("2d");}catch(e){}if(!ctx)return;var W,H,parts=[],raf=null;
  function resize(){W=canvas.width=canvas.offsetWidth;H=canvas.height=canvas.offsetHeight;}
  resize();window.addEventListener("resize",resize);
  var N=Math.min(46,Math.max(20,Math.floor(window.innerWidth/32)));
  for(var i=0;i<N;i++)parts.push({
    x:Math.random(),y:Math.random(),r:2+Math.random()*5.5,
    s:.12+Math.random()*.4,drift:Math.random()*Math.PI*2,
    leaf:Math.random()<.38,rot:Math.random()*Math.PI,
    hue:Math.random()<.5?"125,143,116":"188,122,78",a:.18+Math.random()*.4
  });
  function frame(t){
    ctx.clearRect(0,0,W,H);
    parts.forEach(function(p){
      p.y-=p.s/H*2.2;p.drift+=.004;p.rot+=.002;
      if(p.y<-0.03){p.y=1.03;p.x=Math.random();}
      var x=(p.x+Math.sin(p.drift)*.012)*W,y=p.y*H;
      ctx.save();ctx.translate(x,y);ctx.rotate(p.rot);
      ctx.fillStyle="rgba("+p.hue+","+p.a+")";
      if(p.leaf){ /* leaf: two arcs */
        ctx.beginPath();ctx.moveTo(0,-p.r*1.7);
        ctx.quadraticCurveTo(p.r*1.5,-p.r*.2,0,p.r*1.7);
        ctx.quadraticCurveTo(-p.r*1.5,-p.r*.2,0,-p.r*1.7);ctx.fill();
      }else{ /* droplet */
        ctx.beginPath();ctx.moveTo(0,-p.r*1.8);
        ctx.bezierCurveTo(p.r,-p.r*.3,p.r,p.r*.7,0,p.r*1.25);
        ctx.bezierCurveTo(-p.r,p.r*.7,-p.r,-p.r*.3,0,-p.r*1.8);ctx.fill();
        ctx.fillStyle="rgba(255,255,255,"+(p.a*.8)+")";
        ctx.beginPath();ctx.arc(-p.r*.3,p.r*.25,p.r*.28,0,Math.PI*2);ctx.fill();
      }
      ctx.restore();
    });
    raf=requestAnimationFrame(frame);
  }
  raf=requestAnimationFrame(frame);
  document.addEventListener("visibilitychange",function(){
    if(document.hidden){cancelAnimationFrame(raf);}else{raf=requestAnimationFrame(frame);}
  });
}

/* ---------- home ---------- */
function initHome(){
  var feat=document.getElementById("featured-grid");
  if(feat){
    feat.innerHTML=["first-light-serum","quiet-water-serum","porcelain-whip-moisturiser","rosehip-glow-oil"].map(function(s){return productCard(product(s));}).join("");
    bindFavs(feat);bindAddButtons(feat);
  }
  /* ritual carousel */
  var slides=[
    {img:IMG.ritual1,alt:"Skincare bottle in soft morning light",step:"Step one · Cleanse",title:"Begin with warm water and a slow breath",text:"Massage your cleanser in for a full, unhurried minute. This is not washing — it is arriving. Skin feels soft and comfortable, never tight."},
    {img:IMG.ritual2,alt:"Golden serum droplet on a glass dropper",step:"Step two · Treat",title:"Press in your serum, don't rub",text:"Three or four drops, warmed between palms and pressed gently over damp skin. Morning for glow, evening for renewal — one serum at a time is plenty."},
    {img:IMG.ritual3,alt:"Hands smoothing cream over skin in a calm ritual",step:"Step three · Moisturise",title:"Seal it in with something cushiony",text:"Whipped cream or cooling gel, depending on the season and your mood. This layer keeps the hydration where you put it and leaves a satin finish."},
    {img:IMG.ritual4,alt:"Spa towels and orchid in a peaceful setting",step:"Step four · Rest",title:"Then stop. Let it be enough.",text:"The most underrated step in skincare is leaving your skin alone. A short, kind routine you repeat daily will always beat a complicated one you abandon."}
  ];
  var media=document.getElementById("ritual-media"),copy=document.getElementById("ritual-copy"),dots=document.getElementById("ritual-dots");
  if(!media)return;
  media.innerHTML=slides.map(function(s,i){return '<img src="'+U(s.img,1000)+'" alt="'+esc(s.alt)+'" class="'+(i===0?"active":"")+'" '+(i?'loading="lazy"':"")+'>';}).join("");
  dots.innerHTML=slides.map(function(s,i){return '<button type="button" class="ritual-dot" data-slide="'+i+'" aria-label="Show ritual step '+(i+1)+'" aria-current="'+(i===0)+'"></button>';}).join("");
  var idx=0,timer=null;
  function show(i){
    idx=(i+slides.length)%slides.length;
    media.querySelectorAll("img").forEach(function(im,j){im.classList.toggle("active",j===idx);});
    dots.querySelectorAll(".ritual-dot").forEach(function(d,j){d.setAttribute("aria-current",j===idx?"true":"false");});
    copy.innerHTML='<p class="ritual-step">'+esc(slides[idx].step)+'</p><h2>'+esc(slides[idx].title)+'</h2><p style="color:#cfdcc4;max-width:46ch">'+esc(slides[idx].text)+'</p>';
    copy.classList.remove("fade-swap");void copy.offsetWidth;copy.classList.add("fade-swap");
  }
  function auto(){if(reduced)return;clearInterval(timer);timer=setInterval(function(){show(idx+1);},5600);}
  document.getElementById("ritual-prev").addEventListener("click",function(){show(idx-1);auto();});
  document.getElementById("ritual-next").addEventListener("click",function(){show(idx+1);auto();});
  dots.querySelectorAll(".ritual-dot").forEach(function(d){d.addEventListener("click",function(){show(+d.dataset.slide);auto();});});
  var ritual=document.getElementById("ritual");
  ritual.addEventListener("mouseenter",function(){clearInterval(timer);});
  ritual.addEventListener("mouseleave",auto);
  show(0);auto();
}

/* ---------- shop ---------- */
function initShop(){
  var grid=document.getElementById("shop-grid");if(!grid)return;
  var state={q:"",concern:"all",step:"all",sort:"featured"};
  var params=new URLSearchParams(location.search);
  if(params.get("concern")&&CONCERNS[params.get("concern")])state.concern=params.get("concern");
  if(params.get("step")&&STEPS.indexOf(params.get("step"))>-1)state.step=params.get("step");
  function chips(elId,values,current,key){
    var el=document.getElementById(elId);if(!el)return;
    el.innerHTML=values.map(function(v){return '<button type="button" class="chip" data-val="'+esc(v.value)+'" aria-pressed="'+(current===v.value)+'">'+esc(v.label)+'</button>';}).join("");
    el.querySelectorAll(".chip").forEach(function(c){c.addEventListener("click",function(){
      state[key]=c.dataset.val;
      el.querySelectorAll(".chip").forEach(function(x){x.setAttribute("aria-pressed",x===c?"true":"false");});
      render();
    });});
  }
  chips("concern-chips",[{value:"all",label:"All concerns"}].concat(Object.keys(CONCERNS).map(function(k){return{value:k,label:CONCERNS[k]};})),state.concern,"concern");
  chips("step-chips",[{value:"all",label:"All steps"}].concat(STEPS.map(function(s){return{value:s,label:s};})),state.step,"step");
  var search=document.getElementById("shop-search"),sort=document.getElementById("shop-sort"),count=document.getElementById("shop-count");
  search.addEventListener("input",function(){state.q=search.value.trim().toLowerCase();render();});
  sort.addEventListener("change",function(){state.sort=sort.value;render();});
  function render(){
    var list=PRODUCTS.filter(function(p){
      if(state.concern!=="all"&&p.concerns.indexOf(state.concern)<0)return false;
      if(state.step!=="all"&&p.step!==state.step)return false;
      if(state.q){
        var hay=(p.name+" "+p.step+" "+p.short+" "+p.concerns.map(function(c){return CONCERNS[c];}).join(" ")+" "+p.ingredients.map(function(i){var g=ingredient(i);return g?g.name:"";}).join(" ")).toLowerCase();
        if(hay.indexOf(state.q)<0)return false;
      }
      return true;
    });
    if(state.sort==="price-asc")list=list.slice().sort(function(a,b){return a.price-b.price;});
    if(state.sort==="price-desc")list=list.slice().sort(function(a,b){return b.price-a.price;});
    if(state.sort==="name")list=list.slice().sort(function(a,b){return a.name.localeCompare(b.name);});
    count.textContent=list.length+(list.length===1?" product":" products")+" · demo prices";
    if(!list.length){
      grid.innerHTML='<div class="empty-state" style="grid-column:1/-1"><span class="big" aria-hidden="true">❀</span><h3>Nothing matches that combination</h3><p class="muted">Try a different concern, step or search word.</p><button type="button" class="btn small ghost" id="shop-reset">Clear filters</button></div>';
      document.getElementById("shop-reset").addEventListener("click",function(){location.href="shop.html";});
      return;
    }
    grid.innerHTML=list.map(productCard).join("");
    bindFavs(grid);bindAddButtons(grid);
  }
  render();
}

/* ---------- product detail ---------- */
function initProduct(){
  var root=document.getElementById("product-root");if(!root)return;
  var slug=new URLSearchParams(location.search).get("slug");
  var p=product(slug)||PRODUCTS[3];
  document.title=p.name+" — SOLENNE (portfolio concept)";
  var gallery=[p.img,IMG.texture,IMG.leaves];
  var galleryAlt=[p.alt,"Close-up of a smooth cream texture","Hand holding a young green plant in sunlight"];
  var sizeIdx=0,qty=1;
  root.innerHTML=
   '<div class="product-layout"><div class="product-gallery"><div class="arch kenburns"><img id="p-main-img" src="'+U(p.img,1000)+'" alt="'+esc(p.alt)+'"></div>'
  +'<div class="thumbs" role="group" aria-label="Product images">'+gallery.map(function(g,i){return '<button type="button" class="thumb" data-thumb="'+i+'" aria-pressed="'+(i===0)+'" aria-label="View image '+(i+1)+'"><img src="'+U(g,240)+'" alt=""></button>';}).join("")+'</div></div>'
  +'<div><p class="eyebrow">'+esc(p.step)+' · '+p.concerns.map(function(c){return CONCERNS[c];}).join(" · ")+'</p>'
  +'<h1 style="font-size:clamp(2.2rem,4.5vw,3.4rem)">'+esc(p.name)+'</h1>'
  +'<p class="lede">'+esc(p.short)+'</p>'
  +'<p><span class="price" id="p-price" style="font-size:1.9rem">'+money(p.sizes[0].price)+'</span> <span class="small muted">demo price · <span id="p-size-label">'+esc(p.sizes[0].label)+'</span></span></p>'
  +'<label id="size-label">Size</label><div class="size-row" role="group" aria-labelledby="size-label">'
  +p.sizes.map(function(s,i){return '<button type="button" class="chip" data-size="'+i+'" aria-pressed="'+(i===0)+'">'+esc(s.label)+' — '+money(s.price)+'</button>';}).join("")+'</div>'
  +'<div style="display:flex;gap:.8rem;align-items:center;flex-wrap:wrap;margin:1.2rem 0">'
  +'<span class="qty"><button type="button" id="qty-dec" aria-label="Decrease quantity">−</button><output id="qty-out" aria-label="Quantity">1</output><button type="button" id="qty-inc" aria-label="Increase quantity">+</button></span>'
  +'<button type="button" class="btn clay" id="p-add">Add to ritual bag</button>'+favBtn(p)+'</div>'
  +'<p class="small muted">Texture: <strong>'+esc(p.texture)+'</strong> · Scent: <strong>'+esc(p.scent)+'</strong></p>'
  +'<p>'+esc(p.desc)+'</p>'
  +'<h3 style="margin-top:1.8rem">Ingredient highlights</h3><div class="chip-row" style="margin-top:.4rem">'
  +p.ingredients.map(function(id){var g=ingredient(id);return g?'<a class="pill" href="ingredients.html?ingredient='+g.id+'" style="text-decoration:none">'+esc(g.name)+' →</a>':"";}).join("")+'</div>'
  +'<h3 style="margin-top:1.8rem">How to use</h3><ol class="steps-list">'+p.how.map(function(h){return "<li><span>"+esc(h)+"</span></li>";}).join("")+'</ol>'
  +'<div class="accordion"><details><summary>Good to know</summary><p>Patch test new products first, introduce one new step at a time, and stop using anything that doesn’t feel right for your skin. This is a portfolio concept product — descriptions use cosmetic language only and are not medical advice.</p></details>'
  +'<details><summary>Demo delivery &amp; returns</summary><p>Demo shop: standard delivery $6.00 (free over $75 after discounts), express $14.00, 8% demo tax at checkout. No real orders are fulfilled and no payment is taken.</p></details></div>'
  +'</div></div>';
  root.querySelectorAll("[data-thumb]").forEach(function(t){t.addEventListener("click",function(){
    var i=+t.dataset.thumb,main=document.getElementById("p-main-img");
    main.src=U(gallery[i],1000);main.alt=galleryAlt[i];
    root.querySelectorAll("[data-thumb]").forEach(function(x){x.setAttribute("aria-pressed",x===t?"true":"false");});
  });});
  root.querySelectorAll("[data-size]").forEach(function(b){b.addEventListener("click",function(){
    sizeIdx=+b.dataset.size;
    root.querySelectorAll("[data-size]").forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false");});
    document.getElementById("p-price").textContent=money(p.sizes[sizeIdx].price);
    document.getElementById("p-size-label").textContent=p.sizes[sizeIdx].label;
  });});
  document.getElementById("qty-inc").addEventListener("click",function(){qty=Math.min(9,qty+1);document.getElementById("qty-out").textContent=qty;});
  document.getElementById("qty-dec").addEventListener("click",function(){qty=Math.max(1,qty-1);document.getElementById("qty-out").textContent=qty;});
  document.getElementById("p-add").addEventListener("click",function(){
    addToCart(p.slug,p.sizes[sizeIdx].label,p.sizes[sizeIdx].price,qty);openDrawer(true);
  });
  bindFavs(root);
  var rel=document.getElementById("related-grid");
  if(rel){
    var others=PRODUCTS.filter(function(x){return x.slug!==p.slug&&(x.step===p.step||x.concerns.some(function(c){return p.concerns.indexOf(c)>-1;}));}).slice(0,3);
    rel.innerHTML=others.map(productCard).join("");bindFavs(rel);bindAddButtons(rel);
  }
}

/* ---------- ingredients explorer ---------- */
function initIngredients(){
  var list=document.getElementById("ing-list"),panel=document.getElementById("ing-panel");
  if(!list||!panel)return;
  var wanted=new URLSearchParams(location.search).get("ingredient");
  var current=ingredient(wanted)?wanted:INGREDIENTS[0].id;
  list.innerHTML=INGREDIENTS.map(function(g){
    return '<button type="button" class="ing-btn" data-ing="'+g.id+'" aria-pressed="'+(g.id===current)+'"><span><strong>'+esc(g.name)+'</strong><span>'+esc(g.tag)+'</span></span><span aria-hidden="true">→</span></button>';
  }).join("");
  function show(id){
    current=id;var g=ingredient(id);if(!g)return;
    list.querySelectorAll(".ing-btn").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.ing===id?"true":"false");});
    var found=PRODUCTS.filter(function(p){return p.ingredients.indexOf(id)>-1;});
    panel.innerHTML='<div class="panel-anim"><div class="media"><img src="'+U(g.img,1000)+'" alt="'+esc(g.alt)+'"></div><div class="body">'
      +'<p class="eyebrow">'+esc(g.tag)+'</p><h2 style="font-size:2.2rem">'+esc(g.name)+'</h2>'
      +'<h3>What it does</h3><p>'+esc(g.what)+'</p>'
      +'<h3>How it feels</h3><p>'+esc(g.feels)+'</p>'
      +'<div class="notice" style="margin-top:1rem"><strong>Good to know:</strong> '+esc(g.note)+' Patch test new products and introduce one step at a time.</div>'
      +'<h3 style="margin-top:1.6rem">Found in</h3><div class="chip-row">'
      +(found.length?found.map(function(p){return '<a class="pill" href="product.html?slug='+p.slug+'" style="text-decoration:none">'+esc(p.name)+' →</a>';}).join(""):'<span class="muted">Across the Solenne ritual.</span>')
      +'</div></div></div>';
  }
  list.querySelectorAll(".ing-btn").forEach(function(b){b.addEventListener("click",function(){show(b.dataset.ing);});});
  show(current);
}

/* ---------- routine builder quiz ---------- */
var QUIZ=[
 {key:"feel",title:"How does your skin usually feel?",sub:"Think of a normal day, a few hours after cleansing.",
  options:[
   {value:"dry",label:"Dry or tight",desc:"It often feels like it wants another layer of cream."},
   {value:"balanced",label:"Mostly balanced",desc:"Comfortable most of the time, occasional off days."},
   {value:"shiny",label:"Shiny by midday",desc:"Forehead and nose like to make an appearance."},
   {value:"varies",label:"It varies a lot",desc:"Depends on weather, sleep, travel — everything."}]},
 {key:"goals",title:"What would you love your routine to do?",sub:"Choose up to two. Cosmetic goals only — this is a suggestion, not a diagnosis.",multi:2,
  options:[
   {value:"hydration",label:"Feel more hydrated",desc:"Plump, bouncy, comfortable skin."},
   {value:"glow",label:"Look fresher & glowier",desc:"That just-woken, luminous look."},
   {value:"calm",label:"Feel calmer & more comfortable",desc:"Settled, cushioned, at ease."},
   {value:"even",label:"Look more even in tone",desc:"Smoother-looking, more uniform appearance."}]},
 {key:"time",title:"How much time do you honestly have?",sub:"Be truthful — the best routine is the one you'll repeat.",
  options:[
   {value:"two",label:"Two minutes",desc:"In, out, glowing. Keep it essential."},
   {value:"five",label:"Five minutes",desc:"A few considered steps, morning and night."},
   {value:"ritual",label:"Unhurried ritual",desc:"This is my me-time. Bring on the layers."}]},
 {key:"finish",title:"Your favourite finish?",sub:"How you like skin to look and feel after moisturising.",
  options:[
   {value:"dewy",label:"Dewy & luminous",desc:"A soft sheen, like morning light."},
   {value:"satin",label:"Soft satin",desc:"Comfortable, neither shiny nor matte."},
   {value:"fresh",label:"Fresh & light",desc:"Barely-there, breathable, clean-feeling."}]}
];
function buildRoutine(a){
  var am=[],pm=[];
  var cleanser=(a.feel==="shiny"||a.finish==="fresh")?"petal-cloud-cleanser":"dewfall-cleansing-milk";
  am.push({slug:cleanser,note:a.time==="two"?"Or just a splash of water on easy mornings.":"Massage for a slow minute."});
  pm.push({slug:cleanser,note:"Take the full minute — the day comes off here."});
  if(a.time!=="two"||a.goals.indexOf("hydration")>-1){
    am.push({slug:"meadow-mist-toner",note:"Press in while skin is damp."});
    pm.push({slug:"meadow-mist-toner",note:"One layer, or two on thirsty evenings."});
  }
  if(a.goals.indexOf("glow")>-1||a.goals.indexOf("even")>-1)
    am.push({slug:"first-light-serum",note:"Your sunrise step for a fresher-looking glow."});
  if(a.goals.indexOf("hydration")>-1||a.feel==="dry"||a.feel==="varies"){
    am.push({slug:"quiet-water-serum",note:"Helps skin feel plump and hydrated."});
    if(a.time==="ritual")pm.push({slug:"quiet-water-serum",note:"Layer under your evening cream."});
  }
  if(a.goals.indexOf("even")>-1||a.time==="ritual")
    pm.push({slug:"night-garden-serum",note:"Start 2–3 evenings a week and build up."});
  if(a.goals.indexOf("calm")>-1&&a.time!=="two")
    pm.push({slug:"clay-oat-comfort-mask",note:"Once or twice a week, as a pause button.",weekly:true});
  if(a.time==="ritual")
    am.push({slug:"soft-focus-eye-cream",note:"Ring finger, gentle taps."});
  var moisturiser=(a.feel==="shiny"||a.finish==="fresh")?"sage-balance-gel-cream":"porcelain-whip-moisturiser";
  am.push({slug:moisturiser,note:"Then your preferred sun protection, always."});
  pm.push({slug:moisturiser,note:"Press in slowly — savour this step."});
  if(a.finish==="dewy"||a.feel==="dry")
    pm.push({slug:"rosehip-glow-oil",note:"Two or three drops pressed over cream."});
  if(a.feel==="dry"&&a.time==="ritual")
    pm.push({slug:"overnight-comfort-balm",note:"The cocoon, for the driest-feeling nights.",weekly:true});
  return {am:am,pm:pm};
}
function routineHTML(r){
  function col(title,items,cls){
    return '<div class="routine-col '+cls+'"><h3>'+title+'</h3>'+items.map(function(it){
      var p=product(it.slug);if(!p)return"";
      return '<div class="routine-item"><img src="'+U(p.img,200)+'" alt="'+esc(p.alt)+'"><div><a href="product.html?slug='+p.slug+'">'+esc(p.name)+'</a>'+(it.weekly?' <span class="pill clay">weekly</span>':"")+'<br><span class="small" style="opacity:.85">'+esc(it.note)+'</span><br><span class="small">'+money(p.price)+' demo</span></div></div>';
    }).join("")+'</div>';
  }
  return '<div class="routine-cols">'+col("☀ Morning",r.am,"")+' '+col("☾ Evening",r.pm,"pm")+'</div>';
}
function initRoutine(){
  var root=document.getElementById("quiz-root");if(!root)return;
  var step=0,answers={goals:[]};
  var saved=load(KEYS.routine,null);
  function render(){
    var q=QUIZ[step],pct=Math.round((step)/QUIZ.length*100);
    var selected=q.multi?answers[q.key]:(answers[q.key]?[answers[q.key]]:[]);
    root.innerHTML='<div class="quiz-head"><p class="eyebrow">Routine builder</p><h2 style="font-size:2rem">'+esc(q.title)+'</h2><p class="muted">'+esc(q.sub)+'</p>'
      +'<div class="progress" role="progressbar" aria-valuenow="'+pct+'" aria-valuemin="0" aria-valuemax="100" aria-label="Quiz progress"><div class="progress-bar" style="width:'+pct+'%"></div></div>'
      +'<p class="small muted">Step '+(step+1)+' of '+QUIZ.length+'</p></div>'
      +'<div class="quiz-body"><div class="option-grid" role="group" aria-label="'+esc(q.title)+'">'
      +q.options.map(function(o){return '<button type="button" class="option-card" data-opt="'+o.value+'" aria-pressed="'+(selected.indexOf(o.value)>-1)+'"><strong>'+esc(o.label)+'</strong><span>'+esc(o.desc)+'</span></button>';}).join("")
      +'</div><p class="small muted" id="quiz-hint" aria-live="polite"></p>'
      +'<div class="quiz-nav"><button type="button" class="btn ghost" id="quiz-back" '+(step===0?"disabled":"")+'>← Back</button>'
      +'<button type="button" class="btn clay" id="quiz-next">'+(step===QUIZ.length-1?"Reveal my routine ✿":"Continue →")+'</button></div></div>';
    root.querySelectorAll("[data-opt]").forEach(function(b){b.addEventListener("click",function(){
      var v=b.dataset.opt;
      if(q.multi){
        var arr=answers[q.key],i=arr.indexOf(v);
        if(i>-1)arr.splice(i,1);
        else if(arr.length<q.multi)arr.push(v);
        else{document.getElementById("quiz-hint").textContent="Two is plenty — tap one to swap it out.";return;}
        document.getElementById("quiz-hint").textContent=arr.length?arr.length+" of "+q.multi+" chosen.":"";
      }else answers[q.key]=v;
      root.querySelectorAll("[data-opt]").forEach(function(x){
        var sel=q.multi?answers[q.key].indexOf(x.dataset.opt)>-1:answers[q.key]===x.dataset.opt;
        x.setAttribute("aria-pressed",sel?"true":"false");
      });
    });});
    document.getElementById("quiz-back").addEventListener("click",function(){if(step>0){step--;render();}});
    document.getElementById("quiz-next").addEventListener("click",function(){
      var ok=q.multi?answers[q.key].length>0:!!answers[q.key];
      if(!ok){document.getElementById("quiz-hint").textContent="Choose an option to continue — there are no wrong answers.";return;}
      if(step<QUIZ.length-1){step++;render();window.scrollTo({top:root.offsetTop-120,behavior:reduced?"auto":"smooth"});}
      else showResult();
    });
  }
  function showResult(){
    var r=buildRoutine(answers);
    var slugs=[];r.am.concat(r.pm).forEach(function(it){if(slugs.indexOf(it.slug)<0)slugs.push(it.slug);});
    var total=slugs.reduce(function(a,s){return a+product(s).price;},0);
    root.innerHTML='<div class="quiz-head"><p class="eyebrow">Your suggested ritual</p><h2 style="font-size:2.1rem">A routine shaped around you</h2>'
      +'<p class="muted">Based on skin that feels <strong>'+esc(answers.feel)+'</strong>, goals of <strong>'+answers.goals.map(esc).join(" + ")+'</strong>, and a <strong>'+esc(answers.time)+'</strong> pace with a <strong>'+esc(answers.finish)+'</strong> finish.</p>'
      +'<div class="progress"><div class="progress-bar" style="width:100%"></div></div></div>'
      +'<div class="quiz-body">'+routineHTML(r)
      +'<div class="notice"><strong>Please note:</strong> this is a cosmetic routine suggestion from a portfolio concept quiz — not a diagnosis or medical advice. Patch test new products, introduce one step at a time, and chat to a qualified professional about any skin concerns.</div>'
      +'<p style="margin-top:1.4rem">Full routine, one of each: <strong class="price">'+money(total)+'</strong> <span class="small muted">demo prices</span></p>'
      +'<div class="quiz-nav"><button type="button" class="btn ghost" id="quiz-restart">Start again</button>'
      +'<span style="display:flex;gap:.7rem;flex-wrap:wrap"><button type="button" class="btn" id="quiz-save">Save my routine</button>'
      +'<button type="button" class="btn clay" id="quiz-addall">Add routine to bag</button></span></div></div>';
    document.getElementById("quiz-restart").addEventListener("click",function(){step=0;answers={goals:[]};render();});
    document.getElementById("quiz-save").addEventListener("click",function(){
      save(KEYS.routine,{answers:answers,routine:r,savedAt:new Date().toISOString()});
      toast("Routine saved — find it on your dashboard ✿");
    });
    document.getElementById("quiz-addall").addEventListener("click",function(){
      slugs.forEach(function(s){var p=product(s);
        var cart=getCart(),found=null;
        cart.forEach(function(i){if(i.slug===s&&i.size===p.sizes[0].label)found=i;});
        if(!found)cart.push({slug:s,size:p.sizes[0].label,price:p.sizes[0].price,qty:1});
        save(KEYS.cart,cart);
      });
      renderCart();openDrawer(true);toast("Your routine is in the bag ✿");
    });
    window.scrollTo({top:root.offsetTop-120,behavior:reduced?"auto":"smooth"});
  }
  if(saved&&saved.routine){
    var note=document.getElementById("saved-routine-note");
    if(note)note.innerHTML='<div class="notice" style="max-width:820px;margin:0 auto 1.6rem">You have a saved routine from '+new Date(saved.savedAt).toLocaleDateString()+'. <a href="dashboard.html">View it on your dashboard</a> or take the quiz again to refresh it.</div>';
  }
  render();
}

/* ---------- journal + article ---------- */
function articleCard(a){
  return '<article class="card reveal in"><div class="media" style="aspect-ratio:16/10"><a href="article.html?slug='+a.slug+'" aria-label="Read: '+esc(a.title)+'"><img src="'+U(a.img,800)+'" alt="'+esc(a.alt)+'" loading="lazy"></a></div><div class="body"><p><span class="pill">'+esc(a.cat)+'</span> <span class="small muted">'+esc(a.read)+'</span></p><h3><a href="article.html?slug='+a.slug+'" style="text-decoration:none;color:inherit">'+esc(a.title)+'</a></h3><p class="muted small">'+esc(a.excerpt)+'</p><a href="article.html?slug='+a.slug+'" style="font-weight:800;text-decoration:none">Read the story →</a></div></article>';
}
function initJournal(){
  var grid=document.getElementById("journal-grid");if(!grid)return;
  var cats=["All"].concat(ARTICLES.map(function(a){return a.cat;}).filter(function(v,i,arr){return arr.indexOf(v)===i;}));
  var chips=document.getElementById("journal-chips"),current="All";
  function render(){
    grid.innerHTML=ARTICLES.filter(function(a){return current==="All"||a.cat===current;}).map(articleCard).join("");
  }
  chips.innerHTML=cats.map(function(c){return '<button type="button" class="chip" data-cat="'+esc(c)+'" aria-pressed="'+(c==="All")+'">'+esc(c)+'</button>';}).join("");
  chips.querySelectorAll(".chip").forEach(function(b){b.addEventListener("click",function(){
    current=b.dataset.cat;
    chips.querySelectorAll(".chip").forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false");});
    render();
  });});
  render();
}
function initArticle(){
  var root=document.getElementById("article-root");if(!root)return;
  var slug=new URLSearchParams(location.search).get("slug");
  var a=null;ARTICLES.forEach(function(x){if(x.slug===slug)a=x;});
  if(!a)a=ARTICLES[0];
  document.title=a.title+" — SOLENNE Journal (portfolio concept)";
  root.innerHTML='<p class="center"><span class="pill">'+esc(a.cat)+'</span> <span class="small muted">'+esc(a.read)+'</span></p>'
    +'<h1 class="center" style="max-width:22ch;margin-inline:auto">'+esc(a.title)+'</h1>'
    +'<p class="lede center" style="margin-inline:auto">'+esc(a.excerpt)+'</p>'
    +'<div class="article-hero" style="margin:2.4rem 0"><img src="'+U(a.img,1400)+'" alt="'+esc(a.alt)+'"></div>'
    +'<div class="prose">'+a.body.map(function(p,i){return (i===2?'<h2>The gentle version</h2>':"")+"<p>"+esc(p)+"</p>";}).join("")
    +'<div class="notice">Solenne is a Novelle Media portfolio concept. Journal content is illustrative, uses cosmetic language only, and is not medical advice.</div></div>';
  var more=document.getElementById("more-grid");
  if(more)more.innerHTML=ARTICLES.filter(function(x){return x.slug!==a.slug;}).slice(0,3).map(articleCard).join("");
}

/* ---------- checkout ---------- */
function totals(method,promo){
  var sub=cartSubtotal();
  var discount=promo==="SOLENNE10"?sub*0.10:0;
  var after=sub-discount;
  var delivery=method==="express"?14:(after>=75||after===0?0:6);
  var tax=after*0.08;
  return {sub:sub,discount:discount,delivery:delivery,tax:tax,total:after+delivery+tax};
}
function initCheckout(){
  var root=document.getElementById("checkout-root");if(!root)return;
  var step=1,promo="",method="standard";
  var data={name:"",email:"",address:"",city:"",postcode:"",country:"United Kingdom"};
  function summaryHTML(){
    var t=totals(method,promo),cart=getCart();
    return '<aside class="panel summary" aria-label="Order summary"><h3>Your ritual bag</h3>'
      +(cart.length?cart.map(function(i){var p=product(i.slug);return '<div class="line-item"><img src="'+U(p.img,200)+'" alt="'+esc(p.alt)+'"><div class="grow"><strong class="small">'+esc(p.name)+'</strong><br><span class="small muted">'+esc(i.size)+' × '+i.qty+'</span></div><strong>'+money(i.price*i.qty)+'</strong></div>';}).join(""):'<p class="muted">Your bag is empty.</p>')
      +'<div style="margin-top:1rem"><label for="promo">Promo code <span class="muted">(try SOLENNE10)</span></label><div style="display:flex;gap:.6rem"><input id="promo" type="text" placeholder="SOLENNE10" value="'+esc(promo)+'" autocomplete="off"><button type="button" class="btn small ghost" id="promo-apply">Apply</button></div><p class="small" id="promo-msg" aria-live="polite"></p></div>'
      +'<div class="summary-row"><span>Subtotal</span><span>'+money(t.sub)+'</span></div>'
      +(t.discount?'<div class="summary-row" style="color:var(--sage-deep)"><span>Promo SOLENNE10 (−10%)</span><span>−'+money(t.discount)+'</span></div>':"")
      +'<div class="summary-row"><span>Delivery ('+method+')</span><span>'+(t.delivery===0?"Free (demo)":money(t.delivery))+'</span></div>'
      +'<div class="summary-row"><span>Demo tax (8%)</span><span>'+money(t.tax)+'</span></div>'
      +'<div class="summary-row total"><span>Total</span><span>'+money(t.total)+'</span></div>'
      +'<p class="small muted">Demo checkout — no real payment is taken and nothing is shipped. Order details are stored only in your browser.</p></aside>';
  }
  function stepperHTML(){
    var labels=["Your details","Delivery","Review & confirm"];
    return '<div class="stepper" aria-label="Checkout progress">'+labels.map(function(l,i){
      var n=i+1;return '<span class="'+(n===step?"active":n<step?"done":"")+'" '+(n===step?'aria-current="step"':"")+'>'+n+'. '+l+'</span>';
    }).join("")+'</div>';
  }
  function field(id,label,type,value,autocomplete,placeholder){
    return '<div class="field" data-field="'+id+'"><label for="f-'+id+'">'+label+'</label><input id="f-'+id+'" type="'+type+'" value="'+esc(value)+'" autocomplete="'+autocomplete+'" placeholder="'+esc(placeholder||"")+'"><p class="error" role="alert"></p></div>';
  }
  function render(){
    if(!getCart().length&&step!==4){
      root.innerHTML='<div class="empty-state"><span class="big" aria-hidden="true">❀</span><h2>Your ritual bag is empty</h2><p class="muted">Add something lovely first, then come back to demo checkout.</p><a class="btn" href="shop.html">Browse the collection</a></div>';
      return;
    }
    var main="";
    if(step===1){
      main='<h2>Your details</h2><div class="form-grid">'
        +field("name","Full name","text",data.name,"name","e.g. Alex Meadow")
        +field("email","Email address","email",data.email,"email","you@example.com")
        +'</div><div class="quiz-nav"><a class="btn ghost" href="shop.html">← Keep browsing</a><button type="button" class="btn clay" id="co-next">Continue to delivery →</button></div>';
    }else if(step===2){
      main='<h2>Delivery</h2><div class="form-grid">'
        +'<div class="full">'+field("address","Street address","text",data.address,"street-address","12 Willow Lane")+'</div>'
        +field("city","City","text",data.city,"address-level2","Bath")
        +field("postcode","Postcode / ZIP","text",data.postcode,"postal-code","BA1 1AA")
        +'<div class="field full"><label for="f-country">Country</label><select id="f-country" autocomplete="country-name">'
        +["United Kingdom","Ireland","United States","Canada","Australia","Nigeria","Germany","France"].map(function(c){return '<option '+(data.country===c?"selected":"")+'>'+c+'</option>';}).join("")
        +'</select></div></div>'
        +'<h3 style="margin-top:1.4rem">Delivery method (demo)</h3><div class="radio-cards" role="radiogroup" aria-label="Delivery method">'
        +'<label class="radio-card"><input type="radio" name="method" value="standard" '+(method==="standard"?"checked":"")+'><span><strong>Standard — $6.00</strong> (free over $75 after discounts)<br><span class="small muted">Illustrative 3–5 working days.</span></span></label>'
        +'<label class="radio-card"><input type="radio" name="method" value="express" '+(method==="express"?"checked":"")+'><span><strong>Express — $14.00</strong><br><span class="small muted">Illustrative next working day.</span></span></label></div>'
        +'<div class="quiz-nav"><button type="button" class="btn ghost" id="co-back">← Back</button><button type="button" class="btn clay" id="co-next">Review order →</button></div>';
    }else if(step===3){
      var t=totals(method,promo);
      main='<h2>Review &amp; confirm</h2>'
        +'<div class="record"><div class="record-head"><strong>'+esc(data.name)+'</strong><span class="status">Demo order</span></div><p class="small muted" style="margin:.4rem 0 0">'+esc(data.email)+'<br>'+esc(data.address)+', '+esc(data.city)+' '+esc(data.postcode)+', '+esc(data.country)+'<br>Delivery: '+method+' · Total: <strong>'+money(t.total)+'</strong></p></div>'
        +'<h3>Demo payment</h3><div class="radio-cards" role="radiogroup" aria-label="Demo payment method">'
        +'<label class="radio-card"><input type="radio" name="pay" value="Demo card" checked><span><strong>Demo card</strong><br><span class="small muted">No card details are collected — this is a portfolio concept.</span></span></label>'
        +'<label class="radio-card"><input type="radio" name="pay" value="Demo wallet"><span><strong>Demo wallet</strong><br><span class="small muted">Simulated one-tap checkout. Nothing is charged.</span></span></label></div>'
        +'<div class="field" data-field="agree"><label style="display:flex;gap:.7rem;align-items:flex-start;font-weight:600"><input type="checkbox" id="f-agree" style="width:auto;margin-top:.35rem"> I understand this is a Novelle Media portfolio concept demo — no payment will be taken and no products will be shipped.</label><p class="error" role="alert"></p></div>'
        +'<div class="quiz-nav"><button type="button" class="btn ghost" id="co-back">← Back</button><button type="button" class="btn clay" id="co-place">Place demo order ✿</button></div>';
    }
    root.innerHTML='<div class="split"><div class="panel">'+stepperHTML()+main+'</div>'+summaryHTML()+'</div>';
    var apply=document.getElementById("promo-apply");
    if(apply)apply.addEventListener("click",function(){
      var v=document.getElementById("promo").value.trim().toUpperCase();
      if(v==="SOLENNE10"){promo=v;render();var m=document.getElementById("promo-msg");if(m){m.textContent="✿ SOLENNE10 applied — 10% off.";m.style.color="var(--sage-deep)";}}
      else{promo="";render();var m2=document.getElementById("promo-msg");if(m2){m2.textContent="That code isn't recognised. Try SOLENNE10.";m2.style.color="#a03d2a";}}
    });
    root.querySelectorAll('input[name="method"]').forEach(function(r){r.addEventListener("change",function(){method=r.value;render();});});
    var back=document.getElementById("co-back");
    if(back)back.addEventListener("click",function(){collect();step--;render();});
    var next=document.getElementById("co-next");
    if(next)next.addEventListener("click",function(){collect();if(validate()){step++;render();window.scrollTo({top:0,behavior:reduced?"auto":"smooth"});}});
    var place=document.getElementById("co-place");
    if(place)place.addEventListener("click",function(){
      var agree=document.getElementById("f-agree");
      if(!agree.checked){setError("agree","Please tick to confirm you understand this is a demo.");return;}
      placeOrder();
    });
  }
  function collect(){
    ["name","email","address","city","postcode"].forEach(function(id){
      var el=document.getElementById("f-"+id);if(el)data[id]=el.value.trim();
    });
    var c=document.getElementById("f-country");if(c)data.country=c.value;
  }
  function setError(id,msg){
    var f=root.querySelector('[data-field="'+id+'"]');if(!f)return;
    f.classList.add("invalid");var e=f.querySelector(".error");if(e)e.textContent=msg;
  }
  function validate(){
    var ok=true;
    root.querySelectorAll(".field").forEach(function(f){f.classList.remove("invalid");});
    if(step===1){
      if(data.name.length<2){setError("name","Please enter your full name.");ok=false;}
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)){setError("email","Please enter a valid email address.");ok=false;}
    }
    if(step===2){
      if(data.address.length<5){setError("address","Please enter your street address.");ok=false;}
      if(data.city.length<2){setError("city","Please enter your city.");ok=false;}
      if(data.postcode.length<3){setError("postcode","Please enter your postcode or ZIP.");ok=false;}
    }
    return ok;
  }
  function placeOrder(){
    var t=totals(method,promo);
    var pay=(root.querySelector('input[name="pay"]:checked')||{}).value||"Demo card";
    var ref="SOL-"+Math.random().toString(36).slice(2,8).toUpperCase();
    var order={ref:ref,placedAt:new Date().toISOString(),status:"Confirmed (demo)",
      customer:{name:data.name,email:data.email,address:data.address,city:data.city,postcode:data.postcode,country:data.country},
      method:method,payment:pay,promo:promo||null,items:getCart(),totals:t};
    var orders=load(KEYS.orders,[]);orders.unshift(order);save(KEYS.orders,orders);
    save(KEYS.cart,[]);renderCart();
    step=4;
    root.innerHTML='<div class="panel center" style="max-width:720px;margin:0 auto"><div class="success-badge" aria-hidden="true">✿</div>'
      +'<h2>Thank you, '+esc(data.name.split(" ")[0])+' — demo order confirmed</h2>'
      +'<p class="lede" style="margin-inline:auto">Your reference is <strong>'+ref+'</strong>. This was a portfolio concept demo: no payment was taken and nothing will be shipped. The order is saved in your browser so you can see it on your dashboard.</p>'
      +'<p>Total (demo): <strong class="price">'+money(t.total)+'</strong> · Delivery: '+method+'</p>'
      +'<div style="display:flex;gap:.8rem;justify-content:center;flex-wrap:wrap;margin-top:1.4rem"><a class="btn clay" href="dashboard.html">View on dashboard</a><a class="btn ghost" href="shop.html">Keep browsing</a></div></div>';
    window.scrollTo({top:0,behavior:reduced?"auto":"smooth"});
  }
  window.__onCartChange=function(){if(step!==4)render();};
  render();
}

/* ---------- contact ---------- */
function initContact(){
  var form=document.getElementById("contact-form");if(!form)return;
  form.addEventListener("submit",function(e){
    e.preventDefault();
    var name=document.getElementById("c-name").value.trim();
    var email=document.getElementById("c-email").value.trim();
    var topic=document.getElementById("c-topic").value;
    var msg=document.getElementById("c-message").value.trim();
    var ok=true;
    function check(id,valid,text){
      var f=form.querySelector('[data-field="'+id+'"]');
      f.classList.toggle("invalid",!valid);
      if(!valid){f.querySelector(".error").textContent=text;ok=false;}
    }
    check("name",name.length>=2,"Please enter your name.");
    check("email",/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),"Please enter a valid email address.");
    check("message",msg.length>=10,"Please write a little more (10+ characters) so we can help.");
    if(!ok)return;
    var enq=load(KEYS.enq,[]);
    enq.unshift({id:"ENQ-"+Math.random().toString(36).slice(2,7).toUpperCase(),name:name,email:email,topic:topic,message:msg,at:new Date().toISOString()});
    save(KEYS.enq,enq);
    form.innerHTML='<div class="center" style="padding:2rem 0"><div class="success-badge" aria-hidden="true">✿</div><h3>Message saved, '+esc(name.split(" ")[0])+'</h3><p class="muted">This is a portfolio concept, so your enquiry was stored only in your browser — you can see it on your <a href="dashboard.html">dashboard</a>. A live version would send it to the brand\'s inbox or CRM.</p><a class="btn ghost" href="contact.html">Send another</a></div>';
    toast("Enquiry saved (demo) ✿");
  });
}

/* ---------- dashboard ---------- */
function initDashboard(){
  var root=document.getElementById("dashboard-root");if(!root)return;
  function empty(icon,title,text,href,cta){
    return '<div class="empty-state"><span class="big" aria-hidden="true">'+icon+'</span><h3>'+title+'</h3><p class="muted">'+text+'</p><a class="btn small" href="'+href+'">'+cta+'</a></div>';
  }
  function render(){
    var orders=load(KEYS.orders,[]),enq=load(KEYS.enq,[]),favs=getFavs(),routine=load(KEYS.routine,null);
    var ordersHTML=orders.length?orders.map(function(o,idx){
      return '<div class="record"><div class="record-head"><strong>'+esc(o.ref)+'</strong><span class="status '+(o.status.indexOf("Cancelled")>-1?"cancelled":"")+'">'+esc(o.status)+'</span></div>'
      +'<p class="small muted" style="margin:.4rem 0">'+new Date(o.placedAt).toLocaleString()+' · '+esc(o.method)+' delivery · '+esc(o.payment)+(o.promo?' · promo '+esc(o.promo):"")+'</p>'
      +o.items.map(function(i){var p=product(i.slug);return '<p class="small" style="margin:.2rem 0">'+esc(p?p.name:i.slug)+' — '+esc(i.size)+' × '+i.qty+' · '+money(i.price*i.qty)+'</p>';}).join("")
      +'<p style="margin:.6rem 0 0">Total (demo): <strong>'+money(o.totals.total)+'</strong></p>'
      +(o.status.indexOf("Cancelled")<0?'<button type="button" class="btn small danger" data-cancel="'+idx+'" style="margin-top:.8rem">Cancel demo order</button>':"")
      +'</div>';
    }).join(""):empty("❀","No demo orders yet","Place a demo order and it will appear here, stored only in your browser.","shop.html","Browse the collection");
    var routineHTML2=routine&&routine.routine
      ?'<p class="small muted">Saved '+new Date(routine.savedAt).toLocaleString()+' · a cosmetic routine suggestion, not a diagnosis.</p>'+routineHTML(routine.routine)
        +'<button type="button" class="btn small danger" id="clear-routine" style="margin-top:1rem">Remove saved routine</button>'
      :empty("☾","No saved routine yet","Take the two-minute quiz and save a morning + evening ritual shaped around you.","routine.html","Build my routine");
    var favHTML=favs.length?'<div class="grid grid-2">'+favs.map(function(s){var p=product(s);return p?productCard(p):"";}).join("")+'</div>'
      :empty("♡","No favourites yet","Tap the heart on any product to keep it here for later.","shop.html","Find a favourite");
    var enqHTML=enq.length?enq.map(function(e){
      return '<div class="record"><div class="record-head"><strong>'+esc(e.topic)+'</strong><span class="small muted">'+new Date(e.at).toLocaleDateString()+'</span></div><p class="small muted" style="margin:.4rem 0">'+esc(e.name)+' · '+esc(e.email)+'</p><p style="margin:0">'+esc(e.message)+'</p></div>';
    }).join(""):empty("✉","No enquiries yet","Messages sent via the contact form (demo) will be listed here.","contact.html","Contact Solenne");
    root.innerHTML='<div class="dash-grid">'
      +'<section class="panel" aria-labelledby="d-orders"><h2 id="d-orders" style="font-size:1.7rem">Demo orders</h2>'+ordersHTML+'</section>'
      +'<section class="panel" aria-labelledby="d-routine"><h2 id="d-routine" style="font-size:1.7rem">Saved routine</h2>'+routineHTML2+'</section>'
      +'<section class="panel" aria-labelledby="d-favs" style="grid-column:1/-1"><h2 id="d-favs" style="font-size:1.7rem">Favourites</h2>'+favHTML+'</section>'
      +'<section class="panel" aria-labelledby="d-enq"><h2 id="d-enq" style="font-size:1.7rem">Enquiries</h2>'+enqHTML+'</section>'
      +'<section class="panel"><h2 style="font-size:1.7rem">Demo data</h2><p class="muted">Everything on this dashboard — orders, routine, favourites, enquiries and your bag — lives only in this browser\'s localStorage. Nothing is sent anywhere. A live store would connect accounts, payments and fulfilment to real services.</p>'
      +'<button type="button" class="btn danger" id="clear-all">Clear all demo data</button></section>'
      +'</div>';
    root.querySelectorAll("[data-cancel]").forEach(function(b){b.addEventListener("click",function(){
      var list=load(KEYS.orders,[]);list[+b.dataset.cancel].status="Cancelled (demo)";save(KEYS.orders,list);
      toast("Demo order cancelled");render();
    });});
    var cr=document.getElementById("clear-routine");
    if(cr)cr.addEventListener("click",function(){localStorage.removeItem(KEYS.routine);toast("Saved routine removed");render();});
    document.getElementById("clear-all").addEventListener("click",function(){
      Object.keys(KEYS).forEach(function(k){localStorage.removeItem(KEYS[k]);});
      renderCart();toast("All demo data cleared");render();
    });
    bindFavs(root);bindAddButtons(root);
  }
  window.__onFavChange=render;
  render();
}

/* ---------- boot ---------- */
document.addEventListener("DOMContentLoaded",function(){
  initChrome();
  var page=document.body.dataset.page;
  if(page==="home")initHome();
  if(page==="shop")initShop();
  if(page==="product")initProduct();
  if(page==="ingredients")initIngredients();
  if(page==="routine")initRoutine();
  if(page==="journal")initJournal();
  if(page==="article")initArticle();
  if(page==="checkout")initCheckout();
  if(page==="contact")initContact();
  if(page==="dashboard")initDashboard();
  bindFavs(document);bindAddButtons(document);
});
})();
