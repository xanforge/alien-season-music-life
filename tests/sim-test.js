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
console.log("save bytes:",(store["alien-season-save-v1"]||"").length);
if(run("S.songs.length+S.albums.length")<5)throw new Error("too few releases");
console.log("SIM_TEST_OK");
