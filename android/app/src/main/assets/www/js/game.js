"use strict";
/* Alien Season — Music Life Sim. Original game. Fully offline saves. */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const clamp=(v,a=0,b=100)=>Math.max(a,Math.min(b,v));
const rnd=(a,b)=>a+Math.random()*(b-a), ri=(a,b)=>Math.round(rnd(a,b));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const fmt$=n=>{const s=n<0?"-$":"$";n=Math.abs(Math.round(n));if(n>=1e9)return s+(n/1e9).toFixed(2)+"B";if(n>=1e6)return s+(n/1e6).toFixed(2)+"M";if(n>=1e3)return s+(n/1e3).toFixed(1)+"K";return s+n};
const fmtN=n=>{n=Math.round(n);if(n>=1e9)return (n/1e9).toFixed(2)+"B";if(n>=1e6)return (n/1e6).toFixed(2)+"M";if(n>=1e3)return (n/1e3).toFixed(1)+"K";return ""+n};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const SAVE_KEY="alien-season-save-v1", PREF_KEY="alien-season-prefs-v1";
const SLOT_KEYS=[SAVE_KEY,"alien-season-save-v2-slot2","alien-season-save-v2-slot3"];
const AVATARS=["🎙️","👑","🌟","🎧","🔥","🦋","👽","🎸","💎","🌙"];
const TOWNS=["Warri, Nigeria","Lagos, Nigeria","Accra, Ghana","London, UK","Toronto, Canada","Atlanta, USA","Kingston, Jamaica","Johannesburg, South Africa"];
const GENRES=["Afrobeats","Hip-Hop","Pop","R&B","Rock","Electronic","Amapiano","Indie","Alt"];
const LABELS=[{name:"Basement Tapes",deal:"50/50 indie profit split",advance:10000,royalty:50,years:2},{name:"Nova Sound",deal:"Mid-level label",advance:75000,royalty:22,years:3},{name:"Goldline Records",deal:"Major label",advance:300000,royalty:18,years:4},{name:"Empire Audio",deal:"Major 360 deal",advance:750000,royalty:15,years:5,threeSixty:15}];
const RIVAL_NAMES=["KAIRO","Luna Vale","DJ Meridian","Sade Bloom","Young Comet","NOVA REY","Tobi Gold","Vex Monroe","Amara Sky","Rico Static"];
const SONG_A=["Midnight","Golden","Electric","Broken","Lagos","Neon","Paper","Velvet","Savage","Lonely","Crystal","Burning","Silent","Wild","Fever","Diamond"];
const SONG_B=["Season","Heart","Lights","Dreams","Rain","Kings","Angels","Static","Paradise","Echoes","Fire","Mirror","Runaway","Prayers","Gravity","Summer"];
const PEOPLE_FIRST=["Mama","Papa","Zara","Tunde","Ivy","Marcus","Nia","Leo","Ada","Jide","Sofia","Kofi"];
let S=null, tab="life", soundOn=true, deferredInstall=null, chosenAvatar="🎙️", checkingProgress=false;
let prefs={};try{const _p=JSON.parse(localStorage.getItem(PREF_KEY)||"{}");if(_p&&typeof _p==="object"&&!Array.isArray(_p))prefs=_p}catch(e){prefs={}}
soundOn=prefs.sound!==false;

function newLife(o){
  const hard=o.difficulty==="hard", chill=o.difficulty==="chill";
  return {v:1,name:o.name,stage:o.stage,town:o.town,genre:o.genre,trait:o.trait,difficulty:o.difficulty,
   age:0,year:2026,energy:100,alive:true,generation:1,
   stats:{happiness:ri(55,85),health:ri(60,92),smarts:ri(35,85),looks:ri(35,90)},
   skills:{voice:ri(2,14),instrument:ri(2,12),writing:ri(2,14),production:ri(0,10),stage:ri(2,12)},
   cash:hard?50:chill?900:300,investments:0,assets:[],debt:0,
   fame:0,fans:0,followers:0,monthlyListeners:0,
   education:"None",job:null,salary:0,university:false,
   label:null,labelYearsLeft:0,independent:true,
   songs:[],albums:[],awards:0,certifications:0,tours:0,shows:0,merchLevel:0,studioLevel:0,
   partner:null,married:false,kids:0,
   avatar:o.avatar||"🎙️",achievements:{},questsDone:{},fanClub:false,lastRecap:null,relocations:0,
   people:[{name:"Mama",role:"Mother",bond:ri(65,95)},{name:"Papa",role:"Father",bond:ri(50,90)},{name:pick(PEOPLE_FIRST),role:"Childhood friend",bond:ri(45,85)}],
   rivals:RIVAL_NAMES.slice(0,5).map(n=>({name:n,fame:ri(5,60),genre:pick(GENRES)})),
   trend:pick(GENRES),journal:[],history:[],premium:!!prefs.premium,
   flags:{energyMigrated:true},lastReleaseAge:-9,lastSingleWeek:-999,lastSingleAge:-99,boostUsedYear:-1,legacyScore:0};
}
function activeSlot(){const n=parseInt(prefs.slot||"1",10);return n>=1&&n<=3?n:1}
function slotKey(n){return SLOT_KEYS[(n||activeSlot())-1]}
function save(){if(!S)return;try{localStorage.setItem(slotKey(),JSON.stringify(S))}catch(e){toast("Save failed: storage full")}}
function ensureFields(s){if(!s)return s;s.avatar=s.avatar||"🎙️";s.achievements=s.achievements||{};s.questsDone=s.questsDone||{};s.flags=s.flags||{};
 /* One-time old-save energy rescale (0-4 pool -> 100 pool), gated on a
    persisted flag so spending down to <=6 can never re-trigger a refill. */
 if(typeof s.energy!=="number")s.energy=100;
 else if(!s.flags.energyMigrated&&s.energy<=6)s.energy=Math.round(s.energy/4*100);
 s.flags.energyMigrated=true;
 s.energy=clamp(s.energy,0,s.premium?125:100);s.fanClub=!!s.fanClub;s.lastRecap=s.lastRecap||null;s.relocations=s.relocations||0;s.history=s.history||[];
 /* Catalogue tail bookkeeping for pre-v6.2.1 records: estimate the debut
    spike from lifetime streams; the weekly tail decays from there and is
    hard-capped, so old inflated catalogues cannot compound forever. */
 [...(s.songs||[]),...(s.albums||[])].forEach(r=>{
   if(typeof r.initStreams!=="number")r.initStreams=Math.max(300,Math.round((r.streams||0)*.35));
   if(typeof r.tailStreams!=="number")r.tailStreams=0;
   if(typeof r.releaseWeek!=="number")r.releaseWeek=Math.max(0,((s.mls&&s.mls.weekIndex)||0)-Math.max(0,(s.year-(r.year||s.year)))*52)});
 return s}
function loadSave(slot){try{const s=JSON.parse(localStorage.getItem(slotKey(slot)));return s&&s.v===1?ensureFields(s):null}catch(e){return null}}
function log(msg){S.journal.unshift({age:S.age,msg});S.journal=S.journal.slice(0,120)}
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.remove("hidden");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.add("hidden"),2600)}
function beep(f=660){jingle([f])}
function jingle(notes){if(!soundOn)return;try{const C=window._ac||(window._ac=new (window.AudioContext||window.webkitAudioContext)());
 notes.forEach((f,i)=>{const o=C.createOscillator(),g=C.createGain(),t=C.currentTime+i*.09;o.type="triangle";o.frequency.value=f;
 g.gain.setValueAtTime(.055,t);g.gain.exponentialRampToValueAtTime(.001,t+.22);o.connect(g).connect(C.destination);o.start(t);o.stop(t+.24)})}catch(e){}}
function buzz(ms=18){try{if(navigator.vibrate)navigator.vibrate(ms)}catch(e){}}
function confetti(){try{const box=document.createElement("div");box.className="confetti";
 const cols=["#f5c542","#ff8fab","#8b5cf6","#34d399","#38bdf8"];
 for(let i=0;i<42;i++){const el=document.createElement("i");el.style.left=Math.random()*100+"vw";
 el.style.background=cols[i%cols.length];el.style.animationDelay=(Math.random()*.35)+"s";box.appendChild(el)}
 document.body.appendChild(box);setTimeout(()=>box.remove(),2600)}catch(e){}}
function track(event,data={}){const url=(window.ALIEN_SEASON_CONFIG||{}).analyticsEndpoint;if(!url||!navigator.onLine)return;try{fetch(url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({event,data,ts:Date.now()}),keepalive:true}).catch(()=>{})}catch(e){}}
function traitMult(kind){const t=S.trait;if(kind==="voice"&&t==="voice")return 1.6;if(kind==="writing"&&t==="pen")return 1.6;if(kind==="production"&&t==="producer")return 1.6;if(kind==="money"&&t==="hustle")return 1.35;if(kind==="fans"&&t==="charisma")return 1.4;return 1}
function netWorth(){return S.cash+S.investments-S.debt+S.assets.reduce((a,x)=>a+x.value,0)}
function careerTier(){const f=S.fame;return f>=90?"Global Icon":f>=75?"Superstar":f>=55?"Star":f>=35?"Rising Artist":f>=18?"Buzzing":f>=5?"Underground":"Unknown"}
function maxEnergy(){return S&&S.premium?125:100}
let _lastEnergySpend=0;
function energyCost(key){const a=ACTIONS[key];if(!a)return 15;if(a.energy)return a.energy;
 const c=(typeof ENERGY_COSTS!=="undefined"&&ENERGY_COSTS[key])||15;return c}
function spend(n=15){n=Math.max(0,Math.round(n));if(S.energy<n){toast("⚡ Need "+n+" energy — you have "+Math.round(S.energy)+". Finish Next Week to refill to "+maxEnergy()+".");return false}
 S.energy-=n;_lastEnergySpend=n;return true}
function refundEnergy(n){const r=n===undefined?_lastEnergySpend:n;if(r>0)S.energy=Math.min(maxEnergy(),S.energy+r);_lastEnergySpend=0;return r}
function pay(cost){if(S.cash<cost){toast("Not enough cash ("+fmt$(cost)+" needed)");return false}S.cash-=cost;return true}
function gainFans(n){n=Math.round(n*traitMult("fans"));S.fans=Math.max(0,S.fans+n);S.followers=Math.max(0,S.followers+Math.round(n*rnd(.7,1.5)));S.monthlyListeners=Math.max(0,Math.round(S.fans*rnd(.8,2.4)))}
/* ---------- v6.2.1 balance: diminishing returns, no exponentials ----------
   Audience reach and stream->fan conversion scale with sqrt / a sub-linear
   power, so a bigger base always helps but never multiplies itself.
   1K fans ~2.9K reach, 100K ~29K, 1M ~92K, 10M ~214K (before quality,
   fame, promo, collab and album multipliers). */
function audienceReach(){return Math.round(55*Math.sqrt(Math.max(0,S.fans))+38*Math.sqrt(Math.max(0,S.followers))+Math.min(60000,Math.max(0,S.fans)*.004))}
function streamsToFans(streams,q){return Math.round(Math.pow(Math.max(0,streams),.72)*rnd(.055,.13)*((q||55)/55))}
const SINGLE_COOLDOWN_WEEKS=4;
function weekIndexNow(){return S&&S.mls&&typeof S.mls.weekIndex==="number"?S.mls.weekIndex:0}
function singleCooldownLeft(){
  if(!S||typeof S.lastSingleWeek!=="number")return 0;
  const wi=weekIndexNow();
  if(wi>0||S.lastSingleWeek>0)return Math.max(0,SINGLE_COOLDOWN_WEEKS-(wi-S.lastSingleWeek));
  return S.age>(typeof S.lastSingleAge==="number"?S.lastSingleAge:-99)?0:1} /* yearly-only legacy path */
function singleBaseCost(){return (S.songs.length+S.albums.length)===0?0:600} /* first record quest-funded */
function singlePriceLabel(){const cd=singleCooldownLeft();
  return cd>0?"⏳ Cooldown "+cd+" week"+(cd===1?"":"s")+" · then "+fmt$(singleBaseCost())
    :(singleBaseCost()===0?"Free · first single quest-funded":fmt$(600))+" · ⚡18 · age 12+ · 1 per 4 weeks"}
function skillAvg(){const k=S.skills;return (k.voice+k.writing+k.production+k.stage+k.instrument)/5}

/* ---------- Achievements & quests ---------- */
const catalogueSize=()=>S.songs.length+S.albums.length;
const totalStreams=()=>[...S.songs,...S.albums].reduce((a,r)=>a+r.streams,0);
const bestChart=()=>{const c=[...S.songs,...S.albums].map(r=>r.chart).filter(Boolean);return c.length?Math.min(...c):0};
const ACHIEVEMENTS=[
 {id:"firstSingle",icon:"🎵",name:"First Drop",desc:"Release your first single",test:()=>S.songs.length>=1},
 {id:"firstAlbum",icon:"💿",name:"Album Artist",desc:"Release your first album",test:()=>S.albums.length>=1},
 {id:"gold",icon:"🥇",name:"Gold Record",desc:"Earn a Gold/Platinum/Diamond certification",test:()=>S.certifications>=1},
 {id:"chartTop10",icon:"📈",name:"Top 10",desc:"Chart in the Top 10",test:()=>bestChart()&&bestChart()<=10},
 {id:"numberOne",icon:"👑",name:"Number One",desc:"Top the chart at #1",test:()=>bestChart()===1},
 {id:"fans10k",icon:"🌱",name:"10K Fans",desc:"Reach 10,000 fans",test:()=>S.fans>=10000},
 {id:"fans1m",icon:"🚀",name:"Million Fan Club",desc:"Reach 1,000,000 fans",test:()=>S.fans>=1e6},
 {id:"streams10m",icon:"💎",name:"Diamond Catalogue",desc:"10M total catalogue streams",test:()=>totalStreams()>=10e6},
 {id:"signed",icon:"📄",name:"Signed",desc:"Sign a label deal",test:()=>!!S.label||!!S.flags.everSigned},
 {id:"tour",icon:"🚌",name:"On The Road",desc:"Complete a tour",test:()=>S.tours>=1},
 {id:"award",icon:"🏆",name:"Award Winner",desc:"Win an award",test:()=>S.awards>=1},
 {id:"degree",icon:"🎓",name:"Graduate",desc:"Earn a university degree",test:()=>S.university},
 {id:"home",icon:"🏡",name:"Homeowner",desc:"Buy a home",test:()=>S.assets.some(a=>a.name==="Home")},
 {id:"rich",icon:"💰",name:"Six Figures",desc:"Reach $100K net worth",test:()=>netWorth()>=100000},
 {id:"millionaire",icon:"🤑",name:"Millionaire",desc:"Reach $1M net worth",test:()=>netWorth()>=1e6},
 {id:"family",icon:"👶",name:"Family First",desc:"Marry and have a child",test:()=>S.married&&S.kids>=1},
 {id:"karma",icon:"🕊️",name:"Giver",desc:"Give back 3 times",test:()=>(S.flags.karma||0)>=3},
 {id:"elder",icon:"🌅",name:"Long Life",desc:"Reach age 80",test:()=>S.age>=80},
];
const QUESTS=[
 {id:"qTrain",icon:"🎤",name:"Find your voice",desc:"Get any music skill to 25",goal:25,prog:()=>Math.max(...Object.values(S.skills)),reward:300,rewardTxt:"$300"},
 {id:"qFirst",icon:"🎵",name:"First release",desc:"Release a single (age 12+)",goal:1,prog:()=>S.songs.length,reward:500,rewardTxt:"$500"},
 {id:"qFans1k",icon:"🌱",name:"First thousand",desc:"Reach 1,000 fans",goal:1000,prog:()=>S.fans,reward:800,rewardTxt:"$800"},
 {id:"qBuzz",icon:"🔥",name:"Get buzzing",desc:"Reach fame 18 (Buzzing)",goal:18,prog:()=>S.fame,reward:2000,rewardTxt:"$2,000"},
 {id:"qAlbum",icon:"💿",name:"The album era",desc:"Release an album",goal:1,prog:()=>S.albums.length,reward:3000,rewardTxt:"$3,000"},
 {id:"qTour",icon:"🚌",name:"Hit the road",desc:"Complete a tour (fame 15+)",goal:1,prog:()=>S.tours,reward:5000,rewardTxt:"$5,000"},
 {id:"qGold",icon:"🥇",name:"Go Gold",desc:"Earn a certification (500K streams)",goal:1,prog:()=>S.certifications,reward:10000,rewardTxt:"$10,000"},
 {id:"qStar",icon:"🌟",name:"Star power",desc:"Reach fame 55 (Star)",goal:55,prog:()=>S.fame,reward:25000,rewardTxt:"$25,000"},
 {id:"qCatalogue",icon:"📚",name:"Deep catalogue",desc:"Release 10 records",goal:10,prog:()=>catalogueSize(),reward:6000,rewardTxt:"$6,000"},
 {id:"qIcon",icon:"👑",name:"Global Icon",desc:"Reach fame 90",goal:90,prog:()=>S.fame,reward:100000,rewardTxt:"$100,000"},
];
function checkProgress(silent=false){
  if(!S||checkingProgress)return;checkingProgress=true;
  try{
    ensureFields(S);
    ACHIEVEMENTS.forEach(a=>{if(!S.achievements[a.id]&&a.test()){S.achievements[a.id]=S.age;
      log("🏅 Achievement unlocked: "+a.name+" — "+a.desc+".");
      if(!silent){toast("🏅 "+a.name+" unlocked!");jingle([784,988,1175]);buzz(30);confetti()}}});
    QUESTS.forEach(q=>{if(!S.questsDone[q.id]&&q.prog()>=q.goal){S.questsDone[q.id]=S.age;
      if(!silent){S.cash+=q.reward;log("🎯 Quest complete: "+q.name+" — reward "+q.rewardTxt+".");
      toast("🎯 Quest complete: "+q.name+" ("+q.rewardTxt+")");jingle([659,880,1319]);buzz(35);confetti()}
      else log("🎯 Quest complete: "+q.name+".")}});
  }catch(e){}
  checkingProgress=false;
}
function questsHTML(limit){
  const list=QUESTS.filter(q=>!S.questsDone[q.id]).slice(0,limit||QUESTS.length);
  const done=QUESTS.filter(q=>S.questsDone[q.id]);
  const row=q=>{const p=Math.min(q.prog(),q.goal),pct=Math.round(p/q.goal*100),isDone=!!S.questsDone[q.id];
    return "<div class='quest"+(isDone?" done":"")+"'><div class='qicon'>"+(isDone?"✅":q.icon)+"</div><div style='flex:1'><b>"+q.name+"</b><small>"+q.desc+" · "+fmtN(p)+" / "+fmtN(q.goal)+"</small><div class='qbar'><i style='width:"+pct+"%'></i></div></div><div class='reward'>"+(isDone?"Done":q.rewardTxt)+"</div></div>"};
  return (list.length?list.map(row).join(""):"<p class='fine'>All quests complete. Legend status. 👑</p>")+
    (done.length&&!limit?"<h4>Completed</h4>"+done.map(row).join(""):"");
}
function achievementsHTML(){
  return "<div class='ach-grid'>"+ACHIEVEMENTS.map(a=>{const un=S.achievements[a.id]!==undefined;
    return "<div class='ach"+(un?" unlocked":"")+"'><span class='aicon'>"+a.icon+"</span><b>"+a.name+"</b><small>"+a.desc+(un?" · age "+S.achievements[a.id]:"")+"</small></div>"}).join("")+"</div>";
}

/* ---------- Actions ---------- */
const ACTIONS={
 study:{tab:"life",icon:"📚",name:"Study harder",desc:"Smarts up. School performance improves.",min:5,fn(){S.stats.smarts=clamp(S.stats.smarts+rnd(2,6));S.stats.happiness=clamp(S.stats.happiness-1);log("You buried yourself in books. Smarts rising.")}},
 library:{tab:"life",icon:"🏛️",name:"Library day",desc:"Free smarts + songwriting inspiration.",min:5,fn(){S.stats.smarts=clamp(S.stats.smarts+rnd(1,4));S.skills.writing=clamp(S.skills.writing+rnd(.5,2)*traitMult("writing"));log("Library day. A line you read becomes a hook.")}},
 gym:{tab:"life",icon:"🏋️",name:"Gym / training",desc:"Health + looks up.",min:8,cost:()=>S.age>=18?120:0,fn(){S.stats.health=clamp(S.stats.health+rnd(2,6));S.stats.looks=clamp(S.stats.looks+rnd(1,3));log("Training paid off — stronger, sharper.")}},
 meditate:{tab:"life",icon:"🧘",name:"Meditate & rest",desc:"Happiness + health up.",min:5,fn(){S.stats.happiness=clamp(S.stats.happiness+rnd(3,7));S.stats.health=clamp(S.stats.health+rnd(1,3));log("You protected your peace this year.")}},
 doctor:{tab:"life",icon:"🩺",name:"Doctor checkup",desc:"Catch problems early. Health up.",min:0,cost:()=>S.age>=18?250:0,fn(){S.stats.health=clamp(S.stats.health+rnd(3,8));log("Checkup done. Doctor says keep going.")}},
 vacation:{tab:"life",icon:"✈️",name:"Vacation",desc:"Big happiness, costs money.",min:16,cost:()=>1200+S.fame*60,fn(){S.stats.happiness=clamp(S.stats.happiness+rnd(8,15));gainFans(S.fame*8);log("Vacation reset your soul. Fans loved the photos.")}},
 voice:{tab:"music",icon:"🎤",name:"Voice lessons",desc:"Train vocals. Core for singers/rappers.",min:6,cost:()=>S.age>=18?300:0,fn(){S.skills.voice=clamp(S.skills.voice+rnd(3,7)*traitMult("voice"));log("Voice lessons: range and control improving.")}},
 instrument:{tab:"music",icon:"🎸",name:"Instrument practice",desc:"Guitar/keys. Stage credibility up.",min:5,cost:()=>S.age>=18?250:0,fn(){S.skills.instrument=clamp(S.skills.instrument+rnd(3,7));S.skills.stage=clamp(S.skills.stage+rnd(.5,2));log("Hours of practice. Fingers remember now.")}},
 write:{tab:"music",icon:"✍️",name:"Write songs",desc:"Songwriting up. Better records later.",min:8,fn(){S.skills.writing=clamp(S.skills.writing+rnd(3,7)*traitMult("writing"));S.stats.happiness=clamp(S.stats.happiness+2);log("Notebook full. One song feels special.")}},
 produce:{tab:"music",icon:"🎛️",name:"Bedroom production",desc:"Beats & mixing skill up.",min:10,cost:()=>S.studioLevel?0:150,fn(){S.skills.production=clamp(S.skills.production+rnd(3,7)*traitMult("production")*(1+S.studioLevel*.15));log("You cooked beats until 3am.")}},
 freestyle:{tab:"music",icon:"🔥",name:"Freestyle / open mic",desc:"Stage skill + small buzz.",min:12,fn(){S.skills.stage=clamp(S.skills.stage+rnd(2,6));const n=ri(5,60)+S.skills.stage*2;gainFans(n);S.fame=clamp(S.fame+rnd(.05,.4));log("Open mic went crazy. +"+fmtN(n)+" fans.")}},
 social:{tab:"social",icon:"📱",name:"Post content",desc:"Clips, snippets, personality. Fans up.",min:12,fn(){const viral=Math.random()<.08+S.fame/600;const n=Math.min(Math.round((ri(10,140)+Math.sqrt(Math.max(0,S.followers))*rnd(.5,1.8))*(viral?rnd(2.5,5):1)),Math.round(1500+S.fans*.12));gainFans(n);S.fame=clamp(S.fame+(viral?rnd(.6,1.6):rnd(.02,.18)));log(viral?"A clip went VIRAL. +"+fmtN(n)+" fans!":"You posted consistently. +"+fmtN(n)+" fans.")}},
 network:{tab:"social",icon:"🤝",name:"Network",desc:"Meet producers, DJs, promoters.",min:15,cost:()=>200,fn(){S.skills.stage=clamp(S.skills.stage+rnd(1,3));gainFans(ri(30,400));if(Math.random()<.35){const p={name:pick(PEOPLE_FIRST)+" "+pick(["Beats","Wave","Stone","Cole","Reyes"]),role:"Industry contact",bond:ri(40,75)};S.people.push(p);log("You connected with "+p.name+" ("+p.role+").")}else log("Rooms entered, hands shaken, numbers saved.")}},
 family:{tab:"social",icon:"🏠",name:"Family time",desc:"Bonds + happiness up.",min:0,fn(){S.people.forEach(p=>{if(/Mother|Father|friend/.test(p.role))p.bond=clamp(p.bond+rnd(3,8))});S.stats.happiness=clamp(S.stats.happiness+rnd(3,7));log("Family time. Grounding.")}},
 date:{tab:"social",icon:"💘",name:"Date someone",desc:"Find a partner. Looks/charisma help.",min:16,fn(){const chance=.35+S.stats.looks/250+(S.trait==="charisma"?.15:0);if(Math.random()<chance){S.partner=pick(PEOPLE_FIRST)+" "+pick(["Love","Hart","Moon","Silva","Ade"]);S.people.push({name:S.partner,role:"Partner",bond:ri(55,85)});S.stats.happiness=clamp(S.stats.happiness+8);log("You started dating "+S.partner+".")}else{S.stats.happiness=clamp(S.stats.happiness-3);log("Dating this year went nowhere. Focus on the music.")}}},
 partnerTime:{tab:"social",icon:"❤️",name:"Partner time",desc:"Keep the relationship strong.",min:16,need:()=>!!S.partner,cost:()=>300,fn(){const p=S.people.find(x=>x.role==="Partner"||x.role==="Spouse");if(p)p.bond=clamp(p.bond+rnd(5,12));S.stats.happiness=clamp(S.stats.happiness+rnd(4,9));log("Quality time with "+S.partner+".")}},
 marry:{tab:"social",icon:"💍",name:"Propose / marry",desc:"Wedding costs. Legacy grows.",min:20,need:()=>!!S.partner&&!S.married,cost:()=>3000,fn(){S.married=true;const p=S.people.find(x=>x.role==="Partner");if(p)p.role="Spouse";S.stats.happiness=clamp(S.stats.happiness+12);gainFans(S.fame*20);log("You married "+S.partner+". The internet cried happy tears.")}},
 kid:{tab:"social",icon:"👶",name:"Have a child",desc:"Family + future generation.",min:20,need:()=>S.married,cost:()=>2000,fn(){S.kids++;S.stats.happiness=clamp(S.stats.happiness+10);S.cash-=0;log("Baby #"+S.kids+" arrived. A new verse in the family song.")}},
 jobHunt:{tab:"career",icon:"💼",name:"Find a job",desc:"Steady salary while music grows.",min:16,fn(){const base=S.university?ri(28000,65000):S.stats.smarts>65?ri(16000,34000):ri(8000,20000);S.job=pick(S.university?["Software Developer","Marketing Manager","Teacher","Accountant","Designer"]:["Retail Associate","Delivery Rider","Studio Assistant","Barista","Security Officer","Sales Rep"]);S.salary=base;log("New job: "+S.job+" — "+fmt$(base)+"/yr.")}},
 workHard:{tab:"career",icon:"📈",name:"Work harder",desc:"Raise / promotion chance.",min:16,need:()=>!!S.job,fn(){if(Math.random()<.55){const r=Math.round(S.salary*rnd(.05,.2));S.salary+=r;log("Raise! Salary now "+fmt$(S.salary)+"/yr.")}else{S.stats.happiness=clamp(S.stats.happiness-4);log("Grind year. No raise, just tired.")}}},
 university:{tab:"career",icon:"🎓",name:"University",desc:"Degree unlocks better jobs. Needs smarts 45+.",min:17,need:()=>!S.university&&S.stats.smarts>=45,cost:()=>6000,fn(){S.university=true;S.education="Degree";S.stats.smarts=clamp(S.stats.smarts+8);log("Graduated! Degree secured.")}},
 quitJob:{tab:"career",icon:"🚪",name:"Quit job",desc:"All-in on music. Risky, freeing.",min:16,need:()=>!!S.job,fn(){log("You quit "+S.job+". Music or nothing now.");S.job=null;S.salary=0;S.stats.happiness=clamp(S.stats.happiness+5)}},
 gig:{tab:"career",icon:"🎪",name:"Book a gig",desc:"Live show: pay + fans scale with fame.",min:14,fn(){const payAmt=Math.round((150+S.fame*S.fame*4+S.skills.stage*12)*rnd(.7,1.5)*traitMult("money"));S.cash+=payAmt;S.shows++;const n=Math.round(ri(20,200)+S.fame*S.fame*.6);gainFans(n);S.skills.stage=clamp(S.skills.stage+rnd(1,3));S.fame=clamp(S.fame+rnd(.3,1.5));log("Gig done: "+fmt$(payAmt)+" + "+fmtN(n)+" fans.")}},
 tour:{tab:"career",icon:"🚌",name:"Go on tour",desc:"Big money + fame. Needs buzz (fame 15+).",min:16,need:()=>S.fame>=15,cost:()=>3000+S.fame*250,fn(){const gross=Math.round((S.fame*S.fame*55+Math.sqrt(Math.max(0,S.fans))*420)*rnd(.7,1.6));S.cash+=gross;S.tours++;const n=Math.round(Math.sqrt(Math.max(0,S.fans))*rnd(10,34)+ri(500,5000));gainFans(n);S.fame=clamp(S.fame+rnd(2,6));S.stats.health=clamp(S.stats.health-rnd(2,7));log("Tour complete: "+fmt$(gross)+" gross, +"+fmtN(n)+" fans. Voice needs rest.")}},
 merch:{tab:"career",icon:"👕",name:"Merch drop",desc:"Sell merch to your fanbase.",min:14,need:()=>S.fans>=200,cost:()=>800+S.merchLevel*700,fn(){S.merchLevel++;const rev=Math.round(Math.sqrt(Math.max(0,S.fans))*rnd(14,44)*(1+S.merchLevel*.12));S.cash+=rev;log("Merch drop #"+S.merchLevel+" earned "+fmt$(rev)+".")}},
 invest:{tab:"assets",icon:"📊",name:"Invest $1,000",desc:"Market exposure. Returns vary yearly.",min:18,need:()=>S.cash>=1000,fn(){S.cash-=1000;S.investments+=1000;log("Invested $1,000.")}},
 studio:{tab:"assets",icon:"🎚️",name:"Upgrade studio",desc:"Better production & record quality.",min:14,cost:()=>1500*(S.studioLevel+1),fn(){S.studioLevel++;log("Studio upgraded to level "+S.studioLevel+".")}},
 house:{tab:"assets",icon:"🏡",name:"Buy a home",desc:"Asset + happiness. Price scales.",min:18,need:()=>S.cash>=60000,fn(){const price=Math.min(S.cash,ri(60000,400000));S.cash-=price;S.assets.push({name:"Home",value:price});S.stats.happiness=clamp(S.stats.happiness+10);log("Bought a home for "+fmt$(price)+".")}},
 car:{tab:"assets",icon:"🚗",name:"Buy a car",desc:"Flex + convenience.",min:17,need:()=>S.cash>=8000,fn(){const price=Math.min(S.cash,ri(8000,90000));S.cash-=price;S.assets.push({name:"Car",value:price});S.stats.happiness=clamp(S.stats.happiness+6);gainFans(S.fame*5);log("New car: "+fmt$(price)+".")}},
 charity:{tab:"life",icon:"🕊️",name:"Give back",desc:"Charity / community. Karma + fans.",min:12,need:()=>S.cash>=200,fn(){const amt=Math.min(S.cash,Math.max(200,Math.round(S.cash*.02)));S.cash-=amt;S.stats.happiness=clamp(S.stats.happiness+6);gainFans(S.fame*10);S.flags.karma=(S.flags.karma||0)+1;log("Gave "+fmt$(amt)+" back to the community.")}},
 therapy:{tab:"life",icon:"🛋️",name:"Therapy",desc:"Mental health. Happiness + resilience.",min:12,cost:()=>S.age>=18?400:0,fn(){S.stats.happiness=clamp(S.stats.happiness+rnd(6,12));S.stats.health=clamp(S.stats.health+rnd(1,4));log("Therapy session. Heavy, honest, healing.")}},
 relocate:{tab:"life",icon:"🧳",name:"Relocate city",desc:"New scene, new fans, new costs.",min:16,fn(){relocateMenu()}},
 genrePivot:{tab:"music",icon:"🔀",name:"Pivot genre",desc:"Reinvent your sound. Risky, refreshing.",min:14,fn(){genreMenu()}},
 brandDeal:{tab:"career",icon:"🤳",name:"Brand deal",desc:"Sponsored posts. Needs fame 20+.",min:16,need:()=>S.fame>=20,fn(){const m=Math.round((4000+S.fame*S.fame*22)*rnd(.7,1.5)*traitMult("money"));S.cash+=m;if(Math.random()<.25){S.fame=clamp(S.fame-1);log("Brand deal paid "+fmt$(m)+", but fans called it a sellout.")}else log("Brand deal secured: "+fmt$(m)+".")}},
 syncDeal:{tab:"career",icon:"🎬",name:"Pitch for sync",desc:"Film/TV/ad placements for your catalogue.",min:16,need:()=>catalogueSize()>=1&&S.fame>=10,fn(){if(Math.random()<.35+S.fame/220){const m=Math.round((6000+S.fame*S.fame*30+Math.min(60000,Math.sqrt(totalStreams())*7))*rnd(.7,1.6));S.cash+=m;gainFans(ri(1000,25000)+S.fame*120);log("🎬 Sync placement landed: "+fmt$(m)+" + new listeners.")}else log("Sync pitches sent. No bites this year — catalogue keeps working.")}},
 festival:{tab:"career",icon:"🎡",name:"Festival headline",desc:"Huge stage, huge payday. Fame 35+.",min:16,need:()=>S.fame>=35,fn(){const m=Math.round((25000+S.fame*S.fame*65)*rnd(.8,1.6));S.cash+=m;S.shows++;const n=Math.round(Math.sqrt(Math.max(0,S.fans))*rnd(16,52)+ri(5000,60000));gainFans(n);S.fame=clamp(S.fame+rnd(2,5));S.stats.health=clamp(S.stats.health-rnd(1,4));log("🎡 Festival headline: "+fmt$(m)+" + "+fmtN(n)+" fans. Core memory.")}},
 fanClub:{tab:"career",icon:"💌",name:"Fan club",desc:"Paid memberships = yearly income. 1K+ fans.",min:16,need:()=>S.fans>=1000&&!S.fanClub,cost:()=>1200,fn(){S.fanClub=true;log("💌 Fan club launched. Members pay every year — treat them well.")}},
};
function doAction(key){
  const a=ACTIONS[key];if(!a||!S.alive)return;
  if(S.age<a.min){toast("Unlocks at age "+a.min);return}
  if(a.need&&!a.need()){toast("Requirement not met yet");return}
  if(!spend(energyCost(key)))return;
  const cost=a.cost?a.cost():0;
  if(cost&&!pay(cost)){refundEnergy();return}
  a.fn();jingle([720]);buzz(12);checkProgress();save();render();
}

/* ---------- Relocate / genre / people ---------- */
function relocateMenu(){
  const opts=TOWNS.filter(t=>t!==S.town).map(t=>{
    const big=/Lagos|London|Atlanta|Toronto/.test(t),cost=big?4500:2200;
    return "<button class='choice' onclick=\"doRelocate('"+t+"',"+cost+")\"><b>"+t+"</b><small>"+fmt$(cost)+" moving costs"+(big?" · bigger scene, more fans":" · calmer, cheaper life")+"</small></button>"}).join("");
  showModal("<h2>🧳 Relocate</h2><p>Currently in <b>"+esc(S.town)+"</b>. A new city resets your scene — fans, costs and energy shift.</p>"+opts+
    "<button class='choice' onclick='cancelMenu()'><b>Stay put</b><small>Refund energy</small></button>");
}
function doRelocate(town,cost){if(!pay(cost)){toast("Not enough cash to move");return}
  const big=/Lagos|London|Atlanta|Toronto/.test(town);
  S.town=town;S.relocations++;S.stats.happiness=clamp(S.stats.happiness+rnd(-3,7));
  if(big){gainFans(ri(500,6000)+S.fame*90);S.fame=clamp(S.fame+rnd(.5,2))}
  log("🧳 Relocated to "+town+". New streets, new story.");closeModal();jingle([523,784]);checkProgress();save();render()}
function genreMenu(){
  showModal("<h2>🔀 Pivot genre</h2><p>Currently <b>"+esc(S.genre)+"</b> · Trending: <b>"+S.trend+"</b>. Pivoting can unlock the trend bonus, but some fans won't follow.</p>"+
   GENRES.filter(g=>g!==S.genre).map(g=>"<button class='choice' onclick=\"doGenre('"+g+"')\"><b>"+g+(g===S.trend?" 🔥 trending":"")+"</b><small>"+(g===S.trend?"Ride the wave: release bonus this year":"Build a new lane")+"</small></button>").join("")+
   "<button class='choice' onclick='cancelMenu()'><b>Keep my sound</b><small>Refund energy</small></button>");
}
function doGenre(g){const old=S.genre;S.genre=g;const lost=Math.round(S.fans*rnd(.02,.09));S.fans=Math.max(0,S.fans-lost);
  S.skills.writing=clamp(S.skills.writing+rnd(1,4));
  log("🔀 Pivoted from "+old+" to "+g+". Lost "+fmtN(lost)+" fans, gained a new lane.");closeModal();jingle([587,880]);save();render()}
function cancelMenu(){refundEnergy();closeModal();save();render()}
function interactPerson(i,kind){
  const p=S.people[i];if(!p||!S.alive)return;
  if(kind==="gift"){if(!pay(250))return;p.bond=clamp(p.bond+rnd(5,10));S.stats.happiness=clamp(S.stats.happiness+2);
    log("🎁 Gift for "+p.name+". Bond strengthened.")}
  else{if(!spend(6))return;p.bond=clamp(p.bond+rnd(6,13));S.stats.happiness=clamp(S.stats.happiness+rnd(3,7));
    if(/contact/i.test(p.role)){gainFans(ri(50,600));log("🤝 Time with "+p.name+" turned into opportunities.")}
    else log("☕ Quality time with "+p.name+" ("+p.role+").")}
  jingle([660,880]);buzz(12);checkProgress();save();render();
}

/* ---------- Music releases ---------- */
function recordQuality(){return clamp(skillAvg()*1.05+S.studioLevel*4+rnd(-12,16)+(S.genre===S.trend?7:0))}
function randomTitle(){return pick(SONG_A)+" "+pick(SONG_B)}
function releaseSetup(type){
  if(!S.alive)return;
  if(S.age<12){toast("Start releasing from age 12");return}
  if(type==="single"&&singleCooldownLeft()>0){toast("🎵 Single cooldown: "+singleCooldownLeft()+" week(s) left — one single every 4 weeks, quality over quantity.");return}
  if(S.lastReleaseAge===S.age&&type!=="single"){toast("One album per year");return}
  window._rel={type,title:randomTitle(),promo:0,collab:""};
  const contacts=S.people.filter(p=>/contact/i.test(p.role));
  const collabOpts=["<option value=''>No feature</option>"]
    .concat(S.rivals.slice(0,3).map(r=>"<option value='rival:"+esc(r.name)+"'>Feature: "+esc(r.name)+" (rival, "+fmt$(3000+S.fame*150)+")</option>"))
    .concat(contacts.map(c=>"<option value='contact:"+esc(c.name)+"'>Feature: "+esc(c.name)+" (contact, "+fmt$(800)+")</option>")).join("");
  showModal("<h2>"+(type==="album"?"💿 Album":"🎵 Single")+" strategy</h2>"+
   "<p>Quality comes from skills + studio"+(S.genre===S.trend?" + <b>trend bonus 🔥</b>":"")+". Strategy multiplies reach."+
   (type==="single"?(singleBaseCost()===0?"<br><b>First single is quest-funded: $0 base cost</b> (promo/collab still paid). Singles then cost $600, one every 4 weeks.":"<br>Single base cost <b>$600</b> · one single every 4 weeks (cooldown keeps quality up)."):"")+"</p>"+
   "<label>Title<span class='input-row'><input id='relTitle' class='text-input' maxlength='48' value='"+esc(window._rel.title)+"'>"+
   "<button class='ghost' type='button' onclick='rerollTitle()'>🎲</button></span></label>"+
   "<label>Promo budget</label><div class='seg' id='promoSeg'>"+
   "<button type='button' class='sel' onclick='setPromo(0,this)'>Organic<small>Free · 1.0× reach</small></button>"+
   "<button type='button' onclick='setPromo(1,this)'>Indie push<small>"+fmt$(1500+S.fame*60)+" · 1.35×</small></button>"+
   "<button type='button' onclick='setPromo(2,this)'>Major push<small>"+fmt$(8000+S.fame*320)+" · 1.9×</small></button></div>"+
   "<label>Feature / collab<select id='relCollab' class='text-input'>"+collabOpts+"</select></label>"+
   "<button class='primary big' onclick='confirmRelease()'>Release it 🚀</button>"+
   "<button class='secondary big' onclick='closeModal()'>Not yet</button>");
}
function rerollTitle(){const el=$("#relTitle");if(el)el.value=randomTitle();jingle([880])}
function setPromo(n,btn){window._rel.promo=n;$$("#promoSeg button").forEach(b=>b.classList.remove("sel"));btn.classList.add("sel")}
function confirmRelease(){
  const r=window._rel;if(!r)return;
  const title=($("#relTitle").value||"").trim()||randomTitle();
  const collab=$("#relCollab").value||"";
  closeModal();release(r.type,{title,promo:r.promo,collab});
}
function release(type,opts={}){
  if(!S.alive)return;
  if(S.age<12){toast("Start releasing from age 12");return}
  if(type==="single"&&singleCooldownLeft()>0){toast("🎵 Single cooldown: "+singleCooldownLeft()+" week(s) left — one single every 4 weeks, quality over quantity.");return}
  if(S.lastReleaseAge===S.age&&type!=="single"){toast("One album per year");return}
  const promoCost=[0,1500+S.fame*60,8000+S.fame*320][opts.promo||0]||0;
  const collabCost=opts.collab?(opts.collab.startsWith("rival:")?3000+S.fame*150:800):0;
  const cost=(type==="album"?2500+S.studioLevel*800:singleBaseCost())+promoCost+collabCost;
  if(!spend(type==="album"?35:18))return;
  if(!pay(cost)){refundEnergy();return}
  const q=clamp(recordQuality()+(opts.collab?rnd(1,5):0));
  const title=opts.title||randomTitle();
  const reach=[1,1.35,1.9][opts.promo||0]*(opts.collab?1.45:1);
  const base=(audienceReach()+Math.pow(S.fame,1.7)*35+ri(200,4000))*(q/55)*(type==="album"?2.6:1)*reach;
  const streams=Math.max(300,Math.round(base*rnd(.5,1.9)));
  const chart=q>82&&streams>6e5?ri(1,5):q>70&&streams>1.8e5?ri(3,20):q>58&&streams>5e4?ri(15,60):q>45?ri(55,100):0;
  const econ=window.streamingEconomics?streamingEconomics(streams):{gross:streams*.0035,net:streams*.0035*.85,rate:.0035,recouped:0};
  const earned=Math.round(econ.net*traitMult("money"));
  const collabName=opts.collab?opts.collab.split(":").slice(1).join(":"):"";
  const rec={title,type,age:S.age,year:S.year,quality:Math.round(q),streams,initStreams:streams,tailStreams:0,releaseWeek:weekIndexNow(),chart,earned,gross:Math.round(econ.gross),rate:econ.rate,genre:S.genre,collab:collabName};
  (type==="album"?S.albums:S.songs).unshift(rec);
  S.lastReleaseAge=S.age;
  if(type==="single"){S.lastSingleWeek=weekIndexNow();S.lastSingleAge=S.age}
  const newFans=streamsToFans(streams,q);gainFans(newFans);
  S.fame=clamp(S.fame+(chart&&chart<=10?rnd(1,2.5):chart?rnd(.4,1.1):rnd(.1,.45))*(q/70));
  if(streams>=10e6){S.certifications++;log("💎 DIAMOND! '"+title+"' passed 10M streams.")}
  else if(streams>=2e6){S.certifications++;log("🏆 PLATINUM! '"+title+"' passed 2M streams.")}
  else if(streams>=5e5){S.certifications++;log("🥇 GOLD! '"+title+"' passed 500K streams.")}
  log("Released "+type+" '"+title+"'"+(collabName?" ft. "+collabName:"")+" (quality "+Math.round(q)+") — "+fmtN(streams)+" streams"+(chart?", chart #"+chart:"")+", gross "+fmt$(econ.gross)+" at $"+(econ.rate*1000).toFixed(2)+"/1K, net payable "+fmt$(earned)+(econ.recouped?" after "+fmt$(econ.recouped)+" recouped":"")+" (paid on royalty cycle).");
  if(chart===1){S.awards++;log("👑 NUMBER ONE! '"+title+"' topped the chart.")}
  jingle(chart&&chart<=10?[659,880,1175,1568]:[659,880]);buzz(28);if(chart&&chart<=10)confetti();
  track("release",{type,chart});checkProgress();save();render();
  showModal("<h2>"+(type==="album"?"💿":"🎵")+" "+esc(title)+"</h2><p>Quality <b>"+Math.round(q)+"/100</b> · "+fmtN(streams)+" streams"+(collabName?" · ft. "+esc(collabName):"")+(chart?" · Chart peak <b>#"+chart+"</b>":" · Did not chart")+"<br>Gross <b>"+fmt$(econ.gross)+"</b> · net payable <b>"+fmt$(earned)+"</b> at $"+(econ.rate*1000).toFixed(2)+"/1K streams · +"+fmtN(newFans)+" fans"+(S.genre===S.trend?"<br>🔥 Your genre is trending this year — bonus applied.":"")+"</p><button class='primary big' onclick='closeModal()'>Keep building</button>");
}
function promo(){
  if(S.age<12){toast("Promo unlocks at 12");return}
  if(!spend(12))return;
  const cost=500+S.fame*120;
  if(!pay(cost)){refundEnergy();return}
  const n=Math.round((ri(150,1500)+Math.sqrt(Math.max(0,S.followers))*rnd(3,9))*traitMult("money"));gainFans(n);
  S.fame=clamp(S.fame+rnd(.15,.6));log("Promo campaign: +"+fmtN(n)+" fans.");
  beep(760);save();render();
}
function labelOffers(){
  const eligible=LABELS.filter((l,i)=>S.fame>=[3,18,40,65][i]||skillAvg()>=[25,45,65,80][i]);
  if(!eligible.length){showModal("<h2>📄 No offers yet</h2><p>Labels notice fame and craft. Grow skills to 25+ or fame to 3+, release music, post content, play gigs — then check again. Independent: distributor keeps 15% of master; you keep your publishing writer share.</p><button class='primary big' onclick='closeModal()'>Back to work</button>");return}
  const html=eligible.map((l,i)=>"<button class='choice' onclick='signLabel("+LABELS.indexOf(l)+")'><b>"+l.name+"</b><small>Advance "+fmt$(l.advance)+" · You get "+l.royalty+"% artist royalty · "+l.years+"-year deal</small></button>").join("");
  showModal("<h2>📄 Label offers</h2><p>Advances are loans against your royalty share: recording, marketing and the advance recoup before master royalties pay. Independent = 85% of master + publishing, no advance, full freedom.</p>"+html+"<button class='choice' onclick='closeModal()'><b>Stay independent</b><small>85% master + publishing</small></button>");
}
function signLabel(i){
  const l=LABELS[i];S.flags.everSigned=true;S.label={...l};S.labelYearsLeft=l.years;S.independent=false;S.cash+=l.advance;if(window.REAL){REAL().recoup=Math.round(l.advance*1.65)}
  S.fame=clamp(S.fame+3);gainFans(ri(1000,8000)+S.fame*100);
  log("Signed with "+l.name+"! Advance "+fmt$(l.advance)+", you get "+l.royalty+"% artist royalty for "+l.years+" years.");
  closeModal();beep(990);save();render();
}
function leaveLabel(){
  if(!S.label)return;
  const buyout=Math.round((window.REAL?REAL().recoup:0)+S.labelYearsLeft*15000);
  showModal("<h2>Leave "+esc(S.label.name)+"?</h2><p>"+S.labelYearsLeft+" year(s) left. Buyout: <b>"+fmt$(buyout)+"</b>. Or wait it out.</p><button class='choice' onclick='confirmLeave("+buyout+")'><b>Buy out contract</b><small>Pay "+fmt$(buyout)+", go independent (85% master + publishing)</small></button><button class='choice' onclick='closeModal()'><b>Stay</b><small>Honour the deal</small></button>");
}
function confirmLeave(buyout){if(!pay(buyout))return;log("Bought out of "+S.label.name+". Independent again.");S.label=null;S.labelYearsLeft=0;S.independent=true;closeModal();save();render()}

/* ---------- Random events ---------- */
const EVENTS=[
 {min:6,max:17,t:"School talent show",d:"The school is holding a talent show. Perform?",c:[["Perform your song","stage +6, fans up",()=>{S.skills.stage=clamp(S.skills.stage+6);gainFans(ri(20,200));return "You stole the show."}],["Skip it","No risk, no buzz",()=>{return "You watched from the back."}]]},
 {min:10,max:25,t:"Viral snippet",d:"A stranger filmed your freestyle. It's spreading. Lean in?",c:[["Post more clips","Fans + fame, happiness -2",()=>{gainFans(ri(500,5000));S.fame=clamp(S.fame+2);S.stats.happiness=clamp(S.stats.happiness-2);return "The algorithm loves you this week."}],["Stay mysterious","Small buzz",()=>{gainFans(ri(50,400));return "Cult following grows quietly."}]]},
 {min:16,max:60,t:"Brand deal",d:"A drinks brand offers money for posts. It doesn't fit your image.",c:[["Take the bag","Cash up, some fans side-eye",()=>{const m=ri(2000,30000)+S.fame*400;S.cash+=m;S.fame=clamp(S.fame-.5);return "Banked "+fmt$(m)+"."}],["Protect the brand","Fans respect it",()=>{gainFans(S.fame*30+200);S.stats.happiness=clamp(S.stats.happiness+3);return "Integrity noted. Fans ride harder."}]]},
 {min:16,max:70,t:"Rival diss",d:()=>pick(S.rivals).name+" dissed you in a track. Respond?",c:[["Drop a response","Writing/stage up, risky",()=>{S.skills.writing=clamp(S.skills.writing+4);if(Math.random()<.6){gainFans(ri(1000,20000));S.fame=clamp(S.fame+3);return "Your response ended the debate."}S.fame=clamp(S.fame-2);return "The internet sided with them. Ouch."}],["Ignore & release music","Classy, small buzz",()=>{gainFans(ri(200,2000));return "Silence, then a banger. Classy."}]]},
 {min:18,max:75,t:"Health warning",d:"Your body is sending signals. Rest properly?",c:[["Rest & recover","Health +, miss some buzz",()=>{S.stats.health=clamp(S.stats.health+10);S.fame=clamp(S.fame-1);return "You recovered. Longevity > hype."}],["Push through","Fame +, health --",()=>{S.stats.health=clamp(S.stats.health-12);S.fame=clamp(S.fame+2);gainFans(S.fame*40);return "You pushed. It cost you."}]]},
 {min:18,max:80,t:"Sync placement",d:"A film wants your song in a trailer.",c:[["License it","Big cheque",()=>{const m=ri(5000,80000)+S.fame*900;S.cash+=m;gainFans(ri(1000,30000));return "Sync cheque: "+fmt$(m)+"."}],["Hold out for more","Gamble",()=>{if(Math.random()<.4){const m=ri(20000,180000);S.cash+=m;return "They doubled it: "+fmt$(m)+"!"}return "They walked. Lesson learned."}]]},
 {min:20,max:85,t:"Fan moment",d:"A fan tells you your song saved their life.",c:[["Spend time with fans","Happiness + bonds",()=>{S.stats.happiness=clamp(S.stats.happiness+9);gainFans(ri(200,3000));return "This is why you do it."}],["Keep it moving","Focus",()=>{S.skills.writing=clamp(S.skills.writing+2);return "You wrote about it that night."}]]},
 {min:14,max:40,t:"Scam producer",d:"A 'producer' wants payment upfront for a guaranteed hit.",c:[["Pay them","Probably a scam",()=>{const m=Math.min(S.cash,ri(300,2500));S.cash-=m;if(Math.random()<.15){S.skills.production=clamp(S.skills.production+5);return "Shockingly, the beat was fire."}return "Ghosted. Lost "+fmt$(m)+"."}],["Block & report","Smart",()=>{S.stats.smarts=clamp(S.stats.smarts+2);return "Not today, scammer."}]]},
];
function maybeEvent(){
  const pool=EVENTS.filter(e=>S.age>=e.min&&S.age<=e.max);
  if(!pool.length||Math.random()>.55)return;
  const e=pick(pool);
  const desc=typeof e.d==="function"?e.d():e.d;
  window._event=e;
  showModal("<h2>🎲 "+esc(e.t)+"</h2><p>"+esc(desc)+"</p>"+e.c.map((c,i)=>"<button class='choice' onclick='chooseEvent("+i+")'><b>"+esc(c[0])+"</b><small>"+esc(c[1])+"</small></button>").join(""),true);
}
function chooseEvent(i){const e=window._event;if(!e)return;window._event=null;const result=e.c[i][2]();log(e.t+": "+result);closeModal();beep(840);save();render()}

/* ---------- Age up ---------- */
function ageUp(){
  if(!S||!S.alive)return;
  const before={fans:S.fans,fame:S.fame,worth:netWorth(),cash:S.cash};
  S.age++;S.year++;S.energy=maxEnergy();
  const st=S.stats;
  // life stages
  if(S.age===5){S.education="Primary school";log("Started primary school.")}
  if(S.age===12){S.education="Secondary school";log("Started secondary school.")}
  if(S.age===18&&!S.university){S.education="Secondary graduate";log("Finished secondary school. Adult life begins.")}
  // income & bills
  let income=0;
  if(S.salary)income+=S.salary;
  const catalogue=[...S.songs,...S.albums];
  const royalties=window.catalogueRoyaltyYear?catalogueRoyaltyYear(catalogue):0;
  income+=royalties;
  const fanClubIncome=S.fanClub?Math.round(Math.sqrt(Math.max(0,S.fans))*rnd(18,42)):0;
  income+=fanClubIncome;
  const invReturn=S.investments?Math.round(S.investments*rnd(-.12,.18)):0;
  S.investments=Math.max(0,S.investments+invReturn);
  let bills=window.livingCostsYear?livingCostsYear():8000;
  S.cash+=income-bills;
  if(S.cash<0){S.debt+=Math.abs(S.cash);S.cash=0;st.happiness=clamp(st.happiness-6);log("Bills outran income. Debt: "+fmt$(S.debt)+".")}
  else if(S.debt>0){const paydown=Math.min(S.debt,Math.round(S.cash*.3));S.cash-=paydown;S.debt-=paydown}
  if(income||bills)log("Year "+S.year+": income "+fmt$(income)+" (royalties "+fmt$(royalties)+(fanClubIncome?", fan club "+fmt$(fanClubIncome):"")+") , bills "+fmt$(bills)+(invReturn?", investments "+(invReturn>0?"+":"")+fmt$(invReturn):"")+".");
  // fame/fan decay & trend
  S.trend=pick(GENRES);
  if(S.age>16){/* fame floor from fanbase is capped: fans alone never make you an icon */
   const fameFloor=clamp(Math.log10(S.fans+1)*10-18,0,55);
   S.fame=clamp(Math.max(S.fame-(S.lastReleaseAge<S.age-1?rnd(1,3.5):rnd(.2,1)),fameFloor));
   /* yearly churn grows with fanbase size (3% small -> ~12% huge) */
   const churn=(.03+.09*Math.min(1,Math.log10(S.fans+1)/7))*rnd(.7,1.3);
   S.fans=Math.round(S.fans*(1-churn));S.followers=Math.round(S.followers*rnd(.95,1.0));S.monthlyListeners=Math.max(0,Math.round(S.fans*rnd(.8,2.4)))}
  S.rivals.forEach(r=>{r.fame=clamp(r.fame+rnd(-4,6))});
  // label countdown
  if(S.label){S.labelYearsLeft--;if(S.labelYearsLeft<=0){log("Contract with "+S.label.name+" ended. You're a free agent.");S.label=null;S.independent=true}}
  // ageing & health
  if(S.age>45)st.health=clamp(st.health-rnd(1,4)*(S.difficulty==="chill"?.6:1));
  if(S.age>65)st.health=clamp(st.health-rnd(2,6));
  if(st.health<25&&Math.random()<.4){st.happiness=clamp(st.happiness-5);log("Health struggles this year. Take care of yourself.")}
  // relationships drift
  S.people.forEach(p=>{p.bond=clamp(p.bond+rnd(-4,2))});
  const spouse=S.people.find(p=>p.role==="Spouse");
  if(spouse&&spouse.bond<25&&Math.random()<.5){S.married=false;S.partner=null;S.people=S.people.filter(p=>p!==spouse);const cost=Math.round(netWorth()*.15);S.cash=Math.max(0,S.cash-cost);st.happiness=clamp(st.happiness-14);log("Divorce. Settlement cost "+fmt$(cost)+".")}
  // awards season
  const recent=catalogue.find(r=>r.age>=S.age-1&&r.chart&&r.chart<=10);
  if(recent&&Math.random()<.55){S.awards++;S.fame=clamp(S.fame+3);log("🏆 Award won for '"+recent.title+"'! Total awards: "+S.awards+".")}
  S.history.push({age:S.age,fans:S.fans,fame:Math.round(S.fame),worth:Math.round(netWorth())});
  S.lastRecap={age:S.age,year:S.year,income,bills,royalties,fanClubIncome,
    fansDelta:S.fans-before.fans,fameDelta:Math.round((S.fame-before.fame)*10)/10,
    worthDelta:Math.round(netWorth()-before.worth),trend:S.trend};
  jingle([440,587]);buzz(16);checkProgress();
  if(checkDeath()){save();render();return}
  save();render();maybeEvent();
}
function legacyScore(){return Math.round(S.fame*12+S.awards*250+S.certifications*180+S.albums.length*60+S.songs.length*25+S.tours*90+Math.max(0,netWorth())/4000+S.fans/4000+(S.flags.karma||0)*40+S.kids*60)}
function checkDeath(){
  const st=S.stats;let risk=0;
  if(S.age>55)risk+=(S.age-55)*.006;
  if(st.health<20)risk+=.18;else if(st.health<35)risk+=.06;
  if(S.age>=102)risk=1;
  if(Math.random()<risk){S.alive=false;S.legacyScore=legacyScore();
    log("🕊️ "+S.name+" ("+S.stage+") passed away at "+S.age+". Legacy score: "+S.legacyScore+".");
    track("death",{age:S.age,score:S.legacyScore});
    showModal("<h2>🕊️ The final encore</h2><p><b>"+esc(S.stage)+"</b> lived to "+S.age+".<br>"+S.songs.length+" singles · "+S.albums.length+" albums · "+S.awards+" awards · "+fmtN(S.fans)+" fans<br>Net worth "+fmt$(netWorth())+" · Legacy score <b>"+S.legacyScore+"</b></p>"+(S.kids?"<button class='primary big' onclick='nextGeneration()'>Continue as your child (Gen "+(S.generation+1)+")</button>":"")+"<button class='secondary big' onclick='closeModal();newGame()'>Start a new life</button>",true);
    return true}
  return false;
}
function nextGeneration(){
  const inherit=Math.max(0,Math.round(netWorth()*.45)),fanCarry=Math.round(S.fans*.25),gen=S.generation+1,stage=S.stage;
  const keep={name:"Child of "+stage,stage:stage+" II",town:S.town,genre:S.genre,trait:S.trait,difficulty:S.difficulty};
  S=newLife(keep);S.generation=gen;S.cash=inherit;S.fans=fanCarry;S.followers=Math.round(fanCarry*.8);S.fame=clamp(fanCarry/20000,0,25);
  S.skills.voice=clamp(S.skills.voice+12);S.skills.writing=clamp(S.skills.writing+12);
  log("Generation "+gen+": inherited "+fmt$(inherit)+" and "+fmtN(fanCarry)+" fans from "+stage+". The name lives on.");
  closeModal();save();render();
}

/* ---------- Rendering ---------- */
function bar(label,val){const cls=val<30?"low":val>70?"good":"";return "<div class='stat'><label><span>"+label+"</span><b>"+Math.round(val)+"</b></label><div class='bar'><i class='"+cls+"' style='width:"+clamp(val)+"%'></i></div></div>"}
function actionBtn(key){const a=ACTIONS[key];const locked=S.age<a.min;const req=a.need&&!a.need();const cost=a.cost?a.cost():0;const ec=energyCost(key);const tired=S.energy<ec;
 return "<button class='action"+(tired&&!locked&&!req?" tired":"")+"' "+(locked||req||tired?"disabled":"")+" onclick=\"doAction('"+key+"')\"><b>"+a.icon+" "+a.name+"</b><span>"+a.desc+"</span><em>"+(locked?"🔒 Age "+a.min+"+":req?"🔒 Requirement not met":tired?"⚡ "+ec+" · need "+(ec-Math.round(S.energy))+" more":(cost?fmt$(cost)+" · ":"")+"⚡ "+ec)+"</em></button>"}
function actionsFor(t){return "<div class='actions'>"+Object.keys(ACTIONS).filter(k=>ACTIONS[k].tab===t).map(actionBtn).join("")+"</div>"}
function render(){
  if(!S)return;
  $("#createScreen").classList.add("hidden");$("#gameScreen").classList.remove("hidden");$("#ageBar").classList.remove("hidden");
  $("#profileName").textContent=S.stage;
  $("#profileSub").textContent=S.name+" · Age "+S.age+" · "+S.town+" · "+S.genre+(S.generation>1?" · Gen "+S.generation:"");
  $("#avatar").textContent=S.avatar||"🎙️";
  $("#profileChips").innerHTML="<span class='chip gold'>"+careerTier()+"</span><span class='chip'>"+esc(S.education)+"</span>"+(S.job?"<span class='chip'>"+esc(S.job)+"</span>":"")+(S.label?"<span class='chip green'>"+esc(S.label.name)+" ("+S.labelYearsLeft+"y)</span>":"<span class='chip'>Independent</span>")+(S.premium?"<span class='chip gold'>⭐ Premium</span>":"")+"<span class='chip'>Trend: "+S.trend+(S.trend===S.genre?" 🔥":"")+"</span>";
  $("#netWorth").textContent=fmt$(netWorth());
  $("#cashLine").textContent="Cash "+fmt$(S.cash)+(S.debt?" · Debt "+fmt$(S.debt):"");
  $("#ageLabel").textContent="Age "+S.age+" · "+S.year;
  $("#energyLabel").textContent="⚡ "+Math.round(S.energy)+" / "+maxEnergy();
  const pips=$("#energyPips");if(pips)pips.innerHTML="<i class='on' style='width:"+clamp(S.energy/maxEnergy()*100)+"%'></i>";
  const rs=$("#recapSlot");
  if(rs){const r=S.lastRecap;
    rs.innerHTML=r&&r.age===S.age?"<section class='card recap'><div class='section-head'><h3>🗓️ Year "+r.year+" recap · Age "+r.age+"</h3><button class='ghost small' onclick='dismissRecap()'>Dismiss</button></div>"+
    "<div class='recap-grid'>"+
    "<div><small>Income</small><strong>"+fmt$(r.income)+"</strong></div>"+
    "<div><small>Bills</small><strong>"+fmt$(r.bills)+"</strong></div>"+
    "<div><small>Royalties</small><strong>"+fmt$(r.royalties)+"</strong></div>"+
    (r.fanClubIncome?"<div><small>Fan club</small><strong>"+fmt$(r.fanClubIncome)+"</strong></div>":"")+
    "<div><small>Fans</small><strong class='"+(r.fansDelta>=0?"up":"down")+"'>"+(r.fansDelta>=0?"+":"")+fmtN(r.fansDelta)+"</strong></div>"+
    "<div><small>Fame</small><strong class='"+(r.fameDelta>=0?"up":"down")+"'>"+(r.fameDelta>=0?"+":"")+r.fameDelta+"</strong></div>"+
    "<div><small>Net worth</small><strong class='"+(r.worthDelta>=0?"up":"down")+"'>"+(r.worthDelta>=0?"+":"")+fmt$(r.worthDelta)+"</strong></div>"+
    "<div><small>Trending</small><strong>"+esc(r.trend)+(r.trend===S.genre?" 🔥":"")+"</strong></div>"+
    "</div></section>":""}
  $("#ageBtn").disabled=!S.alive;
  $("#statsCard").innerHTML=bar("😊 Happiness",S.stats.happiness)+bar("❤️ Health",S.stats.health)+bar("🧠 Smarts",S.stats.smarts)+bar("✨ Looks",S.stats.looks)+bar("🌟 Fame",S.fame)+bar("🎤 Voice",S.skills.voice)+bar("✍️ Writing",S.skills.writing)+bar("🎛️ Production",S.skills.production)+bar("🎪 Stage",S.skills.stage)+bar("🎸 Instrument",S.skills.instrument);
  $$(".tabs button").forEach(b=>b.classList.toggle("active",b.dataset.tab===tab));
  const c=$("#tabContent");
  if(tab==="life"){
    c.innerHTML="<section class='card'><div class='section-head'><h3>🎯 Quests</h3><span class='chip gold'>"+Object.keys(S.questsDone).length+" / "+QUESTS.length+" done</span></div>"+questsHTML(3)+"</section>"+
    "<section class='card'><div class='section-head'><h3>🧬 Life</h3><span class='chip'>"+(S.age<5?"Early childhood — age up":S.age<12?"Childhood":S.age<18?"Teen years":S.age<40?"Prime years":S.age<65?"Established":"Golden years")+"</span></div>"+actionsFor("life")+"</section>";
  }else if(tab==="music"){
    const disco=[...S.albums.map(r=>({...r})),...S.songs.map(r=>({...r}))].sort((a,b)=>b.year-a.year);
    c.innerHTML="<section class='card'><h3>🎙️ Studio & releases</h3><div class='kv'>"+
      "<div><small>Fans</small><strong>"+fmtN(S.fans)+"</strong></div><div><small>Followers</small><strong>"+fmtN(S.followers)+"</strong></div>"+
      "<div><small>Monthly listeners</small><strong>"+fmtN(S.monthlyListeners)+"</strong></div><div><small>Studio level</small><strong>"+S.studioLevel+"</strong></div></div>"+
      "<div class='actions' style='margin-top:12px'>"+
      "<button class='action' onclick=\"releaseSetup('single')\"><b>🎵 Release single</b><span>Name it, promo budget, collabs.</span><em>"+singlePriceLabel()+"</em></button>"+
      "<button class='action' onclick=\"releaseSetup('album')\"><b>💿 Release album</b><span>Bigger streams, bigger legacy.</span><em>"+fmt$(2500+S.studioLevel*800)+" · ⚡35 · 1/year</em></button>"+
      "<button class='action' onclick='promo()'><b>📣 Promo campaign</b><span>Playlists, radio, ads, stunts.</span><em>"+fmt$(500+S.fame*120)+" · ⚡12</em></button>"+
      "<button class='action' onclick='labelOffers()'><b>📄 Label offers</b><span>Advances vs royalty cuts.</span><em>"+(S.label?esc(S.label.name)+" · "+S.labelYearsLeft+"y left":"Independent · 85% master + publishing")+"</em></button>"+
      (S.label?"<button class='action' onclick='leaveLabel()'><b>🚪 Leave label</b><span>Buy out or wait out the deal.</span><em>Free</em></button>":"")+
      "</div><h4>Train craft</h4>"+actionsFor("music")+"</section>"+
      "<section class='card'><h3>💿 Discography</h3>"+(disco.length?"<ul class='list'>"+disco.map(r=>"<li><div><b>"+esc(r.title)+"</b>"+(r.collab?" <small style='display:inline'>ft. "+esc(r.collab)+"</small>":"")+" <span class='badge'>"+r.type+"</span>"+(r.streams>=10e6?" <span class='badge plat'>💎 Diamond</span>":r.streams>=2e6?" <span class='badge plat'>🏆 Platinum</span>":r.streams>=5e5?" <span class='badge'>🥇 Gold</span>":"")+"<small>"+r.year+" · quality "+r.quality+" · "+fmtN(r.streams)+" streams · earned "+fmt$(r.earned)+"</small></div>"+(r.chart?"<span class='badge'>#"+r.chart+"</span>":"")+"</li>").join("")+"</ul>":"<p class='fine'>No releases yet. Train, then drop your first single at 12+.</p>")+"</section>";
  }else if(tab==="career"){
    c.innerHTML="<section class='card'><h3>💼 Career</h3><div class='kv'><div><small>Job</small><strong>"+esc(S.job||"None")+"</strong></div><div><small>Salary</small><strong>"+fmt$(S.salary)+"/yr</strong></div><div><small>Shows</small><strong>"+S.shows+"</strong></div><div><small>Tours</small><strong>"+S.tours+"</strong></div></div><div style='height:10px'></div>"+actionsFor("career")+"</section>"+
    "<section class='card'><h3>🏆 Rivals & trend</h3><p class='fine' style='text-align:left'>Trending genre: <b>"+S.trend+"</b>"+(S.trend===S.genre?" — that's you 🔥":"")+"</p><ul class='list'>"+[...S.rivals].sort((a,b)=>b.fame-a.fame).map(r=>"<li><div><b>"+esc(r.name)+"</b><small>"+r.genre+"</small></div><span class='badge'>Fame "+Math.round(r.fame)+"</span></li>").join("")+"<li><div><b>"+esc(S.stage)+" (you)</b><small>"+S.genre+"</small></div><span class='badge'>Fame "+Math.round(S.fame)+"</span></li></ul></section>";
  }else if(tab==="social"){
    c.innerHTML="<section class='card'><h3>👥 People</h3><ul class='list'>"+S.people.map((p,i)=>"<li><div><b>"+esc(p.name)+"</b><small>"+esc(p.role)+" · bond "+Math.round(p.bond)+"</small><div class='bar' style='width:130px;margin-top:6px'><i class='"+(p.bond<30?"low":p.bond>70?"good":"")+"' style='width:"+clamp(p.bond)+"%'></i></div></div><div class='person-actions'><button class='ghost' onclick='interactPerson("+i+",\"hang\")'>☕ Hang out</button><button class='ghost' onclick='interactPerson("+i+",\"gift\")'>🎁 $250</button></div></li>").join("")+"</ul>"+
    "<p class='fine' style='text-align:left'>Partner: "+esc(S.partner||"—")+(S.married?" (married)":"")+" · Kids: "+S.kids+"</p>"+actionsFor("social")+"</section>";
  }else if(tab==="assets"){
    c.innerHTML="<section class='card'><h3>🏦 Money & assets</h3><div class='kv'><div><small>Cash</small><strong>"+fmt$(S.cash)+"</strong></div><div><small>Investments</small><strong>"+fmt$(S.investments)+"</strong></div><div><small>Debt</small><strong>"+fmt$(S.debt)+"</strong></div><div><small>Net worth</small><strong>"+fmt$(netWorth())+"</strong></div></div>"+
    (S.assets.length?"<ul class='list'>"+S.assets.map(a=>"<li><b>"+esc(a.name)+"</b><span>"+fmt$(a.value)+"</span></li>").join("")+"</ul>":"<p class='fine'>No major assets yet.</p>")+actionsFor("assets")+"</section>";
  }else if(tab==="legacy"){
    const cfg=window.ALIEN_SEASON_CONFIG||{checkout:{}};
    const shopItem=(key,title,desc,price)=>"<div class='shop-item'><b>"+title+"</b><p class='fine' style='text-align:left'>"+desc+"</p><div class='price'>"+price+"</div><button class='primary' style='width:100%;margin-top:8px' onclick=\"buyItem('"+key+"')\">"+(cfg.checkout[key]?"Buy":"Join waitlist")+"</button></div>";
    c.innerHTML="<section class='card'><h3>👑 Legacy</h3><div class='kv'><div><small>Legacy score</small><strong>"+legacyScore()+"</strong></div><div><small>Awards</small><strong>"+S.awards+"</strong></div><div><small>Certifications</small><strong>"+S.certifications+"</strong></div><div><small>Catalogue</small><strong>"+(S.songs.length+S.albums.length)+"</strong></div></div>"+
    (S.history.length>2?"<canvas class='chart' id='histChart' width='800' height='300'></canvas><p class='fine'>Fans (gold) &amp; net worth (violet) over your life</p>":"")+
    (()=>{const all=[...S.songs,...S.albums];if(!all.length)return"";const top=[...all].sort((a,b)=>b.streams-a.streams)[0];
      return "<div class='note'>🏆 Biggest record: <b>"+esc(top.title)+"</b> — "+fmtN(top.streams)+" streams"+(top.chart?", chart #"+top.chart:"")+" · "+fmtN(totalStreams())+" total catalogue streams</div>"})()+
    "<h4>🎯 Quests · "+Object.keys(S.questsDone).length+"/"+QUESTS.length+"</h4>"+questsHTML()+
    "<h4>🏅 Achievements · "+Object.keys(S.achievements).length+"/"+ACHIEVEMENTS.length+"</h4>"+achievementsHTML()+
    "<h4>💾 Save slots</h4><div class='slot-row'>"+[1,2,3].map(n=>{const sv=loadSave(n);
      return "<button onclick='switchSlot("+n+")' class='"+(n===activeSlot()?"sel":"")+"'><b>Slot "+n+(n===activeSlot()?" · current":"")+"</b><small>"+(sv?esc(sv.stage)+" · Age "+sv.age:"Empty — start a life here")+"</small></button>"}).join("")+"</div><div style='height:12px'></div>"+
    "<div class='actions'><button class='action' onclick='boost()'><b>⚡ +50 energy boost</b><span>"+(S.boostUsedYear===S.year?"Used this year":"Once per year")+"</span><em>Free / rewarded</em></button>"+
    "<button class='action' onclick='exportSave()'><b>💾 Export save</b><span>Download your life as a file.</span><em>Offline backup</em></button>"+
    "<button class='action' onclick='importSave()'><b>📂 Import save</b><span>Restore from an exported file.</span><em>Offline</em></button>"+
    "<button class='action' onclick='newGame()'><b>🔄 New life</b><span>Start over (current life erased).</span><em>Careful</em></button></div></section>"+
    "<section class='card'><h3>⭐ Premium & support</h3><div class='shop-grid'>"+
    shopItem("premiumPass","Premium Pass","125⚡ max energy (100 free). One-time.","$4.99")+
    shopItem("removeAds","Remove Ads","No ads run today; removes them if ads launch.","$2.99")+
    shopItem("supporterPack","Supporter Pack","Fund development. Cosmetics/credits planned, not in game yet.","$9.99")+
    "</div><p class='note'>Payments activate when checkout links are configured by the developer. The full game is playable free, offline, with no account.</p></section>";
    drawHistory();
  }
  $("#journalList").innerHTML=S.journal.slice(0,30).map(j=>"<li><b>Age "+j.age+"</b> — "+esc(j.msg)+"</li>").join("")||"<li>Your story begins…</li>";
}
function drawHistory(){
  const cv=$("#histChart");if(!cv||!cv.getContext)return;const x=cv.getContext("2d");const h=S.history;
  const line=(key,color)=>{const max=Math.max(...h.map(p=>Math.max(0,p[key])),1);
    x.strokeStyle=color;x.lineWidth=4;x.lineJoin="round";x.beginPath();
    h.forEach((p,i)=>{const px=20+i*(760/Math.max(1,h.length-1)),py=280-(Math.max(0,p[key])/max)*245;i?x.lineTo(px,py):x.moveTo(px,py)});
    x.stroke();return max};
  x.clearRect(0,0,800,300);
  x.strokeStyle="rgba(255,255,255,.08)";x.lineWidth=1;
  [70,140,210,280].forEach(y=>{x.beginPath();x.moveTo(20,y);x.lineTo(780,y);x.stroke()});
  const maxFans=line("fans","#f5c542");line("worth","#8b5cf6");
  x.fillStyle="#f5c542";x.font="600 23px system-ui";x.fillText(fmtN(maxFans)+" fans peak",24,36);
  x.fillStyle="#a78bfa";x.fillText("net worth",640,36);
}
function dismissRecap(){if(S)S.lastRecap=null;save();render()}
function switchSlot(n){
  if(n===activeSlot())return;
  save();prefs.slot=n;localStorage.setItem(PREF_KEY,JSON.stringify(prefs));
  const sv=loadSave(n);
  if(sv){S=sv;tab="life";checkProgress(true);render();toast("Slot "+n+": "+S.stage+", age "+S.age)}
  else{S=null;$("#gameScreen").classList.add("hidden");$("#ageBar").classList.add("hidden");
    $("#createScreen").classList.remove("hidden");refreshCreate();toast("Slot "+n+" is empty — start a life")}
}
/* ---------- Modal / shop / save tools ---------- */
function showModal(html,lock=false){$("#modalBody").innerHTML=html;$("#modal").classList.remove("hidden");$("#modalClose").style.display=lock?"none":"";window._modalLock=lock}
function closeModal(){$("#modal").classList.add("hidden");window._modalLock=false}
function buyItem(key){
  const cfg=window.ALIEN_SEASON_CONFIG||{};const url=(cfg.checkout||{})[key];
  track("shop_click",{key,configured:!!url});
  if(url){window.open(url,"_blank","noopener");return}
  showModal("<h2>⭐ Coming soon</h2><p>Checkout isn't live yet — no fake purchases here. The full game stays free and offline. Premium will raise max energy to 125⚡ (100 free). That is the whole benefit — no locked traits, no paywalled story.</p><button class='primary big' onclick='closeModal()'>Keep playing free</button>");
}
function boost(){
  if(S.boostUsedYear===S.year){toast("Boost already used this year");return}
  const cfg=window.ALIEN_SEASON_CONFIG||{};
  S.boostUsedYear=S.year;S.energy=Math.min(maxEnergy(),S.energy+50);log("⚡ Boost: +50 energy.");toast("+50⚡ energy");
  if(!(cfg.ads&&cfg.ads.provider))track("boost_free",{});
  save();render();
}
function exportSave(){
  const blob=new Blob([JSON.stringify(S,null,2)],{type:"application/json"});
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="alien-season-"+S.stage.replace(/\W+/g,"-")+"-age"+S.age+".json";a.click();URL.revokeObjectURL(a.href);
}
function importSave(){
  const inp=document.createElement("input");inp.type="file";inp.accept=".json,application/json";
  inp.onchange=()=>{const f=inp.files[0];if(!f)return;f.text().then(t=>{try{const s=JSON.parse(t);if(s.v!==1)throw 0;S=ensureFields(s);save();render();toast("Save imported ✓")}catch(e){toast("Invalid save file")}})};
  inp.click();
}
function newGame(){
  showModal("<h2>🔄 Start a new life?</h2><p>Your current life will be erased from this device. Export first if you want a backup.</p><button class='choice' onclick='confirmNew()'><b>Yes, new life</b></button><button class='choice' onclick='closeModal()'><b>Keep this life</b></button>");
}
function confirmNew(){localStorage.removeItem(slotKey());S=null;closeModal();$("#gameScreen").classList.add("hidden");$("#ageBar").classList.add("hidden");$("#createScreen").classList.remove("hidden");refreshCreate()}
/* ---------- Wire up ---------- */
function refreshContinue(){const s=loadSave();$("#continueBtn").classList.toggle("hidden",!s);if(s)$("#continueBtn").textContent="Continue slot "+activeSlot()+": "+s.stage+" · Age "+s.age}
function refreshCreate(){
  const sr=$("#slotRow");
  if(sr)sr.innerHTML=[1,2,3].map(n=>{const sv=loadSave(n);
    return "<button type='button' data-slot='"+n+"' class='"+(n===activeSlot()?"sel":"")+"'><b>Slot "+n+"</b><small>"+(sv?esc(sv.stage)+" · Age "+sv.age:"Empty")+"</small></button>"}).join("");
  if(sr)$$("#slotRow button").forEach(b=>b.addEventListener("click",()=>{
    prefs.slot=parseInt(b.dataset.slot,10);localStorage.setItem(PREF_KEY,JSON.stringify(prefs));refreshCreate()}));
  const ap=$("#avatarPicker");
  if(ap){ap.innerHTML=AVATARS.map(a=>"<button type='button' data-avatar='"+a+"' class='"+(a===chosenAvatar?"sel":"")+"' aria-label='Avatar "+a+"'>"+a+"</button>").join("");
    $$("#avatarPicker button").forEach(b=>b.addEventListener("click",()=>{chosenAvatar=b.dataset.avatar;refreshCreate()}))}
  refreshContinue();
}
function startLife(){
  S=newLife({name:$("#nameInput").value.trim()||"Alex Rivers",stage:$("#stageInput").value.trim()||"ALIEN SEASON",
    town:$("#townInput").value,genre:$("#genreInput").value,trait:$("#traitInput").value,
    difficulty:$("#difficultyInput").value,avatar:chosenAvatar});
  log("Born in "+S.town+". Nobody knows your name yet. That changes.");
  track("new_life",{genre:S.genre});tab="life";save();render();jingle([523,659,784]);buzz(20);
  toast("🎯 First quest: get a skill to 25");
}
$("#createForm").addEventListener("submit",e=>{e.preventDefault();
  const existing=loadSave();
  if(existing){showModal("<h2>Overwrite slot "+activeSlot()+"?</h2><p><b>"+esc(existing.stage)+"</b> (age "+existing.age+") lives in this slot. Starting a new life erases them. Export from Legacy first if you want a backup, or pick another slot.</p>"+
    "<button class='choice' onclick='closeModal();startLife()'><b>Yes, overwrite</b></button>"+
    "<button class='choice' onclick='closeModal()'><b>Keep "+esc(existing.stage)+"</b></button>");return}
  startLife();
});
$("#continueBtn").addEventListener("click",()=>{S=loadSave();if(S){checkProgress(true);render();toast("Welcome back, "+S.stage)}});
const _rn=$("#randomNameBtn");
if(_rn)_rn.addEventListener("click",()=>{
  const first=["Alex","Zara","Tunde","Ivy","Marcus","Nia","Leo","Ada","Jide","Sofia","Kofi","Maya","Dante","Lola","Ezra","Amara"];
  const last=["Rivers","Cole","Hart","Moon","Silva","Ade","Stone","Wave","Reyes","Gold","Sky","Vale"];
  $("#nameInput").value=pick(first)+" "+pick(last);
  $("#stageInput").value=(pick(SONG_A)+" "+pick(["SEASON","WAVE","GOLD","STATIC","HEART","KINGS"])).toUpperCase();
  jingle([880,1175]);
});
$("#ageBtn").addEventListener("click",ageUp);
$$(".tabs button").forEach(b=>b.addEventListener("click",()=>{tab=b.dataset.tab;render()}));
$("#clearJournal").addEventListener("click",()=>{S.journal=[];save();render()});
$("#modalClose").addEventListener("click",()=>{if(!window._modalLock)closeModal()});
$("#modal").addEventListener("click",e=>{if(e.target.id==="modal"&&!window._modalLock)closeModal()});
$("#soundBtn").addEventListener("click",()=>{soundOn=!soundOn;prefs.sound=soundOn;localStorage.setItem(PREF_KEY,JSON.stringify(prefs));$("#soundBtn").textContent=soundOn?"♪":"∅";toast(soundOn?"Sound on":"Sound off")});
$("#menuBtn").addEventListener("click",()=>showModal("<h2>◉ Alien Season</h2><p><b>How to play:</b> Spend your 100⚡ energy each week — every action costs a different amount — then Finish Next Week to refill. Train craft young, release from 12, chase the trending genre, read label deals, tour when famous, protect health & relationships. Die with a legacy — or pass the name to your child.</p><p>Progress saves automatically on this device and works fully offline. Quests & achievements live in Life/Legacy. Export saves or switch slots in Legacy. Space = age up.</p><button class='choice' onclick='closeModal()'><b>Resume</b></button>"+(S?"<button class='choice' onclick='closeModal();newGame()'><b>New life</b></button>":"")));
document.addEventListener("keydown",e=>{
  const tag=(e.target&&e.target.tagName)||"";
  if(/INPUT|SELECT|TEXTAREA/.test(tag))return;
  if(!S||!S.alive||!$("#modal").classList.contains("hidden"))return;
  if(e.code==="Space"&&!$("#gameScreen").classList.contains("hidden")){e.preventDefault();ageUp()}
});
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredInstall=e;$("#installBtn").classList.remove("hidden")});
$("#installBtn").addEventListener("click",async()=>{if(!deferredInstall)return;deferredInstall.prompt();await deferredInstall.userChoice;deferredInstall=null;$("#installBtn").classList.add("hidden")});
if("serviceWorker" in navigator&&location.protocol.startsWith("http"))navigator.serviceWorker.register("sw.js").catch(()=>{});
$("#soundBtn").textContent=soundOn?"♪":"∅";
refreshCreate();
// expose for inline handlers
Object.assign(window,{doAction,release,releaseSetup,audienceReach,streamsToFans,singleCooldownLeft,singleBaseCost,singlePriceLabel,confirmRelease,rerollTitle,setPromo,promo,labelOffers,signLabel,leaveLabel,confirmLeave,chooseEvent,closeModal,buyItem,boost,exportSave,importSave,newGame,confirmNew,nextGeneration,interactPerson,doRelocate,doGenre,cancelMenu,dismissRecap,switchSlot,startLife});
