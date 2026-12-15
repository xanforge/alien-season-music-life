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
console.log("SIM_TEST_OK");
