(function(root,factory){var d=factory();if(typeof module!=='undefined'&&module.exports)module.exports=d;root.WL_DATA=d;})(typeof self!=='undefined'?self:this,function(){
var IMG=function(id,w){return 'https://images.unsplash.com/photo-'+id+'?auto=format&fit=crop&w='+(w||900)+'&q=80';};
var hosts=[
{id:'maya-okafor',name:'Maya Okafor',role:'Host · Signal & Story',img:IMG('1494790108377-be9c29b29330',700),bio:'Maya turns tangled ideas into clear, warm conversations. Her studio rule: every episode should leave you with one sentence you want to repeat to a friend.'},
{id:'jonas-reed',name:'Jonas Reed',role:'Host · The Long Take',img:IMG('1507003211169-0a1dd7228f2d',700),bio:'A former film editor, Jonas slows the culture conversation down — one scene, one craft decision, one honest disagreement at a time.'},
{id:'priya-nair',name:'Priya Nair',role:'Host · Future Frequencies',img:IMG('1438761681033-6461ffad8d80',700),bio:'Priya interviews builders and researchers about the technology arriving in ordinary life, minus the hype cycle.'},
{id:'tomas-vela',name:'Tomás Vela',role:'Host · Night Market Radio',img:IMG('1500648767791-00dcc994a43e',700),bio:'Tomás records after dark: street food, small businesses and the cities that wake up when the offices close.'},
{id:'ada-lindqvist',name:'Ada Lindqvist',role:'Host · Cold Open',img:IMG('1531123897727-8f129e1688ce',700),bio:'Ada tells true stories in chapters — reported carefully, paced like a novel, and always clear about what is known and what is not.'},
{id:'sam-whitaker',name:'Sam Whitaker',role:'Host · The Warm-Up',img:IMG('1544005313-94ddf0286df2',700),bio:'Sam covers sport as human drama first and scoreline second, with coaches, physios and fans in the same conversation.'}
];
var shows=[
{id:'signal-and-story',title:'Signal & Story',genre:'Culture',format:'Interview',hostId:'maya-okafor',cadence:'Tue & Fri',color:'#ff4b33',img:IMG('1590602847861-f357a9332bbc'),desc:'Big ideas, told through the people living them. Writers, founders and neighbours on the stories that changed how they see the world.',chart:1},
{id:'the-long-take',title:'The Long Take',genre:'Film & TV',format:'Discussion',hostId:'jonas-reed',cadence:'Weekly',color:'#6c3bff',img:IMG('1516280440614-37939bbacd81'),desc:'One film, one long conversation. Craft, performance and the scenes that stay with you on the walk home.',chart:4},
{id:'future-frequencies',title:'Future Frequencies',genre:'Technology',format:'Interview',hostId:'priya-nair',cadence:'Weekly',color:'#0e7c86',img:IMG('1470225620780-dba8ba36b745'),desc:'Technology arriving in ordinary life — explained plainly, questioned properly, and tested against real routines.',chart:2},
{id:'night-market-radio',title:'Night Market Radio',genre:'Food & Travel',format:'Field recording',hostId:'tomas-vela',cadence:'Fortnightly',color:'#e07b00',img:IMG('1508700115892-45ecd05ae2ad'),desc:'Recorded on location after dark. Street food, night buses, market traders and cities in their second shift.',chart:6},
{id:'cold-open',title:'Cold Open',genre:'True Story',format:'Narrative series',hostId:'ada-lindqvist',cadence:'Seasonal',color:'#14100e',img:IMG('1485579149621-3123dd979885'),desc:'A reported true story told in chapters. Each season follows one case, one place, and the people still living with it.',chart:3},
{id:'the-warm-up',title:'The Warm-Up',genre:'Sport',format:'Discussion',hostId:'sam-whitaker',cadence:'Mon & Thu',color:'#1d7a3a',img:IMG('1514320291840-2e0a9bf2a9ae'),desc:'Sport as human drama. Preparation, pressure, recovery and the rituals nobody sees on match day.',chart:7},
{id:'studio-notes',title:'Studio Notes',genre:'Music',format:'Interview',hostId:'maya-okafor',cadence:'Weekly',color:'#c2187a',img:IMG('1493225457124-a3eb161ffa5f'),desc:'Producers and songwriters open the session files: demos, false starts and the take that finally worked.',chart:5},
{id:'the-quiet-hour',title:'The Quiet Hour',genre:'Wellbeing',format:'Solo',hostId:'ada-lindqvist',cadence:'Sunday',color:'#5b6ee1',img:IMG('1571330735066-03aaa9429d89'),desc:'A slower Sunday listen — attention, rest and small rituals, recorded close to the microphone.',chart:8},
{id:'open-mic-economics',title:'Open Mic Economics',genre:'Business',format:'Discussion',hostId:'priya-nair',cadence:'Weekly',color:'#8a5a00',img:IMG('1511671782779-c97d3d27a1d4'),desc:'Money, work and small business decisions, translated out of jargon and into everyday choices.',chart:9}
];
function ep(id,showId,n,title,date,dur,freq,summary,tags){return{id:id,showId:showId,number:n,title:title,date:date,durationMin:dur,demoDuration:96+(n*7)%54,freq:freq,summary:summary,tags:tags};}
var episodes=[
ep('ep-signal-42','signal-and-story',42,'The sentence that changed the room','2026-12-29',44,220,'A novelist, a nurse and a bus driver on the one sentence each of them cannot forget — and why it stuck.',['storytelling','memory']),
ep('ep-signal-41','signal-and-story',41,'Starting again at fifty','2026-12-26',39,196,'Three career changers talk honestly about money, pride and the first awkward month.',['work','change']),
ep('ep-longtake-18','the-long-take',18,'Why the quiet scene wins','2026-12-28',52,174,'Jonas and a sound designer break down the scene with almost no dialogue that carries the whole film.',['craft','sound']),
ep('ep-longtake-17','the-long-take',17,'Endings we argue about','2026-12-21',48,185,'Ambiguous final shots, defended and prosecuted by two critics who rarely agree.',['film','criticism']),
ep('ep-future-31','future-frequencies',31,'Your phone, but calmer','2026-12-27',36,247,'Designers building slower software explain what they removed — and what users actually missed.',['design','attention']),
ep('ep-future-30','future-frequencies',30,'The repair shop renaissance','2026-12-20',41,233,'Fixers, spare parts and the economics of keeping things alive longer.',['repair','climate']),
ep('ep-night-12','night-market-radio',12,'Midnight noodles, 4am bread','2026-12-25',34,165,'One night, two shifts: a noodle stall at midnight and a bakery before dawn.',['food','cities']),
ep('ep-night-11','night-market-radio',11,'The last bus home','2026-12-11',31,155,'Drivers and regulars on the route that holds a neighbourhood together.',['travel','community']),
ep('ep-cold-6','cold-open',6,'Chapter six: the missing ledger','2026-12-24',47,147,'A ledger surfaces in an attic. Ada checks what it proves, what it suggests, and what it cannot tell us.',['investigation','history']),
ep('ep-cold-5','cold-open',5,'Chapter five: two versions of Tuesday','2026-12-17',45,139,'Two witnesses, one afternoon, and the documents that narrow the gap between them.',['investigation']),
ep('ep-warmup-54','the-warm-up',54,'The physio sees everything','2026-12-28',38,262,'Load management, honest pain reporting and why recovery is a team sport.',['sport','health']),
ep('ep-warmup-53','the-warm-up',53,'Rituals before the whistle','2026-12-24',35,277,'Lucky socks, playlists and breathing routines — the psychology of the last ten minutes.',['sport','mindset']),
ep('ep-studio-22','studio-notes',22,'The demo was better','2026-12-23',43,294,'When the rough take beats the polished one, and how producers learn to leave it alone.',['music','production']),
ep('ep-studio-21','studio-notes',21,'Writing a chorus in a kitchen','2026-12-16',40,311,'A songwriter rebuilds a hit chorus from the voice note where it started.',['music','songwriting']),
ep('ep-quiet-9','the-quiet-hour',9,'Attention is a place','2026-12-27',24,131,'A gentle hour on noticing: one walk, one window, one thing at a time.',['wellbeing','attention']),
ep('ep-quiet-8','the-quiet-hour',8,'Rest without earning it','2026-12-20',22,123,'Why rest feels like a reward, and how to practise it as a right.',['wellbeing','rest']),
ep('ep-openmic-15','open-mic-economics',15,'Pricing without apologising','2026-12-22',37,208,'Freelancers and shop owners on raising prices, keeping trust and doing the maths out loud.',['business','pricing']),
ep('ep-openmic-14','open-mic-economics',14,'The four-day week, audited','2026-12-15',42,187,'Two small firms share what actually changed after a year of shorter weeks.',['work','business'])
];
var transcriptSeed=[
[0,'HOST','Welcome back to the show. Today we start with a simple question, and we are going to stay with it longer than usual.'],
[9,'HOST','If you are listening on a walk, this is a good one to slow down for.'],
[17,'GUEST','I think the honest answer is that nobody noticed at first. It only became obvious later.'],
[27,'HOST','Say more about that moment — what changed?'],
[34,'GUEST','The room went quiet. Not awkward quiet. Listening quiet. That is different.'],
[44,'HOST','That distinction matters, and it is where our story really begins.'],
[53,'GUEST','We wrote it down, word for word, because we knew we would argue about it later.'],
[63,'HOST','And when you read it back now, what do you hear?'],
[71,'GUEST','Courage, mostly. And a little bit of luck.'],
[80,'HOST','We will take a short break, then return with the part nobody expected.'],
[89,'GUEST','Actually, can I add one thing before the break?'],
[97,'HOST','Please do. This is exactly why we record these conversations slowly.'],
[107,'GUEST','The lesson was never about being louder. It was about being clear.'],
[117,'HOST','Clear, not loud. We will end there for today — thank you for listening.']
];
return{hosts:hosts,shows:shows,episodes:episodes,transcriptSeed:transcriptSeed,
genres:['Culture','Film & TV','Technology','Food & Travel','True Story','Sport','Music','Wellbeing','Business'],
formats:['Interview','Discussion','Field recording','Narrative series','Solo']};
});
