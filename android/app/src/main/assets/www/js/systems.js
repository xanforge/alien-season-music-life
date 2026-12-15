"use strict";
/* Alien Season v3.0 — premium interface support + full systems upgrade.
   Original, offline-first, backward-compatible with v1/v2 saves. */
const SYS_VERSION=3;
const FOCUSES={
 craft:{icon:"🎙️",name:"Craft",tab:"music",desc:"Skills, creativity and release quality."},
 fame:{icon:"🌟",name:"Fame",tab:"career",desc:"Fans, buzz and public momentum."},
 money:{icon:"💰",name:"Money",tab:"assets",desc:"Cashflow, credit and ownership."},
 health:{icon:"❤️",name:"Health",tab:"life",desc:"Recovery, happiness and longevity."},
 family:{icon:"🏠",name:"Family",tab:"social",desc:"Bonds, partner and next generation."},
 empire:{icon:"🏢",name:"Empire",tab:"empire",desc:"Team, businesses and label power."}
};
function defaultSys(){return{version:SYS_VERSION,focus:"craft",stress:24,burnout:8,creativity:62,momentum:18,
 reputation:50,loyalty:42,credit:58,objectives:[],objectiveYear:0,objectivesDone:0,milestones:{},timeline:[],
 actionsByTab:{},totalActions:0,releases:0,lastFocusYear:0,annualReviews:0,saveRecoveries:0}}
function SYS(){if(!S)return defaultSys();if(!S.sys||typeof S.sys!=="object")S.sys=defaultSys();
 const d=defaultSys();for(const k in d)if(S.sys[k]===undefined)S.sys[k]=d[k];
 if(!FOCUSES[S.sys.focus])S.sys.focus="craft";S.sys.version=SYS_VERSION;return S.sys}
function sysClamp(v){return clamp(Math.round(v||0))}
function catalogueMomentum(){const all=[...(S.songs||[]),...(S.albums||[])];
 if(!all.length)return 0;const recent=all.filter(r=>S.age-(r.age||0)<=3).length;
 return sysClamp(recent*18+Math.min(42,totalStreams()/250000)+Math.min(25,S.certifications*8))}
function releaseReadiness(){return sysClamp(skillAvg()*.52+SYS().creativity*.24+SYS().momentum*.14+(S.genre===S.trend?10:0)+Math.min(10,S.studioLevel*2))}
function financialHealth(){const worth=netWorth(),debtRatio=S.debt/Math.max(1000,Math.abs(worth)+S.debt);
 return sysClamp(38+Math.min(28,Math.max(0,worth)/25000)+Math.min(16,S.investments/12000)+SYS().credit*.18-debtRatio*38-(S.cash<0?18:0))}
function relationshipHealth(){if(!S.people.length)return 50;
 return sysClamp(S.people.reduce((a,p)=>a+(p.bond||0),0)/S.people.length)}
function empireHealth(){const x=X(),team=Object.values(x.team).filter(Boolean).length;
 return sysClamp(22+x.businesses.length*13+team*9+Math.min(18,x.labelArtists*5)+Math.min(14,x.employees)+SYS().reputation*.12-x.scandalRisk*4)}
function lifeBalance(){const y=SYS();return sysClamp((S.stats.happiness+S.stats.health+(100-y.stress)+(100-y.burnout))/4)}
function overallRating(){return sysClamp(lifeBalance()*.2+releaseReadiness()*.22+financialHealth()*.18+
 relationshipHealth()*.14+empireHealth()*.12+SYS().momentum*.14)}
function riskLevel(){const y=SYS(),score=y.stress*.38+y.burnout*.32+(100-S.stats.health)*.18+(S.debt>0?12:0)+X().scandalRisk*2;
 return score>=68?{label:"Critical",cls:"danger"}:score>=48?{label:"High",cls:"warn"}:score>=30?{label:"Managed",cls:""}:{label:"Low",cls:"good"}}
function grade(score){return score>=90?"S":score>=80?"A":score>=68?"B":score>=55?"C":score>=42?"D":"E"}
function objectivePool(){const y=SYS(),age=S.age,pool=[];
 pool.push({id:"craft",icon:"🎙️",name:"Sharpen the craft",desc:"Raise your best music skill",metric:()=>Math.max(...Object.values(S.skills)),target:Math.min(100,Math.max(...Object.values(S.skills))+6),reward:600+age*35});
 if(age>=12)pool.push({id:"release",icon:"💿",name:"Feed the catalogue",desc:"Release or expand a record",metric:()=>catalogueSize()+X().mixtapes,target:catalogueSize()+X().mixtapes+1,reward:1200+Math.round(S.fame*45)});
 pool.push({id:"fans",icon:"🌟",name:"Grow the movement",desc:"Reach the next fan milestone",metric:()=>S.fans,target:S.fans+Math.max(250,Math.round(S.fans*.18)),reward:900+Math.round(S.fame*35)});
 pool.push({id:"health",icon:"❤️",name:"Protect the instrument",desc:"Finish the year healthier",metric:()=>S.stats.health,target:Math.min(100,S.stats.health+7),reward:650});
 pool.push({id:"money",icon:"💰",name:"Build the war chest",desc:"Increase cash reserves",metric:()=>S.cash,target:S.cash+Math.max(750,Math.round(Math.abs(S.cash)*.12)),reward:1000});
 pool.push({id:"bonds",icon:"🤝",name:"Strengthen your circle",desc:"Raise average relationship bond",metric:()=>Math.round(relationshipHealth()),target:Math.min(100,Math.round(relationshipHealth())+6),reward:700});
 if(age>=16)pool.push({id:"empire",icon:"🏢",name:"Owner moves",desc:"Grow businesses, team or label artists",metric:()=>X().businesses.length+Object.values(X().team).filter(Boolean).length+X().labelArtists,target:X().businesses.length+Object.values(X().team).filter(Boolean).length+X().labelArtists+1,reward:3500});
 const preferred={craft:"craft",fame:"fans",money:"money",health:"health",family:"bonds",empire:"empire"}[y.focus];
 return pool.sort((a,b)=>(b.id===preferred)-(a.id===preferred)).slice(0,3)}
function ensureObjectives(force=false){const y=SYS();
 if(!force&&y.objectiveYear===S.year&&y.objectives.length)return y.objectives;
 y.objectiveYear=S.year;y.objectives=objectivePool().map(o=>({id:o.id,icon:o.icon,name:o.name,desc:o.desc,
  baseline:o.metric(),target:o.target,reward:o.reward,claimed:false}));return y.objectives}
function objectiveMetric(id){const map={craft:()=>Math.max(...Object.values(S.skills)),
 release:()=>catalogueSize()+X().mixtapes,fans:()=>S.fans,health:()=>S.stats.health,money:()=>S.cash,
 bonds:()=>Math.round(relationshipHealth()),empire:()=>X().businesses.length+Object.values(X().team).filter(Boolean).length+X().labelArtists};
 return map[id]?map[id]():0}
function claimObjective(i){const y=SYS(),o=y.objectives[i];if(!o||o.claimed)return;
 if(objectiveMetric(o.id)<o.target){toast("Objective not complete yet");return}
 o.claimed=true;y.objectivesDone++;S.cash+=o.reward;y.momentum=sysClamp(y.momentum+5);y.reputation=sysClamp(y.reputation+2);
 log("🎯 Annual objective complete: "+o.name+" — reward "+fmt$(o.reward)+".");jingle([659,880,1175]);buzz(28);confetti();
 checkProgress();save();render()}
function setFocus(f){if(!FOCUSES[f])return;const y=SYS();y.focus=f;y.lastFocusYear=S.year;ensureObjectives(true);
 log("🧭 Focus set to "+FOCUSES[f].name+": "+FOCUSES[f].desc);save();render();toast(FOCUSES[f].icon+" Focus: "+FOCUSES[f].name)}
function recommendations(){const y=SYS(),r=[];
 if(S.stats.health<42||y.burnout>58)r.push({icon:"🩺",title:"Recover before you push",desc:"Health/burnout is limiting the whole run.",tab:"life",action:S.age>=18?"doctor":"meditate"});
 if(S.debt>0&&financialHealth()<55)r.push({icon:"💳",title:"Repair the balance sheet",desc:"Debt is dragging credit and freedom.",tab:"assets"});
 if(S.age>=12&&releaseReadiness()>=62&&S.energy>0)r.push({icon:"💿",title:"Release window is open",desc:"Readiness "+releaseReadiness()+"/100"+(S.genre===S.trend?" and your genre is trending.":"."),tab:"music"});
 if(S.age>=12&&releaseReadiness()<55)r.push({icon:"🎙️",title:"Train before the next drop",desc:"Craft + creativity will lift record quality.",tab:"music",action:"voice"});
 if(relationshipHealth()<48)r.push({icon:"🏠",title:"Your circle needs you",desc:"Strong bonds protect happiness and legacy.",tab:"social",action:"family"});
 if(S.fame>=18&&SYS().momentum<45)r.push({icon:"🔥",title:"Convert buzz into momentum",desc:"Content, gigs or a deluxe wave can restart the cycle.",tab:"career",action:"gig"});
 if(S.cash>50000&&X().businesses.length<2&&S.age>=18)r.push({icon:"🏢",title:"Turn artist money into owner money",desc:"A business diversifies income beyond records.",tab:"empire"});
 const f=FOCUSES[y.focus];r.push({icon:f.icon,title:"Follow your "+f.name+" focus",desc:f.desc,tab:f.tab});
 return r.slice(0,3)}
function goRecommendation(i){const r=recommendations()[i];if(!r)return;tab=r.tab;render();
 if(r.action&&ACTIONS[r.action])setTimeout(()=>{const el=document.querySelector("[onclick=\"doAction('"+r.action+"')\"]");
  if(el)el.scrollIntoView({behavior:"smooth",block:"center"})},60)}
function recordMilestone(id,icon,title,desc){const y=SYS();if(y.milestones[id])return false;
 y.milestones[id]=S.age;y.timeline.unshift({age:S.age,year:S.year,icon,title,desc});y.timeline=y.timeline.slice(0,40);
 log(icon+" Milestone: "+title+" — "+desc);return true}
function checkMilestones(){if(!S)return;let changed=false;
 const checks=[
  ["born","👽","Alien Season begins","A whole life, one catalogue."],
  ...(S.age>=12?[["teen","🎙️","Release age unlocked","The catalogue can begin."]]:[]),
  ...(catalogueSize()>=1?[["firstRecord","💿","First record","The name enters the catalogue."]]:[]),
  ...(S.fans>=10000?[["fans10k","🌱","10K movement","A city is listening."]]:[]),
  ...(S.fans>=1000000?[["fans1m","🚀","Million-fan army","Global reach unlocked."]]:[]),
  ...(S.certifications>=1?[["cert","🥇","Certified","A record crossed the line."]]:[]),
  ...(netWorth()>=100000?[["six","💰","Six figures","Ownership starts compounding."]]:[]),
  ...(netWorth()>=1000000?[["million","👑","Millionaire","Artist money became empire money."]]:[]),
  ...(X().businesses.length>=1?[["owner","🏢","First business","Income beyond the stage."]]:[]),
  ...(S.kids>=1?[["family","👶","Next generation","The story can outlive the artist."]]:[]),
  ...(S.age>=65?[["elder","🌅","Elder statesman","Legacy season."]]:[])
 ];checks.forEach(c=>{if(recordMilestone(...c))changed=true});return changed}
function systemsTick(){const y=SYS(),x=X();
 const pressure=(S.fame*.16)+(x.scandalRisk*2.2)+(x.prison?18:0)+(S.debt>0?7:0)+(S.stats.health<45?8:0);
 const recovery=(S.stats.happiness*.12)+(x.team.entourage?5:0)+(x.retired?8:0)+(y.focus==="health"?7:0);
 y.stress=sysClamp(y.stress+pressure*.22-recovery*.28+rnd(-3,3));
 y.burnout=sysClamp(y.burnout+(y.stress>68?7:y.stress>52?3:-5)+(S.energy===0?2:-1));
 y.creativity=sysClamp(y.creativity+rnd(-2,5)+(y.focus==="craft"?4:0)-(y.burnout>65?7:0));
 y.momentum=sysClamp(y.momentum*.82+catalogueMomentum()*.18+(S.genre===S.trend?4:0));
 y.loyalty=sysClamp(y.loyalty+(catalogueSize()?2:-2)+(x.fanComments.length?1:0)-(x.scandalRisk>5?5:0));
 y.reputation=sysClamp(y.reputation+(x.galas?2:0)+(S.awards?1:0)-(x.scandals?3:0)+(y.objectivesDone?0:0));
 y.credit=sysClamp(y.credit+(S.debt>0?-6:3)+(S.cash>10000?2:0)+(financialHealth()>70?2:-1));
 if(y.burnout>=75){S.stats.happiness=clamp(S.stats.happiness-6);S.stats.health=clamp(S.stats.health-4);
  log("🔥 Burnout warning: the pace is costing health and happiness. Recovery is strategy, not weakness.")}
 else if(y.stress<=25&&S.stats.happiness<88){S.stats.happiness=clamp(S.stats.happiness+2)}
 if(y.focus==="health"){S.stats.health=clamp(S.stats.health+2);y.stress=sysClamp(y.stress-4)}
 if(y.focus==="craft")y.creativity=sysClamp(y.creativity+3);
 if(y.focus==="family")S.people.forEach(p=>p.bond=clamp((p.bond||0)+1));
 y.annualReviews++;ensureObjectives(true);checkMilestones();
 log("🧭 Annual systems review: Overall "+grade(overallRating())+" ("+overallRating()+") · Momentum "+y.momentum+" · Stress "+y.stress+" · Risk "+riskLevel().label+".")}
function sysMeter(label,val,invert=false){const cls=invert?(val>=70?"low":val>=48?"":"good"):(val<35?"low":val>70?"good":"");
 return "<div class='sys-meter'><div><span>"+label+"</span><b>"+Math.round(val)+"</b></div><div class='bar'><i class='"+cls+"' style='width:"+clamp(val)+"%'></i></div></div>"}
function commandCenterHTML(){const y=SYS();ensureObjectives();checkMilestones();
 const scores=[["Life balance",lifeBalance()],["Release readiness",releaseReadiness()],["Financial health",financialHealth()],
  ["Relationships",relationshipHealth()],["Empire health",empireHealth()],["Catalogue momentum",catalogueMomentum()]];
 return "<section class='card command-center'><div class='command-head'><div><p class='eyebrow'>ARTIST COMMAND CENTER</p>"+
 "<h3>Your next move, clearly ranked</h3></div><div class='overall-ring' style='--score:"+overallRating()+"'><b>"+grade(overallRating())+"</b><small>"+overallRating()+"/100</small></div></div>"+
 "<div class='focus-row' role='group' aria-label='Annual focus'>"+Object.keys(FOCUSES).map(k=>"<button type='button' class='"+(y.focus===k?"sel":"")+"' onclick=\"setFocus('"+k+"')\"><span>"+FOCUSES[k].icon+"</span>"+FOCUSES[k].name+"</button>").join("")+"</div>"+
 "<div class='sys-grid'>"+scores.map(s=>sysMeter(s[0],s[1])).join("")+sysMeter("Stress",y.stress,true)+sysMeter("Burnout",y.burnout,true)+
 sysMeter("Creativity",y.creativity)+sysMeter("Audience loyalty",y.loyalty)+sysMeter("Reputation",y.reputation)+sysMeter("Credit",y.credit)+"</div>"+
 "<div class='command-columns'><div><h4>🎯 Annual objectives</h4>"+y.objectives.map((o,i)=>{const cur=objectiveMetric(o.id),
   pct=o.target===o.baseline?100:clamp((cur-o.baseline)/(o.target-o.baseline)*100);
   return "<div class='objective"+(o.claimed?" done":"")+"'><span>"+o.icon+"</span><div><b>"+o.name+"</b><small>"+o.desc+" · "+fmtN(cur)+" / "+fmtN(o.target)+"</small><div class='qbar'><i style='width:"+pct+"%'></i></div></div>"+
   "<button class='ghost small' "+(o.claimed||cur<o.target?"disabled":"")+" onclick='claimObjective("+i+")'>"+(o.claimed?"Done":fmt$(o.reward))+"</button></div>"}).join("")+"</div>"+
 "<div><h4>🧭 Smart recommendations</h4>"+recommendations().map((r,i)=>"<button class='recommendation' onclick='goRecommendation("+i+")'><span>"+r.icon+"</span><div><b>"+r.title+"</b><small>"+r.desc+"</small></div><em>→</em></button>").join("")+
 "<div class='risk-strip "+riskLevel().cls+"'><span>Risk level</span><b>"+riskLevel().label+"</b><small>Stress, burnout, health, debt & scandal combined</small></div></div></div></section>"}
function systemsSettingsHTML(){return "<section class='card'><h3>✨ Premium interface</h3><p class='fine' style='text-align:left'>Tune the game for your phone, eyes and pace. Saved on-device.</p><div class='actions'>"+
 "<button class='action' onclick='toggleDensity()'><b>▦ Density</b><span>Comfortable or compact cards.</span><em>"+(prefs.density==="compact"?"Compact":"Comfortable")+"</em></button>"+
 "<button class='action' onclick='toggleContrast()'><b>◐ High contrast</b><span>Stronger borders and text separation.</span><em>"+(prefs.contrast?"On":"Off")+"</em></button>"+
 "<button class='action' onclick='toggleMotion()'><b>◌ Reduce motion</b><span>Calm animations and transitions.</span><em>"+(prefs.reduceMotion?"On":"Off")+"</em></button>"+
 "<button class='action' onclick='toggleHaptics()'><b>〰️ Haptics</b><span>Vibration feedback where supported.</span><em>"+(prefs.haptics===false?"Off":"On")+"</em></button>"+
 "</div></section>"}
function timelineHTML(){const y=SYS();checkMilestones();if(!y.timeline.length)return"";
 return "<section class='card'><h3>🛸 Legacy timeline</h3><div class='timeline'>"+y.timeline.slice(0,16).map(t=>
 "<div><span>"+t.icon+"</span><div><b>"+esc(t.title)+"</b><small>Age "+t.age+" · "+t.year+" — "+esc(t.desc)+"</small></div></div>").join("")+"</div></section>"}
function applyInterfacePrefs(){try{const b=document.body;if(!b||!b.classList)return;
 b.classList.toggle("compact",prefs.density==="compact");b.classList.toggle("high-contrast",!!prefs.contrast);
 b.classList.toggle("reduce-motion",!!prefs.reduceMotion)}catch(e){}}
function saveInterfacePrefs(){localStorage.setItem(PREF_KEY,JSON.stringify(prefs));applyInterfacePrefs();save();render()}
function toggleDensity(){prefs.density=prefs.density==="compact"?"comfort":"compact";saveInterfacePrefs()}
function toggleContrast(){prefs.contrast=!prefs.contrast;saveInterfacePrefs()}
function toggleMotion(){prefs.reduceMotion=!prefs.reduceMotion;saveInterfacePrefs()}
function toggleHaptics(){prefs.haptics=prefs.haptics===false?true:false;saveInterfacePrefs()}

/* Extra progression */
ACHIEVEMENTS.push(
 {id:"balanced",icon:"⚖️",name:"Balanced Life",desc:"Reach 80 life balance",test:()=>lifeBalance()>=80},
 {id:"ready",icon:"🚀",name:"Release Ready",desc:"Reach 85 release readiness",test:()=>releaseReadiness()>=85},
 {id:"credit",icon:"💳",name:"Credit Royalty",desc:"Reach 85 credit score",test:()=>SYS().credit>=85},
 {id:"loyal",icon:"💌",name:"Cult Loyalty",desc:"Reach 85 audience loyalty",test:()=>SYS().loyalty>=85},
 {id:"objectives10",icon:"🎯",name:"Objective Machine",desc:"Complete 10 annual objectives",test:()=>SYS().objectivesDone>=10},
 {id:"momentum",icon:"🔥",name:"Unstoppable",desc:"Reach 85 momentum",test:()=>SYS().momentum>=85},
 {id:"overallA",icon:"🏆",name:"A-Tier Life",desc:"Reach an A overall rating",test:()=>overallRating()>=80},
 {id:"timeline10",icon:"🛸",name:"Storyteller",desc:"Record 10 legacy milestones",test:()=>SYS().timeline.length>=10}
);
QUESTS.push(
 {id:"qFocus",icon:"🧭",name:"Choose a lane",desc:"Set an annual focus",goal:1,prog:()=>SYS().lastFocusYear?1:0,reward:500,rewardTxt:"$500"},
 {id:"qObjective",icon:"🎯",name:"First objective",desc:"Complete an annual objective",goal:1,prog:()=>SYS().objectivesDone,reward:1000,rewardTxt:"$1,000"},
 {id:"qBalance",icon:"⚖️",name:"Protect the peace",desc:"Reach 70 life balance",goal:70,prog:()=>lifeBalance(),reward:2500,rewardTxt:"$2,500"},
 {id:"qReady",icon:"🚀",name:"Drop-ready",desc:"Reach 70 release readiness",goal:70,prog:()=>releaseReadiness(),reward:4000,rewardTxt:"$4,000"},
 {id:"qCredit",icon:"💳",name:"Clean books",desc:"Reach 70 credit",goal:70,prog:()=>SYS().credit,reward:5000,rewardTxt:"$5,000"},
 {id:"qOverall",icon:"🏆",name:"B-tier run",desc:"Reach 68 overall rating",goal:68,prog:()=>overallRating(),reward:12000,rewardTxt:"$12,000"}
);

/* Constructors, save integrity and recovery */
const _sysNewLife=newLife;
newLife=function(o){const s=_sysNewLife(o);const keep=S;S=s;SYS();ensureObjectives(true);checkMilestones();S=keep;return s};
const _sysEnsure=ensureFields;
ensureFields=function(s){s=_sysEnsure(s);if(s){const keep=S;S=s;SYS();ensureObjectives();checkMilestones();S=keep}return s};
const _sysSave=save;
save=function(){if(!S)return;SYS();try{const key=slotKey(),prev=localStorage.getItem(key);
 if(prev){const parsed=JSON.parse(prev);if(parsed&&parsed.v===1)localStorage.setItem(key+"-backup",prev)}}catch(e){}
 _sysSave()};
const _sysLoad=loadSave;
loadSave=function(slot){const s=_sysLoad(slot);if(s)return s;
 try{const key=slotKey(slot),backup=localStorage.getItem(key+"-backup");if(!backup)return null;
  const parsed=JSON.parse(backup);if(!parsed||parsed.v!==1)return null;
  localStorage.setItem(key,backup);const recovered=_sysLoad(slot);
  if(recovered){const keep=S;S=recovered;SYS().saveRecoveries++;S=keep}return recovered}catch(e){return null}};

/* Action, release and yearly system effects */
const _sysDoAction=doAction;
doAction=function(key){if(!S||!ACTIONS[key])return _sysDoAction(key);
 const beforeEnergy=S.energy,beforeJournal=S.journal.length,a=ACTIONS[key];_sysDoAction(key);
 if(S.energy<beforeEnergy||S.journal.length>beforeJournal){const y=SYS();y.totalActions++;
  y.actionsByTab[a.tab]=(y.actionsByTab[a.tab]||0)+1;
  const focusTab=FOCUSES[y.focus].tab,matched=a.tab===focusTab;
  y.momentum=sysClamp(y.momentum+(matched?4:2));y.creativity=sysClamp(y.creativity+(a.tab==="music"?3:1));
  y.stress=sysClamp(y.stress+(/tour|gig|festival|diss|fanWar|party/.test(key)?4:/meditate|therapy|family|doctor|vacation|rehab/.test(key)?-7:1));
  if(a.tab==="social")y.loyalty=sysClamp(y.loyalty+1);
  if(a.tab==="career"||a.tab==="empire")y.reputation=sysClamp(y.reputation+1);
  checkMilestones();save()}};
const _sysRelease=release;
release=function(type,opts){const before=catalogueSize();_sysRelease(type,opts);
 if(catalogueSize()>before){const y=SYS();y.releases++;y.momentum=sysClamp(y.momentum+8);
  y.loyalty=sysClamp(y.loyalty+(releaseReadiness()>=70?5:2));y.creativity=sysClamp(y.creativity-6);
  y.stress=sysClamp(y.stress+3);checkMilestones();save()}};
const _sysAgeUp=ageUp;
ageUp=function(){const prev=S?S.age:-1;_sysAgeUp();if(!S||S.age===prev)return;
 systemsTick();save();if(S.alive)render()};
const _sysLegacy=legacyScore;
legacyScore=function(){return _sysLegacy()+Math.round(overallRating()*4+SYS().objectivesDone*90+SYS().timeline.length*35)};

/* Render command center + settings/timeline */
const _sysRender=render;
render=function(){applyInterfacePrefs();if(!S){_sysRender();return}SYS();_sysRender();
 const chips=$("#profileChips");
 if(chips&&chips.innerHTML!==undefined)chips.innerHTML+="<span class='chip gold'>Overall "+grade(overallRating())+" · "+overallRating()+"</span><span class='chip'>"+FOCUSES[SYS().focus].icon+" "+FOCUSES[SYS().focus].name+" focus</span>";
 const c=$("#tabContent");if(!c||c.innerHTML===undefined)return;
 if(tab==="life")c.innerHTML=commandCenterHTML()+c.innerHTML;
 else if(tab==="legacy")c.innerHTML=timelineHTML()+systemsSettingsHTML()+c.innerHTML;
 else c.innerHTML="<section class='insight-strip'><span>"+FOCUSES[SYS().focus].icon+" <b>"+FOCUSES[SYS().focus].name+" focus</b></span><span>Overall <b>"+grade(overallRating())+" "+overallRating()+"</b></span><span>Momentum <b>"+SYS().momentum+"</b></span><span>Risk <b>"+riskLevel().label+"</b></span></section>"+c.innerHTML;
 try{$$(".tabs button").forEach(b=>{const active=b.dataset&&b.dataset.tab===tab;
  if(b.classList)b.classList.toggle("active",active);if(b.setAttribute)b.setAttribute("aria-selected",active?"true":"false")})}catch(e){}
};
const _sysBuzz=buzz;
buzz=function(ms=18){if(prefs.haptics!==false)_sysBuzz(ms)};
try{document.addEventListener("keydown",e=>{if(!S||e.metaKey||e.ctrlKey||e.altKey)return;
 const tag=(e.target&&e.target.tagName)||"";if(/INPUT|SELECT|TEXTAREA/.test(tag))return;
 const tabs=["life","music","career","social","assets","empire","legacy"],i=Number(e.key)-1;
 if(i>=0&&i<tabs.length){tab=tabs[i];render()}})}catch(e){}
applyInterfacePrefs();
Object.assign(window,{SYS,setFocus,claimObjective,goRecommendation,overallRating,releaseReadiness,financialHealth,
 relationshipHealth,empireHealth,lifeBalance,riskLevel,toggleDensity,toggleContrast,toggleMotion,toggleHaptics});
