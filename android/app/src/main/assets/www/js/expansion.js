"use strict";
/* Alien Season v2.0 — Full Blown expansion. Original systems, fully offline. */
const SEASONS=["🌱 Spring","☀️ Summer","🍂 Autumn","❄️ Winter"];
const ERAS=["Debut","Peak","Experimental","Comeback","Classic","Underground"];
const FAN_TIERS=[[0,"No fanbase"],[100,"Bedroom listeners"],[1000,"Local buzz"],[10000,"City fanbase"],[100000,"National movement"],[1000000,"Global army"],[10000000,"Cultural phenomenon"]];
const CITIES=["Warri","Lagos","Accra","Johannesburg","Nairobi","London","Paris","Berlin","Toronto","New York","Atlanta","Los Angeles","Kingston","São Paulo","Tokyo","Sydney"];
const BIZ_TYPES=[["👕","Fashion line",25000],["🧴","Perfume brand",40000],["🍽️","Restaurant",80000],["🏟️","Sports team",500000],["🎙️","Podcast network",15000],["🎬","Film studio",150000],["👟","Sneaker collab",60000],["🏨","Boutique hotel",350000]];
const SCENARIOS={
 none:{name:"Standard life",desc:"No modifiers."},
 bedroom:{name:"Bedroom to Stadium",desc:"Start broke, production +15, hustle energy.",cash:50,skill:["production",15]},
 nepo:{name:"Industry Baby",desc:"Cash +$25K, fame 8, pressure: happiness -10.",cash:25000,fame:8,happy:-10},
 childstar:{name:"Child Star",desc:"Voice/stage +18, fame 5, health -8.",fame:5,health:-8,skill:["voice",18],skill2:["stage",18]},
 underground:{name:"Underground Legend",desc:"Writing +18, fans 2,000, label offers delayed by pride.",fans:2000,skill:["writing",18]},
 onehit:{name:"One-Hit Wonder",desc:"Fame 22, fans 50K, skills -5: defend the crown.",fame:22,fans:50000,skill:["voice",-5]},
 comeback:{name:"The Comeback",desc:"Age starts at 30 with a catalogue and a point to prove.",age:30,fame:18,fans:80000,cash:5000},
};
function defaultX(){return{era:"Debut",season:0,team:{manager:0,pr:0,security:0,entourage:0},
 businesses:[],employees:0,labelEmpire:0,labelArtists:0,crypto:0,cryptoPrice:ri(80,400),nfts:0,
 beef:{rival:"",heat:0,round:0,wins:0},scandalRisk:0,scandals:0,rehab:0,prison:0,religion:"",politics:0,elections:0,
 podcast:0,tv:0,voiceRoles:0,movies:0,biopic:false,retired:false,comebacks:0,ghost:0,prodCredits:0,samples:0,
 mixtapes:0,diss:0,fanWars:0,streamFarm:0,viralMoments:0,festivals:0,galas:0,parties:0,alien:0,timeCapsule:0,
 chartHistory:[],fanComments:[],kidsTalents:[],partnerCareer:"",tourStamps:[],setlist:[],tourBoost:1,
 theme:prefs.theme||"gold",lang:prefs.lang||"en",bigText:!!prefs.bigText,avatarFrame:prefs.avatarFrame||"#f5c542",
 avatarFit:prefs.avatarFit||"",scenario:prefs.scenario||"none",dailySeed:"",mods:[],modCashMult:1,modFanMult:1,
 labelBids:0,awardsCeremonies:0,rhythmBest:0,lyricWins:0,seasonEvents:0}}
function X(){if(!S)return defaultX();if(!S.x||typeof S.x!=="object")S.x=defaultX();
 const d=defaultX();for(const k in d)if(S.x[k]===undefined)S.x[k]=d[k];
 if(!S.x.team)S.x.team=d.team;return S.x}
function fanTier(){const f=S?S.fans:0;let t=FAN_TIERS[0][1];FAN_TIERS.forEach(x=>{if(f>=x[0])t=x[1]});return t}
function nextFanTier(){const n=FAN_TIERS.find(x=>S.fans<x[0]);return n?n[1]+" at "+fmtN(n[0])+" fans":"Max tier 👑"}
function eraBonus(){const e=X().era;return e==="Peak"?1.25:e==="Comeback"?1.15:e==="Experimental"?rnd(.7,1.5):e==="Classic"?1.1:e==="Underground"?.9:1}
function teamCost(){const t=X().team;return t.manager*18000+t.pr*12000+t.security*10000+t.entourage*6000}
function empireIncome(){const x=X();return Math.round(x.businesses.reduce((a,b)=>a+b.value*rnd(-.06,.22)*(1+x.employees*.004),0)
 +x.labelArtists*ri(4000,30000)+x.podcast*ri(500,6000)+x.nfts*ri(0,900))}
function addComment(txt){const x=X();x.fanComments.unshift({age:S.age,txt});x.fanComments=x.fanComments.slice(0,24)}
const FAN_LINES=["This era is YOUR era 🔥","Day one fan, never switched up.","The catalogue ages like fine wine.","Drop the deluxe, we are begging 😭","That live vocal? Unreal.","Underrated. The charts will catch up.","Your pen game is elite.","We need a world tour date in our city!","This song carried me through a hard year.","Album of the year, no debate."];
function seededRand(seed){let h=2166136261;for(let i=0;i<seed.length;i++){h^=seed.charCodeAt(i);h=Math.imul(h,16777619)}
 return()=>{h=Math.imul(h^h>>>15,2246822507);h^=h>>>13;return(h>>>0)/4294967295}}
function dailyChallengeInfo(){const d=new Date();const seed=d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();
 const r=seededRand(seed);const pickS=a=>a[Math.floor(r()*a.length)];
 return{seed,town:pickS(TOWNS),genre:pickS(GENRES),trait:pickS(["voice","pen","hustle","charisma","producer"]),
 difficulty:pickS(["normal","hard","chill"]),scenario:pickS(Object.keys(SCENARIOS).filter(k=>k!=="none"))}}
function applyScenario(s,key){const sc=SCENARIOS[key]||SCENARIOS.none;if(!s.x)s.x=defaultX();s.x.scenario=key;
 if(sc.cash!==undefined)s.cash=sc.cash;if(sc.fame)s.fame=clamp(s.fame+sc.fame);if(sc.fans){s.fans+=sc.fans;s.followers+=Math.round(sc.fans*.8)}
 if(sc.happy)s.stats.happiness=clamp(s.stats.happiness+sc.happy);if(sc.health)s.stats.health=clamp(s.stats.health+sc.health);
 if(sc.age)s.age=sc.age;["skill","skill2"].forEach(k=>{if(sc[k])s.skills[sc[k][0]]=clamp(s.skills[sc[k][0]]+sc[k][1])});
 if(key==="comeback"){s.songs.unshift({title:"Yesterday's Anthem",type:"single",age:24,year:s.year-6,quality:78,streams:2400000,chart:4,earned:5200,genre:s.genre,collab:""});s.certifications++}
 return s}

/* wrap core constructors */
const _newLife=newLife;
newLife=function(o){const s=_newLife(o);s.x=defaultX();applyScenario(s,prefs.scenario||"none");
 if(prefs.dailySeed){s.x.dailySeed=prefs.dailySeed;delete prefs.dailySeed;localStorage.setItem(PREF_KEY,JSON.stringify(prefs))}
 return s};
const _ensureFields=ensureFields;
ensureFields=function(s){s=_ensureFields(s);if(s){const keep=S;S=s;X();S=keep}return s};
const _legacyScore=legacyScore;
legacyScore=function(){const x=X();return _legacyScore()+Math.round(x.businesses.length*220+x.labelArtists*160+x.movies*140+x.podcast*60+x.beef.wins*120+x.ghost*45+x.prodCredits*45+x.elections*300+x.galas*35+x.tourStamps.length*25)};

/* extra achievements & quests */
ACHIEVEMENTS.push(
 {id:"empire",icon:"🏢",name:"Empire Builder",desc:"Own 3 businesses",test:()=>X().businesses.length>=3},
 {id:"mogul",icon:"👑",name:"Label Mogul",desc:"Sign 3 artists to your label",test:()=>X().labelArtists>=3},
 {id:"beefKing",icon:"🥊",name:"Beef Winner",desc:"Win 3 rival beef rounds",test:()=>X().beef.wins>=3},
 {id:"screenStar",icon:"🎬",name:"Screen Star",desc:"Act in 3 movies / voice roles",test:()=>X().movies+X().voiceRoles>=3},
 {id:"worldTour",icon:"🌍",name:"World Traveller",desc:"Collect 8 tour city stamps",test:()=>X().tourStamps.length>=8},
 {id:"fanArmy",icon:"🪖",name:"Fan Army",desc:"Reach National movement tier (100K fans)",test:()=>S.fans>=100000},
 {id:"ghostPen",icon:"👻",name:"Ghost Pen",desc:"Ghostwrite 5 records",test:()=>X().ghost>=5},
 {id:"comebackKid",icon:"🔁",name:"Comeback Kid",desc:"Retire and come back",test:()=>X().comebacks>=1},
 {id:"philanthropist",icon:"🎗️",name:"Philanthropist",desc:"Host 3 charity galas",test:()=>X().galas>=3},
 {id:"politician",icon:"🗳️",name:"People's Voice",desc:"Win an election",test:()=>X().elections>=1},
 {id:"rhythmMaster",icon:"🥁",name:"Rhythm Master",desc:"Score 4+ in studio rhythm game",test:()=>X().rhythmBest>=4},
 {id:"lyricChamp",icon:"🎤",name:"Lyric Champion",desc:"Win 3 lyric battles",test:()=>X().lyricWins>=3},
 {id:"cryptoWhale",icon:"🪙",name:"Crypto Whale",desc:"Hold $50K+ in crypto",test:()=>X().crypto*X().cryptoPrice>=50000},
 {id:"alienContact",icon:"👽",name:"First Contact",desc:"Have an alien encounter",test:()=>X().alien>=1},
);
QUESTS.push(
 {id:"qEra",icon:"🎭",name:"New era",desc:"Shift your era once",goal:1,prog:()=>X().era!=="Debut"?1:0,reward:1500,rewardTxt:"$1,500"},
 {id:"qTeam",icon:"🧑‍🤝‍🧑",name:"Build the team",desc:"Hire manager/PR/security/entourage (2 roles)",goal:2,prog:()=>Object.values(X().team).filter(Boolean).length,reward:4000,rewardTxt:"$4,000"},
 {id:"qBiz",icon:"🏢",name:"First business",desc:"Launch a business",goal:1,prog:()=>X().businesses.length,reward:8000,rewardTxt:"$8,000"},
 {id:"qWorld",icon:"🌍",name:"World stage",desc:"Tour 5 cities",goal:5,prog:()=>X().tourStamps.length,reward:15000,rewardTxt:"$15,000"},
 {id:"qScreen",icon:"🎬",name:"Beyond music",desc:"Podcast/TV/movie/voice credit",goal:1,prog:()=>X().podcast+X().tv+X().movies+X().voiceRoles,reward:6000,rewardTxt:"$6,000"},
 {id:"qEmpire",icon:"👑",name:"The empire",desc:"Own 3 businesses + a label artist",goal:4,prog:()=>X().businesses.length+X().labelArtists,reward:60000,rewardTxt:"$60,000"},
);

/* ---------- Expansion actions ---------- */
function hireRole(role,label,salary,minFame){const x=X();
 if(x.team[role]){x.team[role]=0;log("You let your "+label+" go. Yearly salary saved.");return}
 if(S.fame<minFame){toast(label+" works with fame "+minFame+"+ artists");refundEnergy();return}
 x.team[role]=1;log("Hired a "+label+" ("+fmt$(salary)+"/yr). "+(role==="manager"?"Deals get sweeter.":role==="pr"?"Scandals get softer.":role==="security"?"Safer tours & parties.":"Energy & loyalty up."))}
Object.assign(ACTIONS,{
 mixtape:{tab:"music",icon:"📼",name:"Drop a mixtape",desc:"Free project: street buzz, smaller streams.",min:12,cost:()=>300,fn(){const x=X();x.mixtapes++;
   const streams=Math.round((audienceReach()*.7+ri(1000,15000))*rnd(.5,1.6)*eraBonus());const title=randomTitle()+" (Mixtape)";const mq=recordQuality();
   S.songs.unshift({title,type:"mixtape",age:S.age,year:S.year,quality:Math.round(mq),streams,initStreams:streams,tailStreams:0,releaseWeek:weekIndexNow(),chart:0,earned:Math.round(window.streamingEconomics?streamingEconomics(streams).net:streams*.001),genre:S.genre,collab:""});
   const n=streamsToFans(streams,mq);gainFans(n*X().modFanMult);S.fame=clamp(S.fame+rnd(.5,2));
   log("📼 Mixtape '"+title+"': "+fmtN(streams)+" streams, +"+fmtN(n)+" fans. Streets approve.");addComment(pick(FAN_LINES))}},
 deluxe:{tab:"music",icon:"💎",name:"Deluxe / remix",desc:"Repackage your biggest record for a second wave.",min:13,need:()=>catalogueSize()>=1,cost:()=>1200+S.fame*80,fn(){
   const all=[...S.songs,...S.albums].sort((a,b)=>b.streams-a.streams);const top=all[0];
   const extra=Math.round((top.initStreams||Math.round(top.streams*.35))*rnd(.12,.4)*eraBonus());top.streams+=extra;const earn=Math.round(window.streamingEconomics?streamingEconomics(extra).net:extra*.003);
   gainFans(Math.round(streamsToFans(extra,top.quality)*.5));log("💎 Deluxe wave for '"+top.title+"': +"+fmtN(extra)+" streams, +"+fmt$(earn)+".")}},
 ghostwrite:{tab:"music",icon:"👻",name:"Ghostwrite",desc:"Write for another artist. Secret money, secret credit.",min:15,need:()=>S.skills.writing>=25,fn(){const x=X();x.ghost++;
   const payAmt=Math.round((800+S.skills.writing*90)*rnd(.7,1.7));S.cash+=payAmt;S.skills.writing=clamp(S.skills.writing+rnd(1,3));
   if(Math.random()<.18){gainFans(ri(500,9000));S.fame=clamp(S.fame+1.5);log("👻 Your ghostwritten hit leaked your name — credit + "+fmt$(payAmt)+"!")}
   else log("👻 Ghostwriting cheque: "+fmt$(payAmt)+". Nobody knows. Yet.")}},
 prodCredit:{tab:"music",icon:"🎚️",name:"Produce for others",desc:"Beats for rivals & newcomers. Credits + cash.",min:14,need:()=>S.skills.production>=25,fn(){const x=X();x.prodCredits++;
   const payAmt=Math.round((600+S.skills.production*80+S.studioLevel*500)*rnd(.7,1.8));S.cash+=payAmt;
   S.skills.production=clamp(S.skills.production+rnd(1,3));log("🎚️ Production credit placed: +"+fmt$(payAmt)+". Tag sound everywhere.")}},
 sampleClear:{tab:"music",icon:"🎼",name:"Clear a sample",desc:"License a classic. Next release quality up.",min:14,cost:()=>2000+S.fame*60,fn(){X().samples++;S.flags.sampleBoost=1;
   S.skills.writing=clamp(S.skills.writing+2);log("🎼 Sample cleared legally. Your next record carries history.")}},
 dissTrack:{tab:"music",icon:"🥊",name:"Diss track",desc:"Aim at a rival. Beef heat + buzz, real risk.",min:14,fn(){dissMenu()}},
 lyricBattle:{tab:"music",icon:"🎤",name:"Lyric battle",desc:"Mini-game: pick the hardest rhyme, 3 rounds.",min:12,fn(){lyricGame()}},
 studioRhythm:{tab:"music",icon:"🥁",name:"Studio rhythm game",desc:"Mini-game: tap on the beat to sharpen production.",min:8,fn(){rhythmGame()}},
 setlist:{tab:"music",icon:"📋",name:"Setlist builder",desc:"Pick your live weapons. Boosts tours & gigs.",min:13,need:()=>catalogueSize()>=2,fn(){setlistMenu()}},
 eraShift:{tab:"music",icon:"🎭",name:"Shift era",desc:"Debut / Peak / Experimental / Comeback / Classic.",min:14,fn(){eraMenu()}},
 podcast:{tab:"career",icon:"🎙️",name:"Podcast / streaming",desc:"Weekly show: income + loyal fans.",min:15,cost:()=>X().podcast?0:1500,fn(){const x=X();x.podcast++;
   const m=Math.round((400+Math.sqrt(Math.max(0,S.followers))*6+S.fame*S.fame*6)*rnd(.7,1.6));S.cash+=m;gainFans(ri(200,4000)+S.fame*60);
   log("🎙️ Podcast season "+x.podcast+": +"+fmt$(m)+". Clips everywhere.")}},
 tvShow:{tab:"career",icon:"📺",name:"TV appearance",desc:"Talk shows & reality TV. Fame spike.",min:15,need:()=>S.fame>=10,fn(){const x=X();x.tv++;
   const m=Math.round((2000+S.fame*S.fame*18)*rnd(.7,1.5));S.cash+=m;gainFans(ri(1000,20000)+S.fame*150);S.fame=clamp(S.fame+rnd(1,3));
   if(Math.random()<.2){x.scandalRisk+=2;log("📺 TV moment went sideways — headlines + "+fmt$(m)+". PR on standby.")}
   else log("📺 TV appearance charmed everyone: +"+fmt$(m)+".")}},
 voiceAct:{tab:"career",icon:"🗣️",name:"Voice acting",desc:"Animation & games. Quiet, steady bag.",min:16,need:()=>S.skills.voice>=30,fn(){const x=X();x.voiceRoles++;
   const m=Math.round((3000+S.skills.voice*120)*rnd(.7,1.6));S.cash+=m;log("🗣️ Voice role booked: +"+fmt$(m)+". Kids quote your character now.")}},
 movieRole:{tab:"career",icon:"🎬",name:"Movie role",desc:"Acting crossover. Needs fame 30+.",min:17,need:()=>S.fame>=30,fn(){const x=X();x.movies++;
   const hit=Math.random()<.35+S.stats.looks/300;const m=Math.round((20000+S.fame*S.fame*45)*(hit?rnd(1.5,3):rnd(.5,1)));
   S.cash+=m;gainFans(ri(5000,80000));S.fame=clamp(S.fame+(hit?rnd(3,6):rnd(.5,2)));
   log(hit?"🎬 Movie is a HIT: +"+fmt$(m)+". Two industries, one name.":"🎬 Movie came and went: +"+fmt$(m)+". Music still home.")}},
 biopic:{tab:"career",icon:"🎞️",name:"Your biopic",desc:"Your life on screen. Fame 60+.",min:25,need:()=>S.fame>=60&&!X().biopic,fn(){const x=X();x.biopic=true;
   const m=Math.round((150000+S.fame*S.fame*120)*rnd(.8,1.8));S.cash+=m;gainFans(ri(50000,400000));S.fame=clamp(S.fame+5);
   log("🎞️ The "+S.stage+" biopic premiered: +"+fmt$(m)+". You cried at your own story.")}},
 awardCeremony:{tab:"career",icon:"🏆",name:"Award ceremony",desc:"Red carpet, nominees, acceptance speech.",min:15,need:()=>catalogueSize()>=1,fn(){awardCeremony()}},
 labelBidding:{tab:"career",icon:"🔨",name:"Label bidding war",desc:"Labels fight for you. Fame 25+.",min:16,need:()=>S.fame>=25,fn(){labelBidding()}},
 worldTour:{tab:"career",icon:"🌍",name:"World tour map",desc:"Pick cities, collect stamps, stadium money.",min:16,need:()=>S.fame>=25,fn(){worldTourMenu()}},
 viralStunt:{tab:"career",icon:"🚀",name:"Viral stunt",desc:"Risky content play. Huge upside, scandal risk.",min:14,fn(){const x=X();x.viralMoments++;
   if(Math.random()<.55){const n=Math.round(ri(5000,120000)*(1+S.fame/40));gainFans(n);S.fame=clamp(S.fame+rnd(2,6));
     log("🚀 VIRAL MOMENT: +"+fmtN(n)+" fans overnight. Phones won't stop.")}
   else{x.scandalRisk+=3;S.fame=clamp(S.fame-2);log("🚀 Stunt backfired. Screenshots forever. Scandal risk up.")}}},
 retire:{tab:"career",icon:"🌅",name:"Retire",desc:"Hang it up. Royalties & legacy mode.",min:30,need:()=>!X().retired,fn(){X().retired=true;X().era="Classic";
   S.stats.happiness=clamp(S.stats.happiness+8);log("🌅 You announced retirement. Tributes flooded in. Catalogue keeps earning.")}},
 comeback:{tab:"career",icon:"🔁",name:"The comeback",desc:"Return from retirement. The world watches.",min:31,need:()=>X().retired,cost:()=>5000,fn(){const x=X();x.retired=false;x.comebacks++;x.era="Comeback";
   gainFans(ri(10000,150000)+Math.round(Math.sqrt(Math.max(0,S.fans))*25));S.fame=clamp(S.fame+rnd(4,9));log("🔁 COMEBACK announced. Timeline in meltdown. Era: Comeback.")}},
 fanWar:{tab:"social",icon:"⚔️",name:"Fan war",desc:"Your army vs a rival's. Loyalty or chaos.",min:14,need:()=>S.fans>=1000,fn(){const x=X();x.fanWars++;
   if(Math.random()<.5+S.fame/250){gainFans(Math.round(Math.sqrt(Math.max(0,S.fans))*rnd(10,30)));log("⚔️ Your fan army won the timeline war. Loyalty deepened.")}
   else{x.scandalRisk+=2;S.fans=Math.round(S.fans*.97);log("⚔️ Fan war turned ugly. Brands noticed. Scandal risk up.")}}},
 fanCult:{tab:"social",icon:"🛸",name:"Fan community ritual",desc:"Listening parties & lore drops for die-hards.",min:14,need:()=>S.fans>=5000,cost:()=>1000,fn(){gainFans(Math.round(Math.sqrt(Math.max(0,S.fans))*rnd(8,24)));
   S.stats.happiness=clamp(S.stats.happiness+4);addComment("The listening party felt like a family reunion 🛸");
   log("🛸 Die-hard community night. Your fans would follow you into any era.")}},
 religion:{tab:"social",icon:"🕊️",name:"Faith / community",desc:"Join or support a faith community. Grounding.",min:12,fn(){const x=X();x.religion=x.religion||pick(["Community church","Mosque community","Temple community","Meditation circle","Ancestor honouring"]);
   S.stats.happiness=clamp(S.stats.happiness+rnd(5,10));S.stats.health=clamp(S.stats.health+2);x.scandalRisk=Math.max(0,x.scandalRisk-1);
   log("🕊️ Time with your "+x.religion.toLowerCase()+". Spirit steadier than fame.")}},
 politics:{tab:"social",icon:"📢",name:"Political voice",desc:"Speak on issues. Influence + backlash.",min:18,need:()=>S.fame>=15,fn(){const x=X();x.politics++;
   if(Math.random()<.6){gainFans(ri(2000,40000));S.fame=clamp(S.fame+2);log("📢 Your speech moved people. Influence growing.")}
   else{x.scandalRisk+=2;log("📢 Backlash week. Half the timeline applauds, half cancels.")}}},
 election:{tab:"social",icon:"🗳️",name:"Run for office",desc:"Council to national. Fame 40+, age 25+.",min:25,need:()=>S.fame>=40,cost:()=>50000,fn(){const x=X();
   if(Math.random()<.35+S.fame/220+S.stats.smarts/400){x.elections++;S.cash+=120000;S.fame=clamp(S.fame+6);
     log("🗳️ ELECTED! Artist-politician era begins. Salary + influence secured.")}
   else{log("🗳️ Lost the election, won respect. Campaign cost stings.")}}},
 charityGala:{tab:"social",icon:"🎗️",name:"Charity gala",desc:"Black-tie giving. Karma, press, connections.",min:18,need:()=>S.cash>=5000,cost:()=>5000+S.fame*200,fn(){const x=X();x.galas++;
   S.flags.karma=(S.flags.karma||0)+2;gainFans(S.fame*80+ri(500,5000));S.fame=clamp(S.fame+1.5);
   log("🎗️ Charity gala raised serious money. Your name = generosity.")}},
 mansionParty:{tab:"social",icon:"🥂",name:"Mansion party",desc:"Industry legends at your place. Scandal dice.",min:18,need:()=>S.assets.some(a=>/Home|Mansion|Penthouse/.test(a.name)),cost:()=>4000+S.fame*150,fn(){const x=X();x.parties++;
   gainFans(ri(1000,20000));S.stats.happiness=clamp(S.stats.happiness+7);
   if(Math.random()<.3-(x.team.security?.15:0)){x.scandalRisk+=3;log("🥂 Legendary party… and leaked footage. Scandal risk up.")}
   else log("🥂 Party of the year. Deals were made by the pool.")}},
 rehab:{tab:"life",icon:"🌿",name:"Rehab / reset",desc:"Recovery programme. Health & clarity.",min:16,cost:()=>S.age>=18?6000:0,fn(){const x=X();x.rehab++;
   S.stats.health=clamp(S.stats.health+rnd(10,20));S.stats.happiness=clamp(S.stats.happiness+rnd(6,12));x.scandalRisk=Math.max(0,x.scandalRisk-3);
   log("🌿 Rehab/reset complete. Clearer head, stronger voice, longer life.")}},
 stargaze:{tab:"life",icon:"👽",name:"Stargaze / alien hunt",desc:"Desert skies. Something might answer.",min:10,fn(){const x=X();
   if(Math.random()<.22){x.alien++;gainFans(ri(2000,30000));S.skills.writing=clamp(S.skills.writing+5);
     log("👽 Lights moved wrong in the sky. You wrote the best song of your life about it. Fans call it First Contact.")}
   else{S.stats.happiness=clamp(S.stats.happiness+5);log("👽 Quiet stars, loud thoughts. Peaceful night.")}}},
 timeCapsule:{tab:"life",icon:"⏳",name:"Time capsule",desc:"Bury a letter to future you. Opens in 10 years.",min:10,fn(){const x=X();
   if(x.timeCapsule&&S.age>=x.timeCapsule){S.stats.happiness=clamp(S.stats.happiness+12);S.skills.writing=clamp(S.skills.writing+4);
     log("⏳ Opened your time capsule from age "+(x.timeCapsule-10)+". Past you believed in present you.");x.timeCapsule=0}
   else if(x.timeCapsule){toast("Capsule opens at age "+x.timeCapsule);refundEnergy()}
   else{x.timeCapsule=S.age+10;log("⏳ Time capsule buried. Future you has a message waiting at "+x.timeCapsule+".")}}},
 hireManager:{tab:"empire",icon:"🧑‍💼",name:"Manager",desc:"Toggle: $18K/yr. Better deals, tour gross up.",min:16,fn(){hireRole("manager","manager",18000,10)}},
 hirePR:{tab:"empire",icon:"📰",name:"PR team",desc:"Toggle: $12K/yr. Scandal shield.",min:16,fn(){hireRole("pr","PR team",12000,10)}},
 hireSecurity:{tab:"empire",icon:"🛡️",name:"Security",desc:"Toggle: $10K/yr. Safer fame.",min:16,fn(){hireRole("security","security team",10000,15)}},
 hireEntourage:{tab:"empire",icon:"👥",name:"Entourage",desc:"Toggle: $6K/yr. Loyalty, energy, vibes.",min:16,fn(){hireRole("entourage","entourage",6000,5)}},
 business:{tab:"empire",icon:"🏢",name:"Launch business",desc:"Fashion, perfume, restaurant, sports team…",min:18,fn(){businessMenu()}},
 employees:{tab:"empire",icon:"🧑‍🏭",name:"Hire employees",desc:"Staff boost business income. Wages yearly.",min:18,need:()=>X().businesses.length>=1,cost:()=>3000,fn(){X().employees+=5;
   log("🧑‍🏭 Hired 5 employees ("+X().employees+" total). Empire needs people.")}},
 labelEmpire:{tab:"empire",icon:"👑",name:"Found your label",desc:"Sign artists, earn from their hits. Fame 35+.",min:20,need:()=>S.fame>=35,fn(){const x=X();
   if(!x.labelEmpire){if(!pay(75000)){refundEnergy();return}x.labelEmpire=1;log("👑 You founded your own label. From signed to signer.")}
   else{if(!pay(20000)){refundEnergy();return}x.labelArtists++;log("👑 Signed artist #"+x.labelArtists+" to your label. Their streams pay you now.")}}},
 jewelry:{tab:"assets",icon:"💎",name:"Jewelry & watches",desc:"Ice that holds value. Flex asset.",min:16,need:()=>S.cash>=5000,fn(){const price=Math.min(S.cash,ri(5000,150000));
   S.cash-=price;S.assets.push({name:"Jewelry",value:Math.round(price*.85)});gainFans(S.fame*8);log("💎 Jewelry secured: "+fmt$(price)+". Wrist heavy, future heavier.")}},
 mansion:{tab:"assets",icon:"🏰",name:"Mansion / penthouse",desc:"The big house. Parties, status, bills.",min:18,need:()=>S.cash>=250000,fn(){const price=Math.min(S.cash,ri(250000,2500000));
   S.cash-=price;S.assets.push({name:Math.random()<.5?"Mansion":"Penthouse",value:price});S.stats.happiness=clamp(S.stats.happiness+12);
   gainFans(S.fame*40);log("🏰 Keys to the "+S.assets[S.assets.length-1].name.toLowerCase()+": "+fmt$(price)+". Mama, we made it.")}},
 crypto:{tab:"assets",icon:"🪙",name:"Crypto trading",desc:"Buy/sell volatile coins. Not financial advice.",min:18,fn(){cryptoMenu()}},
 nftDrop:{tab:"assets",icon:"🖼️",name:"NFT / digital drop",desc:"Digital collectibles for fans. Hype-dependent.",min:16,need:()=>S.fans>=5000,cost:()=>2000,fn(){const x=X();x.nfts++;
   const m=Math.round(Math.sqrt(Math.max(0,S.fans))*rnd(30,140)*rnd(.4,2));S.cash+=m;
   if(Math.random()<.25){x.scandalRisk+=1;log("🖼️ NFT drop earned "+fmt$(m)+" but fans debated it loudly.")}
   else log("🖼️ Digital drop sold out: +"+fmt$(m)+".")}},
 streamFarm:{tab:"music",icon:"🤖",name:"Stream farm (risky)",desc:"Fake streams. Fast numbers, ban/prison risk.",min:16,need:()=>catalogueSize()>=1,cost:()=>3000,fn(){const x=X();x.streamFarm++;
   const all=[...S.songs,...S.albums].sort((a,b)=>b.streams-a.streams);const fake=Math.round(ri(200000,2000000)*(1+S.fame/50));
   all[0].streams+=fake;const m=0;x.scandalRisk+=6;setTimeout(()=>{if(S&&S.alive){const claw=Math.round(fake*.004);S.cash-=claw;if(S.cash<0){S.debt+=Math.abs(S.cash);S.cash=0}log("🚨 Stream farm detected: fake streams removed, royalties clawed back "+fmt$(claw)+", playlisting frozen.")}},10);
   log("🤖 Stream farm pumped '"+all[0].title+"' by "+fmtN(fake)+" (+ "+fmt$(m)+"). If they catch you…")}},
});

/* ---------- Menus & mini-games ---------- */
function dissMenu(){const r=pick(S.rivals);window._diss=r.name;
 showModal("<h2>🥊 Diss "+esc(r.name)+"? (Fame "+Math.round(r.fame)+")</h2><p>Your writing "+Math.round(S.skills.writing)+" vs their fame. Beef heat: "+X().beef.heat+"/10. Win = fans + respect. Lose = memes.</p>"+
 "<button class='choice' onclick='confirmDiss()'><b>Drop it 🔥</b><small>Energy already spent</small></button>"+
 "<button class='choice' onclick='cancelMenu()'><b>Keep it classy</b><small>Refund energy</small></button>")}
function confirmDiss(){const x=X();x.diss++;x.beef.rival=window._diss;x.beef.heat=clamp(x.beef.heat+3,0,10);x.beef.round++;
 const win=Math.random()<.35+S.skills.writing/220+S.fame/300;
 if(win){x.beef.wins++;const n=ri(3000,60000)+S.fame*300;gainFans(n);S.fame=clamp(S.fame+rnd(2,5));
  log("🥊 Diss track vs "+window._diss+" WON the round. +"+fmtN(n)+" fans. Beef heat "+x.beef.heat+"/10.")}
 else{S.fame=clamp(S.fame-3);x.scandalRisk+=2;log("🥊 "+window._diss+" clapped back harder. Timeline chose violence.")}
 closeModal();jingle(win?[659,880,1175]:[330,262]);buzz(30);checkProgress();save();render()}
const RHYME_ROUNDS=[
 {line:"I came from the mud, now I'm shining like…",opts:[["a diamond 💎",1],["a potato",0],["Tuesday",0]]},
 {line:"They counted me out, now they count my…",opts:[["streams 📈",1],["socks",0],["homework",0]]},
 {line:"Alien season, I don't follow the…",opts:[["trend, I set it 👽",1],["bus schedule",0],["recipe",0]]},
 {line:"Mama prayed for me through the darkest…",opts:[["nights, now it's lights ✨",1],["laundry",0],["traffic",0]]},
];
function lyricGame(){window._lyric={round:0,score:0,qs:[...RHYME_ROUNDS].sort(()=>Math.random()-.5).slice(0,3)};lyricRound()}
function lyricRound(){const g=window._lyric;if(g.round>=3){const x=X();
  if(g.score>=2){x.lyricWins++;const n=ri(500,12000)+S.fame*100;gainFans(n);S.skills.writing=clamp(S.skills.writing+4);
   log("🎤 Lyric battle WON "+g.score+"/3. +"+fmtN(n)+" fans. Pen respected.")}
  else{S.skills.writing=clamp(S.skills.writing+2);log("🎤 Lyric battle lost "+g.score+"/3. Study the craft, return harder.")}
  closeModal();jingle([784,988]);checkProgress();save();render();return}
 const q=g.qs[g.round];
 showModal("<h2>🎤 Lyric battle · Round "+(g.round+1)+"/3</h2><p style='font-size:18px;color:var(--text)'>“"+esc(q.line)+"”</p><p>Pick the hardest finish:</p>"+
  q.opts.map((o,i)=>"<button class='choice' onclick='lyricPick("+i+")'><b>"+esc(o[0])+"</b></button>").join(""),true)}
function lyricPick(i){const g=window._lyric;if(g.qs[g.round].opts[i][1]){g.score++;jingle([880,1175])}else jingle([330]);
 g.round++;lyricRound()}
function rhythmGame(){window._rhythm={round:0,score:0,pos:0,dir:1,timer:null};
 showModal("<h2>🥁 Studio rhythm</h2><p>Tap <b>BEAT</b> when the marker is in the gold zone. 5 beats. Production + stage on the line.</p>"+
 "<div class='rhythm-track'><div class='rhythm-zone'></div><div class='rhythm-marker' id='rhythmMarker'></div></div>"+
 "<p id='rhythmStatus'>Beat 1/5 · Score 0</p><button class='primary big' onclick='rhythmTap()'>🥁 BEAT</button>",true);
 const step=()=>{const g=window._rhythm;if(!g)return;g.pos+=g.dir*4.5;if(g.pos>=100||g.pos<=0)g.dir*=-1;
  const m=$("#rhythmMarker");if(m)m.style.left=g.pos+"%";g.timer=setTimeout(step,30)};step()}
function rhythmTap(){const g=window._rhythm;if(!g)return;
 if(g.pos>=42&&g.pos<=58){g.score++;jingle([988])}else jingle([392]);
 g.round++;
 if(g.round>=5){clearTimeout(g.timer);const x=X();x.rhythmBest=Math.max(x.rhythmBest,g.score);
  S.skills.production=clamp(S.skills.production+g.score*1.4);S.skills.stage=clamp(S.skills.stage+g.score);
  log("🥁 Studio rhythm: "+g.score+"/5 on beat. Production sharpened.");window._rhythm=null;
  closeModal();checkProgress();save();render();return}
 const st=$("#rhythmStatus");if(st)st.textContent="Beat "+(g.round+1)+"/5 · Score "+g.score}
function setlistMenu(){const all=[...S.songs,...S.albums].sort((a,b)=>b.streams-a.streams).slice(0,8);
 window._setlist=all;
 showModal("<h2>📋 Setlist builder</h2><p>Pick up to 5 live weapons. Quality + chart hits = crowd energy = tour/gig boost.</p>"+
 all.map((r,i)=>"<label class='check-row'><input type='checkbox' class='setlist-check' value='"+i+"' "+(i<3?"checked":"")+"> <b>"+esc(r.title)+"</b> <small>quality "+r.quality+(r.chart?" · #"+r.chart:"")+" · "+fmtN(r.streams)+" streams</small></label>").join("")+
 "<button class='primary big' onclick='confirmSetlist()'>Lock setlist 🎪</button><button class='secondary big' onclick='cancelMenu()'>Cancel (refund energy)</button>")}
function confirmSetlist(){const picks=$$(".setlist-check").filter(c=>c.checked).slice(0,5).map(c=>window._setlist[+c.value]);
 if(!picks.length){toast("Pick at least one song");return}
 const energy=Math.round(picks.reduce((a,r)=>a+r.quality+(r.chart&&r.chart<=10?18:0),0)/picks.length);
 X().setlist=picks.map(r=>r.title);X().tourBoost=1+energy/220;
 log("📋 Setlist locked ("+picks.length+" songs, crowd energy "+energy+"). Tours & gigs boosted ×"+X().tourBoost.toFixed(2)+".");
 closeModal();jingle([659,880]);save();render()}
function eraMenu(){showModal("<h2>🎭 Shift era</h2><p>Current: <b>"+X().era+"</b>. Eras change release reach & story flavour.</p>"+
 ERAS.filter(e=>e!==X().era).map(e=>"<button class='choice' onclick=\"doEra('"+e+"')\"><b>"+e+" era</b><small>"+
  ({Debut:"Fresh hunger",Peak:"×1.25 reach, maximum pressure",Experimental:"Random reach ×0.7–1.5, critics love it",Comeback:"×1.15 reach, redemption arc",Classic:"×1.1 reach, catalogue respect",Underground:"×0.9 reach, cult loyalty"})[e]+"</small></button>").join("")+
 "<button class='choice' onclick='cancelMenu()'><b>Stay in "+X().era+"</b><small>Refund energy</small></button>")}
function doEra(e){X().era=e;gainFans(ri(500,15000)+S.fame*80);log("🎭 New era: "+e+". Aesthetics, sound, story — all shifted.");
 closeModal();confetti();jingle([587,880,1175]);checkProgress();save();render()}
function awardCeremony(){const x=X();x.awardsCeremonies++;
 const nominees=[S.stage,...S.rivals.slice(0,3).map(r=>r.name)];
 const winChance=.25+S.fame/220+(bestChart()&&bestChart()<=10?.2:0);
 window._awardWin=Math.random()<winChance;
 showModal("<h2>🏆 Award ceremony</h2><p>Red carpet. Cameras. Nominees: <b>"+nominees.map(esc).join(", ")+"</b>.</p><p>The envelope opens…</p>"+
 "<button class='primary big' onclick='awardReveal()'>Open envelope ✉️</button>",true)}
function awardReveal(){if(window._awardWin){S.awards++;S.fame=clamp(S.fame+4);gainFans(ri(5000,80000));
  log("🏆 Award ceremony WIN! Total awards: "+S.awards+". Speech dedicated to the day-ones.");
  showModal("<h2>🏆 "+esc(S.stage)+" WINS!</h2><p>Speech choice:</p>"+
  "<button class='choice' onclick=\"awardSpeech('humble')\"><b>Humble & grateful</b><small>Fans + happiness</small></button>"+
  "<button class='choice' onclick=\"awardSpeech('bold')\"><b>Bold & iconic</b><small>Fame +, scandal dice</small></button>",true);confetti()}
 else{log("🏆 Award ceremony: nominated, didn't win. Catalogue still growing.");
  showModal("<h2>🏆 Not this year</h2><p>You clapped for the winner like a professional. The work continues.</p><button class='primary big' onclick='closeModal()'>Back to studio</button>")}
 checkProgress();save();render()}
function awardSpeech(kind){if(kind==="humble"){S.stats.happiness=clamp(S.stats.happiness+6);gainFans(ri(1000,20000))}
 else{S.fame=clamp(S.fame+2);if(Math.random()<.35)X().scandalRisk+=2}
 closeModal();save();render()}
function labelBidding(){const x=X();x.labelBids++;
 const bids=LABELS.slice(1).map(l=>({...l,advance:Math.round(l.advance*rnd(1.2,2.2)*(1+S.fame/90)),royalty:Math.min(55,l.royalty+ri(2,7))}));
 window._bids=bids;
 showModal("<h2>🔨 Label bidding war</h2><p>Your buzz forced better terms. Current: <b>"+(S.label?esc(S.label.name):"Independent (85%)")+"</b>.</p>"+
 bids.map((l,i)=>"<button class='choice' onclick='acceptBid("+i+")'><b>"+l.name+"</b><small>Advance "+fmt$(l.advance)+" · You get "+l.royalty+"% artist royalty · "+l.years+" years</small></button>").join("")+
 "<button class='choice' onclick='cancelMenu()'><b>Walk away</b><small>Refund action, keep freedom</small></button>")}
function acceptBid(i){const l=window._bids[i];S.flags.everSigned=true;S.label={name:l.name,advance:l.advance,royalty:l.royalty,years:l.years,deal:l.deal,threeSixty:l.threeSixty};if(window.REAL)REAL().recoup=Math.round(l.advance*1.65);
 S.labelYearsLeft=l.years;S.independent=false;S.cash+=l.advance;S.fame=clamp(S.fame+3);
 log("🔨 Bidding war won by "+l.name+": advance "+fmt$(l.advance)+", you get "+l.royalty+"% artist royalty for "+l.years+" years.");
 closeModal();confetti();checkProgress();save();render()}
function worldTourMenu(){window._cities=CITIES;
 showModal("<h2>🌍 World tour map</h2><p>Pick up to 6 cities. Cost scales with distance & fame; stamps are forever. Setlist boost ×"+X().tourBoost.toFixed(2)+".</p>"+
 "<div class='city-grid'>"+CITIES.map((c,i)=>"<label class='check-row'><input type='checkbox' class='city-check' value='"+i+"'> "+c+(X().tourStamps.includes(c)?" ✓":"")+"</label>").join("")+"</div>"+
 "<button class='primary big' onclick='confirmWorldTour()'>Announce tour ✈️</button><button class='secondary big' onclick='cancelMenu()'>Cancel (refund energy)</button>")}
function confirmWorldTour(){const picks=$$(".city-check").filter(c=>c.checked).slice(0,6).map(c=>CITIES[+c.value]);
 if(!picks.length){toast("Pick at least one city");return}
 const cost=picks.length*(4000+S.fame*220);if(!pay(cost)){toast("Tour costs "+fmt$(cost));return}
 const x=X();const gross=Math.round(picks.length*(S.fame*S.fame*22+Math.sqrt(Math.max(0,S.fans))*220)*rnd(.7,1.6)*x.tourBoost*(x.team.manager?1.2:1));
 S.cash+=gross;S.tours++;picks.forEach(c=>{if(!x.tourStamps.includes(c))x.tourStamps.push(c)});
 const n=Math.round(Math.sqrt(Math.max(0,S.fans))*rnd(20,60)+picks.length*ri(1000,9000));gainFans(n);S.fame=clamp(S.fame+rnd(2,6));
 S.stats.health=clamp(S.stats.health-rnd(2,6)*(x.team.security?.6:1));
 log("🌍 World tour ("+picks.join(" → ")+"): "+fmt$(gross)+" gross, +"+fmtN(n)+" fans. Stamps: "+x.tourStamps.length+"/16.");
 closeModal();confetti();jingle([659,880,1175]);checkProgress();save();render()}
function businessMenu(){showModal("<h2>🏢 Launch a business</h2><p>Businesses earn (or lose) yearly. Employees boost returns. Empire tab tracks it all.</p>"+
 BIZ_TYPES.map((b,i)=>"<button class='choice' onclick='launchBiz("+i+")'><b>"+b[0]+" "+b[1]+"</b><small>"+fmt$(b[2])+" startup</small></button>").join("")+
 "<button class='choice' onclick='cancelMenu()'><b>Not yet</b><small>Refund energy</small></button>")}
function launchBiz(i){const b=BIZ_TYPES[i];if(!pay(b[2])){toast("Need "+fmt$(b[2]));return}
 X().businesses.push({name:b[1],icon:b[0],value:b[2],age:S.age});gainFans(S.fame*30);
 log("🏢 Launched: "+b[1]+" ("+fmt$(b[2])+"). Artist → owner.");closeModal();confetti();checkProgress();save();render()}
function cryptoMenu(){const x=X();
 showModal("<h2>🪙 Crypto</h2><p>Price: <b>"+fmt$(x.cryptoPrice)+"</b> · You hold <b>"+x.crypto.toFixed(2)+"</b> ("+fmt$(x.crypto*x.cryptoPrice)+"). Volatile. Not financial advice.</p>"+
 "<button class='choice' onclick='cryptoTrade(1000)'><b>Buy $1,000</b></button>"+
 "<button class='choice' onclick='cryptoTrade(10000)'><b>Buy $10,000</b></button>"+
 "<button class='choice' onclick='cryptoSell()'><b>Sell all</b><small>"+fmt$(x.crypto*x.cryptoPrice)+"</small></button>"+
 "<button class='choice' onclick='cancelMenu()'><b>Close</b><small>Refund energy</small></button>")}
function cryptoTrade(amt){if(!pay(amt)){toast("Not enough cash");return}const x=X();x.crypto+=amt/x.cryptoPrice;
 log("🪙 Bought "+fmt$(amt)+" of crypto at "+fmt$(x.cryptoPrice)+".");closeModal();checkProgress();save();render()}
function cryptoSell(){const x=X();const v=Math.round(x.crypto*x.cryptoPrice);S.cash+=v;x.crypto=0;
 log("🪙 Sold crypto for "+fmt$(v)+".");closeModal();save();render()}

/* ---------- Yearly expansion tick ---------- */
const _ageUp=ageUp;
ageUp=function(){const prevAge=S?S.age:-1;_ageUp();if(!S||S.age===prevAge)return;expansionTick();save();
 if(S.alive)render()};
function expansionTick(){const x=X();x.season=(x.season+1)%4;x.seasonEvents++;
 // partner career & kids talents
 if(S.partner&&!x.partnerCareer)x.partnerCareer=pick(["Nurse","Teacher","Designer","Engineer","Chef","Photographer","Lawyer","Streamer"]);
 if(x.partnerCareer&&S.partner){const inc=ri(8000,45000);S.cash+=Math.round(inc*.35);
  if(Math.random()<.3)log("💑 "+S.partner+" ("+x.partnerCareer+") contributed "+fmt$(Math.round(inc*.35))+" to the household.")}
 while(x.kidsTalents.length<S.kids)x.kidsTalents.push(pick(["born singer 🎤","beatmaker 🎛️","footballer ⚽","painter 🎨","coder 💻","dancer 💃","writer ✍️"]));
 // team salaries & benefits
 const tc=teamCost();if(tc&&S.age>=16){S.cash-=tc;if(S.cash<0){S.debt+=Math.abs(S.cash);S.cash=0}
  log("🧑‍🤝‍🧑 Team salaries: "+fmt$(tc)+(x.team.entourage?" · Entourage kept morale high.":""));
  if(x.team.entourage)S.stats.happiness=clamp(S.stats.happiness+2);
  if(x.team.manager&&Math.random()<.4){const m=ri(3000,40000)+S.fame*300;S.cash+=m;log("🧑‍💼 Manager closed a side deal: +"+fmt$(m)+".")}}
 // empire income
 const ei=empireIncome();if(ei){S.cash+=ei;log("🏢 Empire income: "+(ei>0?"+":"")+fmt$(ei)+" (businesses/label/podcast/digital).")}
 if(x.employees){const wages=x.employees*ri(2500,4500);S.cash-=wages;if(S.cash<0){S.debt+=Math.abs(S.cash);S.cash=0}
  log("🧑‍🏭 Employee wages: "+fmt$(wages)+" for "+x.employees+" staff.")}
 // crypto walk
 const oldP=x.cryptoPrice;x.cryptoPrice=Math.max(5,Math.round(x.cryptoPrice*rnd(.45,1.9)));
 if(x.crypto>0)log("🪙 Crypto "+fmt$(oldP)+" → "+fmt$(x.cryptoPrice)+". Holdings "+fmt$(x.crypto*x.cryptoPrice)+".");
 // beef heat & fan comments & chart history
 x.beef.heat=clamp(x.beef.heat-1,0,10);
 if(S.fans>100&&Math.random()<.7)addComment(pick(FAN_LINES));
 const best=[...S.songs,...S.albums].filter(r=>r.chart).sort((a,b)=>a.chart-b.chart)[0];
 x.chartHistory.push({age:S.age,year:S.year,best:best?best.chart:0,fans:S.fans,fame:Math.round(S.fame)});
 x.chartHistory=x.chartHistory.slice(-40);
 // seasonal flavour
 if(Math.random()<.35){const s=SEASONS[x.season];
  if(x.season===1&&S.fame>=20){const m=ri(5000,60000);S.cash+=m;x.festivals++;log(s+" Festival season cheque: +"+fmt$(m)+".")}
  else if(x.season===3){S.stats.happiness=clamp(S.stats.happiness+3);log(s+" Holiday season: family, food, catalogue streams up.")}
  else log(s+" New season, new sound brewing.")}
 // scandal / court / prison / rehab consequences
 if(x.prison>0){x.prison--;S.energy=Math.min(S.energy,25);S.stats.happiness=clamp(S.stats.happiness-8);S.stats.health=clamp(S.stats.health-4);
  log("⛓️ Serving time. "+x.prison+" year(s) left. Fans write letters; catalogue still streams.")}
 else if(x.scandalRisk>=6&&Math.random()<.45){x.scandals++;x.scandalRisk=0;
  const shield=x.team.pr?.45:0;const roll=Math.random();
  if(roll<.3+shield){const fine=ri(5000,80000)+S.fame*500;S.cash=Math.max(0,S.cash-fine);S.fame=clamp(S.fame-4);
   log("⚖️ SCANDAL: court settlement "+fmt$(fine)+". PR statement posted. Lesson expensive.")}
  else if(roll<.55){x.prison=ri(1,3);S.fame=clamp(S.fame-8);log("⛓️ SCANDAL: sentenced to "+x.prison+" year(s). The empire pauses.")}
  else{S.stats.health=clamp(S.stats.health-10);log("🌿 SCANDAL: public breakdown. Rehab recommended (Life tab).")}}
 else if(x.scandalRisk>0)x.scandalRisk=Math.max(0,x.scandalRisk-1);
 if(x.retired){S.fame=clamp(S.fame-rnd(.5,1.5));S.stats.happiness=clamp(S.stats.happiness+2)}
 if(!S.alive)recordLeaderboard();
}
function recordLeaderboard(){try{const key="alien-season-leaderboard";
 const list=JSON.parse(localStorage.getItem(key)||"[]");
 if(!list.some(e=>e.stage===S.stage&&e.age===S.age&&e.score===S.legacyScore)){
  list.push({stage:S.stage,age:S.age,score:S.legacyScore||legacyScore(),fans:S.fans,worth:Math.round(netWorth()),gen:S.generation});
  list.sort((a,b)=>b.score-a.score);localStorage.setItem(key,JSON.stringify(list.slice(0,20)))}}catch(e){}}
/* release hook: chart history, sample boost, fan comments */
const _release=release;
release=function(type,opts){const before=catalogueSize();_release(type,opts);
 if(catalogueSize()>before){const rec=(type==="album"?S.albums:S.songs)[0];
  if(S.flags.sampleBoost){const extra=Math.round(rec.streams*.15);rec.streams+=extra;S.flags.sampleBoost=0;
   log("🎼 Sample boost: +"+fmtN(extra)+" streams on '"+rec.title+"'.")}
  X().chartHistory.push({age:S.age,year:S.year,best:rec.chart||0,title:rec.title,fans:S.fans,fame:Math.round(S.fame)});
  addComment(rec.chart&&rec.chart<=10?"#"+rec.chart+" on the chart!! We did that 🏆":pick(FAN_LINES));save()}};

/* ---------- Settings: themes, language, avatar, mods, scenarios ---------- */
const THEMES={gold:"🌟 Gold Season",violet:"🔮 Violet Haze",emerald:"💚 Emerald",crimson:"🩸 Crimson",mono:"◼️ Mono",light:"☀️ Daylight"};
function applyPrefs(){try{document.body.dataset=document.body.dataset||{};document.body.dataset.theme=prefs.theme||"gold";
 document.body.classList.toggle("big-text",!!prefs.bigText)}catch(e){}
 if(S){const x=X();x.theme=prefs.theme||"gold";x.lang=prefs.lang||"en";x.bigText=!!prefs.bigText}}
function setTheme(t){prefs.theme=t;localStorage.setItem(PREF_KEY,JSON.stringify(prefs));applyPrefs();save();render();toast(THEMES[t])}
function toggleLang(){prefs.lang=prefs.lang==="pcm"?"en":"pcm";localStorage.setItem(PREF_KEY,JSON.stringify(prefs));
 applyPrefs();save();render();toast(prefs.lang==="pcm"?"Pidgin mode don land 🇳🇬":"English mode")}
function toggleBigText(){prefs.bigText=!prefs.bigText;localStorage.setItem(PREF_KEY,JSON.stringify(prefs));applyPrefs();save();render()}
const PCM={"Life":"Life","Music":"Music","Career":"Work","Social":"People","Assets":"Money","Legacy":"Legacy","Empire":"Empire",
 "AGE UP +1 YEAR":"AGE UP +1 YEAR 🎂","Life journal":"Life tori","Quests":"Missions","People":"Your people",
 "Studio & releases":"Studio & drops","Discography":"Your records","Money & assets":"Money & property","Rivals & trend":"Rivals & wetin dey trend"};
function applyLang(){if(prefs.lang!=="pcm")return;
 $$(".tabs button").forEach(b=>{if(PCM[b.textContent.trim()])b.textContent=PCM[b.textContent.trim()]});
 const age=$("#ageBtn");if(age)age.textContent="AGE UP +1 YEAR 🎂";
 $$("#tabContent h3").forEach(h=>{const t=h.textContent.trim();Object.keys(PCM).forEach(k=>{if(t.includes(k))h.textContent=h.textContent.replace(k,PCM[k])})})}
function avatarCreator(){const fits=["","🧢","👑","🕶️","🎧","💎","🔥","🦋","🌙"];
 showModal("<h2>🎨 Avatar creator</h2><p>Face, frame colour and fit. Cosmetics are free — expression shouldn't cost.</p>"+
 "<label>Face</label><div class='avatar-picker'>"+AVATARS.map(a=>"<button type='button' onclick=\"setAvatarFace('"+a+"')\" class='"+(S.avatar===a?"sel":"")+"'>"+a+"</button>").join("")+"</div>"+
 "<label>Fit / accessory</label><div class='avatar-picker'>"+fits.map(f=>"<button type='button' onclick=\"setAvatarFit('"+f+"')\" class='"+((prefs.avatarFit||"")===f?"sel":"")+"'>"+(f||"—")+"</button>").join("")+"</div>"+
 "<label>Frame colour</label><div class='avatar-picker'>"+["#f5c542","#8b5cf6","#34d399","#fb7185","#38bdf8","#ffffff"].map(c=>"<button type='button' style='background:"+c+"' onclick=\"setAvatarFrame('"+c+"')\" aria-label='Frame "+c+"'></button>").join("")+"</div>"+
 "<button class='primary big' onclick='closeModal();render()'>Looking fresh ✨</button>")}
function setAvatarFace(a){S.avatar=a;save();avatarCreator()}
function setAvatarFit(f){prefs.avatarFit=f;localStorage.setItem(PREF_KEY,JSON.stringify(prefs));save();avatarCreator()}
function setAvatarFrame(c){prefs.avatarFrame=c;localStorage.setItem(PREF_KEY,JSON.stringify(prefs));save();avatarCreator()}
function scenarioMenu(){showModal("<h2>🎬 Custom scenario (next life)</h2><p>Applies when you start a new life. Current: <b>"+SCENARIOS[prefs.scenario||"none"].name+"</b></p>"+
 Object.keys(SCENARIOS).map(k=>"<button class='choice' onclick=\"setScenario('"+k+"')\"><b>"+SCENARIOS[k].name+"</b><small>"+SCENARIOS[k].desc+"</small></button>").join(""))}
function setScenario(k){prefs.scenario=k;localStorage.setItem(PREF_KEY,JSON.stringify(prefs));closeModal();toast("Scenario: "+SCENARIOS[k].name);render()}
function dailyMenu(){const d=dailyChallengeInfo();
 showModal("<h2>📅 Daily challenge · "+d.seed+"</h2><p>Same starting hand for everyone today (offline-comparable):</p>"+
 "<div class='kv'><div><small>Hometown</small><strong>"+d.town+"</strong></div><div><small>Genre</small><strong>"+d.genre+"</strong></div>"+
 "<div><small>Trait</small><strong>"+d.trait+"</strong></div><div><small>Scenario</small><strong>"+SCENARIOS[d.scenario].name+"</strong></div></div>"+
 "<button class='primary big' onclick='startDaily()'>Start daily life (overwrites slot "+activeSlot()+")</button>"+
 "<button class='secondary big' onclick='closeModal()'>Not today</button>")}
function startDaily(){const d=dailyChallengeInfo();prefs.scenario=d.scenario;prefs.dailySeed=d.seed;
 localStorage.setItem(PREF_KEY,JSON.stringify(prefs));
 S=newLife({name:"Daily Challenger",stage:"DAILY "+d.seed.slice(5),town:d.town,genre:d.genre,trait:d.trait,difficulty:d.difficulty,avatar:"📅"});
 log("📅 Daily challenge "+d.seed+": "+d.town+" · "+d.genre+" · "+SCENARIOS[d.scenario].name+". Beat your friends' legacy score.");
 closeModal();tab="life";save();render();toast("📅 Daily life started")}
function exportMod(){const x=X();const mod={name:S.stage+" mod pack",version:1,cashMult:x.modCashMult,fanMult:x.modFanMult,era:x.era,theme:prefs.theme||"gold"};
 const blob=new Blob([JSON.stringify(mod,null,2)],{type:"application/json"});const a=document.createElement("a");
 a.href=URL.createObjectURL(blob);a.download="alien-season-mod.json";a.click();URL.revokeObjectURL(a.href)}
function importMod(){const inp=document.createElement("input");inp.type="file";inp.accept=".json,application/json";
 inp.onchange=()=>{const f=inp.files[0];if(!f)return;f.text().then(t=>{try{const m=JSON.parse(t);
  const x=X();x.modCashMult=Math.max(.5,Math.min(2,+m.cashMult||1));x.modFanMult=Math.max(.5,Math.min(2,+m.fanMult||1));
  if(ERAS.includes(m.era))x.era=m.era;if(THEMES[m.theme])prefs.theme=m.theme;
  x.mods.push(String(m.name||"Imported mod").slice(0,40));localStorage.setItem(PREF_KEY,JSON.stringify(prefs));
  applyPrefs();log("🧩 Mod pack loaded: "+x.mods[x.mods.length-1]+".");save();render();toast("🧩 Mod loaded")}catch(e){toast("Invalid mod file")}})};
 inp.click()}
function shareSave(){const txt="👽 "+S.stage+" · Age "+S.age+" · "+fmtN(S.fans)+" fans · Legacy "+legacyScore()+" · Alien Season (offline music life sim)";
 if(navigator.share)navigator.share({title:"Alien Season",text:txt}).catch(()=>{});
 else if(navigator.clipboard)navigator.clipboard.writeText(txt).then(()=>toast("Copied — share your legacy 📋"));
 else toast(txt)}

/* ---------- Render injection ---------- */
function meter(label,val,max=10){return "<div class='stat'><label><span>"+label+"</span><b>"+Math.round(val)+"/"+max+"</b></label><div class='bar'><i class='"+(val>=7?"low":val>=4?"":"good")+"' style='width:"+clamp(val/max*100)+"%'></i></div></div>"}
function empireHTML(){const x=X();
 return "<section class='card'><div class='section-head'><h3>🏢 Empire</h3><span class='chip gold'>"+x.era+" era · "+SEASONS[x.season]+"</span></div>"+
 "<div class='kv'><div><small>Fanbase tier</small><strong>"+fanTier()+"</strong></div><div><small>Next tier</small><strong style='font-size:14px'>"+nextFanTier()+"</strong></div>"+
 "<div><small>Businesses</small><strong>"+x.businesses.length+"</strong></div><div><small>Employees</small><strong>"+x.employees+"</strong></div>"+
 "<div><small>Label artists</small><strong>"+x.labelArtists+"</strong></div><div><small>Team cost/yr</small><strong>"+fmt$(teamCost())+"</strong></div>"+
 "<div><small>Crypto</small><strong>"+fmt$(x.crypto*x.cryptoPrice)+"</strong></div><div><small>Tour stamps</small><strong>"+x.tourStamps.length+"/16</strong></div></div>"+
 (x.businesses.length?"<ul class='list'>"+x.businesses.map(b=>"<li><div><b>"+b.icon+" "+esc(b.name)+"</b><small>Since age "+b.age+"</small></div><span>"+fmt$(b.value)+"</span></li>").join("")+"</ul>":"<p class='fine'>No businesses yet. Artist money → owner money starts here.</p>")+
 "<div class='stats' style='margin-top:12px'>"+meter("⚠️ Scandal risk",x.scandalRisk)+meter("🥊 Beef heat",x.beef.heat)+
 meter("🧑‍🤝‍🧑 Team built",Object.values(x.team).filter(Boolean).length,4)+meter("🎭 Era momentum",x.era==="Peak"?9:x.era==="Comeback"?8:5)+"</div>"+
 (x.prison?"<div class='note'>⛓️ Serving time: "+x.prison+" year(s) left. Actions limited.</div>":"")+
 (x.retired?"<div class='note'>🌅 Retired. Royalties flow; comeback available in Career.</div>":"")+
 "<h4>Team & empire moves</h4>"+actionsFor("empire")+"</section>"+
 "<section class='card'><h3>🗺️ Tour stamps</h3><div class='city-grid'>"+CITIES.map(c=>"<span class='stamp"+(x.tourStamps.includes(c)?" got":"")+"'>"+(x.tourStamps.includes(c)?"✓ ":"")+c+"</span>").join("")+"</div></section>"}
function familyTreeHTML(){const x=X();
 return "<section class='card'><h3>🌳 Family tree</h3><ul class='list'>"+
 S.people.map(p=>"<li><div><b>"+esc(p.name)+"</b><small>"+esc(p.role)+(p.role==="Spouse"&&x.partnerCareer?" · "+esc(x.partnerCareer):"")+"</small></div><span class='badge'>Bond "+Math.round(p.bond)+"</span></li>").join("")+
 x.kidsTalents.map((t,i)=>"<li><div><b>Child "+(i+1)+"</b><small>Talent: "+t+"</small></div><span class='badge'>Gen "+(S.generation+1)+"</span></li>").join("")+
 "</ul>"+(S.kids?"<p class='fine' style='text-align:left'>Your children can inherit the name, wealth and fans when you pass.</p>":"")+"</section>"}
function commentsHTML(){const x=X();if(!x.fanComments.length)return"";
 return "<section class='card'><h3>💬 Fan comments</h3>"+x.fanComments.slice(0,6).map(c=>"<div class='comment'><small>Age "+c.age+"</small>"+esc(c.txt)+"</div>").join("")+"</section>"}
function chartHistoryHTML(){const x=X();if(!x.chartHistory.length)return"";
 return "<section class='card'><h3>📈 Chart history</h3><ul class='list'>"+[...x.chartHistory].reverse().slice(0,10).map(h=>"<li><div><b>"+h.year+" · Age "+h.age+"</b><small>"+(h.title?esc(h.title)+" · ":"")+fmtN(h.fans||0)+" fans · fame "+(h.fame||0)+"</small></div>"+(h.best?"<span class='badge'>#"+h.best+"</span>":"<span class='badge'>—</span>")+"</li>").join("")+"</ul></section>"}
function leaderboardHTML(){let list=[];try{list=JSON.parse(localStorage.getItem("alien-season-leaderboard")||"[]")}catch(e){}
 return "<section class='card'><h3>🏅 Local leaderboard</h3>"+(list.length?"<ul class='list'>"+list.slice(0,10).map((e,i)=>"<li><div><b>"+(i+1)+". "+esc(e.stage)+"</b><small>Age "+e.age+" · Gen "+(e.gen||1)+" · "+fmtN(e.fans)+" fans</small></div><span class='badge'>"+e.score+"</span></li>").join("")+"</ul>":"<p class='fine'>Finish a life to enter the hall of fame. Fully offline, on this device.</p>")+"</section>"}
function settingsHTML(){return "<section class='card'><h3>🎨 Style & settings</h3>"+
 "<div class='seg'>"+Object.keys(THEMES).map(t=>"<button type='button' class='"+((prefs.theme||"gold")===t?"sel":"")+"' onclick=\"setTheme('"+t+"')\">"+THEMES[t]+"</button>").join("")+"</div>"+
 "<div class='actions' style='margin-top:12px'>"+
 "<button class='action' onclick='avatarCreator()'><b>🎨 Avatar creator</b><span>Face, fit, frame colour.</span><em>Free cosmetics</em></button>"+
 "<button class='action' onclick='toggleLang()'><b>🇳🇬 Pidgin / English</b><span>Switch interface flavour.</span><em>"+(prefs.lang==="pcm"?"Pidgin on":"English on")+"</em></button>"+
 "<button class='action' onclick='toggleBigText()'><b>🔠 Larger text</b><span>Accessibility mode.</span><em>"+(prefs.bigText?"On":"Off")+"</em></button>"+
 "<button class='action' onclick='scenarioMenu()'><b>🎬 Custom scenario</b><span>Next life modifiers.</span><em>"+SCENARIOS[prefs.scenario||"none"].name+"</em></button>"+
 "<button class='action' onclick='dailyMenu()'><b>📅 Daily challenge</b><span>Seeded life, same for everyone today.</span><em>"+dailyChallengeInfo().seed+"</em></button>"+
 "<button class='action' onclick='shareSave()'><b>📤 Share legacy</b><span>Share sheet / copy your stats.</span><em>Offline</em></button>"+
 "<button class='action' onclick='exportMod()'><b>🧩 Export mod pack</b><span>Theme/era/multipliers as a file.</span><em>JSON</em></button>"+
 "<button class='action' onclick='importMod()'><b>🧩 Import mod pack</b><span>Load a friend's mod pack.</span><em>Safe clamps</em></button>"+
 "</div></section>"}
const _render=render;
render=function(){if(!S){_render();return}const x=X();_render();
 const chips=$("#profileChips");
 if(chips)chips.innerHTML+="<span class='chip gold'>"+x.era+" era</span><span class='chip'>"+SEASONS[x.season]+"</span><span class='chip'>"+fanTier()+"</span>"+(x.retired?"<span class='chip'>🌅 Retired</span>":"")+(x.prison?"<span class='chip'>⛓️ Prison</span>":"");
 const av=$("#avatar");if(av){av.textContent=(S.avatar||"🎙️")+(prefs.avatarFit||"");av.style.borderColor=prefs.avatarFrame||"#f5c542";av.style.borderWidth="3px"}
 const c=$("#tabContent");if(!c)return;
 if(tab==="empire")c.innerHTML=empireHTML();
 else if(tab==="life")c.innerHTML+="<section class='card'><h3>🎭 Era & season</h3><p class='fine' style='text-align:left'><b>"+x.era+" era</b> · "+SEASONS[x.season]+" · Fanbase: <b>"+fanTier()+"</b> ("+nextFanTier()+")"+(x.scenario&&x.scenario!=="none"?" · Scenario: "+SCENARIOS[x.scenario].name:"")+(x.dailySeed?" · 📅 Daily "+x.dailySeed:"")+"</p><div class='actions'><button class='action' onclick=\"doAction('eraShift')\"><b>🎭 Shift era</b><span>Reinvent the story.</span><em>⚡14 · age 14+</em></button><button class='action' onclick='dailyMenu()'><b>📅 Daily challenge</b><span>Seeded life for today.</span><em>Free to view</em></button></div></section>"+commentsHTML();
 else if(tab==="music")c.innerHTML+=chartHistoryHTML()+commentsHTML();
 else if(tab==="social")c.innerHTML+=familyTreeHTML()+commentsHTML();
 else if(tab==="assets")c.innerHTML+="<section class='card'><h3>🏢 Empire snapshot</h3><p class='fine' style='text-align:left'>"+x.businesses.length+" businesses · "+x.employees+" employees · "+x.labelArtists+" label artists · team "+fmt$(teamCost())+"/yr. Full controls in the <b>Empire</b> tab.</p></section>";
 else if(tab==="legacy")c.innerHTML+=leaderboardHTML()+settingsHTML();
 applyLang();
};
/* create-screen additions: scenario + daily */
function injectCreate(){try{const form=$("#createForm");if(!form||!form.querySelector||$("#scenarioRow"))return;
 const div=document.createElement("div");div.id="scenarioRow";
 div.innerHTML="<label>Scenario<select id='scenarioInput'>"+Object.keys(SCENARIOS).map(k=>"<option value='"+k+"' "+((prefs.scenario||"none")===k?"selected":"")+">"+SCENARIOS[k].name+" — "+SCENARIOS[k].desc+"</option>").join("")+"</select></label>"+
 "<button class='secondary big' type='button' id='dailyBtn'>📅 Daily challenge life</button>";
 const submit=form.querySelector("button[type=submit]");form.insertBefore(div,submit);
 const sel=$("#scenarioInput");if(sel)sel.addEventListener("change",()=>{prefs.scenario=sel.value;localStorage.setItem(PREF_KEY,JSON.stringify(prefs))});
 const db=$("#dailyBtn");if(db)db.addEventListener("click",dailyMenu)}catch(e){}}
applyPrefs();injectCreate();
Object.assign(window,{confirmDiss,lyricPick,rhythmTap,confirmSetlist,doEra,awardReveal,awardSpeech,acceptBid,
 confirmWorldTour,launchBiz,cryptoTrade,cryptoSell,setTheme,toggleLang,toggleBigText,avatarCreator,setAvatarFace,
 setAvatarFit,setAvatarFrame,scenarioMenu,setScenario,dailyMenu,startDaily,exportMod,importMod,shareSave,X,fanTier});
