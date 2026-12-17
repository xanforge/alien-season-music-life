"use strict";
/* Alien Season v6.4.0 — Feel / Depth / Retention.
   Wrapper module in the v62/v63 style: no core rewrites, old saves
   migrate silently (S.v64), fully offline, no external libs, no fake
   cloud/push/checkout. All artists/producers are fictional. */
const V64_VERSION=1;
const _c64=(v,lo,hi,def)=>{const n=+v;return isFinite(n)?Math.max(lo,Math.min(hi,n)):def};
const _s64=(v,max)=>typeof v==="string"?v.trim().slice(0,max):"";
const _i64=(v,lo,hi,def)=>Math.round(_c64(v,lo,hi,def));
function _hash64(str){let h=2166136261;const s=String(str||"");
 for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}
 return(h>>>0)}
function _rng64(seed){let a=_hash64(seed)||1;return()=>{
 a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);
 t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function defaultV64(){return{version:V64_VERSION,
 fanbase:{dayOnes:0,casuals:0,loyalty:55,hype:35,syncedFans:-1},
 rivals:{mainId:"",heat:0,lastDissWeek:-999,dissWins:0,dissLosses:0,
  chart:[],history:[],battleWins:0,pendingDrop:null},
 producers:{chemistry:{},sessions:0,pendingBeat:null,auctionWeek:-999,
  auction:[],claims:0,cleared:0},
 contract:{negotiations:0,lastDeal:null},
 daily:{lastDate:"",streak:0,best:0,claimedDate:"",totalClaims:0},
 weekly:{weekIndex:-999,metric:"fans",base:0,target:0,claimed:false,
  points:0,seasonsDone:0},
 challenges:[],feedback:[],firstTen:[],
 reminder:{enabled:false,dropDate:"",title:"",lastNotified:""},
 covers:0,chartStings:0}}
function _san64(v){
 const d=defaultV64();if(!v||typeof v!=="object"||Array.isArray(v))return d;
 const o=Object.assign(d,v);
 o.fanbase=Object.assign(d.fanbase,v.fanbase||{});
 o.fanbase.dayOnes=_i64(o.fanbase.dayOnes,0,1e9,0);
 o.fanbase.casuals=_i64(o.fanbase.casuals,0,1e9,0);
 o.fanbase.loyalty=_c64(o.fanbase.loyalty,0,100,55);
 o.fanbase.hype=_c64(o.fanbase.hype,0,100,35);
 o.rivals=Object.assign(d.rivals,v.rivals||{});
 o.rivals.heat=_c64(o.rivals.heat,0,100,0);
 o.rivals.chart=Array.isArray(o.rivals.chart)?o.rivals.chart.slice(0,10):[];
 o.rivals.history=Array.isArray(o.rivals.history)?o.rivals.history.slice(-12):[];
 o.producers=Object.assign(d.producers,v.producers||{});
 if(!o.producers.chemistry||typeof o.producers.chemistry!=="object")
  o.producers.chemistry={};
 o.producers.auction=Array.isArray(o.producers.auction)?o.producers.auction.slice(0,3):[];
 o.contract=Object.assign(d.contract,v.contract||{});
 o.daily=Object.assign(d.daily,v.daily||{});
 o.weekly=Object.assign(d.weekly,v.weekly||{});
 o.challenges=Array.isArray(o.challenges)?o.challenges.slice(0,8):[];
 o.feedback=Array.isArray(o.feedback)?o.feedback.slice(-20):[];
 o.firstTen=Array.isArray(o.firstTen)?o.firstTen.slice(0,10):[];
 o.reminder=Object.assign(d.reminder,v.reminder||{});
 o.version=V64_VERSION;return o}
function V64(){if(!S)return defaultV64();
 if(!S.v64||S.v64.version!==V64_VERSION)S.v64=_san64(S.v64);
 syncFanbase64();return S.v64}
if(typeof newLife==="function"){const _v64NewLife=newLife;
 newLife=function(o){const s=_v64NewLife(o);s.v64=defaultV64();return s}}
if(typeof ensureFields==="function"){const _v64Ensure=ensureFields;
 ensureFields=function(s){s=_v64Ensure(s);
  if(s)s.v64=_san64(s.v64);return s}}

/* ================= FEEL: sound design ================= */
function audioPrefs64(){let a=null;
 try{a=(typeof audioPrefs==="function")?audioPrefs():null}catch(e){}
 if(!a){if(!prefs.audio||typeof prefs.audio!=="object")
   prefs.audio={muted:false,vol:70,music:true,sfx:true};
  a=prefs.audio}
 if(a.ambience===undefined)a.ambience=false;
 if(a.ui===undefined)a.ui=true;return a}
function savePrefs64(){try{localStorage.setItem(PREF_KEY,JSON.stringify(prefs))}catch(e){}}
function soundAllowed64(kind){const a=audioPrefs64();
 if(!soundOn||a.muted)return false;
 if(kind==="ambience")return !!a.ambience;
 return a.sfx!==false&&a.ui!==false}
function _ctx64(){try{return(typeof audioCtx==="function")?audioCtx():null}catch(e){return null}}
function _out64(){try{return(typeof masterGain==="function")?masterGain():null}catch(e){return null}}
function _tone64(f,t,dur,vol,wave){const C=_ctx64(),out=_out64();if(!C||!out)return;
 const o=C.createOscillator(),g=C.createGain();o.type=wave||"triangle";
 o.frequency.value=f;g.gain.setValueAtTime(vol,t);
 g.gain.exponentialRampToValueAtTime(.001,t+dur);
 o.connect(g);g.connect(out);o.start(t);o.stop(t+dur+.03)}
function _noise64(t,dur,vol,freq,type){const C=_ctx64(),out=_out64();
 if(!C||!out||typeof noiseBuffer!=="function")return;
 const src=C.createBufferSource();src.buffer=noiseBuffer(C);
 const f=C.createBiquadFilter(),g=C.createGain();
 f.type=type||"bandpass";f.frequency.value=freq||1200;
 g.gain.setValueAtTime(vol,t);
 g.gain.exponentialRampToValueAtTime(.001,t+dur);
 src.connect(f);f.connect(g);g.connect(out);src.start(t);src.stop(t+dur+.05)}
function sfx64(name){
 if(name==="ambience")return startAmbience64();
 if(!soundAllowed64(name))return false;
 const C=_ctx64();if(!C)return false;const t=C.currentTime+.01;
 if(name==="click"){_tone64(740,t,.07,.045,"sine");_noise64(t,.04,.018,3200,"highpass")}
 else if(name==="crowd"){for(let i=0;i<7;i++)
   _noise64(t+i*.09,.5,.05+Math.random()*.04,700+Math.random()*700);
  [523,659,784].forEach((f,i)=>_tone64(f,t+i*.1,.35,.035))}
 else if(name==="chart"){/* chart-rise sting */
  [392,523,659,784,1047].forEach((f,i)=>_tone64(f,t+i*.09,.32,.07));
  _noise64(t+.35,.45,.035,2400,"highpass");
  if(S)V64().chartStings++}
 else if(name==="cash"){[988,1319,1568].forEach((f,i)=>_tone64(f,t+i*.07,.2,.055))}
 else if(name==="error"){[220,185].forEach((f,i)=>_tone64(f,t+i*.11,.22,.06,"sawtooth"))}
 else if(name==="release"){[440,554,659,880].forEach((f,i)=>_tone64(f,t+i*.1,.4,.06));
  _noise64(t+.2,.6,.03,1600)}
 else{_tone64(660,t,.12,.05)}
 return true}
let _amb64={on:false,nodes:null,timer:null};
function startAmbience64(){
 if(_amb64.on)return true;
 if(!soundAllowed64("ambience"))return false;
 const C=_ctx64(),out=_out64();
 if(!C||!out||typeof noiseBuffer!=="function")return false;
 /* studio room tone: filtered noise bed + soft occasional keys.
    Only ever starts from a user gesture (toggle/button). */
 const src=C.createBufferSource();src.buffer=noiseBuffer(C);src.loop=true;
 const f=C.createBiquadFilter();f.type="lowpass";f.frequency.value=420;
 const g=C.createGain();g.gain.value=.028;
 src.connect(f);f.connect(g);g.connect(out);src.start();
 _amb64={on:true,nodes:{src,g},timer:null};
 const plink=()=>{if(!_amb64.on)return;
  const scale=[262,311,349,392,466,523];
  _tone64(scale[Math.floor(Math.random()*scale.length)],
   C.currentTime+.02,1.1,.018,"sine");
  _amb64.timer=setTimeout(plink,2600+Math.random()*4200)};
 _amb64.timer=setTimeout(plink,900);return true}
function stopAmbience64(){if(_amb64.timer)clearTimeout(_amb64.timer);
 try{if(_amb64.nodes){_amb64.nodes.g.gain.value=0;
  _amb64.nodes.src.stop()}}catch(e){}
 _amb64={on:false,nodes:null,timer:null};return true}
function setAudio64(patch){const a=audioPrefs64();
 Object.assign(a,patch||{});
 if(a.vol!==undefined)a.vol=_i64(a.vol,0,100,70);
 soundOn=!a.muted;prefs.sound=soundOn;savePrefs64();
 try{if(typeof masterGain==="function")masterGain()}catch(e){}
 if(a.muted||!a.ambience)stopAmbience64();
 const b=document.querySelector("#soundBtn");
 if(b)b.textContent=soundOn?"♪":"∅";
 return a}
try{document.addEventListener("click",e=>{
 const t=e&&e.target;
 if(t&&t.closest&&t.closest("button,.choice,.action,.chip-btn"))
  sfx64("click")},true)}catch(e){}

/* avatar reactions + animated transitions (CSS in app.css) */
function avatarMood64(){if(!S)return{icon:"🎙️",label:"Ready",cls:"mood-ready"};
 const h=S.stats?S.stats.happiness:50,health=S.stats?S.stats.health:50;
 if(!S.alive)return{icon:"🕊️",label:"Legacy sealed",cls:"mood-legacy"};
 if(health<30)return{icon:"🥵",label:"Running on fumes",cls:"mood-tired"};
 if(S.fame>=55&&h>=55)return{icon:"👑",label:"Superstar energy",cls:"mood-star"};
 if(h>=75)return{icon:"🔥",label:"Locked in",cls:"mood-fire"};
 if(h<35)return{icon:"🌧️",label:"Heavy season",cls:"mood-low"};
 if(V64().rivals.heat>=55)return{icon:"⚔️",label:"Beef season",cls:"mood-beef"};
 return{icon:"🎙️",label:"Building",cls:"mood-ready"}}

/* ================= Cover art per release ================= */
const COVER_PALETTES64=[
 ["#0b0b16","#f5c542","#8b5cf6"],["#07131f","#38bdf8","#34d399"],
 ["#170b16","#fb7185","#f5c542"],["#0d160b","#a3e635","#facc15"],
 ["#160f07","#fb923c","#ef4444"],["#0b1026","#818cf8","#e879f9"],
 ["#101010","#ffffff","#f5c542"],["#071a18","#2dd4bf","#f472b6"]];
function coverArt64(title,stage,seedText){
 const seed=String(title||"Untitled")+"|"+String(stage||"")+"|"+String(seedText||"");
 const r=_rng64(seed),pal=COVER_PALETTES64[Math.floor(r()*COVER_PALETTES64.length)];
 const style=Math.floor(r()*4);
 const initials=String(stage||"AS").split(/\s+/).map(w=>w[0]||"")
  .join("").slice(0,2).toUpperCase()||"AS";
 let shapes="";
 if(style===0){for(let i=0;i<7;i++){const x=Math.round(r()*300);
   shapes+="<rect x='"+x+"' y='0' width='"+Math.round(6+r()*26)+
    "' height='300' fill='"+pal[1]+"' opacity='"+(.12+r()*.3).toFixed(2)+"'/>"}}
 else if(style===1){for(let i=0;i<6;i++)
   shapes+="<circle cx='"+Math.round(r()*300)+"' cy='"+Math.round(r()*300)+
    "' r='"+Math.round(18+r()*70)+"' fill='none' stroke='"+pal[2]+
    "' stroke-width='"+Math.round(2+r()*7)+"' opacity='.55'/>"}
 else if(style===2){let pts="";for(let x=0;x<=300;x+=30)
    pts+=x+","+(150+Math.round(Math.sin(x/38+r()*6)*70))+" ";
   shapes="<polyline points='"+pts+"' fill='none' stroke='"+pal[1]+
    "' stroke-width='7' stroke-linejoin='round'/>"+
    "<polyline points='"+pts+"' fill='none' stroke='"+pal[2]+
    "' stroke-width='2' transform='translate(0 16)' opacity='.7'/>"}
 else{for(let i=0;i<26;i++)
   shapes+="<circle cx='"+Math.round(r()*300)+"' cy='"+Math.round(r()*300)+
    "' r='"+(1+r()*3).toFixed(1)+"' fill='#fff' opacity='"+(.3+r()*.7).toFixed(2)+"'/>";
  shapes+="<circle cx='218' cy='82' r='42' fill='"+pal[1]+"' opacity='.9'/>"}
 const t=_s64(title,42)||"Untitled",st=_s64(stage,30);
 const svg="<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300' viewBox='0 0 300 300'>"+
  "<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>"+
  "<stop offset='0' stop-color='"+pal[0]+"'/><stop offset='1' stop-color='"+pal[2]+"'/></linearGradient></defs>"+
  "<rect width='300' height='300' fill='url(#g)'/>"+shapes+
  "<text x='22' y='52' font-family='Arial,sans-serif' font-size='30' font-weight='900' fill='#fff'>"+
  esc(initials)+"</text>"+
  "<text x='22' y='238' font-family='Arial,sans-serif' font-size='25' font-weight='900' fill='#fff'>"+
  esc(t.length>22?t.slice(0,22)+"…":t)+"</text>"+
  "<text x='22' y='266' font-family='Arial,sans-serif' font-size='15' letter-spacing='3' fill='"+pal[1]+"'>"+
  esc(st.toUpperCase())+"</text></svg>";
 return "data:image/svg+xml;utf8,"+encodeURIComponent(svg)}
function ensureCover64(rec){
 if(!rec)return null;
 if(!rec.cover){rec.cover=coverArt64(rec.title,S?S.stage:"",
   (rec.releaseWeek||rec.year||"")+"|"+(rec.type||""));
  if(S)V64().covers++}
 return rec.cover}
function coverImg64(rec,size){
 const src=ensureCover64(rec);if(!src)return"";
 const px=size||64;
 return "<img class='cover-art64' src=\""+src+"\" alt='Cover art for "+
  esc(rec.title)+"' width='"+px+"' height='"+px+"' loading='lazy'>"}

/* ================= Fanbase segments ================= */
function syncFanbase64(){
 if(!S)return defaultV64().fanbase;
 if(!S.v64)S.v64=_san64(null);
 const f=S.v64.fanbase,total=Math.max(0,Math.round(S.fans||0));
 const sum=f.dayOnes+f.casuals;
 if(f.syncedFans!==total||sum!==total){
  /* preserve the day-one share, rescale to the real fan count */
  const share=sum>0?f.dayOnes/sum:.38;
  f.dayOnes=Math.round(total*share);
  f.casuals=Math.max(0,total-f.dayOnes);
  f.syncedFans=total}
 return f}
function fanbaseSplit64(){const f=syncFanbase64();
 const total=Math.max(1,f.dayOnes+f.casuals);
 return{dayOnes:f.dayOnes,casuals:f.casuals,loyalty:Math.round(f.loyalty),
  hype:Math.round(f.hype),dayOnePct:Math.round(f.dayOnes/total*100)}}
function _applyFanDelta64(delta){
 const f=syncFanbase64();
 if(delta>0){/* hype pulls casuals, loyalty converts to day-ones */
  const dayShare=_c64(.18+f.loyalty/220-f.hype/420,.08,.62);
  const d=Math.round(delta*dayShare);
  f.dayOnes+=d;f.casuals+=Math.max(0,delta-d)}
 else if(delta<0){/* casuals leave first, day-ones hold */
  let loss=Math.min(-delta,f.dayOnes+f.casuals);
  const fromCasual=Math.min(loss,Math.round(loss*.86));
  f.casuals=Math.max(0,f.casuals-fromCasual);loss-=fromCasual;
  f.dayOnes=Math.max(0,f.dayOnes-loss)}
 f.syncedFans=f.dayOnes+f.casuals;return f}
if(typeof gainFans==="function"){const _v64GainFans=gainFans;
 gainFans=function(n){
  const before=S?S.fans:0;
  /* small, clamped segment effect: loyal bases compound, hype spikes */
  const f=S?syncFanbase64():null;
  const mult=f?_c64(1+(f.loyalty-55)/900+(f.hype-35)/1400,.92,1.10):1;
  _v64GainFans(Math.round(n*mult));
  if(S)_applyFanDelta64(S.fans-before);
  return S?S.fans-before:0}}
function fanbaseWeekly64(review){
 const f=syncFanbase64();
 /* casual churn vs day-one retention; conversion when loyalty is fed */
 const casualChurn=Math.round(f.casuals*(.012+(100-f.hype)/9000));
 const dayChurn=Math.round(f.dayOnes*.0015);
 const convert=Math.round(f.casuals*_c64((f.loyalty-45)/9000,0,.006));
 f.casuals=Math.max(0,f.casuals-casualChurn-convert);
 f.dayOnes=Math.max(0,f.dayOnes-dayChurn+convert);
 S.fans=f.dayOnes+f.casuals;f.syncedFans=S.fans;
 f.hype=_c64(f.hype-2.2+((review&&review.streams>20000)?3:0),0,100);
 f.loyalty=_c64(f.loyalty-.35+((review&&review.newFans>0)?.5:0),0,100);
 if(review){review.fanSegments=fanbaseSplit64();
  review.segmentChurn=casualChurn+dayChurn}
 return f}
function fanMeet64(){const f=syncFanbase64();
 f.loyalty=_c64(f.loyalty+7,0,100);f.hype=_c64(f.hype+2,0,100);
 const conv=Math.round(f.casuals*.03);
 f.casuals-=conv;f.dayOnes+=conv;f.syncedFans=S.fans;
 gainFans(Math.round(20+Math.sqrt(Math.max(0,S.fans))*1.4));
 S.stats.happiness=clamp(S.stats.happiness+4);
 log("💌 Fan meet: day-ones fed, loyalty "+Math.round(f.loyalty)+
  "/100. "+fmtN(conv)+" casuals converted to day-ones.");
 sfx64("crowd");return fanbaseSplit64()}
function hypeStunt64(){const f=syncFanbase64();
 f.hype=_c64(f.hype+14,0,100);f.loyalty=_c64(f.loyalty-3,0,100);
 gainFans(Math.round(60+Math.sqrt(Math.max(0,S.followers))*4+S.fame*6));
 S.fame=clamp(S.fame+rnd(.15,.5));
 log("🚀 Hype stunt: timelines loud, hype "+Math.round(f.hype)+
  "/100. Casuals flooded in — feed them or lose them.");
 sfx64("release");return fanbaseSplit64()}

/* ================= Rivals, chart battles, diss ================= */
function rivalPool64(){
 let pool=[];
 try{if(typeof rosterSorted==="function")
  pool=rosterSorted().filter(a=>Math.abs(a.fame-S.fame)<=34)}catch(e){}
 if(pool.length<5){try{pool=rosterSorted().slice(0,30)}catch(e){}}
 if(!pool.length&&S.rivals)
  pool=S.rivals.map((r,i)=>({id:"legacy"+i,name:r.name,genre:r.genre,
   fame:r.fame,fans:Math.round(Math.pow(10,r.fame/16)*900),face:"🎙️",
   archetype:"Rival",skills:{writing:50,stage:50}}));
 return pool}
function mainRival64(){
 const v=V64(),pool=rivalPool64();if(!pool.length)return null;
 let r=pool.find(a=>a.id===v.rivals.mainId);
 if(!r){r=pool.reduce((best,a)=>
   Math.abs(a.fame-S.fame)<Math.abs(best.fame-S.fame)?a:best,pool[0]);
  v.rivals.mainId=r.id}
 return r}
function rivalRelease64(r,force){
 const quality=clamp(38+r.fame*.55+rnd(-14,16)+
  ((r.skills&&r.skills.writing)||50)*.12);
 const reach=55*Math.sqrt(Math.max(0,r.fans||0))+
  Math.pow(Math.max(0,r.fame),1.7)*32+ri(200,3500);
 const streams=Math.max(250,Math.round(reach*(quality/55)*rnd(.5,1.8)));
 const title=(typeof randomTitle==="function")?randomTitle():"New Season";
 return{artist:r.name,artistId:r.id,title,streams,
  quality:Math.round(quality),genre:r.genre||"",you:false,
  week:(typeof MLS==="function")?MLS().weekIndex:0}}
function chartBattle64(review){
 const v=V64(),pool=rivalPool64();
 const entries=[];
 const myStreams=review?Math.max(0,review.streams||0):0;
 const myTop=[...S.songs,...S.albums]
  .sort((a,b)=>(b.releaseWeek||0)-(a.releaseWeek||0))[0];
 entries.push({artist:S.stage,title:myTop?myTop.title:"(no release yet)",
  streams:myStreams,you:true,genre:S.genre});
 const shuffled=[...pool].sort(()=>Math.random()-.5);
 const main=mainRival64();
 const chosen=[];
 if(main)chosen.push(main);
 shuffled.forEach(a=>{if(chosen.length<6&&
   !chosen.some(c=>c.id===a.id))chosen.push(a)});
 chosen.forEach(r=>{
  /* rivals drop against you: main rival almost always, others rotate */
  const drops=r===main?Math.random()<.85:Math.random()<.55;
  if(drops)entries.push(rivalRelease64(r));
  else entries.push({artist:r.name,title:"(catalogue)",
   streams:Math.round(Math.sqrt(Math.max(0,r.fans||0))*rnd(6,22)),
   you:false,genre:r.genre||""})});
 if(v.rivals.pendingDrop){entries.push(v.rivals.pendingDrop);
  v.rivals.pendingDrop=null}
 entries.sort((a,b)=>b.streams-a.streams);
 entries.forEach((e,i)=>e.pos=i+1);
 v.rivals.chart=entries.slice(0,10);
 const mine=entries.find(e=>e.you);
 const mainEntry=main?entries.find(e=>e.artist===main.name):null;
 const won=!!(mine&&mainEntry&&mine.streams>mainEntry.streams&&myStreams>0);
 if(won)v.rivals.battleWins++;
 v.rivals.history.push({week:(typeof MLS==="function")?MLS().weekIndex:0,
  pos:mine?mine.pos:0,streams:myStreams,
  rival:main?main.name:"",rivalStreams:mainEntry?mainEntry.streams:0,won});
 v.rivals.history=v.rivals.history.slice(-12);
 if(review){review.chartBattle={pos:mine?mine.pos:0,
   rival:main?main.name:"",won,entries:v.rivals.chart}}
 if(myStreams>0&&mine&&mine.pos<=3){
  log("📈 Chart battle: you sit #"+mine.pos+" this week"+
   (main?" vs "+main.name+" ("+fmtN(mainEntry?mainEntry.streams:0)+
   " streams)":"")+(won?" — battle won.":"")+".");
  if(mine.pos===1)sfx64("chart")}
 return v.rivals.chart}
function dissRival64(id){
 const pool=rivalPool64();
 const r=pool.find(a=>a.id===id)||mainRival64();
 if(!r)return null;
 const v=V64(),wi=(typeof MLS==="function")?MLS().weekIndex:0;
 v.rivals.mainId=r.id;v.rivals.heat=_c64(v.rivals.heat+26,0,100);
 v.rivals.lastDissWeek=wi;
 const myPower=S.skills.writing*.55+S.skills.stage*.3+S.fame*.35+rnd(-8,14);
 const theirPower=((r.skills&&r.skills.writing)||50)*.55+
  ((r.skills&&r.skills.stage)||50)*.3+r.fame*.35+rnd(-8,14);
 const won=myPower>=theirPower;
 S.skills.writing=clamp(S.skills.writing+rnd(1,3));
 if(won){v.rivals.dissWins++;gainFans(Math.round(300+S.fame*38+
    Math.sqrt(Math.max(0,S.fans))*2.2));
  S.fame=clamp(S.fame+rnd(.5,1.4));
  log("🥊 Diss landed on "+r.name+". Timeline verdict: you. Heat "+
   Math.round(v.rivals.heat)+"/100 — expect a reply drop.");
  sfx64("crowd")}
 else{v.rivals.dissLosses++;S.fame=clamp(S.fame-rnd(.4,1.1));
  S.stats.happiness=clamp(S.stats.happiness-3);
  log("🥊 "+r.name+"'s camp clowned your diss. Heat "+
   Math.round(v.rivals.heat)+"/100. Write harder, come back.");
  sfx64("error")}
 /* rival answers with a release against you next chart week */
 v.rivals.pendingDrop=rivalRelease64(r,true);
 v.rivals.pendingDrop.title="Reply Season";
 checkProgress();save();render();
 return{won,rival:r.name,heat:Math.round(v.rivals.heat)}}
function rivalsMenu64(){
 const v=V64(),main=mainRival64(),pool=rivalPool64().slice(0,8);
 const chart=v.rivals.chart;
 const rows=chart.length?chart.map(e=>
  "<li><div><b>#"+e.pos+" "+esc(e.title)+"</b><small>"+
  esc(e.artist)+(e.you?" (you)":"")+" · "+esc(e.genre||"")+
  "</small></div><span class='badge'>"+fmtN(e.streams)+"</span></li>").join("")
  :"<li><div><b>No chart week yet</b><small>Finish a week to start the battle.</small></div></li>";
 showModal("<h2>⚔️ Rivals & Chart Battles</h2><p>Main rival: <b>"+
  esc(main?main.name:"—")+"</b>"+(main?" · "+esc(main.genre||"")+
  " · fame "+Math.round(main.fame):"")+"<br>Beef heat <b>"+
  Math.round(v.rivals.heat)+"/100</b> · diss record "+
  v.rivals.dissWins+"W–"+v.rivals.dissLosses+"L · chart battles won "+
  v.rivals.battleWins+"</p>"+
  "<h4>📈 This week's chart battle</h4><ul class='list'>"+rows+"</ul>"+
  "<h4>🥊 Diss a rival (⚡15 via action, reply drop guaranteed)</h4>"+
  pool.map(r=>"<button class='choice' onclick=\"dissRival64('"+r.id+
   "');rivalsMenu64()\"><b>"+(r.face||"🎙️")+" "+esc(r.name)+"</b><small>"+
   esc(r.archetype||"Rival")+" · "+esc(r.genre||"")+" · fame "+
   Math.round(r.fame)+" · "+fmtN(r.fans||0)+" fans</small></button>").join("")+
  "<button class='choice' onclick='closeModal()'><b>Close</b></button>");
 return true}

/* ================= Producers, beat auctions, samples ================= */
const PRODUCERS64=[
 {id:"koda",name:"Koda Static",face:"🎛️",genre:"Hip-Hop",skill:72,fee:900,style:"Dusty drums, soul chops"},
 {id:"mira",name:"Mira Wave",face:"🌊",genre:"Afrobeats",skill:78,fee:1400,style:"Log-drum bounce, guitar silk"},
 {id:"junior",name:"Junior Keys",face:"🎹",genre:"R&B",skill:66,fee:700,style:"Velvet chords, late-night keys"},
 {id:"vexa",name:"Vexa Nine",face:"⚡",genre:"Electronic",skill:84,fee:2200,style:"Festival synths, chaos drops"},
 {id:"tunde",name:"Tunde Loop",face:"🥁",genre:"Amapiano",skill:74,fee:1100,style:"Piano rolls, deep log drums"},
 {id:"sable",name:"Sable Room",face:"🌙",genre:"Alt",skill:80,fee:1800,style:"Dark-pop textures, tape hiss"},
 {id:"rico",name:"Rico Clap",face:"🔥",genre:"Pop",skill:70,fee:1000,style:"Radio hooks, clean punch"},
 {id:"noma",name:"Noma Deep",face:"🪘",genre:"Afrobeats",skill:88,fee:3200,style:"Global groove architecture"}];
function producerById64(id){return PRODUCERS64.find(p=>p.id===id)||null}
function chemistry64(p){
 if(!p)return 0;const v=V64();
 const stored=v.producers.chemistry[p.id];
 const base=34+p.skill*.28+(S.genre===p.genre?18:0)+
  S.skills.production*.18;
 return Math.round(_c64(stored!==undefined?stored:base,2,98))}
function producerSession64(id){
 const p=producerById64(id);if(!p)return null;
 const fee=Math.round(p.fee*(1+S.fame/160));
 if(S.cash<fee){toast("Need "+fmt$(fee)+" for "+p.name);return null}
 S.cash-=fee;const v=V64();v.producers.sessions++;
 const chem=_c64(chemistry64(p)+rnd(4,10),2,98);
 v.producers.chemistry[p.id]=chem;
 S.skills.production=clamp(S.skills.production+rnd(1,3.4));
 log("🎛️ Session with "+p.name+" ("+p.style+"). Chemistry now "+
  Math.round(chem)+"/100. Fee "+fmt$(fee)+".");
 sfx64("release");checkProgress();save();render();
 return{producer:p.name,chemistry:Math.round(chem),fee}}
const BEAT_NAMES64=["Midnight Generator","Velvet Static","Danfo Dreams",
 "Golden Hour Loop","Neon Confession","Paper Crown","Lagos Rain",
 "Shadow Season","Crystal Hustle","Broken Halo","Electric Prayer",
 "Savage Lullaby"];
function makeAuction64(){
 const v=V64(),wi=(typeof MLS==="function")?MLS().weekIndex:0;
 if(v.producers.auctionWeek===wi&&v.producers.auction.length)
  return v.producers.auction;
 const r=_rng64("auction|"+wi+"|"+(S?S.stage:""));
 const pool=[...PRODUCERS64].sort(()=>r()-.5).slice(0,3);
 v.producers.auction=pool.map((p,i)=>{
  const quality=Math.round(_c64(p.skill+r()*22-8,35,99));
  const sampleRisk=r()<.45?Math.round(15+r()*60):0;
  return{id:"beat"+wi+"_"+i,producerId:p.id,producer:p.name,
   title:BEAT_NAMES64[Math.floor(r()*BEAT_NAMES64.length)],
   quality,sampleRisk,cleared:sampleRisk===0,
   bid:Math.round((p.fee*.7+quality*22)*(0.8+r()*.5)),
   topBidder:"opening",endsWeek:wi}});
 v.producers.auctionWeek=wi;return v.producers.auction}
function bidBeat64(id,raise){
 const v=V64(),beat=makeAuction64().find(b=>b.id===id);
 if(!beat)return null;
 const step=Math.max(100,Math.round(beat.bid*.12));
 const myBid=beat.bid+(raise||step);
 if(S.cash<myBid){toast("Need "+fmt$(myBid)+" to bid");return null}
 /* rival bidders push back in real time */
 const rivalPush=Math.random()<.58;
 const rivalBid=Math.round(myBid*rnd(1.02,1.22));
 if(rivalPush&&Math.random()<.62){
  beat.bid=rivalBid;beat.topBidder="rival camp";
  log("🔨 Outbid on '"+beat.title+"' — rival camp at "+fmt$(rivalBid)+
   ". Bid again or walk.");
  sfx64("error");save();render();producersMenu64();
  return{won:false,bid:beat.bid}}
 S.cash-=myBid;beat.bid=myBid;beat.topBidder="you";
 const p=producerById64(beat.producerId);
 v.producers.pendingBeat={...beat,producerId:beat.producerId,
  chemistry:chemistry64(p),paid:myBid,cleared:beat.cleared};
 v.producers.auction=v.producers.auction.filter(b=>b.id!==id);
 log("🔨 Won the beat '"+beat.title+"' by "+beat.producer+
  " for "+fmt$(myBid)+" (quality "+beat.quality+
  (beat.sampleRisk?", sample risk "+beat.sampleRisk+"% — clear it or gamble":"")+
  "). It powers your next release.");
 sfx64("cash");checkProgress();save();render();producersMenu64();
 return{won:true,bid:myBid,beat:v.producers.pendingBeat}}
function clearSample64(){
 const v=V64(),b=v.producers.pendingBeat;
 if(!b){toast("No pending beat to clear");return null}
 if(b.cleared||!b.sampleRisk){toast("Sample already clear");return b}
 const fee=Math.round(400+b.sampleRisk*26+S.fame*22);
 if(S.cash<fee){toast("Need "+fmt$(fee)+" to clear the sample");return null}
 S.cash-=fee;b.cleared=true;b.sampleRisk=0;v.producers.cleared++;
 log("✅ Sample cleared on '"+b.title+"' for "+fmt$(fee)+
  ". Catalogue safe, credits clean.");
 sfx64("cash");save();render();producersMenu64();
 return{cleared:true,fee}}
function producersMenu64(){
 const v=V64(),auction=makeAuction64(),pend=v.producers.pendingBeat;
 showModal("<h2>🎛️ Producers & Beat Auction</h2><p>Sessions build "+
  "<b>chemistry</b> (better records together). Weekly beats go to auction — "+
  "rival camps bid back. Uncleared samples can bite after release.</p>"+
  (pend?"<div class='note'>🎧 Pending beat: <b>"+esc(pend.title)+
   "</b> by "+esc(pend.producer)+" · quality "+pend.quality+
   " · chemistry "+Math.round(pend.chemistry||0)+
   (pend.sampleRisk&&!pend.cleared?" · ⚠️ sample risk "+pend.sampleRisk+"%":" · ✅ clear")+
   "<br>Release a record to use it.</div>"+
   (pend.sampleRisk&&!pend.cleared?
    "<button class='secondary big' onclick='clearSample64()'>✅ Clear the sample</button>":"")
   :"<p class='fine' style='text-align:left'>No pending beat — win one below.</p>")+
  "<h4>🔨 This week's auction</h4>"+
  (auction.length?auction.map(b=>"<button class='choice' onclick=\"bidBeat64('"+
    b.id+"')\"><b>🎧 "+esc(b.title)+" — "+esc(b.producer)+"</b><small>Quality "+
    b.quality+" · current bid "+fmt$(b.bid)+" ("+esc(b.topBidder)+")"+
    (b.sampleRisk?" · ⚠️ sample risk "+b.sampleRisk+"%":" · ✅ no sample")+
    "<br>Tap to bid +12% — rival camps may push back.</small></button>").join("")
   :"<p class='fine'>Auction cleared out. New beats next week.</p>")+
  "<h4>🤝 Book a session (chemistry up)</h4>"+
  PRODUCERS64.map(p=>"<button class='choice' onclick=\"producerSession64('"+
   p.id+"');producersMenu64()\"><b>"+p.face+" "+esc(p.name)+"</b><small>"+
   esc(p.style)+" · "+esc(p.genre)+" · skill "+p.skill+
   " · chemistry "+chemistry64(p)+"/100 · fee ~"+
   fmt$(Math.round(p.fee*(1+S.fame/160)))+"</small></button>").join("")+
  "<button class='choice' onclick='closeModal()'><b>Close</b></button>");
 return true}

/* ================= Contracts: read + negotiate clause by clause ================= */
function labels64(){return LABELS}
function contractClauses64(l){
 return[
  {id:"advance",label:"Advance (recoupable loan)",value:fmt$(l.advance),
   note:"Paid now, recouped from your royalty share before master money pays."},
  {id:"royalty",label:"Artist royalty",value:l.royalty+"%",
   note:"Your share of master income. Independent keeps 85%."},
  {id:"years",label:"Term",value:l.years+" years",
   note:"How long the deal binds your releases."},
  {id:"masters",label:"Masters",value:l.masters||"Label owns",
   note:"Who owns the recordings when the term ends."},
  {id:"creative",label:"Creative control",value:l.creative||"Label approval",
   note:"Who approves singles, features and artwork."},
  {id:"marketing",label:"Marketing commitment",value:l.marketing||"Standard",
   note:"Guaranteed promo muscle behind each release."},
  {id:"threeSixty",label:"360 participation",
   value:l.threeSixty?l.threeSixty+"% of touring/merch":"None",
   note:"Label cut of money beyond recordings."},
  {id:"exit",label:"Exit clause",value:l.exit||"Buyout only",
   note:"How you can leave early, and what it costs."}]}
function _deal64(i){
 const base=LABELS[i];if(!base)return null;
 if(!window._dealState64||window._dealState64.index!==i)
  window._dealState64={index:i,deal:{...base,
   masters:i===0?"You keep masters":"Label owns",
   creative:i===0?"Full control":i===1?"Shared approval":"Label approval",
   marketing:i>=2?"Major push":"Standard",
   exit:"Buyout only"},pushes:0,walkRisk:0};
 return window._dealState64}
function negotiateClause64(i,clauseId){
 const st=_deal64(i);if(!st)return null;
 const d=st.deal;st.pushes++;
 const leverage=_c64(28+S.fame*.7+S.stats.smarts*.35-st.pushes*7,5,92);
 const ok=Math.random()*100<leverage;
 let msg="";
 if(!ok){st.walkRisk+=22;
  msg="They held firm on "+clauseId+". Walk-away risk rising ("+
   st.walkRisk+"%).";
  if(st.walkRisk>=66&&Math.random()<.55){
   window._dealState64=null;
   log("📄 "+d.name+" walked from the table — too many pushes. "+
    "The offer is gone for now.");
   showModal("<h2>📄 They walked</h2><p>"+esc(d.name)+
    " pulled the offer after repeated pushes. Grow fame/smarts, "+
    "or take a cleaner deal elsewhere.</p>"+
    "<button class='primary big' onclick='labelOffers()'>Back to offers</button>");
   sfx64("error");save();return{ok:false,walked:true}}}
 else if(clauseId==="advance"){const up=Math.round(d.advance*.18);
   d.advance+=up;msg="Advance up "+fmt$(up)+" to "+fmt$(d.advance)+
    " (still recoupable)."}
 else if(clauseId==="royalty"){d.royalty=Math.min(60,d.royalty+3);
   msg="Royalty up to "+d.royalty+"%."}
 else if(clauseId==="years"){d.years=Math.max(1,d.years-1);
   msg="Term shortened to "+d.years+" year(s)."}
 else if(clauseId==="masters"){
   d.masters=d.masters==="Label owns"?"Licence, masters revert":
    "You keep masters";msg="Masters: "+d.masters+"."}
 else if(clauseId==="creative"){
   d.creative=d.creative==="Label approval"?"Shared approval":"Full control";
   msg="Creative control: "+d.creative+"."}
 else if(clauseId==="marketing"){
   d.marketing=d.marketing==="Standard"?"Major push":"Guaranteed spend";
   msg="Marketing: "+d.marketing+"."}
 else if(clauseId==="threeSixty"){
   d.threeSixty=Math.max(0,(d.threeSixty||0)-5);
   msg=d.threeSixty?"360 cut down to "+d.threeSixty+"%.":
    "360 participation removed."}
 else if(clauseId==="exit"){
   d.exit=d.exit==="Buyout only"?"Buyout capped":"Free exit after 1 album";
   msg="Exit clause: "+d.exit+"."}
 V64().contract.negotiations++;
 log("📄 Negotiation vs "+d.name+": "+msg);
 sfx64(ok?"cash":"error");save();contractMenu64(i);
 return{ok,msg,deal:{...d}}}
function contractMenu64(i){
 const st=_deal64(i);if(!st)return false;const d=st.deal;
 const clauses=contractClauses64(d);
 showModal("<h2>📄 "+esc(d.name)+" — read the deal</h2><p>"+
  esc(d.deal||"")+". Every clause below is negotiable — push one at a "+
  "time. Leverage rides on fame + smarts; push too hard and they walk "+
  "(risk "+st.walkRisk+"%). Independent alternative: 85% master + "+
  "publishing, no advance, full freedom.</p>"+
  clauses.map(c=>"<button class='choice' onclick=\"negotiateClause64("+
   i+",'"+c.id+"')\"><b>"+esc(c.label)+": "+esc(c.value)+
   "</b><small>"+esc(c.note)+"<br>Tap to push this clause.</small></button>").join("")+
  "<button class='primary big' onclick='signNegotiated64("+i+
  ")'>✍️ Sign this deal</button>"+
  "<button class='choice' onclick='labelOffers()'><b>← Back to offers</b></button>");
 return true}
function signNegotiated64(i){
 const st=_deal64(i);if(!st)return null;const d={...st.deal};
 S.flags.everSigned=true;S.label=d;S.labelYearsLeft=d.years;
 S.independent=false;S.cash+=d.advance;
 if(window.REAL){try{REAL().recoup=Math.round(d.advance*1.65)}catch(e){}}
 S.fame=clamp(S.fame+3);gainFans(ri(1000,8000)+S.fame*100);
 V64().contract.lastDeal={name:d.name,advance:d.advance,
  royalty:d.royalty,years:d.years,masters:d.masters,
  creative:d.creative,marketing:d.marketing,
  threeSixty:d.threeSixty||0,exit:d.exit,pushes:st.pushes};
 window._dealState64=null;
 log("✍️ Signed with "+d.name+" after "+st.pushes+" negotiation push(es): "+
  "advance "+fmt$(d.advance)+", "+d.royalty+"% royalty, "+d.years+
  " years, masters: "+d.masters+", creative: "+d.creative+".");
 closeModal();sfx64("cash");sfx64("crowd");
 checkProgress();save();render();return d}
/* replace the offers screen with readable, negotiable contracts */
if(typeof labelOffers==="function"){
 labelOffers=function(){
  const eligible=LABELS.filter((l,i)=>
   S.fame>=[3,18,40,65][i]||skillAvg()>=[25,45,65,80][i]);
  if(!eligible.length){showModal("<h2>📄 No offers yet</h2><p>Labels "+
   "notice fame and craft. Grow skills to 25+ or fame to 3+, release "+
   "music, post content, play gigs — then check again. Independent: "+
   "distributor keeps 15% of master; you keep publishing.</p>"+
   "<button class='primary big' onclick='closeModal()'>Back to work</button>");
   return}
  window._dealState64=null;
  showModal("<h2>📄 Label offers — read before you sign</h2><p>Advances "+
   "are recoupable loans against your royalty share. Tap a label to "+
   "read every clause and negotiate it, line by line.</p>"+
   eligible.map(l=>{const i=LABELS.indexOf(l);
    return "<button class='choice' onclick='contractMenu64("+i+")'><b>"+
     esc(l.name)+"</b><small>Advance "+fmt$(l.advance)+" · you get "+
     l.royalty+"% royalty · "+l.years+"-year deal"+
     (l.threeSixty?" · 360 cut "+l.threeSixty+"%":"")+
     "<br>Tap to read + negotiate clauses.</small></button>"}).join("")+
   "<button class='choice' onclick='closeModal()'><b>Stay independent</b>"+
   "<small>85% master + publishing, no advance, full freedom</small></button>")}}

/* ================= Retention: daily streak + weekly seasons ================= */
function todayKey64(d){const x=d||new Date();
 return x.getFullYear()+"-"+String(x.getMonth()+1).padStart(2,"0")+"-"+
  String(x.getDate()).padStart(2,"0")}
function dailyStatus64(today){
 const v=V64(),key=today||todayKey64();
 const yesterday=todayKey64(new Date(
  new Date(key+"T12:00:00").getTime()-86400000));
 return{date:key,streak:v.daily.streak,best:v.daily.best,
  claimed:v.daily.claimedDate===key,
  canClaim:v.daily.claimedDate!==key,
  continues:v.daily.lastDate===yesterday||v.daily.lastDate===key}}
function claimDaily64(today){
 const v=V64(),key=today||todayKey64();
 if(v.daily.claimedDate===key)return null;
 const yesterday=todayKey64(new Date(
  new Date(key+"T12:00:00").getTime()-86400000));
 v.daily.streak=(v.daily.lastDate===yesterday)?v.daily.streak+1:1;
 v.daily.best=Math.max(v.daily.best,v.daily.streak);
 v.daily.lastDate=key;v.daily.claimedDate=key;v.daily.totalClaims++;
 const cash=Math.min(2500,150+v.daily.streak*90+Math.round(S.fame*8));
 const energy=Math.min(30,8+v.daily.streak*2);
 S.cash+=cash;S.energy=Math.min(maxEnergy(),S.energy+energy);
 gainFans(Math.round(10+v.daily.streak*6));
 log("📅 Daily streak day "+v.daily.streak+": +"+fmt$(cash)+
  " +"+energy+"⚡. Come back tomorrow to keep it alive.");
 sfx64("cash");checkProgress();save();render();
 return{streak:v.daily.streak,cash,energy}}
const WEEKLY_METRICS64=[
 {id:"fans",icon:"👥",name:"Fan surge",base:()=>S.fans,
  target:()=>Math.max(120,Math.round(Math.sqrt(Math.max(0,S.fans))*9+80))},
 {id:"streams",icon:"🎧",name:"Stream week",
  base:()=>typeof totalStreams==="function"?totalStreams():0,
  target:()=>Math.max(1500,Math.round(Math.sqrt(Math.max(0,S.fans))*260+1200))},
 {id:"cash",icon:"💸",name:"Bag week",base:()=>Math.round(S.cash),
  target:()=>Math.max(600,Math.round(500+S.fame*55))},
 {id:"songs",icon:"🎵",name:"Catalogue week",
  base:()=>S.songs.length+S.albums.length,target:()=>1}];
function weeklyChallenge64(){
 const v=V64(),wi=(typeof MLS==="function")?MLS().weekIndex:0;
 if(v.weekly.weekIndex!==wi){
  const m=WEEKLY_METRICS64[Math.abs(wi)%WEEKLY_METRICS64.length];
  v.weekly={weekIndex:wi,metric:m.id,base:m.base(),target:m.target(),
   claimed:false,points:v.weekly.points||0,
   seasonsDone:v.weekly.seasonsDone||0}}
 const m=WEEKLY_METRICS64.find(x=>x.id===v.weekly.metric)||WEEKLY_METRICS64[0];
 const progress=Math.max(0,m.base()-v.weekly.base);
 return{...v.weekly,icon:m.icon,name:m.name,progress,
  done:progress>=v.weekly.target}}
function claimWeekly64(){
 const w=weeklyChallenge64(),v=V64();
 if(!w.done||w.claimed)return null;
 v.weekly.claimed=true;v.weekly.points+=10;v.weekly.seasonsDone++;
 const cash=Math.min(6000,700+Math.round(S.fame*45));
 S.cash+=cash;gainFans(Math.round(80+S.fame*9));
 log("🏆 Weekly challenge complete: "+w.name+" (+"+fmtN(w.progress)+
  "). Reward "+fmt$(cash)+" +10 season points ("+v.weekly.points+" total).");
 sfx64("chart");checkProgress();save();render();
 return{cash,points:v.weekly.points}}

/* ================= Challenge codes vs friends (result-verified) ================= */
function _code64(prefix,payload){
 const body=b64urlEncode(JSON.stringify(payload));
 return prefix+"."+body+"."+fnv(body)}
function _decode64(code,prefix){
 const parts=String(code||"").trim().split(".");
 if(parts.length!==3||parts[0]!==prefix)
  throw new Error("Not a "+prefix+" code");
 if(fnv(parts[1])!==parts[2])
  throw new Error("Code checksum failed — tampered or truncated");
 return JSON.parse(b64urlDecode(parts[1]))}
function challengeCode64(metric,weeks){
 metric=["fans","streams","cash","songs"].includes(metric)?metric:"fans";
 weeks=_i64(weeks,1,12,4);
 const m=WEEKLY_METRICS64.find(x=>x.id===metric);
 const payload={v:64,kind:"challenge",id:_hash64(S.stage+Date.now()).toString(36),
  from:_s64(S.stage,32),metric,weeks,base:m.base(),
  fame:Math.round(S.fame),fans:S.fans};
 return _code64("AS64C",payload)}
function importChallenge64(code){
 let data;try{data=_decode64(code,"AS64C")}
 catch(e){toast("⚠️ "+e.message);return null}
 if(data.v!==64||data.kind!=="challenge"){toast("⚠️ Unknown challenge code");return null}
 const m=WEEKLY_METRICS64.find(x=>x.id===data.metric)||WEEKLY_METRICS64[0];
 const ch={id:_s64(data.id,24),from:_s64(data.from,32)||"Friend",
  metric:m.id,weeks:_i64(data.weeks,1,12,4),theirBase:_i64(data.base,0,1e12,0),
  myBase:m.base(),startWeek:(typeof MLS==="function")?MLS().weekIndex:0,
  done:false,result:"",myGain:0,theirGain:null};
 const v=V64();v.challenges.unshift(ch);v.challenges=v.challenges.slice(0,8);
 log("⚔️ Challenge accepted vs "+ch.from+": most "+ch.metric+
  " gained in "+ch.weeks+" weeks. Send them your result code at the end.");
 sfx64("release");save();render();retentionMenu64();return ch}
function challengeProgress64(ch){
 const m=WEEKLY_METRICS64.find(x=>x.id===ch.metric)||WEEKLY_METRICS64[0];
 const wi=(typeof MLS==="function")?MLS().weekIndex:0;
 return{gain:Math.max(0,m.base()-ch.myBase),
  weeksLeft:Math.max(0,ch.weeks-(wi-ch.startWeek)),
  finished:wi-ch.startWeek>=ch.weeks}}
function challengeResultCode64(index){
 const ch=V64().challenges[index||0];if(!ch)return"";
 const p=challengeProgress64(ch);
 return _code64("AS64R",{v:64,kind:"result",id:ch.id,
  from:_s64(S.stage,32),metric:ch.metric,gain:p.gain,
  weeks:ch.weeks,finished:p.finished})}
function importResult64(code){
 let data;try{data=_decode64(code,"AS64R")}
 catch(e){toast("⚠️ "+e.message);return null}
 const v=V64();
 const ch=v.challenges.find(c=>c.id===data.id)||v.challenges[0];
 if(!ch){toast("⚠️ No matching challenge — import their challenge first");return null}
 const mine=challengeProgress64(ch).gain;
 ch.theirGain=_i64(data.gain,0,1e12,0);ch.myGain=mine;ch.done=true;
 ch.result=mine>ch.theirGain?"Won":mine<ch.theirGain?"Lost":"Draw";
 if(ch.result==="Won"){S.cash+=2500;
  log("⚔️ Challenge WON vs "+ch.from+": +"+fmtN(mine)+" vs +"+
   fmtN(ch.theirGain)+" "+ch.metric+". Prize $2,500.")}
 else log("⚔️ Challenge "+ch.result.toLowerCase()+" vs "+ch.from+
  ": +"+fmtN(mine)+" vs +"+fmtN(ch.theirGain)+" "+ch.metric+".");
 sfx64(ch.result==="Won"?"chart":"error");
 checkProgress();save();render();retentionMenu64();return ch}

/* ================= Save transfer code (honest, not cloud) ================= */
function saveCode64(){
 if(!S)return"";
 return _code64("AS64S",{v:64,kind:"save",stage:_s64(S.stage,32),
  exportedAt:new Date().toISOString(),save:S})}
function importSaveCode64(code){
 let data;try{data=_decode64(code,"AS64S")}
 catch(e){toast("⚠️ "+e.message);return null}
 if(!data.save||data.save.v!==1){toast("⚠️ Invalid save code");return null}
 S=ensureFields(data.save);save();render();
 toast("💾 Save code imported ✓");
 log("💾 Career restored from a save transfer code ("+
  _s64(data.stage,32)+").");
 return S}

/* ================= Push reminders (honest local notifications) ================= */
function reminderStatus64(){
 const supported=typeof Notification!=="undefined";
 return{supported,permission:supported?Notification.permission:"unsupported",
  ...V64().reminder}}
async function enableReminders64(dropDate,title){
 const v=V64();
 v.reminder.dropDate=_s64(dropDate,10);
 v.reminder.title=_s64(title,60)||"Your next drop";
 if(typeof Notification==="undefined"){
  toast("🔔 Notifications not supported here — reminder saved in-game only");
  v.reminder.enabled=false;save();return reminderStatus64()}
 let perm=Notification.permission;
 if(perm==="default"){try{perm=await Notification.requestPermission()}catch(e){}}
 v.reminder.enabled=perm==="granted";save();render();
 toast(v.reminder.enabled?
  "🔔 Drop reminder on — local notification, no server push":
  "🔔 Permission not granted — reminder stays in-game");
 return reminderStatus64()}
function checkReminder64(today){
 const v=V64(),key=today||todayKey64();
 if(!v.reminder.dropDate||v.reminder.dropDate>key||
    v.reminder.lastNotified===v.reminder.dropDate)return false;
 v.reminder.lastNotified=v.reminder.dropDate;save();
 const body="🎵 "+(v.reminder.title||"Your drop")+
  " — today is the day. Open Alien Season and ship it.";
 toast(body);log("🔔 Drop reminder: "+body);
 try{if(v.reminder.enabled&&typeof Notification!=="undefined"&&
   Notification.permission==="granted"){
  if(navigator.serviceWorker&&navigator.serviceWorker.ready)
   navigator.serviceWorker.ready.then(reg=>
    reg.showNotification("Alien Season",{body,icon:"icon.svg"}))
    .catch(()=>{});
  else new Notification("Alien Season",{body})}}catch(e){}
 return true}

/* ================= Tutorial / first-10 feedback hooks ================= */
function submitFeedback64(alias,text,consent){
 alias=_s64(alias,32);text=_s64(text,280);
 if(!alias||!text){toast("✍️ Add your alias + feedback first");return null}
 const v=V64();
 const entry={alias,text,consent:!!consent,
  date:todayKey64(),week:(typeof MLS==="function")?MLS().weekIndex:0};
 v.feedback.push(entry);v.feedback=v.feedback.slice(-20);
 let npc=null;
 if(consent&&v.firstTen.length<10&&
    !v.firstTen.some(x=>x.alias.toLowerCase()===alias.toLowerCase())){
  v.firstTen.push(entry);
  /* first-10 supporters enter the industry as fictional NPC rivals */
  try{const m=MLS();
   if(!m.roster.some(a=>a.name===alias)){
    m.roster.push({id:"first10_"+_hash64(alias).toString(36),
     name:alias,genre:S.genre,archetype:"First-10 Supporter",
     fame:Math.max(4,Math.round(S.fame*.5)),fans:ri(300,4000),
     age:Math.max(16,S.age),face:"👽",color:"#f5c542",
     skills:{voice:45,writing:55,production:45,stage:50},
     bond:65,momentum:.4,features:0,retired:false});
    npc=alias}}catch(e){}
  log("👽 First-10 supporter "+alias+" added to the industry as an NPC rival. "+
   v.firstTen.length+"/10 spots claimed.")}
 log("💬 Feedback saved from "+alias+": “"+text+"”");
 sfx64("release");save();render();
 return{entry,npc,spotsLeft:10-v.firstTen.length}}
function feedbackShareText64(){
 const v=V64();
 return "Alien Season feedback from "+S.stage+" (week "+
  ((typeof MLS==="function")?MLS().weekIndex:0)+"):\n"+
  v.feedback.slice(-5).map(f=>"• "+f.alias+": "+f.text).join("\n")+
  "\nPlay: https://blxkheartedxvn.itch.io/alien-season"}

/* ================= Release hook: cover + beat + sample risk ================= */
if(typeof release==="function"){const _v64Release=release;
 release=function(type,opts){
  const v=V64(),pend=v.producers.pendingBeat;
  const before=new Set([...S.songs,...S.albums]);
  const out=_v64Release(type,opts);
  const rec=[...S.songs,...S.albums].find(r=>!before.has(r));
  if(rec){
   ensureCover64(rec);
   if(pend){
    rec.producer=pend.producer;rec.beatTitle=pend.title;
    rec.quality=clamp(rec.quality+
     (pend.quality-62)*.16+(pend.chemistry-50)*.08);
    rec.sampleRisk=pend.cleared?0:(pend.sampleRisk||0);
    log("🎧 '"+pend.title+"' by "+pend.producer+
     " powered this release (quality now "+Math.round(rec.quality)+")"+
     (rec.sampleRisk?". ⚠️ Uncleared sample risk "+rec.sampleRisk+
      "% rides with it.":"."));
    v.producers.pendingBeat=null}
   const f=syncFanbase64();
   f.hype=_c64(f.hype+9,0,100);f.loyalty=_c64(f.loyalty+2,0,100);
   if(v.reminder.title&&rec.title===v.reminder.title)
    v.reminder={enabled:v.reminder.enabled,dropDate:"",title:"",
     lastNotified:v.reminder.lastNotified};
   sfx64("release");sfx64("crowd");save()}
  return out}}

/* sample claims can land in later weeks */
function sampleClaimCheck64(){
 const risky=[...S.songs,...S.albums]
  .filter(r=>(r.sampleRisk||0)>0);
 if(!risky.length)return null;
 const rec=risky[Math.floor(Math.random()*risky.length)];
 if(Math.random()*100>=rec.sampleRisk*.32)return null;
 const settle=Math.round(600+rec.streams*.012+S.fame*40);
 rec.sampleRisk=0;V64().producers.claims++;
 if(S.cash>=settle){S.cash-=settle;
  log("⚖️ Sample claim on '"+rec.title+"' settled for "+fmt$(settle)+
   ". Clear samples before release next time.")}
 else{const cut=Math.round(rec.streams*.25);
  rec.streams=Math.max(0,rec.streams-cut);
  log("⚖️ Sample claim on '"+rec.title+"': couldn't settle, so "+
   fmtN(cut)+" streams were pulled. Clear samples first.")}
 sfx64("error");return{title:rec.title,settle}}

/* ================= Weekly hook ================= */
if(typeof nextWeek==="function"){const _v64NextWeek=nextWeek;
 nextWeek=function(){
  const before=(typeof MLS==="function")?MLS().weekIndex:0;
  const out=_v64NextWeek();
  const after=(typeof MLS==="function")?MLS().weekIndex:0;
  if(after!==before){
   const review=out&&typeof out==="object"?out:null;
   try{fanbaseWeekly64(review)}catch(e){}
   try{chartBattle64(review)}catch(e){}
   try{sampleClaimCheck64()}catch(e){}
   const v=V64();v.rivals.heat=_c64(v.rivals.heat-4,0,100);
   makeAuction64();weeklyChallenge64();checkReminder64();
   save()}
  return out}}

/* ================= UI: home card, menus, actions ================= */
function retentionMenu64(){
 const d=dailyStatus64(),w=weeklyChallenge64(),v=V64();
 const rem=reminderStatus64();
 showModal("<h2>📅 Streaks, Seasons & Challenges</h2>"+
  "<div class='note'>🔥 Daily streak: <b>"+d.streak+" day(s)</b> "+
  "(best "+d.best+") — "+(d.claimed?"claimed today ✓":
   "reward waiting")+"</div>"+
  (d.canClaim?"<button class='primary big' onclick='claimDaily64();retentionMenu64()'>🎁 Claim daily reward</button>":"")+
  "<div class='note'>"+w.icon+" Weekly season: <b>"+esc(w.name)+
  "</b><br>Progress +"+fmtN(w.progress)+" / +"+fmtN(w.target)+
  " "+esc(w.metric)+" · season points "+w.points+
  (w.claimed?" · claimed ✓":"")+"</div>"+
  (w.done&&!w.claimed?"<button class='primary big' onclick='claimWeekly64();retentionMenu64()'>🏆 Claim weekly reward</button>":"")+
  "<h4>⚔️ Challenge a friend</h4>"+
  "<p class='fine' style='text-align:left'>Send a code, they import it, "+
  "you both chase the metric for the set weeks, then swap result codes. "+
  "Checksums stop edited scores.</p>"+
  "<button class='choice' onclick=\"copyText(challengeCode64('fans',4),'Challenge code copied — send it to a friend')\"><b>👥 Fans challenge (4 weeks)</b></button>"+
  "<button class='choice' onclick=\"copyText(challengeCode64('streams',4),'Challenge code copied — send it to a friend')\"><b>🎧 Streams challenge (4 weeks)</b></button>"+
  (v.challenges.length?v.challenges.map((ch,i)=>{
    const p=challengeProgress64(ch);
    return "<div class='note'>⚔️ vs <b>"+esc(ch.from)+"</b> · "+
     esc(ch.metric)+" · your gain +"+fmtN(p.gain)+" · "+
     p.weeksLeft+" week(s) left"+
     (ch.done?" · <b>"+esc(ch.result)+"</b> ("+fmtN(ch.myGain)+
      " vs "+fmtN(ch.theirGain)+")":"")+
     "<br><button class='secondary' onclick=\"copyText(challengeResultCode64("+
     i+"),'Result code copied')\">📤 Copy my result code</button></div>"}).join(""):"")+
  "<label class='fine'>Import a challenge or result code</label>"+
  "<textarea id='challengeIn64' rows='3' placeholder='AS64C.… or AS64R.…'></textarea>"+
  "<button class='secondary big' onclick=\"importAnyChallenge64()\">📥 Import code</button>"+
  "<h4>🔔 Drop reminder</h4><p class='fine' style='text-align:left'>"+
  "Honest local notification only — no server push exists. It fires when "+
  "the app/PWA is open or next opened on the day. Permission: "+
  esc(rem.permission)+".</p>"+
  "<label class='fine'>Drop date</label><input type='date' id='dropDate64' value='"+
  esc(rem.dropDate||todayKey64())+"'>"+
  "<label class='fine'>Drop title</label><input id='dropTitle64' maxlength='60' placeholder='e.g. Static Season' value='"+
  esc(rem.title||"")+"'>"+
  "<button class='secondary big' onclick='enableReminderFromUi64()'>🔔 Enable drop reminder</button>"+
  "<h4>💾 Save transfer code</h4><p class='fine' style='text-align:left'>"+
  "No cloud account exists, so this is honestly a <b>device-transfer code</b>: "+
  "copy it here, paste it on your other device. Keep it private — it is your whole career.</p>"+
  "<button class='choice' onclick=\"copyText(saveCode64(),'Save transfer code copied — keep it private')\"><b>📤 Copy my save code</b></button>"+
  "<textarea id='saveIn64' rows='3' placeholder='AS64S.…'></textarea>"+
  "<button class='secondary big' onclick='importSaveFromUi64()'>📥 Import save code</button>"+
  "<button class='choice' onclick='closeModal()'><b>Close</b></button>");
 return true}
function importAnyChallenge64(){
 const el=document.querySelector("#challengeIn64");
 const code=el?el.value.trim():"";if(!code)return null;
 if(code.startsWith("AS64R"))return importResult64(code);
 return importChallenge64(code)}
function importSaveFromUi64(){
 const el=document.querySelector("#saveIn64");
 const code=el?el.value.trim():"";
 if(code&&confirm("Replace current career with this save code?"))
  return importSaveCode64(code);return null}
function enableReminderFromUi64(){
 const d=document.querySelector("#dropDate64");
 const t=document.querySelector("#dropTitle64");
 return enableReminders64(d?d.value:"",t?t.value:"")}
function soundMenu64(){
 const a=audioPrefs64();
 showModal("<h2>🎚️ Sound Design</h2><p>All synth, no downloads: UI clicks, "+
  "crowd swells, chart-rise stings and optional studio ambience. Sound "+
  "only starts after you tap — autoplay rules respected.</p>"+
  "<label class='fine'>Volume "+a.vol+"%</label>"+
  "<input type='range' min='0' max='100' value='"+a.vol+
  "' oninput='setAudio64({vol:+this.value})'>"+
  "<button class='choice' onclick=\"setAudio64({muted:"+
   (a.muted?"false":"true")+"});soundMenu64()\"><b>"+
   (a.muted?"🔊 Unmute":"🔇 Mute all")+"</b></button>"+
  "<button class='choice' onclick=\"setAudio64({ui:"+
   (a.ui===false?"true":"false")+"});soundMenu64()\"><b>🖱️ UI clicks: "+
   (a.ui===false?"off":"on")+"</b></button>"+
  "<button class='choice' onclick=\"toggleAmbience64()\"><b>🎙️ Studio ambience: "+
   (a.ambience?"on":"off")+"</b><small>Room tone + soft keys while you play</small></button>"+
  "<button class='choice' onclick=\"sfx64('crowd')\"><b>🙌 Test crowd</b></button>"+
  "<button class='choice' onclick=\"sfx64('chart')\"><b>📈 Test chart sting</b></button>"+
  "<button class='choice' onclick='closeModal()'><b>Close</b></button>");
 return true}
function toggleAmbience64(){
 const a=audioPrefs64(),on=!a.ambience;
 setAudio64({ambience:on,muted:false});
 if(on)startAmbience64();else stopAmbience64();
 soundMenu64();return on}
function feedbackMenu64(){
 const v=V64();
 showModal("<h2>👽 First-10 Feedback</h2><p>The first 10 players who "+
  "leave feedback (with consent) enter the game as NPC rivals. "+
  (10-v.firstTen.length)+" spot(s) left. Tutorial tip: claim your daily "+
  "reward, finish a week, then check the chart battle.</p>"+
  "<label class='fine'>Your alias</label>"+
  "<input id='fbAlias64' maxlength='32' placeholder='e.g. WarriWave'>"+
  "<label class='fine'>Feedback</label>"+
  "<textarea id='fbText64' rows='3' maxlength='280' placeholder='What hit? What broke? What should exist?'></textarea>"+
  "<label class='fine'><input type='checkbox' id='fbConsent64' checked> "+
  "Yes — use my alias as an NPC rival</label>"+
  "<button class='primary big' onclick='submitFeedbackFromUi64()'>💬 Save feedback</button>"+
  (v.feedback.length?"<button class='choice' onclick=\"copyText(feedbackShareText64(),'Feedback copied — paste it to the dev')\"><b>📤 Copy feedback to send</b></button>":"")+
  (v.firstTen.length?"<div class='note'>👽 In the industry: "+
   v.firstTen.map(x=>esc(x.alias)).join(", ")+"</div>":"")+
  "<button class='choice' onclick='closeModal()'><b>Close</b></button>");
 return true}
function submitFeedbackFromUi64(){
 const a=document.querySelector("#fbAlias64");
 const t=document.querySelector("#fbText64");
 const c=document.querySelector("#fbConsent64");
 const out=submitFeedback64(a?a.value:"",t?t.value:"",c?c.checked:false);
 if(out)feedbackMenu64();return out}
function fanbaseMenu64(){
 const f=fanbaseSplit64();
 showModal("<h2>👥 Fanbase Segments</h2>"+
  "<div class='note'>💎 <b>Day-ones: "+fmtN(f.dayOnes)+"</b> ("+
  f.dayOnePct+"%) — they stay through quiet weeks.<br>"+
  "🌊 <b>Casuals: "+fmtN(f.casuals)+"</b> — hype brings them, silence loses them.<br>"+
  "Loyalty <b>"+f.loyalty+"/100</b> · Hype <b>"+f.hype+"/100</b></div>"+
  "<p>Every week casuals churn hardest, day-ones barely move, and high "+
  "loyalty converts casuals into day-ones. Balance both: feed the core, "+
  "then feed the timeline.</p>"+
  "<button class='choice' onclick='fanMeet64();fanbaseMenu64()'><b>💌 Fan meet</b><small>Loyalty up, casuals convert</small></button>"+
  "<button class='choice' onclick='hypeStunt64();fanbaseMenu64()'><b>🚀 Hype stunt</b><small>Hype up, casuals flood in, loyalty dips</small></button>"+
  "<button class='choice' onclick='closeModal()'><b>Close</b></button>");
 return true}
function homeCard64(){
 const v=V64(),f=fanbaseSplit64(),d=dailyStatus64(),
  w=weeklyChallenge64(),mood=avatarMood64(),main=mainRival64();
 const chart=v.rivals.chart,mine=chart.find(e=>e.you);
 const latest=[...S.songs,...S.albums]
  .sort((a,b)=>(b.releaseWeek||0)-(a.releaseWeek||0))[0];
 return "<section class='card v64-card' id='v64Card'>"+
  "<h3><span class='mood64 "+mood.cls+"'>"+mood.icon+"</span> Season HQ "+
  "<small>"+esc(mood.label)+"</small></h3>"+
  (latest?"<div class='latest64'>"+coverImg64(latest,72)+
   "<div><b>"+esc(latest.title)+"</b><small>Latest cover · "+
   fmtN(latest.streams||0)+" streams"+
   (latest.producer?" · prod. "+esc(latest.producer):"")+
   "</small></div></div>":"")+
  "<div class='v64-grid'>"+
  "<button onclick='rivalsMenu64()'>⚔️ Rivals<small>"+
   esc(main?main.name:"—")+(mine?" · chart #"+mine.pos:"")+
   " · heat "+Math.round(v.rivals.heat)+"</small></button>"+
  "<button onclick='producersMenu64()'>🎛️ Producers<small>"+
   (v.producers.pendingBeat?"Beat ready: "+esc(v.producers.pendingBeat.title):
    "Auction + chemistry")+"</small></button>"+
  "<button onclick='fanbaseMenu64()'>👥 Fanbase<small>"+
   fmtN(f.dayOnes)+" day-ones · "+fmtN(f.casuals)+" casuals</small></button>"+
  "<button onclick='retentionMenu64()'>📅 Streak & Seasons<small>"+
   "🔥 "+d.streak+"d · "+w.icon+" +"+fmtN(w.progress)+"/"+fmtN(w.target)+
   "</small></button>"+
  "<button onclick='soundMenu64()'>🎚️ Sound<small>Clicks · crowd · ambience</small></button>"+
  "<button onclick='feedbackMenu64()'>👽 First-10<small>"+
   (10-v.firstTen.length)+" NPC spots left</small></button>"+
  "</div>"+
  (d.canClaim?"<button class='primary big' onclick='claimDaily64()'>🎁 Claim day "+
   (d.continues?d.streak+1:1)+" streak reward</button>":"")+
  (w.done&&!w.claimed?"<button class='primary big' onclick='claimWeekly64()'>🏆 Claim weekly season reward</button>":"")+
  "</section>"}
if(typeof render==="function"){const _v64Render=render;
 render=function(){
  const out=_v64Render();
  try{
   const mood=avatarMood64();
   const face=document.querySelector("#artistFace");
   if(face){face.classList.add("mood64",mood.cls);
    face.title=mood.label}
   const actions=document.querySelector("#actionsCard");
   if(actions&&!document.querySelector("#v64Card"))
    actions.insertAdjacentHTML("beforebegin",homeCard64());
   const card=document.querySelector("#v64Card");
   if(card&&tab==="home")card.outerHTML=homeCard64();
   if(card&&tab!=="home")card.remove();
  }catch(e){}
  return out}}
/* actions (energy-gated like the rest of the game) */
if(typeof ENERGY_COSTS!=="undefined")
 Object.assign(ENERGY_COSTS,{diss:15,fanmeet:10,hypestunt:12});
if(typeof ACTIONS!=="undefined")
 Object.assign(ACTIONS,{
  diss:{tab:"social",icon:"🥊",name:"Diss your rival",min:12,
   desc:"Write a diss at your main rival. Win the timeline or eat the reply drop.",
   fn(){const m=mainRival64();return dissRival64(m?m.id:undefined)}},
  fanmeet:{tab:"social",icon:"💌",name:"Fan meet",min:8,
   desc:"Feed the day-ones. Loyalty up, casuals convert.",
   fn(){const out=fanMeet64();save();render();return out}},
  hypestunt:{tab:"social",icon:"🚀",name:"Hype stunt",min:10,
   desc:"Feed the timeline. Casuals flood in, loyalty dips.",
   fn(){const out=hypeStunt64();save();render();return out}}});
/* boot hooks */
try{checkReminder64()}catch(e){}
if(typeof window!=="undefined"){Object.assign(window,{
 V64,sfx64,setAudio64,audioPrefs64,startAmbience64,stopAmbience64,
 avatarMood64,coverArt64,ensureCover64,fanbaseSplit64,syncFanbase64,
 fanMeet64,hypeStunt64,fanbaseWeekly64,mainRival64,chartBattle64,
 dissRival64,rivalsMenu64,chemistry64,producerSession64,makeAuction64,
 bidBeat64,clearSample64,producersMenu64,labels64,contractClauses64,
 negotiateClause64,contractMenu64,signNegotiated64,dailyStatus64,
 claimDaily64,weeklyChallenge64,claimWeekly64,challengeCode64,
 importChallenge64,challengeResultCode64,importResult64,saveCode64,
 importSaveCode64,reminderStatus64,enableReminders64,checkReminder64,
 submitFeedback64,feedbackMenu64,retentionMenu64,soundMenu64,
 fanbaseMenu64,homeCard64,importAnyChallenge64,importSaveFromUi64,
 enableReminderFromUi64,toggleAmbience64,submitFeedbackFromUi64});
 window.AlienSeasonV64={
 V64,defaultV64,_san64,sfx64,setAudio64,audioPrefs64,
 startAmbience64,stopAmbience64,avatarMood64,coverArt64,ensureCover64,
 fanbaseSplit64,syncFanbase64,fanMeet64,hypeStunt64,fanbaseWeekly64,
 mainRival64,rivalPool64,chartBattle64,dissRival64,rivalsMenu64,
 PRODUCERS64,chemistry64,producerSession64,makeAuction64,bidBeat64,
 clearSample64,producersMenu64,contractClauses64,negotiateClause64,
 contractMenu64,signNegotiated64,dailyStatus64,claimDaily64,
 weeklyChallenge64,claimWeekly64,challengeCode64,importChallenge64,
 challengeResultCode64,importResult64,saveCode64,importSaveCode64,
 reminderStatus64,enableReminders64,checkReminder64,
 submitFeedback64,feedbackMenu64,retentionMenu64,soundMenu64,
 fanbaseMenu64,homeCard64,sampleClaimCheck64}};
