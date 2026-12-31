/* LOAMLINE pure logic — shared by pages and node tests. */
const Logic={
 filterCrops(crops,{q="",season="All",water="All"}={}){
  q=q.trim().toLowerCase();
  return crops.filter(c=>(season==="All"||c.season===season)&&(water==="All"||c.water===water)&&(!q||(c.name+" "+c.latin+" "+c.blurb).toLowerCase().includes(q)));
 },
 sortCrops(crops,by="name"){
  const a=[...crops];const w={Low:1,Medium:2,High:3};
  if(by==="days-asc")a.sort((x,y)=>x.days-y.days);
  else if(by==="days-desc")a.sort((x,y)=>y.days-x.days);
  else if(by==="water")a.sort((x,y)=>w[x.water]-w[y.water]||x.name.localeCompare(y.name));
  else a.sort((x,y)=>x.name.localeCompare(y.name));
  return a;
 },
 scheduleSummary(s){ // durationMin, flowLpm, daysPerWeek
  const perRun=Math.round(s.durationMin*s.flowLpm);
  return {perRun,weekly:perRun*s.daysPerWeek,monthly:perRun*s.daysPerWeek*4};
 },
 validateSchedule(s){
  const e={};
  if(!s.field||!s.field.trim())e.field="Choose or name a field.";
  if(!s.crop||!s.crop.trim())e.crop="Choose a crop.";
  if(!s.start||!/^\d{2}:\d{2}$/.test(s.start))e.start="Pick a start time.";
  if(!(s.durationMin>=5&&s.durationMin<=480))e.durationMin="Duration must be 5–480 minutes.";
  if(!(s.flowLpm>0&&s.flowLpm<=500))e.flowLpm="Flow must be 1–500 litres/min.";
  if(!(s.daysPerWeek>=1&&s.daysPerWeek<=7))e.daysPerWeek="Days per week must be 1–7.";
  return e;
 },
 makeRef(prefix,seed){let h=0;const str=prefix+seed;for(let i=0;i<str.length;i++)h=(h*31+str.charCodeAt(i))>>>0;return prefix+"-"+h.toString(36).toUpperCase().padStart(6,"0").slice(0,6);},
 addItem(list,item){return [...list,item];},
 updateItem(list,id,patch){return list.map(x=>x.id===id?{...x,...patch}:x);},
 removeItem(list,id){return list.filter(x=>x.id!==id);},
 toggleItem(list,id){return list.map(x=>x.id===id?{...x,done:!x.done}:x);},
 progress(tasks){if(!tasks.length)return 0;return Math.round(tasks.filter(t=>t.done).length/tasks.length*100);},
 validateField(f){const e={};if(!f.name||f.name.trim().length<2)e.name="Field name needs at least 2 characters.";if(!(f.area>0&&f.area<=10000))e.area="Area must be 0.1–10,000 ha.";if(!f.crop||!f.crop.trim())e.crop="Add the current crop.";return e;},
 validateTask(t){const e={};if(!t.title||t.title.trim().length<3)e.title="Task needs at least 3 characters.";if(!t.due)e.due="Pick a due date.";return e;},
 validateContact(c){const e={};if(!c.name||c.name.trim().length<2)e.name="Please add your name.";if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.email||""))e.email="Enter a valid email address.";if(!c.message||c.message.trim().length<10)e.message="Message needs at least 10 characters.";return e;},
 cToF(c){return Math.round(c*9/5+32);}
};
if(typeof module!=="undefined")module.exports=Logic;
