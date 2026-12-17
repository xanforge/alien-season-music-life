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
vm.runInContext(fs.readFileSync(__dirname+"/../js/mls-ui.js","utf8"),sandbox);
vm.runInContext(fs.readFileSync(__dirname+"/../js/realism.js","utf8"),sandbox);
vm.runInContext(fs.readFileSync(__dirname+"/../js/v6.js","utf8"),sandbox);
vm.runInContext(fs.readFileSync(__dirname+"/../js/monetize.js","utf8"),sandbox);
vm.runInContext(fs.readFileSync(__dirname+"/../js/soundtrack.js","utf8"),sandbox);
vm.runInContext(fs.readFileSync(__dirname+"/../js/v62.js","utf8"),sandbox);
vm.runInContext(fs.readFileSync(__dirname+"/../js/v63.js","utf8"),sandbox);
vm.runInContext(fs.readFileSync(__dirname+"/../js/v64.js","utf8"),sandbox);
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
  S.energy=3;MLS().energy=75;delete S.flags.energyMigrated;syncEnergy();const migrated=S.energy;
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

// v6 Seasons & Legacy: audio data, story, store honesty, label, festivals,
// legacy archive, async codes, mods v2, seasonal calendar, migration
const v6check=run(`(()=>{
 S.alive=true;S.age=30;S.fame=70;S.fans=Math.max(S.fans,900000);S.cash+=2000000;
 S.energy=100;MLS().energy=100;delete S.v6;V6();
 const migrated=!!S.v6&&S.v6.version===6;
 /* audio: every roster genre has a generated beat; no ctx in node = graceful */
 const genres=rosterGenres();
 const beatsOk=genres.every(g=>{const b=genreBeat(g);return b.bpm>=60&&b.bpm<=160&&b.kick.length===16&&b.bass.length===16});
 const beatGraceful=startBeat("Afrobeats")===false||nowPlaying().playing===true;stopBeat(true);
 setAudio({vol:40,muted:false});const volOk=audioPrefs().vol===40;
 /* story: unlock + branch choice + flag */
 V6().story={arc:0,chapter:0,flags:{},done:[],choices:[],arcsDone:0};
 S.age=17;S.fame=20;S.energy=100;
 const ch=currentChapter();const storyOk=!!ch&&ch.unlocked;
 chooseStory(0);const storyFlag=!!V6().story.flags.careful&&V6().story.chapter===1;
 /* store honesty: no checkout config = no entitlement granted */
 S.premium=false;delete prefs.entitlements;V6().store.entitlements={};
 buyItem("premiumPass");
 const honestStore=!hasEntitlement("premiumPass")&&V6().store.waitlist.includes("premiumPass");
 applyEntitlement("premiumPass","test-restore");
 const entitled=hasEntitlement("premiumPass")&&S.premium===true&&maxEnergy()===125;
 restorePurchases();const restored=V6().store.restored>=1;
 /* label depth: found via sign, develop, weekly income */
 S.age=30;S.fame=70;S.cash+=1000000;
 const scout=scoutPool()[0];
 const signed=signToLabel(scout.id);
 const rosterN=V6().label.roster.length;
 const cashBefore=S.cash;const labelIncome=labelWeekly();
 S.energy=100;MLS().energy=100;
 const developed=developArtist(scout.id);
 /* festivals: headline at high fame */
 S.energy=100;MLS().energy=100;
 const festBefore=V6().festivals.played;
 const played=playFestival("lagosWave");
 const festOk=played&&V6().festivals.played===festBefore+1&&V6().festivals.history.length>=1;
 /* legacy archive + hall of fame */
 const snap=archiveCareer(true);
 const archiveN=loadArchive().length,hof=hallOfFame();
 /* async codes: roundtrip + tamper rejection + challenge import */
 const code=careerCode();const decoded=decodeCode(code);
 let tamperRejected=false;
 try{decodeCode(code.slice(0,-2)+"zz")}catch(e){tamperRejected=true}
 const chCode=challengeCode("fans",2);
 const imported=importCode(chCode);
 const challengeOk=!!imported&&V6().multi.challenges.length>=1;
 /* pass-and-play resolves over weeks */
 startPassPlay("Rival Two");
 let guard=0;while(V6().multi.passPlay&&guard++<12)nextWeek(true);
 const passDone=!V6().multi.passPlay;
 /* mods v2: validation, clamp, sample install, reject nameless */
 const bad=validateMod({cashMult:99,evil:"x"});
 const clamped=validateMod({name:"Test Mod",cashMult:99,fanMult:0,theme:"gold",songWordsA:["Alpha"]});
 const installed=installMod(SAMPLE_MODS[0]);
 const modOk=installed.ok&&V6().mods.installed.length>=1&&X().modFanMult>1;
 removeMod(SAMPLE_MODS[0].name);
 /* seasonal: force current month event progress + claim */
 const ev=SEASON_EVENTS[currentMonth()];
 seasonBaseline(ev);S.fans+=ev.target+100000;
 if(ev.metric==="streams"){S.songs.unshift({title:"Season Test",type:"single",age:S.age,year:S.year,quality:80,streams:ev.target+100000,chart:0,earned:0,genre:S.genre,collab:""})}
 if(ev.metric==="songs"){for(let i=0;i<ev.target;i++)S.songs.unshift({title:"Season "+i,type:"single",age:S.age,year:S.year,quality:80,streams:1000,chart:0,earned:0,genre:S.genre,collab:""})}
 if(ev.metric==="festivals"){V6().festivals.played+=ev.target}
 if(ev.metric==="fame"){S.fame=clamp(S.fame+ev.target+1)}
 const claimed=claimSeason(ev.id);
 const seasonOk=claimed&&V6().seasons.done>=1&&V6().seasons.points>=10;
 const hubOk=v6HubHTML().includes("Beat Lab")&&v6HubHTML().includes("Async Arena");
 return JSON.stringify({migrated,genres:genres.length,beatsOk,beatGraceful,volOk,
  storyOk,storyFlag,honestStore,entitled,restored,signed,rosterN,labelIncome,developed,
  festOk,headlined:V6().festivals.headlined,snapStage:snap&&snap.stage,archiveN,
  hofN:hof.length,codeStage:decoded.stage,tamperRejected,challengeOk,passDone,
  badOk:bad.ok,clampCash:clamped.mod.cashMult,clampFan:clamped.mod.fanMult,modOk,
  seasonOk,hubOk,actions:Object.keys(ACTIONS).length,
  achievements:ACHIEVEMENTS.length,quests:QUESTS.length})})()`);
console.log("v6:",v6check);const v6=JSON.parse(v6check);
if(!v6.migrated)throw new Error("v6 migration failed");
if(v6.genres<32||!v6.beatsOk||!v6.volOk)throw new Error("audio beat data failed");
if(!v6.storyOk||!v6.storyFlag)throw new Error("story arc failed");
if(!v6.honestStore||!v6.entitled||!v6.restored)throw new Error("store honesty/entitlement failed");
if(!v6.signed||v6.rosterN<1||!v6.developed)throw new Error("label depth failed");
if(!v6.festOk)throw new Error("festival circuit failed");
if(!v6.snapStage||v6.archiveN<1||v6.hofN<3)throw new Error("legacy archive/HoF failed");
if(v6.codeStage!=="TESTER"&&!v6.codeStage)throw new Error("career code failed");
if(!v6.tamperRejected||!v6.challengeOk||!v6.passDone)throw new Error("async multiplayer failed");
if(v6.badOk||v6.clampCash!==2||v6.clampFan!==0.5||!v6.modOk)throw new Error("mod validation failed");
if(!v6.seasonOk||!v6.hubOk)throw new Error("seasonal/hub failed");
if(v6.achievements<54||v6.quests<31)throw new Error("v6 achievements/quests missing");
/* every action incl. v6 ones is energy-priced */
const unpriced6=run(`Object.keys(ACTIONS).filter(k=>!ENERGY_COSTS[k])`);
if(unpriced6.length)throw new Error("unpriced v6 actions: "+unpriced6.join(","));

console.log("SIM_TEST_OK");

// v6.1 monetization honesty: no config = no grants, landing renders, ads refuse
const moncheck=run(`(()=>{const before=JSON.stringify(prefs.entitlements||{});
  let adResult="pending";window.AlienAds.showRewarded(ok=>adResult=ok);
  const html=landingHTML();
  return JSON.stringify({landing:html.includes("waitlist")&&html.includes("Premium Pass")&&html.includes("Coming soon"),
    share:html.includes("Share game"),adRefused:adResult===false,
    noGrant:JSON.stringify(prefs.entitlements||{})===before,
    prices:html.includes("$4.99")&&html.includes("$9.99")})})()`);
console.log("monetize:",moncheck);const mon=JSON.parse(moncheck);
if(!mon.landing||!mon.share||!mon.adRefused||!mon.noGrant||!mon.prices)
  throw new Error("monetization honesty/landing failed");

// soundtrack + easter egg + /links landing page
let soundtrackAsserts=0;
const sAssert=(cond,msg)=>{soundtrackAsserts++;if(!cond)throw new Error("soundtrack: "+msg)};
const TRACK_LINKS=[
 "https://audiomack.com/blxkheartedxvn/song/alien",
 "https://audiomack.com/blxkheartedxvn/song/static-in-my-shadow",
 "https://www.bandlab.com/track/a218c54a-8dbe-44b8-adc6-c94e32e9f5f9",
 "https://www.bandlab.com/track/f7119d86-b0d6-480f-a232-05ad920b6a56"];
/* locked state: no Gold Record yet */
run(`S.alive=true;S.certifications=0;delete S.achievements.gold;delete S.flags.alienLyricUnlocked;checkProgress(true);`);
const lockedHTML=run("soundtrackHTML()");
sAssert(lockedHTML.includes("Soundtrack — Blxkhearted Xvn"),"heading missing");
TRACK_LINKS.forEach(u=>sAssert(lockedHTML.includes(u),"track link missing "+u));
sAssert((lockedHTML.match(/target='_blank' rel='noopener noreferrer'/g)||[]).length>=4,
  "external links must open safely in a new tab");
sAssert(lockedHTML.includes("Gold Record")&&lockedHTML.includes("Hidden transmission"),
  "locked easter-egg hint missing");
sAssert(!lockedHTML.includes("superstars beam"),"lyric leaked before unlock");
sAssert(run("alienLyricUnlocked()")===false,"unlock reported before Gold Record");
sAssert(run("settingsHTML4()").includes("Soundtrack — Blxkhearted Xvn"),
  "soundtrack card missing from Settings");
/* unlock: first certification earns Gold Record via existing checkProgress */
run(`S.certifications=1;checkProgress();save();`);
sAssert(run("S.achievements.gold!==undefined"),"Gold Record achievement not earned");
sAssert(run("S.flags.alienLyricUnlocked===S.age"),"unlock not persisted in save state");
const savedFlags=JSON.parse(store["alien-season-save-v1"]).flags;
sAssert(savedFlags.alienLyricUnlocked!==undefined,"unlock missing from saved JSON");
const unlockedHTML=run("soundtrackHTML()");
sAssert(unlockedHTML.includes("Superstars don&#39;t sparkle, superstars beam."),
  "lyric teaser missing after unlock");
sAssert(unlockedHTML.includes(TRACK_LINKS[0]),"listen link missing after unlock");
/* old-save migration: achievement present, flag absent -> re-persists silently */
run(`delete S.flags.alienLyricUnlocked;checkProgress(true);`);
sAssert(run("S.flags.alienLyricUnlocked===S.age"),"old-save unlock migration failed");
/* static /links page + wiring */
const linksPage=fs.readFileSync(__dirname+"/../links.html","utf8");
[...TRACK_LINKS,
 "https://vm.tiktok.com/ZN84kJaW3/","https://vm.tiktok.com/ZN8C3vgTo/",
 "https://alien-season.vercel.app/","https://sev-radar.vercel.app/download",
 "https://www.instagram.com/blxkhearted_xvn/","https://www.threads.com/@blxkhearted_xvn",
 "https://x.com/BlxkheartedXvn","https://www.tiktok.com/@blxkhearted.xvn"]
 .forEach(u=>sAssert(linksPage.includes(u),"/links missing "+u));
sAssert(linksPage.includes('property="og:title"')&&
  linksPage.includes("https://alien-season.vercel.app/links"),"/links OG/canonical missing");
sAssert(!linksPage.includes("#BX"),"/links must not carry the BX hashtag");
sAssert((linksPage.match(/target="_blank" rel="noopener noreferrer"/g)||[]).length>=11,
  "/links external links must open safely");
sAssert(fs.readFileSync(__dirname+"/../index.html","utf8").includes("js/soundtrack.js"),
  "index.html does not load soundtrack.js");
const sw=fs.readFileSync(__dirname+"/../sw.js","utf8");
sAssert(sw.includes("js/soundtrack.js")&&sw.includes("links.html"),
  "service worker cache missing new assets");
console.log("soundtrack:",JSON.stringify({asserts:soundtrackAsserts,unlocked:true}));
console.log("SOUNDTRACK_TEST_OK");

// v6.2.0 first-week goals, dev-to-artist actions, share card, migration
let v62Asserts=0;
const vAssert=(cond,msg)=>{v62Asserts++;if(!cond)throw new Error("v6.2: "+msg)};
vAssert(run("Object.keys(ACTIONS).length")>=97,"new actions missing");
vAssert(run("['daily16','openVerse','shadowEra'].every(k=>ACTIONS[k]&&ENERGY_COSTS[k])"),
  "new actions must be energy-priced like the rest");
vAssert(run("energyCost('daily16')")===7&&run("energyCost('openVerse')")===12&&
  run("energyCost('shadowEra')")===9,"new action energy prices wrong");
/* fresh life: checklist visible early, first-action guidance, dismiss persists */
run(`S=newLife({name:"Test",stage:"BX TESTER",town:"Warri, Nigeria",genre:"Hip-Hop",trait:"pen",difficulty:"normal"});
 S.age=18;S.cash=5000;S.energy=100;MLS().energy=100;MLS().weekIndex=0;MLS().week=1;save();`);
vAssert(run("firstWeekGoals().length")===4,"first-week goals must be 4");
vAssert(run("firstWeekGoals().every(g=>g.prog<g.goal)"),"fresh goals should start incomplete");
vAssert(run("firstActionHint()").includes("Daily 16 Bars"),"first-action guidance missing");
const fwHTML=run("firstWeekHTML()");
vAssert(fwHTML.includes("Your first week")&&fwHTML.includes("Record your first demo")&&
  fwHTML.includes("0 / 4 done")&&fwHTML.includes("dismissFirstWeek()"),
  "first-week checklist HTML incomplete");
run("dismissFirstWeek()");
vAssert(run("V62().goals.dismissed")===true&&run("firstWeekHTML()")==="",
  "dismissed checklist must hide");
vAssert(JSON.parse(store["alien-season-save-v1"]).v62.goals.dismissed===true,
  "dismissal must persist in save JSON");
run("V62().goals.dismissed=false;save();");
/* Daily 16 Bars streak: same-week repeat does not double-count, gap resets */
run("S.energy=100;doAction('daily16')");
vAssert(run("V62().bars.streak")===1&&run("V62().bars.total")===1,"16 bars streak start failed");
vAssert(run("S.energy")===93,"daily16 must cost 7 energy");
vAssert(run("firstWeekGoals()[0].prog")===1,"demo goal must complete after 16 bars");
run("doAction('daily16')");
vAssert(run("V62().bars.streak")===1&&run("V62().bars.total")===1,
  "same-week 16 bars must not double-count streak");
run("MLS().weekIndex++;S.energy=100;doAction('daily16')");
vAssert(run("V62().bars.streak")===2&&run("V62().bars.best")===2,"consecutive-week streak failed");
run("MLS().weekIndex+=3;S.energy=100;doAction('daily16')");
vAssert(run("V62().bars.streak")===1&&run("V62().bars.best")===2,"missed weeks must reset streak");
/* release + fans + finish week completes the checklist */
run("S.energy=100;MLS().energy=100;release('single',{title:'First Week Test'});S.fans=Math.max(S.fans,150);syncFirstWeekGoals(true);");
vAssert(run("!!V62().goals.done.demo&&!!V62().goals.done.release&&!!V62().goals.done.fans"),
  "demo/release/fans goals must sync");
run("nextWeek(true);syncFirstWeekGoals(true);");
vAssert(run("!!V62().goals.done.week&&V62().goals.celebrated"),
  "finishing a week must complete the checklist");
/* Open Verse: works, cooldown refunds energy, works again after 4 weeks */
run("S.energy=100;doAction('openVerse')");
vAssert(run("V62().openVerse.done")===1&&run("V62().openVerse.lastPartner.length")>0,
  "open verse collab failed");
const eBefore=run("S.energy");
run("doAction('openVerse')");
vAssert(run("V62().openVerse.done")===1&&run("S.energy")===eBefore,
  "open verse cooldown must refund energy and not recount");
run("MLS().weekIndex+=4;S.energy=100;doAction('openVerse');checkProgress(true);");
vAssert(run("V62().openVerse.done")===2,"open verse must reopen after cooldown");
vAssert(run("S.achievements.openVerse1!==undefined"),"open verse achievement missing");
/* Static In My Shadow era: one-time story beat with a stored choice */
run("S.energy=100;doAction('shadowEra')");
vAssert(run("V62().shadow.seen")===false,"era beat must wait for the player's choice");
run("chooseShadowEra('embrace');checkProgress(true);");
vAssert(run("V62().shadow.seen&&V62().shadow.choice==='embrace'"),"shadow era choice not stored");
vAssert(run("S.achievements.shadowEra!==undefined"),"shadow era achievement missing");
run("S.energy=100;doAction('shadowEra')");
vAssert(run("V62().shadow.choice")==="embrace","shadow era must stay a one-time beat");
/* Week in Review share card text + HTML + share/copy fallbacks */
run(`MLS().lastReview={week:7,year:S.year,month:"February",streams:12345,newFans:321,
 totalFans:S.fans,buzz:64,topTitle:"First Week Test"};window._review=MLS().lastReview;
 V62().bars.streak=3;`);
const shareText=run("weekShareText()");
vAssert(shareText.includes("BX TESTER")&&shareText.includes("Week 7")&&
  shareText.includes("12.3K streams")&&shareText.includes("+321 new fans"),
  "share text stats missing: "+shareText);
vAssert(shareText.includes("https://blxkheartedxvn.itch.io/alien-season")&&
  shareText.includes("https://alien-season.vercel.app/links"),
  "share text must carry itch + /links URLs");
vAssert(shareText.includes("Top record: First Week Test")&&
  shareText.includes("16 Bars streak: 3 weeks"),"share text top/streak missing");
const cardHTML=run("weekShareCardHTML()");
vAssert(cardHTML.includes("BX")&&cardHTML.includes("shareWeekCard()")&&
  cardHTML.includes("copyWeekCard()")&&cardHTML.includes("alien-season.vercel.app/links"),
  "share card HTML incomplete");
run(`window._shared=null;navigator.share=d=>{window._shared=d;return Promise.resolve()};shareWeekCard();`);
vAssert(run("window._shared&&window._shared.text.includes('Week in Review')&&window._shared.url==='https://alien-season.vercel.app/links'"),
  "Web Share API path failed");
run(`delete navigator.share;window._copied=null;
 navigator.clipboard={writeText:t=>{window._copied=t;return Promise.resolve()}};copyWeekCard();`);
vAssert(run("window._copied&&window._copied.includes('blxkheartedxvn.itch.io/alien-season')"),
  "copy-text fallback failed");
/* old-save migration: no v62 block at all, young vs veteran */
run(`window._oldYoung=JSON.parse(JSON.stringify(S));delete window._oldYoung.v62;
 window._oldYoung.mls.weekIndex=0;ensureFields(window._oldYoung);`);
vAssert(run("!!window._oldYoung.v62&&window._oldYoung.v62.goals.dismissed===false&&window._oldYoung.v62.bars.streak===0"),
  "young old-save migration failed");
run(`window._oldVet=JSON.parse(JSON.stringify(S));delete window._oldVet.v62;
 window._oldVet.mls.weekIndex=30;ensureFields(window._oldVet);`);
vAssert(run("!!window._oldVet.v62&&window._oldVet.v62.goals.dismissed===true"),
  "veteran old-save must migrate without checklist nag");
run(`window._partial=JSON.parse(JSON.stringify(S));window._partial.v62={bars:{streak:5}};
 ensureFields(window._partial);`);
vAssert(run("window._partial.v62.bars.streak===5&&!!window._partial.v62.goals&&!!window._partial.v62.shadow"),
  "partial v62 save must backfill defaults");
/* version + wiring */
const indexHTML=fs.readFileSync(__dirname+"/../index.html","utf8");
vAssert(indexHTML.includes("v6.4.0")&&indexHTML.includes("js/v62.js")&&indexHTML.includes("js/v63.js"),
  "index.html version/script wiring missing");
vAssert(fs.readFileSync(__dirname+"/../js/config.js","utf8").includes('version: "6.4.0"'),
  "config version not bumped");
const sw62=fs.readFileSync(__dirname+"/../sw.js","utf8");
vAssert(sw62.includes("alien-season-v17")&&sw62.includes("js/v62.js")&&sw62.includes("js/v63.js")&&
  sw62.includes("links.html")&&sw62.includes("js/soundtrack.js"),
  "service worker v14/assets missing");
vAssert(fs.readFileSync(__dirname+"/../CHANGELOG.md","utf8").includes("v6.2.1"),
  "CHANGELOG entry missing");
vAssert(run("soundtrackHTML()").includes("Static In My Shadow"),
  "soundtrack must stay intact");
console.log("v62:",JSON.stringify({asserts:v62Asserts,
 actions:run("Object.keys(ACTIONS).length"),
 achievements:run("ACHIEVEMENTS.length"),quests:run("QUESTS.length")}));
console.log("V62_TEST_OK");

// v6.2.1 balance/truth patch: seeded casual sim regression + truth asserts.
// Casual player definition (documented bands below): age-18 medium/Prodigy
// start in Warri, takes a day job once, then every week does Daily 16 Bars
// + Post content + Write songs, attempts a single every week (the 4-week
// cooldown and $600 price gate it), gigs monthly, and finishes the week.
// No label, no promo spend, no tour/merch/brand optimisation.
// Sane bands: year 1 = bedroom-to-buzzing (1K-40K fans, cash under
// $100K); year 5 = established-at-best for casual play (10K-750K fans,
// well under the 2M Iconic gate, cash under $1.5M). The pre-patch
// audit sim hit 3.38B fans / $13.7M by year 2 — these bands fail loudly
// if exponential compounding ever returns, while the lower bounds fail
// if progression is tuned into a wall.
let v621Asserts=0;
const bAssert=(cond,msg)=>{v621Asserts++;if(!cond)throw new Error("v6.2.1: "+msg)};
const balance=JSON.parse(run(`(()=>{
  window._origRandom=Math.random;
  let seed=123456789;
  Math.random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
  try{
    createState.origin="prodigy";createState.difficulty="medium";
    S=newLife({name:"Casual",stage:"CASUAL BX",town:"Warri, Nigeria",genre:"Hip-Hop",trait:"pen",difficulty:"normal"});
    S.age=18;Object.keys(S.skills).forEach(k=>S.skills[k]=clamp(S.skills[k]+13));
    MLS().week=1;MLS().weekIndex=0;applyOrigin();applyDifficulty();
    S.energy=100;MLS().energy=100;
    doAction("jobHunt");
    let y1=null;
    for(let w=0;w<260;w++){
      doAction("daily16");doAction("social");doAction("write");
      release("single",{title:"Casual "+w});
      if(w%4===3)doAction("gig");
      nextWeek(true);
      if(window._event)chooseEvent(0);
      if(w===51)y1={fans:S.fans,cash:Math.round(S.cash),debt:Math.round(S.debt),
        fame:Math.round(S.fame),singles:S.songs.length,streams:totalStreams()};
    }
    const tailOk=[...S.songs,...S.albums].every(r=>
      typeof r.initStreams==="number"&&(r.tailStreams||0)<=Math.round(r.initStreams*.75)+1);
    return JSON.stringify({y1,y5:{fans:S.fans,cash:Math.round(S.cash),
      debt:Math.round(S.debt),fame:Math.round(S.fame),singles:S.songs.length,
      streams:totalStreams(),age:S.age,alive:S.alive},tailOk});
  }finally{Math.random=window._origRandom}
})()`));
console.log("balance:",JSON.stringify(balance));
bAssert(balance.y1.fans>=1000&&balance.y1.fans<=40000,
  "year-1 fans out of sane band: "+balance.y1.fans);
bAssert(balance.y1.cash>=0&&balance.y1.cash<=100000,
  "year-1 cash out of sane band: "+balance.y1.cash);
bAssert(balance.y5.fans>=10000&&balance.y5.fans<=750000,
  "year-5 fans out of sane band: "+balance.y5.fans);
bAssert(balance.y5.cash>=0&&balance.y5.cash<=1500000,
  "year-5 cash out of sane band: "+balance.y5.cash);
bAssert(balance.y5.alive&&balance.y5.singles>=20&&balance.y5.singles<=66,
  "casual singles over 5 years must respect the 4-week cooldown: "+balance.y5.singles);
bAssert(balance.tailOk,"catalogue tail exceeded 75% of debut spike");
/* single cooldown: blocked inside 4 weeks, allowed after, priced label */
const cdCheck=JSON.parse(run(`(()=>{
  createState.origin="prodigy";createState.difficulty="medium";
  S=newLife({name:"CD",stage:"CD BX",town:"Warri, Nigeria",genre:"Alt",trait:"pen",difficulty:"normal"});
  S.age=18;S.cash=5000;S.energy=100;MLS().weekIndex=10;MLS().energy=100;
  const labelBefore=singlePriceLabel();
  release("single",{title:"Cooldown One"});
  const afterFirst=S.songs.length,left=singleCooldownLeft(),labelCd=singlePriceLabel();
  S.energy=100;release("single",{title:"Cooldown Two"});
  const blocked=S.songs.length;
  MLS().weekIndex+=4;S.energy=100;release("single",{title:"Cooldown Three"});
  return JSON.stringify({labelBefore,afterFirst,left,labelCd,blocked,
    afterWait:S.songs.length,baseCostNow:singleBaseCost()});
})()`));
bAssert(cdCheck.afterFirst===1&&cdCheck.left===4&&cdCheck.blocked===1&&cdCheck.afterWait===2,
  "single cooldown failed: "+JSON.stringify(cdCheck));
bAssert(cdCheck.labelBefore.includes("Free")&&cdCheck.labelCd.includes("Cooldown 4 weeks"),
  "single price/cooldown label not visible: "+JSON.stringify(cdCheck));
bAssert(cdCheck.baseCostNow===600,"singles after the first must cost $600");
/* first single free on every origin x difficulty (starting-cash matrix) */
const startMatrix=JSON.parse(run(`(()=>{
  const out=[];
  for(const origin of ORIGINS)for(const diff of["easy","medium","hard","extreme"]){
    createState.origin=origin.id;createState.difficulty=diff;
    S=newLife({name:"Start",stage:"START BX",town:"Warri, Nigeria",genre:"Afrobeats",
      trait:"voice",difficulty:DIFF_MAP[diff]});
    S.age=18;MLS().weekIndex=0;applyOrigin();applyDifficulty();
    const cashBefore=S.cash,base=singleBaseCost();
    S.energy=100;MLS().energy=100;
    release("single",{title:"First "+origin.id+" "+diff});
    out.push({origin:origin.id,diff,cashBefore,base,songs:S.songs.length});
  }
  return JSON.stringify(out);
})()`));
bAssert(startMatrix.length===24&&startMatrix.every(r=>r.base===0&&r.songs===1),
  "first single must be quest-funded/free on all origins/difficulties: "+
  JSON.stringify(startMatrix.filter(r=>r.base!==0||r.songs!==1)));
/* truth copy: label royalty, premium, season pass, Alt, prefs guard */
const gameSrc=fs.readFileSync(__dirname+"/../js/game.js","utf8");
bAssert(gameSrc.includes('You get "+l.royalty+"% artist royalty')&&
  !gameSrc.includes("Label takes"),"label offers royalty copy contradicts signing");
const allJs=["game.js","mls.js","mls-ui.js","realism.js","expansion.js","v6.js","monetize.js","config.js"]
  .map(f=>fs.readFileSync(__dirname+"/../js/"+f,"utf8")).join("\n");
bAssert(!allJs.includes("exclusive traits"),"premium copy still promises exclusive traits");
bAssert(allJs.includes("125⚡ max energy (100 free)"),"premium copy must state the real 125 energy benefit");
bAssert(!allJs.includes('"$"+fmtN(2000*(i+1))'),"season-pass tiers still promise unclaimable dollars");
bAssert(run("GENRES.includes('Alt')"),"Alt missing from GENRES");
bAssert(gameSrc.includes("try{const _p=JSON.parse(localStorage.getItem(PREF_KEY)"),
  "prefs JSON.parse must be guarded");
/* energy migration exploit: one-time only, no refill farming */
const energyGate=JSON.parse(run(`(()=>{
  S=newLife({name:"E",stage:"E BX",town:"Warri, Nigeria",genre:"Pop",trait:"voice",difficulty:"normal"});
  S.energy=3;MLS().energy=75;delete S.flags.energyMigrated;syncEnergy();
  const migrated=S.energy;
  S.energy=3;MLS().energy=75;syncEnergy();
  const second=S.energy;
  const old={...JSON.parse(JSON.stringify(S)),energy:2,flags:{}};
  ensureFields(old);const oldOnce=old.energy;
  old.energy=2;ensureFields(old);const oldTwice=old.energy;
  return JSON.stringify({migrated,second,oldOnce,oldTwice});
})()`));
bAssert(energyGate.migrated===75&&energyGate.second===3,
  "syncEnergy migration must be one-time: "+JSON.stringify(energyGate));
bAssert(energyGate.oldOnce===50&&energyGate.oldTwice===2,
  "ensureFields energy rescale must be one-time: "+JSON.stringify(energyGate));
console.log("v621:",JSON.stringify({asserts:v621Asserts,
  y1Fans:balance.y1.fans,y5Fans:balance.y5.fans,y5Cash:balance.y5.cash}));
console.log("V621_TEST_OK");

// v6.3.0 MOD PACKS: every category playable, stacking, custom creators,
// share codes, cosmetics, story arcs, gameplay modes, migration, balance.
let v63Asserts=0;
const pAssert=(cond,msg)=>{v63Asserts++;if(!cond)throw new Error("v6.3: "+msg)};
const packCounts=JSON.parse(run(`JSON.stringify(Object.fromEntries(
 PACK_CATS63.map(([c])=>[c,PACKS63.filter(p=>p.cat===c).length])))`));
pAssert(packCounts.era===4&&packCounts.city===5&&packCounts.genre===5&&
 packCounts.story===5&&packCounts.gameplay===4,"pack counts wrong: "+JSON.stringify(packCounts));
pAssert(run("PACKS63.every(p=>p.events.length>=2&&p.events.every(e=>e.choices.length===2)&&p.flavour.length>10)"),
 "every pack needs 2+ choice events + flavour");
pAssert(run("PACKS63.every(p=>p.stream>=.8&&p.stream<=1.25&&p.fan>=.8&&p.fan<=1.25&&p.cost>=.8&&p.cost<=1.3)"),
 "pack multipliers out of safe range");
pAssert(run("['modPacks63','packEvent63','managerMove63','labelBoss63'].every(k=>ACTIONS[k]&&ENERGY_COSTS[k])"),
 "v6.3 actions must be energy-priced");
/* fresh life + migration */
run(`S=newLife({name:"Pack",stage:"PACK BX",town:"Warri, Nigeria",genre:"Hip-Hop",trait:"pen",difficulty:"normal"});
 S.age=18;S.cash=50000;S.energy=100;MLS().energy=100;MLS().weekIndex=0;MLS().week=1;save();`);
pAssert(run("!!S.v63&&activePacks63().length===0&&packMults63().stream===1&&packMults63().fan===1&&packMults63().cost===1"),
 "no packs = identity multipliers (v6.2.1 balance untouched)");
run(`window._old63=JSON.parse(JSON.stringify(S));delete window._old63.v63;ensureFields(window._old63);`);
pAssert(run("!!window._old63.v63&&window._old63.v63.cosmetics.skin==='season'&&Object.keys(window._old63.v63.enabled.era).length===0"),
 "old-save v63 migration failed");
run(`window._part63=JSON.parse(JSON.stringify(S));
 window._part63.v63={enabled:{era:"boom90",city:"nope",gameplay:{hardmode:true,bogus:true}},
  cosmetics:{skin:"bx",cover:"bogus"}};ensureFields(window._part63);`);
pAssert(run("window._part63.v63.enabled.era.boom90===true&&Object.keys(window._part63.v63.enabled.city).length===0&&"+
 "window._part63.v63.enabled.gameplay.hardmode===true&&!window._part63.v63.enabled.gameplay.bogus&&"+
 "window._part63.v63.cosmetics.skin==='bx'&&window._part63.v63.cosmetics.cover==='classic'"),
 "partial/corrupt v63 save must sanitise");
/* era: fresh start-year + trend lock, category conflict replaces */
run("enablePack63('boom90')");
pAssert(run("S.year===1994&&S.trend==='Hip-Hop'&&packOn63('boom90')"),"era start-year/trend failed");
run("enablePack63('blogera')");
pAssert(run("packOn63('boom90')&&packOn63('blogera')&&S.year===2008"),
 "era packs must stack (multi-select), last click wins year/trend");
run("MLS().weekIndex=10;enablePack63('afrofusion')");
pAssert(run("S.year===2008&&S.trend==='Afrobeats'"),
 "mid-career era must lock trend without desyncing year");
/* city + genre: real hometown / sound changes, conflict replaces */
run("enablePack63('lagos')");
pAssert(run("S.town==='Lagos, Nigeria'&&packOn63('lagos')"),"city pack hometown failed");
run("enablePack63('warri')");
pAssert(run("packOn63('warri')&&packOn63('lagos')"),"city packs must stack (multi-select)");
run("togglePack63('warri')");
pAssert(run("!packOn63('warri')&&packOn63('lagos')"),"individual toggle click must switch one pack off only");
run("togglePack63('warri')");
run("enablePack63('drill')");
pAssert(run("S.genre==='Drill'&&GENRES.includes('Drill')&&genreBeat('Drill').family==='trap'"),
 "genre pack must set genre + beat");
run("enablePack63('alte')");
pAssert(run("S.genre==='Alté'&&packOn63('drill')&&packOn63('alte')"),"genre packs must stack, last click wins genre");
/* stacked economics: clamps + gainFans/pay/stream-rate hooks */
run("['boom90','blogera','warri','drill'].forEach(id=>disablePack63(id));enablePack63('viraldance')");
const mults=JSON.parse(run("JSON.stringify(packMults63())"));
pAssert(mults.fan===1.6&&mults.stream>1.4&&mults.stream<=1.6&&mults.cost>1&&mults.cost<=1.8,
 "stacked multipliers must clamp: "+JSON.stringify(mults));
const econ=JSON.parse(run(`(()=>{S.fans=0;S.followers=0;gainFans(1000);
 const fansAfter=S.fans;S.cash=10000;pay(1000);const cashAfter=S.cash;
 const rateStack=blendedStreamRate();
 ['afrofusion','lagos','alte','viraldance'].forEach(id=>disablePack63(id));
 const rateBase=blendedStreamRate();
 return JSON.stringify({fansAfter,cashAfter,rateRatio:rateStack/rateBase,
  baseMults:packMults63()})})()`));
pAssert(econ.fansAfter===1600,"fan multiplier hook failed: "+econ.fansAfter);
pAssert(econ.cashAfter<9000&&econ.cashAfter>8800,"cost multiplier hook failed: "+econ.cashAfter);
pAssert(econ.rateRatio>1.4,"stream-rate hook failed: "+econ.rateRatio);
pAssert(econ.baseMults.stream===1&&econ.baseMults.fan===1,"disable must restore identity mults");
/* pack event choice applies effects */
run("enablePack63('lagos');V63().pending=null;queuePackEvent63('lagos')");
pAssert(run("!!V63().pending&&V63().pending.packId==='lagos'"),"pack event queue failed");
const evBefore=run("S.fans+S.cash");
run("choosePackEvent63(0)");
pAssert(run("V63().pending===null&&V63().eventsDone>=1"),"pack event resolution failed");
/* story arc: 4 stages, timing gate, completion bonus + soundtrack unlock */
run(`S.cash=20000;enablePack63('prison')`);
pAssert(run("V63().pending&&V63().pending.story&&V63().pending.stage===0"),"story stage 1 not queued");
for(let stage=0;stage<4;stage++){
 run("choosePackEvent63(0)");
 if(stage<3){
  pAssert(run(`V63().arcs.prison.stage===${stage+1}&&!V63().arcs.prison.done`),
   "story stage progression failed at "+stage);
  run("MLS().weekIndex+=2;v63Weekly({})");
  pAssert(run(`!!V63().pending&&V63().pending.stage===${stage+1}`),
   "next story stage must unlock after 2 weeks");
 }
}
pAssert(run("V63().arcs.prison.done===true&&V63().arcs.prison.choices.length===4"),
 "story arc completion failed");
run("syncSoundtrack63(true)");
pAssert(run("!!V63().soundtrackUnlocked.storydone"),"story soundtrack unlock failed");
/* gameplay: hard weekly burn/churn, manager, label boss, speedrun */
run(`['lagos','prison'].forEach(id=>disablePack63(id));
 S.fans=100000;S.cash=50000;enablePack63('hardmode')`);
const hardNet=run("v63Weekly({})");
pAssert(hardNet<0&&run("S.fans")<100000,"hard mode weekly burn/churn failed: "+hardNet);
run("disablePack63('hardmode');enablePack63('manager')");
pAssert(run("!!V63().manager.client&&V63().manager.client.name.length>0"),"manager client missing");
const mgrCash=run("S.cash");
run("managerMove63('gig')");
pAssert(run("S.cash")>mgrCash&&run("V63().manager.earned")>0,"manager commission failed");
const clientFans=run("V63().manager.client.fans");
run("managerMove63('develop')");
pAssert(run("V63().manager.client.fans")>clientFans,"manager develop failed");
run("S.cash=500000;enablePack63('labelboss');labelBossSign63()");
pAssert(run("V63().labelBoss.roster.length===1&&V63().labelBoss.signings===1"),"label boss signing failed");
run("V63().labelBoss.roster[0].fans=500000;V63().labelBoss.roster[0].fame=50;labelBossDevelop63()");
const lbNet=run("v63Weekly({})");
pAssert(run("V63().labelBoss.earned")>0,"label boss weekly income failed");
run("labelBossDrop63()");
pAssert(run("V63().labelBoss.roster.length===0"),"label boss drop failed");
/* speedrun win + lose + share */
run("enablePack63('speedrun')");
pAssert(run("V63().speedrun.active&&speedrunWeeksLeft63()===52"),"speedrun start/timer failed");
run("S.fans+=60000;MLS().weekIndex+=52;nextWeek(true)");
pAssert(run("V63().speedrun.done&&V63().speedrun.won&&V63().speedrun.wins>=1"),
 "speedrun week-52 win evaluation failed");
pAssert(run("speedrunShareText63()").includes("WON"),"speedrun share text failed");
run("startSpeedrun63();MLS().weekIndex+=52;evaluateSpeedrun63()");
pAssert(run("V63().speedrun.done&&!V63().speedrun.won"),"speedrun lose evaluation failed");
/* custom genre: clamp, apply, share/import, tamper rejection */
const cg=JSON.parse(run(`JSON.stringify(applyCustomGenre63({name:"Delta Wave",
 stream:99,fan:0,cost:99,beat:"amapiano",flavour:"River drums, city dreams.",
 lines:["Delta wave forever"]}))`));
pAssert(cg.stream===1.4&&cg.fan===0.7&&cg.cost===1.3,"custom genre clamps failed: "+JSON.stringify(cg));
pAssert(run("S.genre==='Delta Wave'&&S.trend==='Delta Wave'&&V63().enabled.genre.custom===true"),
 "custom genre must occupy genre slot + trend");
const genreCode=run("customGenreCode63()");
pAssert(/^AS63G\./.test(genreCode),"genre share code format failed");
run("applyCustomGenre63({name:'Other Sound',stream:1,fan:1,cost:1})");
const importedGenre=JSON.parse(run(`JSON.stringify(importShare63(${JSON.stringify(genreCode)}))`));
pAssert(importedGenre.name==="Delta Wave"&&run("S.genre")==="Delta Wave","genre code import failed");
const tampered=genreCode.slice(0,-2)+"zz";
pAssert(run(`importShare63(${JSON.stringify(tampered)})`)===null,"tampered code must be rejected");
const evilCode=run("shareCode63('G',{name:'Evil Wave',stream:999,fan:999,cost:0.01})");
const evil=JSON.parse(run(`JSON.stringify(importShare63(${JSON.stringify(evilCode)}))`));
pAssert(evil.stream===1.4&&evil.fan===1.4&&evil.cost===0.8,"imported genre must re-clamp");
/* custom artist + event, codes, clamped effects */
const ca=JSON.parse(run(`JSON.stringify(createCustomArtist63(
 {name:"Test Wave",genre:"Alté",fame:999,fans:99999999,face:"🦋"}))`));
pAssert(ca.fame===80&&ca.fans===500000,"custom artist clamps failed");
pAssert(run("MLS().roster.some(a=>a.name==='Test Wave'&&a.custom)"),"custom artist not in roster");
const artistCode=run("shareCode63('A',{name:'Imported Star',genre:'Drill',fame:30,fans:50000})");
run(`importShare63(${JSON.stringify(artistCode)})`);
pAssert(run("MLS().roster.some(a=>a.name==='Imported Star')"),"artist code import failed");
const ce=JSON.parse(run(`JSON.stringify(createCustomEvent63({title:"Generator Symphony",
 desc:"The whole street hums.",a:"Record it",b:"Sleep",cash:999999,fans:999999,fame:99}))`));
pAssert(ce.cash===10000&&ce.fans===10000&&ce.fame===5,"custom event clamps failed");
run("S.cash=1000;S.fans=0;triggerCustomEvent63(0);choosePackEvent63(0)");
pAssert(run("S.cash")>=10000,"custom event choice must apply clamped cash");
const eventCode=run("shareCode63('E',{title:'Imported Moment',desc:'x',a:'Yes',b:'No',cash:500,fans:500})");
run(`importShare63(${JSON.stringify(eventCode)})`);
pAssert(run("V63().customEvents.some(e=>e.title==='Imported Moment')"),"event code import failed");
/* cosmetics persistence + soundtrack unlocks + UI HTML */
run(`setCosmetic63('cover','bxblack');setCosmetic63('outfit','hood');
 setCosmetic63('studio','bxbooth');setCosmetic63('skin','bx');save();`);
const saved63=JSON.parse(store["alien-season-save-v1"]).v63;
pAssert(saved63.cosmetics.cover==="bxblack"&&saved63.cosmetics.outfit==="hood"&&
 saved63.cosmetics.studio==="bxbooth"&&saved63.cosmetics.skin==="bx",
 "cosmetic selections must persist in save JSON");
pAssert(run("setCosmetic63('skin','bogus')")===false&&run("V63().cosmetics.skin")==="bx",
 "invalid cosmetic must be rejected");
run("S.certifications=1;syncSoundtrack63(true)");
pAssert(run("!!V63().soundtrackUnlocked.alien"),"Alien soundtrack unlock failed");
const cosHTML=run("cosmeticsHTML63()");
pAssert(cosHTML.includes("BX Blackout")&&cosHTML.includes("Soundtrack unlocks")&&
 cosHTML.includes("audiomack.com/blxkheartedxvn/song/alien"),"cosmetics/soundtrack HTML incomplete");
pAssert(run("customHTML63()").includes("Custom genre pack creator")&&
 run("modsCardHTML63()").includes("Mod Packs"),"mods UI HTML incomplete");
/* stacked-packs casual sim: best legal stack must stay in sane bands */
const stackSim=JSON.parse(run(`(()=>{
  window._origRandom=Math.random;
  let seed=987654321;
  Math.random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
  try{
    createState.origin="prodigy";createState.difficulty="medium";
    S=newLife({name:"Stack",stage:"STACK BX",town:"Warri, Nigeria",genre:"Hip-Hop",trait:"pen",difficulty:"normal"});
    S.age=18;Object.keys(S.skills).forEach(k=>S.skills[k]=clamp(S.skills[k]+13));
    MLS().week=1;MLS().weekIndex=0;applyOrigin();applyDifficulty();
    S.energy=100;MLS().energy=100;
    ["afrofusion","lagos","alte","viraldance","manager","labelboss"].forEach(id=>enablePack63(id));
    const mults=packMults63();
    doAction("jobHunt");
    for(let w=0;w<52;w++){
      doAction("daily16");doAction("social");doAction("write");
      release("single",{title:"Stack "+w});
      if(w%4===3)doAction("gig");
      nextWeek(true);
      if(window._event)chooseEvent(0);
    }
    return JSON.stringify({fans:S.fans,cash:Math.round(S.cash),debt:Math.round(S.debt),
     fame:Math.round(S.fame),singles:S.songs.length,mults,alive:S.alive});
  }finally{Math.random=window._origRandom}
})()`));
console.log("stacked-packs sim:",JSON.stringify(stackSim));
pAssert(stackSim.alive&&stackSim.fans>=1000&&stackSim.fans<=60000,
 "stacked year-1 fans out of sane band: "+stackSim.fans);
pAssert(stackSim.cash>=0&&stackSim.cash<=150000,
 "stacked year-1 cash out of sane band: "+stackSim.cash);
pAssert(stackSim.singles>=8&&stackSim.singles<=14,"stacked singles/cooldown wrong: "+stackSim.singles);
/* version wiring */
const index63=fs.readFileSync(__dirname+"/../index.html","utf8");
pAssert(index63.includes("v6.4.0")&&index63.includes("js/v63.js"),"index v6.3 wiring missing");
pAssert(fs.readFileSync(__dirname+"/../js/config.js","utf8").includes('version: "6.4.0"'),
 "config version not 6.4.0");
const sw63=fs.readFileSync(__dirname+"/../sw.js","utf8");
pAssert(sw63.includes("alien-season-v17")&&sw63.includes("js/v63.js"),"SW v17/v63 asset missing");
pAssert(fs.readFileSync(__dirname+"/../CHANGELOG.md","utf8").includes("v6.3.0"),"CHANGELOG v6.3 missing");
pAssert(fs.readFileSync(__dirname+"/../android/app/build.gradle","utf8").includes("versionCode 15"),
 "Android versionCode must be 15");
pAssert(fs.readFileSync(__dirname+"/../android/app/src/main/AndroidManifest.xml","utf8")
 .includes('android:versionCode="15"'),"AndroidManifest versionCode must be 15");
console.log("v63:",JSON.stringify({asserts:v63Asserts,packs:packCounts,
 actions:run("Object.keys(ACTIONS).length"),
 achievements:run("ACHIEVEMENTS.length"),quests:run("QUESTS.length")}));
console.log("V63_TEST_OK");

/* ================= v6.4.0 Feel / Depth / Retention ================= */
let v64Asserts=0;
const qAssert=(cond,msg)=>{v64Asserts++;if(!cond)throw new Error("v6.4: "+msg)};
/* fresh career + old-save migration + corrupt sanitisation */
run(`S=newLife({name:"V64",stage:"SEASON BX",town:"Warri, Nigeria",genre:"Hip-Hop",trait:"pen",difficulty:"normal"});
 S.age=19;S.cash=60000;S.fame=42;S.fans=120000;S.followers=90000;S.energy=100;
 Object.keys(S.skills).forEach(k=>S.skills[k]=62);save();`);
qAssert(run("!!S.v64&&S.v64.version===1"),"newLife must seed S.v64");
qAssert(run(`(()=>{const old=JSON.parse(JSON.stringify(S));delete old.v64;
 const m=ensureFields(old);return !!m.v64&&m.v64.daily.streak===0})()`),
 "old save without v64 must migrate");
qAssert(run(`(()=>{const bad=JSON.parse(JSON.stringify(S));
 bad.v64={fanbase:{dayOnes:"x",loyalty:9999},rivals:{heat:-50,chart:"no"},
 challenges:"junk",daily:{streak:"z"}};
 const m=ensureFields(bad);
 return m.v64.fanbase.loyalty===100&&m.v64.rivals.heat===0&&
 Array.isArray(m.v64.challenges)&&Array.isArray(m.v64.rivals.chart)})()`),
 "corrupt v64 must sanitise, not crash");
/* cover art: deterministic, per-release, saved on record */
const coverA=run("coverArt64('Static Season','SEASON BX','week3')");
qAssert(coverA.startsWith("data:image/svg+xml"),"cover must be inline SVG data URI");
qAssert(coverA===run("coverArt64('Static Season','SEASON BX','week3')"),
 "cover art must be deterministic for same seed");
qAssert(coverA!==run("coverArt64('Other Title','SEASON BX','week3')"),
 "different titles must get different covers");
run(`S.energy=100;MLS().energy=100;release("single",{title:"Cover Test"})`);
qAssert(run("S.songs.find(r=>r.title==='Cover Test').cover.startsWith('data:image/svg+xml')"),
 "release must save generated cover on the record");
/* fanbase segments */
qAssert(run("fanbaseSplit64().dayOnes+fanbaseSplit64().casuals===S.fans"),
 "segments must sum to real fan count");
const loyBefore=run("fanbaseSplit64().loyalty");
run("fanMeet64()");
qAssert(run("fanbaseSplit64().loyalty")>loyBefore,"fan meet must raise loyalty");
const hypeBefore=run("fanbaseSplit64().hype");
run("hypeStunt64()");
qAssert(run("fanbaseSplit64().hype")>hypeBefore,"hype stunt must raise hype");
qAssert(run("fanbaseSplit64().dayOnes+fanbaseSplit64().casuals===S.fans"),
 "segments stay synced after gainFans");
const fansBeforeChurn=run("S.fans");
run("fanbaseWeekly64({streams:1000,newFans:0})");
qAssert(run("S.fans")<fansBeforeChurn,"weekly churn must shed casuals");
qAssert(run("fanbaseSplit64().dayOnes+fanbaseSplit64().casuals===S.fans"),
 "segments stay synced after churn");
/* rivals + chart battle + diss */
qAssert(run("!!mainRival64()&&mainRival64().name.length>0"),"main rival must exist");
const chart=JSON.parse(run("JSON.stringify(chartBattle64({streams:85000}))"));
qAssert(chart.length>=5&&chart[0].pos===1,"chart battle must rank entries");
qAssert(chart.some(e=>e.you),"chart must include the player");
qAssert(chart.every((e,i)=>i===0||chart[i-1].streams>=e.streams),
 "chart must be sorted by streams desc");
qAssert(run("V64().rivals.history.length")>=1,"chart history must record");
const heatBefore=run("V64().rivals.heat");
const diss=JSON.parse(run("JSON.stringify(dissRival64())"));
qAssert(typeof diss.won==="boolean"&&run("V64().rivals.heat")>heatBefore,
 "diss must resolve and raise heat");
qAssert(run("!!V64().rivals.pendingDrop"),"diss must queue rival reply drop");
run("chartBattle64({streams:5000})");
qAssert(run("V64().rivals.pendingDrop===null"),"reply drop must enter next chart");
/* producers, chemistry, auction, sample clearance */
qAssert(run("PRODUCERS64.length")>=8,"producer roster missing");
const chemBefore=run("chemistry64(producerById64('koda'))");
const sess=JSON.parse(run("JSON.stringify(producerSession64('koda'))"));
qAssert(sess.chemistry>chemBefore,"session must build chemistry");
const auction=JSON.parse(run("JSON.stringify(makeAuction64())"));
qAssert(auction.length===3&&auction.every(b=>b.quality>=35&&b.bid>0),
 "weekly auction must list 3 biddable beats");
run("S.cash=500000");
let bidWon=false;
for(let i=0;i<8&&!bidWon;i++){
  const a=JSON.parse(run("JSON.stringify(makeAuction64())"));
  if(!a.length)break;
  const res=JSON.parse(run("JSON.stringify(bidBeat64('"+a[0].id+"'))"));
  bidWon=!!res.won;
}
qAssert(bidWon&&run("!!V64().producers.pendingBeat"),
 "player must be able to win a beat against rival bids");
run("V64().producers.pendingBeat.sampleRisk=80;V64().producers.pendingBeat.cleared=false");
qAssert(run("clearSample64().cleared===true&&V64().producers.pendingBeat.sampleRisk===0"),
 "sample clearance must zero the risk");
/* beat powers next release; uncleared risk rides the record */
run("S.energy=100;MLS().energy=100;MLS().weekIndex=10;S.lastSingleWeek=0;release('single',{title:'Beat Powered'})");
qAssert(run("S.songs.find(r=>r.title==='Beat Powered').producer")!=="",
 "pending beat producer must attach to release");
qAssert(run("V64().producers.pendingBeat===null"),"beat consumed on release");
/* contracts: clauses readable, negotiation moves terms, signing applies */
const clauses=JSON.parse(run("JSON.stringify(contractClauses64(labels64()[2]))"));
qAssert(clauses.length===8&&clauses.some(c=>c.id==="masters")&&
 clauses.some(c=>c.id==="threeSixty"),"contract must expose 8 clauses");
run("S.fame=80;S.stats.smarts=95;window._dealState64=null");
let negMoved=false;
for(let i=0;i<6&&!negMoved;i++){
  const r=JSON.parse(run("JSON.stringify(negotiateClause64(2,'royalty'))"));
  if(r&&r.ok&&r.deal.royalty>run("labels64()[2].royalty"))negMoved=true;
  if(r&&r.walked)run("window._dealState64=null");
}
qAssert(negMoved,"negotiation must be able to improve royalty");
run("window._dealState64=null;_deal64(2)");
const signed=JSON.parse(run("JSON.stringify(signNegotiated64(2))"));
qAssert(signed&&run("S.label.name")===signed.name&&run("S.independent")===false,
 "signing negotiated deal must set label state");
qAssert(run("V64().contract.lastDeal.royalty")===signed.royalty,
 "signed terms must persist in v64 state");
/* daily streak: claim, no double-claim, streak continues next day */
run("V64().daily={lastDate:'',streak:0,best:0,claimedDate:'',totalClaims:0}");
const d1=JSON.parse(run("JSON.stringify(claimDaily64('2026-12-18'))"));
qAssert(d1.streak===1&&d1.cash>0,"day 1 claim must pay");
qAssert(run("claimDaily64('2026-12-18')")===null,"same-day double claim blocked");
const d2=JSON.parse(run("JSON.stringify(claimDaily64('2026-12-19'))"));
qAssert(d2.streak===2,"consecutive day must extend streak");
const dGap=JSON.parse(run("JSON.stringify(claimDaily64('2026-12-25'))"));
qAssert(dGap.streak===1,"gap must reset streak to 1");
/* weekly challenge season */
run("MLS().weekIndex=40;V64().weekly.weekIndex=-999");
const wk=JSON.parse(run("JSON.stringify(weeklyChallenge64())"));
qAssert(wk.target>0&&wk.metric.length>0,"weekly challenge must generate");
run(`(()=>{const w=weeklyChallenge64();
 if(w.metric==="fans")S.fans+=w.target+10;
 if(w.metric==="cash")S.cash+=w.target+10;
 if(w.metric==="songs")S.songs.push({title:"W",streams:1,releaseWeek:0});
 if(w.metric==="streams")S.songs.push({title:"W",streams:w.target+10,releaseWeek:0});
 syncFanbase64()})()`);
qAssert(run("weeklyChallenge64().done===true"),"weekly progress must complete");
qAssert(run("claimWeekly64().points")>=10,"weekly claim must award season points");
qAssert(run("claimWeekly64()")===null,"weekly double claim blocked");
/* challenge codes vs friends + result verification */
const chCode=run("challengeCode64('fans',4)");
qAssert(chCode.startsWith("AS64C."),"challenge code prefix wrong");
const ch=JSON.parse(run("JSON.stringify(importChallenge64('"+chCode+"'))"));
qAssert(ch&&ch.metric==="fans"&&ch.weeks===4,"challenge import failed");
run("S.fans+=5000;syncFanbase64()");
const resCode=run("challengeResultCode64(0)");
qAssert(resCode.startsWith("AS64R."),"result code prefix wrong");
const verdict=JSON.parse(run("JSON.stringify(importResult64('"+resCode+"'))"));
qAssert(verdict.done===true&&["Won","Lost","Draw"].includes(verdict.result),
 "result import must settle the challenge");
qAssert(run("importChallenge64('AS64C.tampered.zzz')")===null,
 "tampered challenge code must be rejected");
/* save transfer code round-trip (honest, not cloud) */
const saveCode=run("saveCode64()");
qAssert(saveCode.startsWith("AS64S.")&&saveCode.length>200,"save code malformed");
const stageBefore=run("S.stage");
run("S.stage='CHANGED';S.cash=1");
run("importSaveCode64('"+saveCode+"')");
qAssert(run("S.stage")===stageBefore&&run("S.cash")>1,
 "save code must restore the career");
qAssert(run("importSaveCode64('AS64S.bogus.zzz')")===null,
 "tampered save code must be rejected");
/* reminder: honest local-only, fires on the day */
run("V64().reminder={enabled:false,dropDate:'2026-12-20',title:'Static Season',lastNotified:''}");
qAssert(run("checkReminder64('2026-12-19')")===false,"reminder must not fire early");
qAssert(run("checkReminder64('2026-12-20')")===true,"reminder must fire on drop day");
qAssert(run("checkReminder64('2026-12-20')")===false,"reminder must not refire");
qAssert(run("reminderStatus64().supported")===false,
 "headless env must honestly report no Notification support");
/* first-10 feedback hook creates NPC rival with consent */
const fb=JSON.parse(run(
 "JSON.stringify(submitFeedback64('WarriWave','Chart battles slap',true))"));
qAssert(fb.spotsLeft===9&&fb.npc==="WarriWave","first-10 NPC claim failed");
qAssert(run("MLS().roster.some(a=>a.name==='WarriWave')"),
 "first-10 alias must enter the roster");
qAssert(run("submitFeedback64('','',true)")===null,"empty feedback rejected");
/* sound prefs + avatar mood (headless-safe) */
qAssert(run("setAudio64({vol:55}).vol")===55,"volume pref must persist");
qAssert(run("setAudio64({muted:true});sfx64('click')")===false,
 "muted SFX must stay silent");
run("setAudio64({muted:false})");
qAssert(run("avatarMood64().icon.length")>0,"avatar mood must resolve");
qAssert(run("homeCard64().includes('Season HQ')"),"home card must render");
qAssert(run("Object.keys(ACTIONS).includes('diss')&&Object.keys(ACTIONS).includes('fanmeet')"),
 "new actions must register");
/* balance regression: a casual year with v64 systems stays sane */
const v64Sim=JSON.parse(run(`(()=>{
  window._origRandom=Math.random;
  let seed=42424242;
  Math.random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
  try{
    S=newLife({name:"Sim64",stage:"SIM BX",town:"Warri, Nigeria",genre:"Hip-Hop",trait:"pen",difficulty:"normal"});
    S.age=18;Object.keys(S.skills).forEach(k=>S.skills[k]=clamp(S.skills[k]+12));
    MLS().week=1;MLS().weekIndex=0;applyOrigin();applyDifficulty();
    S.cash=8000;S.energy=100;MLS().energy=100;
    for(let w=0;w<52;w++){
      doAction("social");doAction("write");
      if(w%4===0){S.energy=100;release("single",{title:"Sim "+w})}
      if(w%6===3){S.energy=100;doAction("diss")}
      if(w%5===2){S.energy=100;doAction("fanmeet")}
      nextWeek(true);
      if(window._event)chooseEvent(0);
    }
    return JSON.stringify({fans:S.fans,cash:Math.round(S.cash),
     fame:Math.round(S.fame),singles:S.songs.length,alive:S.alive,
     chartWeeks:V64().rivals.history.length,
     segments:fanbaseSplit64()});
  }finally{Math.random=window._origRandom}
})()`));
console.log("v64 sim:",JSON.stringify(v64Sim));
qAssert(v64Sim.alive&&v64Sim.fans>=500&&v64Sim.fans<=90000,
 "v64 year-1 fans out of sane band: "+v64Sim.fans);
qAssert(v64Sim.cash>=-20000&&v64Sim.cash<=250000,
 "v64 year-1 cash out of sane band: "+v64Sim.cash);
qAssert(v64Sim.chartWeeks===12,"chart battle history must fill its 12-week cap: "+v64Sim.chartWeeks);
qAssert(v64Sim.segments.dayOnes+v64Sim.segments.casuals===v64Sim.fans,
 "segments must stay synced through a full year");
/* version wiring */
const index64=fs.readFileSync(__dirname+"/../index.html","utf8");
qAssert(index64.includes("v6.4.0")&&index64.includes("js/v64.js"),
 "index v6.4 wiring missing");
qAssert(fs.readFileSync(__dirname+"/../js/config.js","utf8")
 .includes('version: "6.4.0"'),"config version not 6.4.0");
const sw64=fs.readFileSync(__dirname+"/../sw.js","utf8");
qAssert(sw64.includes("alien-season-v17")&&sw64.includes("js/v64.js"),
 "SW v17/v64 asset missing");
qAssert(fs.readFileSync(__dirname+"/../css/app.css","utf8").includes("max-width:380px"),
 "360px polish CSS missing");
/* mods: activate all / per-category / individual / deactivate all */
run(`S=newLife({name:"Mods",stage:"MOD BX",town:"Warri, Nigeria",genre:"Hip-Hop",trait:"pen",difficulty:"normal"});
 S.age=19;S.cash=200000;S.energy=100;MLS().energy=100;save();`);
qAssert(run("packCount63().active")===0,"fresh career starts with no packs");
const allOn=JSON.parse(run("JSON.stringify(activateAllPacks63())"));
qAssert(allOn.active===allOn.total&&allOn.total===23,
 "Activate ALL must turn on every pack: "+JSON.stringify(allOn));
qAssert(allOn.mults.stream<=1.6&&allOn.mults.fan<=1.6&&allOn.mults.cost<=1.8&&
 allOn.mults.stream>=.6&&allOn.mults.cost>=.7,
 "all-on multipliers must stay clamped: "+JSON.stringify(allOn.mults));
qAssert(run("modsMenu63()")===true,"mods menu must render all-on state");
run("save()");
qAssert(JSON.parse(store["alien-season-save-v1"]).v63.enabled.era.boom90===true,
 "all-on state must persist in save JSON");
const oneOff=JSON.parse(run("JSON.stringify(togglePack63('boom90'))"));
qAssert(run("packCount63().active")===22&&!run("packOn63('boom90')"),
 "individual click must toggle exactly one pack");
run("togglePack63('boom90')");
qAssert(run("packCount63().active")===23,"toggle back on must restore all-on");
const catOff=JSON.parse(run("JSON.stringify(deactivateCategory63('city'))"));
qAssert(run("PACKS63.filter(p=>p.cat==='city').every(p=>!packOn63(p.id))")&&
 run("packCount63().active")===18,"per-category clear must only clear that category");
run("activateCategory63('city')");
qAssert(run("packCount63().active")===23,"per-category activate must restore category");
const allOff=JSON.parse(run("JSON.stringify(deactivateAllPacks63())"));
qAssert(allOff.active===0&&run("packMults63().stream")===1&&run("packMults63().fan")===1,
 "Deactivate all must restore identity multipliers");
/* old single-select save migrates with pack still on */
run(`window._oldMods=JSON.parse(JSON.stringify(S));
 window._oldMods.v63.enabled={era:"blogera",city:"lagos",genre:"drill",story:"",gameplay:{hardmode:true}};
 ensureFields(window._oldMods);window._keepS=S;S=window._oldMods;`);
qAssert(run("packOn63('blogera')&&packOn63('lagos')&&packOn63('drill')&&packOn63('hardmode')"),
 "old single-select save must migrate with packs still on");
run("S=window._keepS;save()");
console.log("v64:",JSON.stringify({asserts:v64Asserts,
 actions:run("Object.keys(ACTIONS).length")}));
console.log("V64_TEST_OK");
