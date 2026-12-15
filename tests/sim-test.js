// Headless simulation test: stub DOM, load game, play 90 years.
const fs=require("fs"),vm=require("vm");
const store={};
const el=()=>({classList:{add(){},remove(){},toggle(){}},style:{},addEventListener(){},textContent:"",innerHTML:"",disabled:false,dataset:{},value:"x"});
const sandbox={console,Math,JSON,Date,setTimeout,clearTimeout,Blob:class{},URL:{createObjectURL:()=>"",revokeObjectURL(){}},
 localStorage:{getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]},
 navigator:{},location:{protocol:"file:"},document:{querySelector:()=>el(),querySelectorAll:()=>[],createElement:()=>el(),addEventListener(){},body:{appendChild(){}}}};
sandbox.window=sandbox;sandbox.addEventListener=()=>{};sandbox.window.ALIEN_SEASON_CONFIG={checkout:{},ads:{}};
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(__dirname+"/../js/game.js","utf8"),sandbox);
vm.runInContext(fs.readFileSync(__dirname+"/../js/expansion.js","utf8"),sandbox);
vm.runInContext(fs.readFileSync(__dirname+"/../js/systems.js","utf8"),sandbox);
vm.runInContext(fs.readFileSync(__dirname+"/../js/mls.js","utf8"),sandbox);
vm.runInContext(fs.readFileSync(__dirname+"/../js/realism.js","utf8"),sandbox);
const run=s=>vm.runInContext(s,sandbox);
run(`S=newLife({name:"Test",stage:"TESTER",town:"Warri, Nigeria",genre:"Afrobeats",trait:"voice",difficulty:"normal"});log("born");save();`);
let releases=0;
for(let y=0;y<95;y++){
  run(`(()=>{const acts=S.age<6?[]:S.age<12?["voice","write","study","instrument"]:["voice","write","social"];
    acts.forEach(a=>{if(S.energy>0)doAction(a)});
    if(S.age>=12&&S.energy>0){release(S.age%3===0?"album":"single")}
    if(S.age===18&&!S.label)signLabel(0);
    if(S.age>20&&S.fame>=15&&S.energy>0)doAction("tour");
    ageUp(); if(window._event)chooseEvent(0);
  })()`);
  const alive=run("S.alive"),age=run("S.age");
  if(!alive){console.log("died at",age);break}
}
console.log(run(`JSON.stringify({age:S.age,alive:S.alive,fame:Math.round(S.fame),fans:S.fans,cash:Math.round(S.cash),worth:Math.round(netWorth()),singles:S.songs.length,albums:S.albums.length,awards:S.awards,certs:S.certifications,legacy:legacyScore(),journal:S.journal.length,achievements:Object.keys(S.achievements).length,quests:Object.keys(S.questsDone).length,recap:!!S.lastRecap})`));
if(run("Object.keys(S.achievements).length")<3)throw new Error("achievements not unlocking");
if(run("Object.keys(S.questsDone).length")<2)throw new Error("quests not completing");
// v2.0 expansion exercise: empire, eras, mini-game state, scenarios, daily seed
run(`S.alive=true;S.age=40;S.cash+=2000000;S.fame=70;S.fans=Math.max(S.fans,200000);S.energy=99;
 ["hireManager","hirePR","podcast","tvShow","voiceAct","movieRole","ghostwrite","prodCredit","mixtape","deluxe","fanCult","religion","charityGala","jewelry","mansion","nftDrop"].forEach(a=>{S.energy=99;doAction(a)});
 launchBiz(0);launchBiz(1);S.energy=99;doAction("employees");S.energy=99;doAction("labelEmpire");S.energy=99;doAction("labelEmpire");
 doEra("Peak");cryptoTrade(10000);ageUp();if(window._event)chooseEvent(0);`);
const xcheck=run(`JSON.stringify({era:X().era,biz:X().businesses.length,team:Object.values(X().team).filter(Boolean).length,artists:X().labelArtists,mixtapes:X().mixtapes,ghost:X().ghost,movies:X().movies,chartHist:X().chartHistory.length,tier:fanTier()})`);
console.log("expansion:",xcheck);
if(run("X().businesses.length")<2)throw new Error("businesses not launching");
if(run("X().era")!=="Peak")throw new Error("era shift failed");
if(run("ACHIEVEMENTS.length")<30)throw new Error("expansion achievements missing");
if(run("QUESTS.length")<16)throw new Error("expansion quests missing");
if(run("Object.keys(ACTIONS).length")<60)throw new Error("expansion actions missing");
console.log("daily:",run("JSON.stringify(dailyChallengeInfo())"));
console.log("save bytes:",(store["alien-season-save-v1"]||"").length);
if(run("S.songs.length+S.albums.length")<5)throw new Error("too few releases");
const syscheck=run(`setFocus("money");ensureObjectives(true);SYS().objectives[0].target=objectiveMetric(SYS().objectives[0].id);claimObjective(0);JSON.stringify({version:SYS().version,focus:SYS().focus,overall:overallRating(),readiness:releaseReadiness(),financial:financialHealth(),objectives:SYS().objectives.length,done:SYS().objectivesDone,timeline:SYS().timeline.length,recommendations:recommendations().length,actions:SYS().totalActions})`);
console.log("systems:",syscheck);
if(run("SYS().version")!==3)throw new Error("systems version missing");
if(run("SYS().objectives.length")!==3)throw new Error("annual objectives missing");
if(run("SYS().objectivesDone")<1)throw new Error("objective claim failed");
if(run("recommendations().length")<1)throw new Error("recommendations missing");
if(run("SYS().timeline.length")<1)throw new Error("timeline missing");
if(run("ACHIEVEMENTS.length")<40)throw new Error("v3 achievements missing");
if(run("QUESTS.length")<22)throw new Error("v3 quests missing");
// v4.0 MLS layer: weekly loop, inbox, roster, features, destiny, tiers
const mlscheck=run(`(()=>{S.alive=true;S.age=24;S.fame=42;S.fans=Math.max(S.fans,90000);S.cash+=500000;
  const m=MLS();m.energy=100;m.week=1;
  const rosterBefore=m.roster.length;
  let reviews=0;for(let i=0;i<10;i++){const r=nextWeek(true);if(r)reviews++}
  const mailBefore=m.inbox.length;
  sendMail("🎁","Wavely","Test Wrap","body","wrapped");
  const bedroom=m.roster.find(a=>tierFor(a.fame,a.fans)==="Bedroom");
  const iconic=m.roster.find(a=>tierFor(a.fame,a.fans)==="Iconic");
  m.pendingFeature={id:bedroom.id,name:bedroom.name,fee:100,split:8,tier:"Bedroom"};
  const songsBefore=S.songs.length;S.energy=100;m.energy=100;
  release("single",{title:"Feature Test"});
  const featRec=S.songs[0];
  const tier=tierFor(S.fame,S.fans),rank=playerRank();
  return JSON.stringify({reviews,week:m.week,energy:m.energy,roster:rosterBefore,
    rosterNow:m.roster.length,mail:mailBefore,inbox:m.inbox.length,unread:unreadMail(),
    bedroom:bedroom.name,iconic:iconic?iconic.name:null,featuresDone:m.featuresDone,
    featCollab:featRec.collab,pending:!!m.pendingFeature,tier,rank:rank.rank,of:rank.of,
    apps:APPS.length,origins:ORIGINS.length,destinies:DESTINIES.length})})()`);
console.log("mls:",mlscheck);
const mlsObj=JSON.parse(mlscheck);
if(mlsObj.reviews!==10)throw new Error("weekly loop failed");
if(mlsObj.roster<250)throw new Error("roster under 250: "+mlsObj.roster);
if(!mlsObj.iconic)throw new Error("no iconic roster artist");
if(mlsObj.featuresDone<1||!mlsObj.featCollab)throw new Error("feature system failed");
if(mlsObj.pending)throw new Error("pending feature not consumed");
if(mlsObj.apps<16)throw new Error("apps missing");
if(run("ACHIEVEMENTS.length")<45)throw new Error("v4 achievements missing");
if(run("QUESTS.length")<25)throw new Error("v4 quests missing");
// v4.1 energy: 100 pool, every action priced differently, weekly refill
const echeck=run(`(()=>{S.alive=true;S.age=24;S.premium=false;S.energy=100;MLS().energy=100;
  const keys=Object.keys(ACTIONS);
  const unpriced=keys.filter(k=>!ENERGY_COSTS[k]);
  const costs=keys.map(k=>energyCost(k));
  const before={family:energyCost("family"),single:RELEASE_ENERGY.single,album:RELEASE_ENERGY.album,
    promo:PROMO_ENERGY,tour:energyCost("tour"),worldTour:energyCost("worldTour")};
  doAction("family");const afterFamily=S.energy;
  doAction("voice");const afterVoice=S.energy;
  S.energy=10;MLS().energy=10;const journalBefore=S.journal.length;
  doAction("tour");const blockedEnergy=S.energy,blockedJournal=S.journal.length===journalBefore;
  const btn=actionBtn("tour");
  nextWeek(true);const refilled=S.energy;
  S.energy=100;doAction("relocate");const afterRelocate=S.energy;cancelMenu();const afterCancel=S.energy;
  S.energy=3;MLS().energy=75;syncEnergy();const migrated=S.energy;
  return JSON.stringify({actions:keys.length,unpriced,min:Math.min(...costs),max:Math.max(...costs),
    distinct:new Set(costs).size,before,afterFamily,afterVoice,blockedEnergy,blockedJournal,
    btnShowsCost:btn.includes("⚡ 30"),btnDisabled:btn.includes("disabled"),refilled,afterRelocate,afterCancel,migrated})})()`);
console.log("energy:",echeck);
const eObj=JSON.parse(echeck);
if(eObj.unpriced.length)throw new Error("unpriced actions: "+eObj.unpriced.join(","));
if(eObj.min<5||eObj.max>40||eObj.distinct<12)throw new Error("energy costs not varied enough");
if(eObj.afterFamily!==94||eObj.afterVoice!==84)throw new Error("variable energy spend failed");
if(eObj.blockedEnergy!==10||!eObj.blockedJournal||!eObj.btnShowsCost||!eObj.btnDisabled)throw new Error("insufficient-energy block failed");
if(eObj.refilled!==100)throw new Error("weekly energy refill failed");
if(eObj.afterRelocate!==82||eObj.afterCancel!==100)throw new Error("menu cancel refund failed");
if(eObj.migrated!==75)throw new Error("old-save energy migration failed");
// destiny: 27 club forces final encore at 27
run(`S.alive=true;S.age=26;MLS().destiny="club27";ageUp();if(window._event)chooseEvent(0);`);
if(run("S.alive")!==false)throw new Error("27 club destiny failed");
console.log("destiny: 27 club enforced at",run("S.age"));
// old-save migration: strip mls/x/sys and reload fields
run(`S.alive=true;delete S.mls;MLS();`);
if(run("MLS().roster.length")<250)throw new Error("old save migration failed");

// v4.2 roster: 250+ artists, 32 genres, tier pyramid, unique names, top-up
const rcheck=run(`(()=>{const m=MLS();const active=m.roster.filter(a=>!a.retired);
  const genres=[...new Set(active.map(a=>a.genre))];
  const tiers={};active.forEach(a=>{const t=tierFor(a.fame,a.fans);tiers[t]=(tiers[t]||0)+1});
  const names=new Set(active.map(a=>a.name));
  const fresh=fullRoster();
  const freshGenres=[...new Set(fresh.map(a=>a.genre))];
  const freshTiers={};fresh.forEach(a=>{const t=tierFor(a.fame,a.fans);freshTiers[t]=(freshTiers[t]||0)+1});
  /* old-save top-up: shrink to the original 27, keep a bond, re-run MLS */
  const keep=m.roster[0];keep.bond=77;
  m.roster=m.roster.slice(0,27);MLS();
  const topped=m.roster.length,keptBond=m.roster[0].bond;
  window._rosterGenre="Amapiano";window._rosterQuery="";window._rosterFilter="All";
  rosterMenu("All");
  const genreFilterOk=rosterSorted().filter(a=>a.genre==="Amapiano").length;
  window._rosterGenre="All genres";window._rosterQuery="queen nebula";rosterMenu("All");
  window._rosterQuery="";window._rosterFilter="All";
  return JSON.stringify({active:active.length,genres:genres.length,tiers,unique:names.size,
    fresh:fresh.length,freshGenres:freshGenres.length,freshTiers,topped,keptBond,genreFilterOk})})()`);
console.log("roster:",rcheck);
const rObj=JSON.parse(rcheck);
if(rObj.fresh<250)throw new Error("fresh roster under 250");
if(rObj.freshGenres<30)throw new Error("roster genres under 30: "+rObj.freshGenres);
if(rObj.unique<rObj.active)throw new Error("duplicate roster names");
for(const t of["Bedroom","Rising","Buzzing","Established","Superstar","Iconic"])
  if(!rObj.freshTiers[t])throw new Error("empty roster tier "+t);
if(rObj.freshTiers.Iconic<2||rObj.freshTiers.Bedroom<50)throw new Error("tier pyramid wrong");
if(rObj.topped<250||rObj.keptBond!==77)throw new Error("roster top-up migration failed");
if(rObj.genreFilterOk<3)throw new Error("genre filter pool too small");
// v5 realism: rates, recoupment, tour P&L, relationships/drama
const realcheck=run(`(()=>{S.alive=true;S.age=28;S.town="Warri, Nigeria";S.fame=8;S.fans=20000;S.cash+=500000;S.label=null;
  const lowRate=blendedStreamRate();const low=streamingEconomics(1000000,{preview:true});
  S.fame=85;const highRate=blendedStreamRate();const high=streamingEconomics(1000000,{preview:true});
  signLabel(2);const recoupBefore=REAL().recoup;const signed=streamingEconomics(1000000);
  const gig=liveShow("gig");startTour(false);let legs=0;while(REAL().tour&&legs<20){tourWeekly();legs++}
  S.partner="Test Love";if(!partnerPerson())addPerson("Test Love","Partner");
  const relBefore=relationshipScore();ACTIONS.partnerTime.fn();const relAfter=relationshipScore();
  dramaEvent(true);const drama=REAL().drama;const htmlOk=economicsHTML().includes("per 1,000")&&relationshipsHTML().includes("Relationships")&&tourHTML().includes("Touring reality");
  return JSON.stringify({lowRate,highRate,lowGross:Math.round(low.gross),highGross:Math.round(high.gross),
   recoupBefore,recoupAfter:REAL().recoup,signedNet:Math.round(signed.net),gigNet:gig.net,legs,
   tourHistory:REAL().tourHistory.length,relBefore,relAfter,drama,htmlOk,payable:Math.round(REAL().payable)})})()`);
console.log("realism:",realcheck);const r5=JSON.parse(realcheck);
if(!(r5.lowRate<.002&&r5.highRate>r5.lowRate*1.8))throw new Error("audience-mix rates wrong");
if(r5.lowGross>=3500)throw new Error("Nigeria-heavy million streams should pay under global Spotify-only math");
if(r5.recoupBefore<=0||r5.recoupAfter>=r5.recoupBefore)throw new Error("recoupment not applied");
if(r5.legs<5||r5.tourHistory<1)throw new Error("tour legs/history failed");
if(r5.relAfter<=r5.relBefore)throw new Error("partner time did not improve relationship");
if(!r5.htmlOk||r5.drama<1)throw new Error("realism UI/drama missing");
console.log("SIM_TEST_OK");
