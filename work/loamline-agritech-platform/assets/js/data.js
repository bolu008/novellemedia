/* LOAMLINE demo data — invented for this portfolio concept. Not real farm data. */
const U=(id,w=1200)=>`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
const CROPS=[
{id:"tomato",name:"Tomato",latin:"Solanum lycopersicum",season:"Summer",water:"High",days:75,sun:"Full sun",soil:"Loam, pH 6.0–6.8",spacing:"45 cm",img:U("1592924357228-91a4daadcfea"),blurb:"Warm-season fruiting crop that rewards steady moisture and consistent feeding."},
{id:"wheat",name:"Winter Wheat",latin:"Triticum aestivum",season:"Autumn",water:"Medium",days:240,sun:"Full sun",soil:"Clay loam, pH 6.0–7.0",spacing:"Drilled rows 15 cm",img:U("1574323347407-f5e1ad6d020b"),blurb:"Autumn-sown cereal; vernalisation through winter, grain fill in late spring."},
{id:"maize",name:"Maize",latin:"Zea mays",season:"Spring",water:"High",days:110,sun:"Full sun",soil:"Deep loam, pH 5.8–7.0",spacing:"75 cm rows",img:U("1551754655-cd27e38d2076"),blurb:"Fast, thirsty summer crop. Peak water demand lands at tasselling."},
{id:"kale",name:"Kale",latin:"Brassica oleracea",season:"Winter",water:"Medium",days:55,sun:"Full sun to part shade",soil:"Rich loam, pH 6.5–7.5",spacing:"40 cm",img:U("1518843875459-f738682238a6"),blurb:"Hardy leafy brassica; flavour sweetens after light frost."},
{id:"carrot",name:"Carrot",latin:"Daucus carota",season:"Spring",water:"Medium",days:70,sun:"Full sun",soil:"Sandy loam, stone-free",spacing:"Rows 25 cm",img:U("1445282768818-728615cc910a"),blurb:"Needs a fine, stone-free seedbed and even moisture to germinate."},
{id:"potato",name:"Potato",latin:"Solanum tuberosum",season:"Spring",water:"Medium",days:100,sun:"Full sun",soil:"Loam, pH 5.0–6.0",spacing:"75 cm rows",img:U("1518977676601-b53f82aba655"),blurb:"Earth up as stems grow; watch blight pressure in humid spells."},
{id:"sunflower",name:"Sunflower",latin:"Helianthus annuus",season:"Summer",water:"Low",days:90,sun:"Full sun",soil:"Most soils, well drained",spacing:"45 cm",img:U("1470509037663-253afd7f0f51"),blurb:"Deep-rooted and drought-tolerant once established; pollinator magnet."},
{id:"lettuce",name:"Lettuce",latin:"Lactuca sativa",season:"Spring",water:"High",days:45,sun:"Part shade in summer",soil:"Moisture-retentive loam",spacing:"25 cm",img:U("1622206151226-18ca2c9ab4a1"),blurb:"Quick succession crop; shallow roots mean little and often watering."},
{id:"pumpkin",name:"Pumpkin",latin:"Cucurbita pepo",season:"Summer",water:"High",days:105,sun:"Full sun",soil:"Rich, compost-fed loam",spacing:"1.5 m mounds",img:U("1570586437263-ab629fccc818"),blurb:"Space-hungry sprawler that pays back in autumn storage crops."},
{id:"onion",name:"Onion",latin:"Allium cepa",season:"Autumn",water:"Low",days:160,sun:"Full sun",soil:"Firm loam, pH 6.5–7.0",spacing:"Rows 25 cm",img:U("1518977956812-cd3dbadaaf31"),blurb:"Overwintering sets bulb up as day length extends in spring."},
{id:"strawberry",name:"Strawberry",latin:"Fragaria × ananassa",season:"Summer",water:"High",days:90,sun:"Full sun",soil:"Slightly acid loam",spacing:"35 cm",img:U("1464965911861-746a04b4bca6"),blurb:"Mulch to keep fruit clean; net before birds find the first red berries."},
{id:"barley",name:"Spring Barley",latin:"Hordeum vulgare",season:"Spring",water:"Low",days:120,sun:"Full sun",soil:"Light loam, pH 6.5–7.5",spacing:"Drilled rows 12 cm",img:U("1500382017468-9049fed747ef"),blurb:"Earlier-maturing cereal, useful break crop in the rotation."}
];
const DEMO_FIELDS=[
{id:"north-loam",name:"North Loam",crop:"Winter Wheat",area:14.2,moisture:31,temp:12.4,ph:6.6,status:"On track",img:U("1500382017468-9049fed747ef"),note:"Demo field. Moisture holding after last week's rain in this sample dataset."},
{id:"river-bend",name:"River Bend",crop:"Tomato",area:3.8,moisture:22,temp:18.1,ph:6.3,status:"Irrigate soon",img:U("1464226184884-fa280b87c399"),note:"Demo field. Sample sensors suggest the root zone is drying faster than neighbours."},
{id:"high-acre",name:"High Acre",crop:"Sunflower",area:9.5,moisture:26,temp:16.7,ph:7.0,status:"On track",img:U("1470509037663-253afd7f0f51"),note:"Demo field. Free-draining slope in this sample layout."},
{id:"glasshouse-2",name:"Glasshouse 2",crop:"Lettuce",area:0.6,moisture:44,temp:21.3,ph:6.1,status:"Humid",img:U("1530836369250-ef72a3f5cda8"),note:"Demo glasshouse bay. Ventilation is the lever in this sample scenario."},
{id:"south-paddock",name:"South Paddock",crop:"Maize",area:11.0,moisture:28,temp:17.5,ph:6.8,status:"On track",img:U("1625246333195-78d9c38ad449"),note:"Demo field. Sample canopy readings are illustrative only."},
{id:"orchard-strip",name:"Orchard Strip",crop:"Strawberry",area:1.9,moisture:35,temp:15.2,ph:5.9,status:"Watch pH",img:U("1464965911861-746a04b4bca6"),note:"Demo field. Slightly acid sample soil suits the crop in this scenario."}
];
const DEMO_SERIES={labels:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],moisture:[34,33,29,26,28,31,30],temp:[11,12,14,16,15,13,12],rain:[2,0,0,6,9,1,0]};
const DEMO_FORECAST=[
{day:"Today",icon:"◐",hi:19,lo:11,rain:20,wind:14,note:"Bright spells (demo)"},
{day:"Tue",icon:"☀",hi:22,lo:12,rain:5,wind:10,note:"Dry window (demo)"},
{day:"Wed",icon:"☀",hi:24,lo:14,rain:0,wind:12,note:"Warm, irrigate early (demo)"},
{day:"Thu",icon:"☂",hi:18,lo:12,rain:80,wind:22,note:"Rain band arrives (demo)"},
{day:"Fri",icon:"☂",hi:16,lo:10,rain:65,wind:18,note:"Showers (demo)"},
{day:"Sat",icon:"◐",hi:18,lo:9,rain:25,wind:13,note:"Clearing (demo)"},
{day:"Sun",icon:"☀",hi:21,lo:11,rain:10,wind:9,note:"Settled (demo)"}
];
const ARTICLES=[
{id:"reading-soil",cat:"Soil",title:"Reading soil moisture without fooling yourself",mins:6,img:U("1416879595882-3373a0480b5b"),excerpt:"A single probe number is a rumour. Depth, placement and trend turn it into evidence."},
{id:"irrigation-windows",cat:"Water",title:"Irrigation windows: water when the crop can use it",mins:5,img:U("1560493676-04071c5f467b"),excerpt:"Timing beats volume. A field guide to scheduling around heat, wind and canopy."},
{id:"rotation",cat:"Planning",title:"Rotations that rest the ground, not the grower",mins:7,img:U("1523741543316-beb7fc7023d8"),excerpt:"Sequencing families so pests lose the trail and fertility builds itself."},
{id:"harvest-readiness",cat:"Harvest",title:"Harvest readiness is a checklist, not a date",mins:4,img:U("1605000797499-95a51c5269ae"),excerpt:"Moisture, maturity and logistics — lining up the three clocks before the combine rolls."}
];
if(typeof module!=="undefined")module.exports={CROPS,DEMO_FIELDS,DEMO_SERIES,DEMO_FORECAST,ARTICLES};
