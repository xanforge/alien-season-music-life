"use strict";
/* Alien Season v6.2.0 — "First Week / Dev-to-Artist".
   Player-facing retention + reach, minimal-risk wrapper in the same
   style as soundtrack.js / v6.js: no core rewrites, old saves migrate
   silently in place (S.v62), everything offline, no external libs.
   - First-week goals checklist (dismissible, persisted in the save)
   - Daily 16 Bars streak, Open Verse collab, Static In My Shadow era
   - Week in Review share card (Web Share + copy-text fallback)
   BX branding only. Honest monetization untouched (js/config.js). */
const V62_VERSION=1;
const SHARE_LINKS_URL="https://alien-season.vercel.app/links";
const SHARE_ITCH_URL="https://blxkheartedxvn.itch.io/alien-season";
function defaultV62(){return{version:V62_VERSION,
 goals:{dismissed:false,done:{},demoRecorded:false,celebrated:false},
 bars:{streak:0,best:0,total:0,lastWeekIndex:-9999},
 openVerse:{done:0,lastWeekIndex:-9999,lastPartner:""},
 shadow:{seen:false,choice:""},
 shares:0}}
function V62(){if(!S)return defaultV62();
 const fresh=!S.v62||typeof S.v62!=="object";
 if(fresh)S.v62=defaultV62();
 const d=defaultV62();
 for(const k in d){if(S.v62[k]===undefined)S.v62[k]=d[k];
  else if(d[k]&&typeof d[k]==="object"&&!Array.isArray(d[k]))
   for(const j in d[k])if(S.v62[k][j]===undefined)S.v62[k][j]=d[k][j]}
 S.v62.version=V62_VERSION;
 /* silent migration: a veteran save (8+ weeks in) is not nagged with a
    first-week checklist it has long outgrown */
 if(fresh&&typeof MLS==="function"&&S.mls&&MLS().weekIndex>=8)
  S.v62.goals.dismissed=true;
 return S.v62}
/* fresh lives start with the checklist; loaded lives migrate via V62() */
if(typeof newLife==="function"){const _v62NewLife=newLife;
 newLife=function(o){const s=_v62NewLife(o);const keep=S;S=s;
  s.v62=defaultV62();S=keep;return s}}
if(typeof ensureFields==="function"){const _v62Ensure=ensureFields;
 ensureFields=function(s){s=_v62Ensure(s);
  if(s){const keep=S;S=s;try{V62()}catch(e){}S=keep}return s}}

/* ---------- First-week goals ---------- */
function firstWeekGoals(){
 const v=V62(),m=(typeof MLS==="function")?MLS():{weekIndex:0};
 const catalogue=(S.songs?S.songs.length:0)+(S.albums?S.albums.length:0);
 return[
  {id:"demo",icon:"🎙️",name:"Record your first demo",
   hint:S.age<12?"Train voice or write songs to lay the foundation"
     :"Daily 16 Bars, freestyle, or write — get a take down",
   prog:(v.goals.demoRecorded||catalogue>0)?1:0,goal:1},
  {id:"release",icon:"🎵",name:"Release your first record",
   hint:S.age<12?"Releases unlock at age 12 — train until then"
     :"Studio → Write a song (⚡18)",
   prog:Math.min(catalogue,1),goal:1},
  {id:"fans",icon:"👥",name:"Gain your first 100 fans",
   hint:"Post content, freestyle, or promo your release",
   prog:Math.min(S.fans||0,100),goal:100},
  {id:"week",icon:"🗓️",name:"Finish your first week",
   hint:"Spend energy, then tap FINISH NEXT WEEK",
   prog:Math.min(m.weekIndex||0,1),goal:1}]}
function syncFirstWeekGoals(silent){
 if(!S)return 0;const v=V62();let newly=0;
 firstWeekGoals().forEach(g=>{
  if(g.prog>=g.goal&&!v.goals.done[g.id]){v.goals.done[g.id]=S.age;newly++;
   if(!silent&&typeof log==="function")
    log("✅ First-week goal complete: "+g.name+".")}});
 const all=firstWeekGoals().every(g=>v.goals.done[g.id]);
 if(all&&!v.goals.celebrated){v.goals.celebrated=true;
  if(!silent){if(typeof log==="function")
    log("👽 First week complete. The Season is yours now — keep releasing, keep the streak alive.");
   if(typeof toast==="function")toast("👽 First-week goals complete!")}}
 return newly}
function firstActionHint(){
 const goals=firstWeekGoals(),next=goals.find(g=>g.prog<g.goal);
 if(!next)return"All first-week goals done — chase the charts, a feature, or a 7-week 16 Bars streak.";
 if(next.id==="demo")return"Start here: "+(S.age>=12
  ?"tap Daily 16 Bars below (⚡7) to record your first demo."
  :"train voice or write songs below — your first demo starts there.");
 if(next.id==="release")return S.age>=12
  ?"Next move: Studio → Write a song (⚡18) to release your first record."
  :"Next move: keep training — releases unlock at age 12.";
 if(next.id==="fans")return"Next move: post content or run promo to reach 100 fans ("+
  fmtN(S.fans||0)+" so far).";
 return"Next move: spend your energy, then tap FINISH NEXT WEEK to bank the week."}
function firstWeekHTML(){
 const v=V62();if(v.goals.dismissed)return"";
 const goals=firstWeekGoals();
 const done=goals.filter(g=>g.prog>=g.goal).length;
 const rows=goals.map(g=>{const ok=g.prog>=g.goal;
  const pct=Math.round(Math.min(g.prog,g.goal)/g.goal*100);
  return"<div class='goal-row"+(ok?" done":"")+"'>"+
   "<span class='goal-check' aria-hidden='true'>"+(ok?"✅":g.icon)+"</span>"+
   "<span class='goal-main'><b>"+esc(g.name)+"</b><small>"+esc(g.hint)+
   " · "+fmtN(Math.min(g.prog,g.goal))+" / "+fmtN(g.goal)+"</small>"+
   "<span class='qbar' role='progressbar' aria-valuenow='"+pct+
   "' aria-valuemin='0' aria-valuemax='100' aria-label='"+esc(g.name)+"'>"+
   "<i style='width:"+pct+"%'></i></span></span></div>"}).join("");
 return"<section class='card first-week' aria-label='First-week goals'>"+
  "<div class='section-head'><h3>👽 Your first week</h3>"+
  "<span class='chip gold'>"+done+" / "+goals.length+" done</span>"+
  "<button class='ghost small goal-dismiss' onclick='dismissFirstWeek()' "+
  "aria-label='Dismiss first-week goals'>Dismiss</button></div>"+
  "<p class='first-action'>"+esc(firstActionHint())+"</p>"+rows+"</section>"}
function dismissFirstWeek(){V62().goals.dismissed=true;save();render()}

/* ---------- Dev-to-artist actions ---------- */
function weekIndexNow(){return(typeof MLS==="function")?MLS().weekIndex:0}
function daily16Bars(){
 const v=V62(),now=weekIndexNow(),b=v.bars;
 v.goals.demoRecorded=true;
 S.skills.writing=clamp(S.skills.writing+rnd(1.5,4)*traitMult("writing"));
 S.skills.stage=clamp(S.skills.stage+rnd(.5,2));
 if(b.lastWeekIndex===now){
  log("🎤 Daily 16 Bars: extra reps logged. Streak already counted this week ("+
   b.streak+" week"+(b.streak===1?"":"s")+").");
  return b.streak}
 b.streak=(b.lastWeekIndex===now-1)?b.streak+1:1;
 b.best=Math.max(b.best,b.streak);b.total++;b.lastWeekIndex=now;
 const fans=Math.round(ri(5,45)+Math.min(b.streak,14)*7+S.fame*1.5);
 gainFans(fans);S.fame=clamp(S.fame+rnd(.02,.12)+Math.min(b.streak,10)*.01);
 const milestone=[3,7,14,30].includes(b.streak);
 log("🎤 Daily 16 Bars recorded — "+b.streak+"-week streak"+
  (milestone?" 🔥 milestone!":"")+". +"+fmtN(fans)+" fans. Pen getting sharper.");
 if(milestone&&typeof toast==="function")
  toast("🔥 "+b.streak+"-week 16 Bars streak!");
 return b.streak}
function openVerseCollab(){
 const v=V62(),now=weekIndexNow(),ov=v.openVerse;
 if(now-ov.lastWeekIndex<4){
  refundEnergy();
  toast("🎧 Open Verse cools down — try again in "+
   (4-(now-ov.lastWeekIndex))+" week(s). Energy refunded.");
  return false}
 let partner="a bedroom producer with a golden ear",bondGain=0;
 if(typeof rosterSorted==="function"){
  const pool=rosterSorted().filter(a=>!a.retired&&
   Math.abs(a.fame-S.fame)<=35).slice(0,40);
  const a=pool.length?pick(pool):null;
  if(a){partner=a.name;a.bond=clamp((a.bond||20)+ri(6,16));bondGain=a.bond}}
 const quality=clamp(skillAvg()*1.1+rnd(-10,22)+(S.genre===S.trend?6:0));
 const fans=Math.round((ri(80,600)+Math.sqrt(Math.max(0,S.fans))*rnd(3,10))*(quality>=70?rnd(2,4):1));
 const cash=Math.round(fans*rnd(.2,1.2)*traitMult("money"));
 gainFans(fans);S.cash+=cash;S.fame=clamp(S.fame+rnd(.3,1.6));
 if(typeof MLS==="function")MLS().buzz=clamp(MLS().buzz+ri(2,7));
 ov.done++;ov.lastWeekIndex=now;ov.lastPartner=partner;
 log("🎧 Open Verse collab with "+partner+" — your 16 travelled. +"+
  fmtN(fans)+" fans, +"+fmt$(cash)+(quality>=70?". The verse went viral in the comments.":"."));
 if(typeof pushNews==="function")
  pushNews(S.stage+" jumps on an open verse with "+partner+" — fans approve.");
 return true}
function shadowEraMenu(){
 const v=V62();
 if(v.shadow.seen){
  S.stats.happiness=clamp(S.stats.happiness+rnd(2,5));
  S.skills.writing=clamp(S.skills.writing+rnd(.5,2)*traitMult("writing"));
  log("🌑 Static In My Shadow era: you revisited the dark chapter and came back with a hook.");
  return true}
 showModal("<h2>🌑 Static In My Shadow — the era</h2>"+
  "<p>Every artist has a shadow season: the static, the doubt, the "+
  "quiet room. Yours is here. How do you carry it?</p>"+
  "<button class='choice' onclick=\"chooseShadowEra('embrace')\"><b>Embrace the shadow</b>"+
  "<small>Write it raw. Songwriting up, core fans lock in.</small></button>"+
  "<button class='choice' onclick=\"chooseShadowEra('signal')\"><b>Turn static into signal</b>"+
  "<small>Post through it. Buzz and reach up, energy spent in public.</small></button>"+
  "<button class='choice' onclick=\"chooseShadowEra('peace')\"><b>Protect your peace</b>"+
  "<small>Step back, heal, return sharper. Happiness + health up.</small></button>"+
  "<button class='choice' onclick='cancelMenu()'><b>Not yet</b>"+
  "<small>Refund energy — the era can wait</small></button>",true);
 return true}
function chooseShadowEra(choice){
 const v=V62();if(v.shadow.seen){closeModal();return false}
 v.shadow.seen=true;v.shadow.choice=choice;
 if(choice==="embrace"){
  S.skills.writing=clamp(S.skills.writing+rnd(3,7)*traitMult("writing"));
  gainFans(ri(150,900)+S.fame*20);
  log("🌑 Static In My Shadow era: you embraced the shadow and wrote the truest verse of your life.");}
 else if(choice==="signal"){
  gainFans(ri(300,1600)+S.fame*35);S.fame=clamp(S.fame+rnd(.5,2));
  if(typeof MLS==="function")MLS().buzz=clamp(MLS().buzz+ri(4,10));
  log("🌑 Static In My Shadow era: you turned the static into signal — the timeline felt it.");}
 else{
  S.stats.happiness=clamp(S.stats.happiness+rnd(6,12));
  S.stats.health=clamp(S.stats.health+rnd(2,6));
  log("🌑 Static In My Shadow era: you protected your peace. The shadow passes; the artist remains.");}
 closeModal();jingle([440,587,880]);buzz(20);
 checkProgress();save();render();return true}
if(typeof ENERGY_COSTS!=="undefined")
 Object.assign(ENERGY_COSTS,{daily16:7,openVerse:12,shadowEra:9});
Object.assign(ACTIONS,{
 daily16:{tab:"music",icon:"🎤",name:"Daily 16 Bars",
  desc:"Record 16 bars. Weekly streak = sharper pen, loyal fans.",
  min:12,fn(){daily16Bars()}},
 openVerse:{tab:"social",icon:"🎧",name:"Open Verse collab",
  desc:"Jump on another artist's open verse. Needs a release; 4-week cooldown.",
  min:14,need:()=>(S.songs.length+S.albums.length)>=1,
  fn(){openVerseCollab()}},
 shadowEra:{tab:"music",icon:"🌑",name:"Static In My Shadow era",
  desc:"Face your shadow season. A story beat with three ways through.",
  min:14,need:()=>(S.songs.length+S.albums.length)>=1,
  fn(){shadowEraMenu()}}});
ACHIEVEMENTS.push(
 {id:"bars7",icon:"🔥",name:"16 Bars Faithful",
  desc:"Hold a 7-week Daily 16 Bars streak",test:()=>V62().bars.best>=7},
 {id:"openVerse1",icon:"🎧",name:"Verse Traveller",
  desc:"Complete an Open Verse collab",test:()=>V62().openVerse.done>=1},
 {id:"shadowEra",icon:"🌑",name:"Through The Static",
  desc:"Live the Static In My Shadow era",test:()=>V62().shadow.seen});
QUESTS.push(
 {id:"qBars",icon:"🎤",name:"Daily 16 Bars",desc:"Build a 4-week 16 Bars streak",
  goal:4,prog:()=>V62().bars.best,reward:1500,rewardTxt:"$1,500"},
 {id:"qOpenVerse",icon:"🎧",name:"Open verse, open doors",
  desc:"Complete 2 Open Verse collabs",goal:2,
  prog:()=>V62().openVerse.done,reward:3000,rewardTxt:"$3,000"});

/* demo goal also counts honest training reps, not only the new action */
if(typeof doAction==="function"){const _v62DoAction=doAction;
 doAction=function(key){_v62DoAction(key);
  if(S&&["write","produce","freestyle","daily16"].includes(key)){
   const v=V62();
   if(!v.goals.demoRecorded){v.goals.demoRecorded=true;save()}}
  if(S)syncFirstWeekGoals()}}

/* ---------- Week in Review share card ---------- */
function weekShareData(r){
 const m=(typeof MLS==="function")?MLS():{};
 r=r||m.lastReview||{week:m.week||1,year:S.year,streams:0,newFans:0,
  totalFans:S.fans,buzz:m.buzz||0,topTitle:null};
 return{stage:S.stage,week:r.week,year:r.year,month:r.month||"",
  streams:r.streams||0,newFans:r.newFans||0,
  totalFans:r.totalFans!==undefined?r.totalFans:S.fans,
  buzz:r.buzz!==undefined?r.buzz:(m.buzz||0),
  topTitle:r.topTitle||null,
  tier:(typeof tierFor==="function")?tierFor(S.fame,S.fans):careerTier(),
  streak:V62().bars.streak}}
function weekShareText(r){
 const d=weekShareData(r);
 const lines=["👽 ALIEN SEASON — Week in Review",
  d.stage+" · "+(d.month?d.month+" ":"")+d.year+" · Week "+d.week,
  "🎧 "+fmtN(d.streams)+" streams this week",
  "👥 "+(d.newFans>=0?"+":"")+fmtN(d.newFans)+" new fans ("+
   fmtN(d.totalFans)+" total)",
  "🔥 Buzz "+d.buzz+"/100 · "+d.tier+" tier"];
 if(d.topTitle)lines.push("🏆 Top record: "+d.topTitle);
 if(d.streak>=2)lines.push("🎤 Daily 16 Bars streak: "+d.streak+" weeks");
 lines.push("BX · Play free: "+SHARE_ITCH_URL,
  "All links: "+SHARE_LINKS_URL);
 return lines.join("\n")}
function weekShareCardHTML(r){
 const d=weekShareData(r);
 return"<section class='share-card' aria-label='Week in Review share card'>"+
  "<div class='share-card-head'><span class='bx-mark' aria-hidden='true'>BX</span>"+
  "<span><b>ALIEN SEASON</b><small>Week in Review</small></span>"+
  "<span class='share-week'>W"+d.week+"</span></div>"+
  "<h3>"+esc(d.stage)+"</h3>"+
  "<p class='share-sub'>"+esc((d.month?d.month+" ":"")+d.year)+
  " · "+esc(d.tier)+" tier</p>"+
  "<div class='share-grid'>"+
  "<div><small>🎧 Streams</small><b>"+fmtN(d.streams)+"</b></div>"+
  "<div><small>👥 New fans</small><b>"+(d.newFans>=0?"+":"")+
   fmtN(d.newFans)+"</b></div>"+
  "<div><small>👥 Total fans</small><b>"+fmtN(d.totalFans)+"</b></div>"+
  "<div><small>🔥 Buzz</small><b>"+d.buzz+"/100</b></div></div>"+
  (d.topTitle?"<p class='share-top'>🏆 Top record: <b>"+
   esc(d.topTitle)+"</b></p>":"")+
  (d.streak>=2?"<p class='share-top'>🎤 Daily 16 Bars streak: <b>"+
   d.streak+" weeks</b></p>":"")+
  "<p class='share-urls'>"+SHARE_ITCH_URL+"<br>"+SHARE_LINKS_URL+"</p>"+
  "<div class='share-actions'>"+
  "<button class='primary' onclick='shareWeekCard()'>📤 Share card</button>"+
  "<button class='secondary' onclick='copyWeekCard()'>📋 Copy text</button>"+
  "</div><p class='fine'>Screenshot this card, or share the text — "+
  "no account, works offline.</p></section>"}
function copyWeekCard(){
 const text=weekShareText(window._review);
 const done=()=>{V62().shares++;save();
  toast("📋 Week card copied — paste it anywhere")};
 if(navigator.clipboard&&navigator.clipboard.writeText){
  const p=navigator.clipboard.writeText(text);
  if(p&&p.then)p.then(done).catch(()=>fallbackCopyWeekCard(text));
  else done();
 }else fallbackCopyWeekCard(text);
 return text}
function fallbackCopyWeekCard(text){
 showModal("<h2>📋 Copy your week card</h2>"+
  "<p>Select all and copy — then paste it anywhere.</p>"+
  "<textarea class='text-input share-textarea' readonly rows='9' "+
  "aria-label='Week in Review share text'>"+esc(text)+"</textarea>"+
  "<button class='choice' onclick='closeModal()'><b>Close</b></button>")}
function shareWeekCard(){
 const text=weekShareText(window._review);
 if(navigator.share){
  const p=navigator.share({title:"Alien Season — Week in Review",
   text,url:SHARE_LINKS_URL});
  if(p&&p.then)p.then(()=>{V62().shares++;save()}).catch(()=>{});
  return text}
 return copyWeekCard()}
/* share card inside the Week in Review modal (screenshot-friendly) */
if(typeof renderReviewPage==="function"){
 const _v62RenderReview=renderReviewPage;
 renderReviewPage=function(){_v62RenderReview();
  try{const body=document.querySelector("#modalBody");
   if(body&&window._review)
    body.innerHTML+=weekShareCardHTML(window._review)}catch(e){}}}

/* ---------- Home injection + clearer stat feedback ---------- */
function devArtistHTML(){
 const v=V62();
 return"<section class='card dev-artist'><div class='section-head'>"+
  "<h3>🎤 Dev → Artist</h3><span class='chip gold'>🔥 "+
  v.bars.streak+"-week streak</span></div>"+
  "<p class='fine' style='text-align:left'>Built in public, lived in "+
  "public: daily bars, open verses, and the shadow era.</p>"+
  "<div class='actions'>"+["daily16","openVerse","shadowEra"]
   .map(actionBtn).join("")+"</div></section>"}
if(typeof bar==="function"){const _v62Bar=bar;
 bar=function(label,val){const word=val<30?"Low":val<55?"Building":
   val<75?"Strong":"Elite";
  return"<div class='stat'><label><span>"+label+"</span>"+
   "<b>"+Math.round(val)+" <small class='stat-word'>"+word+"</small></b></label>"+
   "<div class='bar' role='meter' aria-label='"+esc(label)+
   "' aria-valuenow='"+Math.round(clamp(val))+
   "' aria-valuemin='0' aria-valuemax='100'><i class='"+
   (val<30?"low":val>70?"good":"")+"' style='width:"+clamp(val)+
   "%'></i></div></div>"}}
if(typeof checkProgress==="function"){const _v62Check=checkProgress;
 checkProgress=function(silent){_v62Check(silent);
  try{syncFirstWeekGoals(silent)}catch(e){}}}
if(typeof render==="function"){const _v62Render=render;
 render=function(){_v62Render();if(!S)return;
  try{V62();syncFirstWeekGoals(true);
   const view=(typeof TAB_MAP!=="undefined"&&TAB_MAP[tab])||tab;
   const c=document.querySelector("#tabContent");
   if(c&&c.innerHTML!==undefined&&view==="home"){
    c.innerHTML=firstWeekHTML()+devArtistHTML()+c.innerHTML;
    const m=(typeof MLS==="function")?MLS():null;
    if(m&&m.lastReview)c.innerHTML+=weekShareCardHTML(m.lastReview)}
  }catch(e){}}}
Object.assign(window,{V62,firstWeekGoals,firstWeekHTML,firstActionHint,
 dismissFirstWeek,syncFirstWeekGoals,daily16Bars,openVerseCollab,
 shadowEraMenu,chooseShadowEra,weekShareData,weekShareText,
 weekShareCardHTML,shareWeekCard,copyWeekCard,devArtistHTML,
 SHARE_LINKS_URL,SHARE_ITCH_URL});
