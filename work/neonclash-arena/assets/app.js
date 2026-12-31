/* NEONCLASH ARENA — portfolio concept. All teams, players, prizes and results
   are fictional demo data. State persists only in this browser (localStorage). */
(function (root) {
'use strict';
var IMG = function (id) { return 'https://images.unsplash.com/' + id + '?w=1200&q=80&auto=format&fit=crop'; };

var TEAMS = [
 {id:'void-reapers',name:'Void Reapers',tag:'VDR',game:'Valorant-style FPS',region:'EU West',seed:1,wins:14,losses:3,form:['W','W','L','W','W'],color:'#ff2ea6',
  roster:[['Kaito','IGL / Duelist'],['Mira','Sentinel'],['Juno','Initiator'],['Pax','Controller'],['Sable','Flex']],coach:'Demo Coach A. Renn',
  bio:'A fictional demo roster built around slow defaults and late-round retakes. Invented for this portfolio concept — not a real organisation.'},
 {id:'neon-wolves',name:'Neon Wolves',tag:'NWV',game:'Valorant-style FPS',region:'NA East',seed:2,wins:13,losses:4,form:['W','L','W','W','L'],color:'#00e5ff',
  roster:[['Ferro','Duelist'],['Lumen','Initiator'],['Onyx','Sentinel'],['Rook','Controller'],['Vega','Flex']],coach:'Demo Coach M. Ilya',
  bio:'Fictional demo team known in this concept for double-duelist speed rounds. Any resemblance to a real team is coincidental.'},
 {id:'glitch-queens',name:'Glitch Queens',tag:'GLQ',game:'Battle Royale',region:'EU West',seed:3,wins:12,losses:5,form:['L','W','W','W','W'],color:'#ffb02e',
  roster:[['Hexa','IGL'],['Nova','Fragger'],['Pixel','Support'],['Rogue','Scout'],['Echo','Anchor']],coach:'Demo Coach S. Ade',
  bio:'Invented demo squad for the battle-royale bracket, written as a late-zone rotation specialist team.'},
 {id:'static-nine',name:'Static Nine',tag:'ST9',game:'MOBA',region:'Asia Pacific',seed:4,wins:11,losses:6,form:['W','L','L','W','W'],color:'#2effa8',
  roster:[['Drift','Top'],['Koda','Jungle'],['Sora','Mid'],['Blitz','Carry'],['Moss','Support']],coach:'Demo Coach H. Tan',
  bio:'A fictional MOBA demo roster used to show team-profile layouts, roster tables and form chips.'},
 {id:'crimson-circuit',name:'Crimson Circuit',tag:'CRC',game:'Rocket League-style',region:'NA West',seed:5,wins:10,losses:7,form:['L','W','L','W','L'],color:'#ff4d5e',
  roster:[['Turbo','Striker'],['Axel','Midfield'],['Nitro','Goalie'],['Drifty','Sub'],['Vandal','Sub']],coach:'Demo Coach R. Vale',
  bio:'Demo car-football team invented for this concept, with a demo record and fictional players.'},
 {id:'phantom-ops',name:'Phantom Ops',tag:'PHO',game:'Valorant-style FPS',region:'Asia Pacific',seed:6,wins:9,losses:8,form:['W','W','L','L','W'],color:'#9d7bff',
  roster:[['Ghost','Duelist'],['Wraith','Initiator'],['Cipher','Controller'],['Shade','Sentinel'],['Noct','Flex']],coach:'Demo Coach Y. Mori',
  bio:'Fictional demo roster; the profile page demonstrates how a production build would pull verified roster data from an API.'},
 {id:'solar-dynasty',name:'Solar Dynasty',tag:'SOL',game:'MOBA',region:'EU West',seed:7,wins:9,losses:8,form:['L','L','W','W','L'],color:'#ffd23e',
  roster:[['Aurel','Top'],['Comet','Jungle'],['Lyra','Mid'],['Solace','Carry'],['Dawn','Support']],coach:'Demo Coach P. Lind',
  bio:'Invented demo team with a fictional season record, included so filters and brackets have realistic demo content.'},
 {id:'byte-bandits',name:'Byte Bandits',tag:'BYB',game:'Battle Royale',region:'NA East',seed:8,wins:8,losses:9,form:['L','W','L','L','W'],color:'#4dd2ff',
  roster:[['Glitch','IGL'],['Cache','Fragger'],['Proxy','Scout'],['Kernel','Support'],['Loop','Anchor']],coach:'Demo Coach D. Fox',
  bio:'A fictional demo battle-royale squad. All names, records and results on this site are invented demo data.'}
];

var TOURNAMENTS = [
 {id:'neon-major-2027',title:'Neon Major 2027',game:'Valorant-style FPS',format:'5v5 Single Elimination',region:'EU West',status:'open',prize:25000,date:'2027-02-14',slots:16,filled:11,img:'photo-1542751371-adc38448a05e',venue:'Online + demo LAN finals',
  desc:'The flagship demo bracket: sixteen fictional teams, best-of-three quarter-finals and a best-of-five final. Entry is simulated — no real prize is offered.'},
 {id:'winter-clash',title:'Winter Clash Cup',game:'Battle Royale',format:'Squads · Points Race',region:'NA East',status:'live',prize:10000,date:'2027-01-09',slots:20,filled:20,img:'photo-1511512578047-dfb367046420',venue:'Online (demo)',
  desc:'A demo points-race across six fictional matches. The live status here is illustrative; nothing is actually being played.'},
 {id:'rift-championship',title:'Rift Championship',game:'MOBA',format:'5v5 Double Elimination',region:'Asia Pacific',status:'open',prize:18000,date:'2027-03-06',slots:12,filled:7,img:'photo-1560253023-3ec5d502959f',venue:'Online (demo)',
  desc:'Double-elimination demo championship showing lower-bracket routing, draft phases and schedule filters.'},
 {id:'turbo-league',title:'Turbo League Season 4',game:'Rocket League-style',format:'3v3 League',region:'NA West',status:'soon',prize:6000,date:'2027-04-02',slots:10,filled:0,img:'photo-1493711662062-fa541adb3fc8',venue:'Online (demo)',
  desc:'A fictional league season with weekly demo fixtures. Registration opens in this concept once the organiser publishes the rulebook.'},
 {id:'arena-open-qualifier',title:'Arena Open Qualifier',game:'Valorant-style FPS',format:'5v5 Single Elimination',region:'NA East',status:'open',prize:4000,date:'2027-01-30',slots:32,filled:24,img:'photo-1538481199705-c710c4e965fc',venue:'Online (demo)',
  desc:'Open demo qualifier feeding the Neon Major. Built to demonstrate large-field catalogue filtering and slot tracking.'},
 {id:'midnight-circuit',title:'Midnight Circuit',game:'Battle Royale',format:'Duos · Points Race',region:'EU West',status:'soon',prize:3500,date:'2027-05-15',slots:24,filled:3,img:'photo-1550745165-9bc0b252726f',venue:'Online (demo)',
  desc:'Late-night demo duos circuit with a fictional points table and demo check-in windows.'},
 {id:'grand-final-showdown',title:'Grand Final Showdown',game:'MOBA',format:'5v5 Single Elimination',region:'EU West',status:'done',prize:30000,date:'2026-12-12',slots:8,filled:8,img:'photo-1593305841991-05c297ba4575',venue:'Demo arena show',
  desc:'A completed fictional showcase used to render the bracket viewer with demo results from quarters to champion.'},
 {id:'rookie-rumble',title:'Rookie Rumble',game:'Rocket League-style',format:'3v3 Single Elimination',region:'Asia Pacific',status:'open',prize:1500,date:'2027-02-27',slots:16,filled:9,img:'photo-1614294148960-9aa740632a87',venue:'Online (demo)',
  desc:'Beginner-friendly demo cup with fictional seeding and a short rules article for first-time captains.'},
 {id:'champions-invitational',title:'Champions Invitational',game:'Valorant-style FPS',format:'5v5 Double Elimination',region:'Asia Pacific',status:'soon',prize:40000,date:'2027-06-19',slots:8,filled:0,img:'photo-1621259182978-fbf93132d53d',venue:'Invite only (demo)',
  desc:'Invite-only fictional invitational. The demo prize figure is illustrative and no real event exists.'}
];

var MATCHES = [
 {id:'m1',date:'2027-01-09',time:'18:00 GMT',a:'glitch-queens',b:'byte-bandits',event:'Winter Clash Cup',stage:'Match 4 · Points Race',status:'live'},
 {id:'m2',date:'2027-01-09',time:'20:30 GMT',a:'void-reapers',b:'neon-wolves',event:'Winter Clash Cup',stage:'Showmatch (demo)',status:'live'},
 {id:'m3',date:'2027-01-16',time:'17:00 GMT',a:'static-nine',b:'solar-dynasty',event:'Rift Championship',stage:'Upper Round 1',status:'upcoming'},
 {id:'m4',date:'2027-01-17',time:'19:00 GMT',a:'crimson-circuit',b:'byte-bandits',event:'Rookie Rumble',stage:'Quarter-final',status:'upcoming'},
 {id:'m5',date:'2027-01-23',time:'18:30 GMT',a:'phantom-ops',b:'void-reapers',event:'Arena Open Qualifier',stage:'Round of 16',status:'upcoming'},
 {id:'m6',date:'2027-01-24',time:'16:00 GMT',a:'neon-wolves',b:'glitch-queens',event:'Arena Open Qualifier',stage:'Round of 16',status:'upcoming'},
 {id:'m7',date:'2026-12-12',time:'20:00 GMT',a:'void-reapers',b:'static-nine',event:'Grand Final Showdown',stage:'Grand Final',status:'done',score:'3 – 1'},
 {id:'m8',date:'2026-12-12',time:'17:00 GMT',a:'neon-wolves',b:'solar-dynasty',event:'Grand Final Showdown',stage:'Semi-final',status:'done',score:'2 – 0'},
 {id:'m9',date:'2027-02-14',time:'15:00 GMT',a:'void-reapers',b:'byte-bandits',event:'Neon Major 2027',stage:'Quarter-final 1',status:'upcoming'},
 {id:'m10',date:'2027-02-14',time:'18:00 GMT',a:'neon-wolves',b:'solar-dynasty',event:'Neon Major 2027',stage:'Quarter-final 2',status:'upcoming'}
];

/* Bracket: quarter-final pairings are fixed demo seeds; scores drive advancement. */
var BRACKET_SEED = [['void-reapers','byte-bandits'],['static-nine','crimson-circuit'],['neon-wolves','solar-dynasty'],['glitch-queens','phantom-ops']];
var BRACKET_DEFAULT = { qf:[[2,0],[1,2],[2,1],[0,2]], sf:[[2,1],[null,null]], f:[null,null] };

function teamById(id){ for (var i=0;i<TEAMS.length;i++) if (TEAMS[i].id===id) return TEAMS[i]; return null; }
function tourneyById(id){ for (var i=0;i<TOURNAMENTS.length;i++) if (TOURNAMENTS[i].id===id) return TOURNAMENTS[i]; return null; }
function winnerOf(a,b,sa,sb){
  if (a==null||b==null||sa==null||sb==null||sa===sb) return null;
  return sa>sb ? a : b;
}
/* Returns {qf:[{a,b,sa,sb,w}], sf:[...], f:{...}, champion} from a scores state. */
function computeBracket(state){
  var qf = BRACKET_SEED.map(function(pair,i){
    var s = state.qf[i]||[null,null];
    return {a:pair[0],b:pair[1],sa:s[0],sb:s[1],w:winnerOf(pair[0],pair[1],s[0],s[1])};
  });
  var sfPairs = [[qf[0].w,qf[1].w],[qf[2].w,qf[3].w]];
  var sf = sfPairs.map(function(pair,i){
    var s = state.sf[i]||[null,null];
    return {a:pair[0],b:pair[1],sa:s[0],sb:s[1],w:winnerOf(pair[0],pair[1],s[0],s[1])};
  });
  var fs = state.f||[null,null];
  var f = {a:sf[0].w,b:sf[1].w,sa:fs[0],sb:fs[1],w:winnerOf(sf[0].w,sf[1].w,fs[0],fs[1])};
  return {qf:qf,sf:sf,f:f,champion:f.w};
}
/* Apply an organiser result; returns a NEW state (input untouched). */
function applyResult(state, round, index, sa, sb){
  var next = JSON.parse(JSON.stringify(state));
  sa = (sa===''||sa==null||isNaN(+sa)) ? null : Math.max(0,Math.min(9,parseInt(sa,10)));
  sb = (sb===''||sb==null||isNaN(+sb)) ? null : Math.max(0,Math.min(9,parseInt(sb,10)));
  if (round==='f') next.f=[sa,sb]; else next[round][index]=[sa,sb];
  /* If an earlier round changes, downstream scores that no longer fit are kept
     only when both finalists are still known; otherwise cleared. */
  var b = computeBracket(next);
  b.sf.forEach(function(m,i){ if(!m.a||!m.b) next.sf[i]=[null,null]; });
  b = computeBracket(next);
  if(!b.f.a||!b.f.b) next.f=[null,null];
  return next;
}
function filterTournaments(list,f){
  f=f||{};
  var out=list.filter(function(t){
    if(f.q && (t.title+' '+t.game+' '+t.format).toLowerCase().indexOf(String(f.q).toLowerCase())===-1) return false;
    if(f.game && t.game!==f.game) return false;
    if(f.format && t.format!==f.format) return false;
    if(f.region && t.region!==f.region) return false;
    if(f.status && t.status!==f.status) return false;
    return true;
  });
  if(f.sort==='prize-desc') out.sort(function(a,b){return b.prize-a.prize;});
  else if(f.sort==='prize-asc') out.sort(function(a,b){return a.prize-b.prize;});
  else if(f.sort==='slots') out.sort(function(a,b){return (b.slots-b.filled)-(a.slots-a.filled);});
  else out.sort(function(a,b){return a.date<b.date?-1:1;});
  return out;
}
function filterMatches(list,f){
  f=f||{};
  return list.filter(function(m){
    if(f.status && m.status!==f.status) return false;
    if(f.event && m.event!==f.event) return false;
    if(f.team && m.a!==f.team && m.b!==f.team) return false;
    return true;
  }).sort(function(a,b){return (a.date+a.time)<(b.date+b.time)?-1:1;});
}
function validateJoin(d){
  var e={};
  if(!d.tournamentId || !tourneyById(d.tournamentId)) e.tournamentId='Choose a tournament.';
  else if(tourneyById(d.tournamentId).status!=='open') e.tournamentId='That tournament is not open for entry in this demo.';
  if(!d.teamName || d.teamName.trim().length<3) e.teamName='Team name needs at least 3 characters.';
  if(!d.tag || !/^[A-Za-z0-9]{2,5}$/.test(d.tag.trim())) e.tag='Tag must be 2–5 letters or numbers.';
  if(!d.region) e.region='Choose your region.';
  if(!d.captain || d.captain.trim().length<2) e.captain='Captain name is required.';
  if(!d.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim())) e.email='Enter a valid email address.';
  var roster=(d.roster||[]).map(function(r){return (r||'').trim();});
  if(roster.filter(Boolean).length<3) e.roster='Add at least 3 player gamertags (5 for a full roster).';
  var seen={},dup=false;
  roster.forEach(function(r){ if(r){ var k=r.toLowerCase(); if(seen[k]) dup=true; seen[k]=1; }});
  if(dup) e.roster='Gamertags must be unique — a duplicate was found.';
  if(!d.agree) e.agree='Please confirm you accept the demo rules.';
  return e;
}
function makeRef(rand){
  var chars='ABCDEFGHJKMNPQRSTUVWXYZ23456789',s='';
  rand=rand||Math.random;
  for(var i=0;i<6;i++) s+=chars[Math.floor(rand()*chars.length)];
  return 'ARENA-'+s;
}
var api={TEAMS:TEAMS,TOURNAMENTS:TOURNAMENTS,MATCHES:MATCHES,BRACKET_SEED:BRACKET_SEED,BRACKET_DEFAULT:BRACKET_DEFAULT,
 teamById:teamById,tourneyById:tourneyById,computeBracket:computeBracket,applyResult:applyResult,
 filterTournaments:filterTournaments,filterMatches:filterMatches,validateJoin:validateJoin,makeRef:makeRef,IMG:IMG};
if(typeof module!=='undefined'&&module.exports){module.exports=api;}
root.NEON=api;
})(typeof window!=='undefined'?window:this);
