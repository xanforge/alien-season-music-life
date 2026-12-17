"use strict";
/* Alien Season v6.0 — "Seasons & Legacy".
   Audio (generated WebAudio beats per genre + UI SFX), branching story
   arcs, honest store/entitlement scaffolding, own-label depth, festival
   circuit, hall of fame / dynasty / past-career archive, offline async
   challenges + pass-and-play, safe mod packs v2, seasonal calendar.
   Everything is generated or fictional: no copyrighted samples, no real
   artist names/likenesses, no fake server, no fake purchases.
   Wraps the v1–v5 engine; old saves migrate in place. Fully offline. */
const V6_VERSION=6;
function defaultV6(){return{version:V6_VERSION,
 story:{arc:0,chapter:0,flags:{},done:[],choices:[],arcsDone:0},
 label:{name:"",roster:[],deals:0,earned:0,rep:50,negotiations:0},
 festivals:{played:0,headlined:0,history:[],lastOfferWeek:-1},
 legacy:{archive:[],dynasty:0,heirs:[],archivedKey:""},
 multi:{rivals:[],challenges:[],wins:0,losses:0,passPlay:null,codesMade:0},
 mods:{installed:[]},
 seasons:{claimed:{},done:0,points:0},
 store:{entitlements:{},waitlist:[],restored:0,rewarded:0,pending:""}}}
function V6(){if(!S)return defaultV6();if(!S.v6||typeof S.v6!=="object")S.v6=defaultV6();
 const d=defaultV6();for(const k in d){if(S.v6[k]===undefined)S.v6[k]=d[k];
  else if(d[k]&&typeof d[k]==="object"&&!Array.isArray(d[k]))
   for(const j in d[k])if(S.v6[k][j]===undefined)S.v6[k][j]=d[k][j]}
 S.v6.version=V6_VERSION;
 /* keep the old label counter and the deep roster in sync */
 if(typeof X==="function"){const x=X();
  if(x.labelArtists>S.v6.label.roster.length&&!S.v6.label.roster.length)
   for(let i=0;i<x.labelArtists;i++)S.v6.label.roster.push({id:"legacy"+i,name:"Label Artist "+(i+1),
    genre:S.genre,fame:20,fans:50000,advance:20000,split:30,yearsLeft:3,earned:0,legacy:true});
  x.labelArtists=S.v6.label.roster.length;
  if(x.labelEmpire&&!S.v6.label.name)S.v6.label.name=S.stage+" Records";}
 return S.v6}
const _v6NewLife=newLife;
newLife=function(o){const s=_v6NewLife(o);const keep=S;S=s;s.v6=defaultV6();S=keep;return s};
const _v6Ensure=ensureFields;
ensureFields=function(s){s=_v6Ensure(s);if(s){const keep=S;S=s;V6();S=keep}return s};
function v6Spend(n){if(!spend(n))return false;if(typeof MLS==="function")MLS().energy=S.energy;return true}
function v6Sync(){if(typeof MLS==="function")MLS().energy=S.energy}
function fnv(str){let h=2166136261;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)}return(h>>>0).toString(36)}
const B64="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
function b64urlEncode(str){const bytes=[];for(let i=0;i<str.length;i++){let c=str.charCodeAt(i);
  if(c<128)bytes.push(c);else if(c<2048){bytes.push(192|(c>>6),128|(c&63))}
  else{bytes.push(224|(c>>12),128|((c>>6)&63),128|(c&63))}}
 let out="";for(let i=0;i<bytes.length;i+=3){const a=bytes[i],b=bytes[i+1],c=bytes[i+2];
  out+=B64[a>>2]+B64[((a&3)<<4)|((b||0)>>4)];
  if(b!==undefined)out+=B64[((b&15)<<2)|((c||0)>>6)];
  if(c!==undefined)out+=B64[c&63]}return out}
function b64urlDecode(str){const bytes=[];let buf=0,bits=0;
 for(const ch of str){const v=B64.indexOf(ch);if(v<0)throw new Error("bad code");
  buf=(buf<<6)|v;bits+=6;if(bits>=8){bits-=8;bytes.push((buf>>bits)&255)}}
 let out="";for(let i=0;i<bytes.length;){const a=bytes[i++];
  if(a<128)out+=String.fromCharCode(a);
  else if(a<224)out+=String.fromCharCode(((a&31)<<6)|(bytes[i++]&63));
  else out+=String.fromCharCode(((a&15)<<12)|((bytes[i++]&63)<<6)|(bytes[i++]&63))}
 return out}

/* ================= AUDIO: generated beats + UI SFX ================= */
/* family: bpm, root Hz, kick/hat/snare 16-step patterns, bass steps, chord roots */
const BEAT_FAMILIES={
 afrobeats:{bpm:104,root:110,kick:"x..x..x...x.....",hat:"x.x.x.x.x.x.x.x.",snare:"....x.......x...",bass:[0,-1,7,-1,0,-1,10,-1,0,-1,7,-1,5,-1,3,-1],wave:"sine"},
 amapiano:{bpm:112,root:98,kick:"x...x...x...x...",hat:"..x...x...x...x.",snare:"....x.......x...",bass:[0,-1,-1,0,-1,-1,3,-1,0,-1,-1,0,10,-1,7,-1],wave:"sine"},
 hiphop:{bpm:90,root:87.3,kick:"x.....x...x.....",hat:"x.x.x.x.x.x.x.xx",snare:"....x.......x...",bass:[0,-1,-1,-1,3,-1,-1,-1,0,-1,-1,5,-1,3,-1,-1],wave:"triangle"},
 trap:{bpm:140,root:73.4,kick:"x......x..x.....",hat:"xxxxxxxxxxxxxxxx",snare:"........x.......",bass:[0,-1,-1,-1,-1,-1,0,-1,-1,-1,3,-1,-1,-1,-1,-1],wave:"sine"},
 pop:{bpm:118,root:130.8,kick:"x...x...x...x...",hat:"x.x.x.x.x.x.x.x.",snare:"....x.......x...",bass:[0,-1,7,-1,9,-1,7,-1,5,-1,7,-1,9,-1,12,-1],wave:"triangle"},
 rnb:{bpm:82,root:110,kick:"x.....x.........",hat:"x.x.x.x.x.x.x.x.",snare:"....x.......x...",bass:[0,-1,-1,7,-1,-1,5,-1,3,-1,-1,7,-1,-1,-1,-1],wave:"sine"},
 rock:{bpm:128,root:98,kick:"x...x...x...x...",hat:"x.x.x.x.x.x.x.x.",snare:"....x.......x...",bass:[0,0,-1,0,0,0,-1,0,5,5,-1,5,7,7,-1,7],wave:"sawtooth"},
 electronic:{bpm:124,root:110,kick:"x...x...x...x...",hat:"..x...x...x...x.",snare:"....x.......x...",bass:[0,-1,12,-1,0,-1,12,-1,3,-1,15,-1,10,-1,12,-1],wave:"square"},
 jazz:{bpm:96,root:98,kick:"x......x..x.....",hat:"x..x.x..x..x.x..",snare:"..x.......x.....",bass:[0,-1,4,-1,7,-1,11,-1,12,-1,11,-1,7,-1,4,-1],wave:"triangle"},
 latin:{bpm:100,root:110,kick:"x..x..x...x..x..",hat:"x.x.x.x.x.x.x.x.",snare:"..x...x...x...x.",bass:[0,-1,-1,7,-1,-1,0,-1,5,-1,-1,7,-1,-1,3,-1],wave:"triangle"},
 classical:{bpm:72,root:130.8,kick:"x...............",hat:"................",snare:"................",bass:[0,-1,-1,-1,7,-1,-1,-1,9,-1,-1,-1,5,-1,-1,-1],wave:"sine"},
 lofi:{bpm:76,root:98,kick:"x.....x.........",hat:"x.x.x.x.x.x.x...",snare:"....x.......x...",bass:[0,-1,-1,-1,7,-1,-1,-1,5,-1,-1,-1,3,-1,-1,-1],wave:"sine"}};
const GENRE_BEAT={"Afrobeats":"afrobeats","Highlife":"afrobeats","Afroswing":"afrobeats",
 "Amapiano":"amapiano","Hip-Hop":"hiphop","Drill":"hiphop","Trap":"trap","Pop":"pop",
 "K-Pop":"pop","J-Pop":"pop","R&B":"rnb","Soul":"rnb","Gospel":"rnb","Rock":"rock",
 "Metal":"rock","Punk":"rock","Indie":"rock","Alt":"rock","Country":"rock","Folk":"rock",
 "Electronic":"electronic","House":"electronic","Techno":"electronic","Drum & Bass":"electronic",
 "Jazz":"jazz","Blues":"jazz","Reggae":"latin","Dancehall":"latin","Latin":"latin",
 "Reggaeton":"latin","Classical":"classical","Lo-fi":"lofi"};
function genreBeat(genre){const fam=GENRE_BEAT[genre]||"pop";
 return{genre:genre||"Pop",family:fam,...BEAT_FAMILIES[fam]}}
function audioPrefs(){if(!prefs.audio||typeof prefs.audio!=="object")
  prefs.audio={muted:false,vol:70,music:true,sfx:true};
 return prefs.audio}
function saveAudioPrefs(){try{localStorage.setItem(PREF_KEY,JSON.stringify(prefs))}catch(e){}}
let _beat={playing:false,genre:"",step:0,timer:null};
function audioCtx(){try{const AC=window.AudioContext||window.webkitAudioContext;
 if(!AC)return null;if(!window._ac)window._ac=new AC();
 if(window._ac.state==="suspended"&&window._ac.resume)window._ac.resume();
 return window._ac}catch(e){return null}}
function masterGain(){const C=audioCtx();if(!C)return null;
 if(!window._master){window._master=C.createGain();window._master.connect(C.destination)}
 const a=audioPrefs();
 window._master.gain.value=(!soundOn||a.muted)?0:(a.vol/100)*.9;
 return window._master}
function noiseBuffer(C){if(window._noise)return window._noise;
 const b=C.createBuffer(1,C.sampleRate*.5,C.sampleRate),d=b.getChannelData(0);
 for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;window._noise=b;return b}
function drum(kind,t,vol){const C=audioCtx(),out=masterGain();if(!C||!out)return;
 if(kind==="kick"){const o=C.createOscillator(),g=C.createGain();
  o.type="sine";o.frequency.setValueAtTime(150,t);
  o.frequency.exponentialRampToValueAtTime(45,t+.12);
  g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+.16);
  o.connect(g).connect(out);o.start(t);o.stop(t+.18)}
 else{const src=C.createBufferSource();src.buffer=noiseBuffer(C);
  const f=C.createBiquadFilter(),g=C.createGain();
  f.type=kind==="hat"?"highpass":"bandpass";f.frequency.value=kind==="hat"?7000:1800;
  g.gain.setValueAtTime(vol,t);
  g.gain.exponentialRampToValueAtTime(.001,t+(kind==="hat"?.05:.14));
  src.connect(f).connect(g).connect(out);src.start(t);src.stop(t+.2)}}
function note(freq,t,dur,vol,wave){const C=audioCtx(),out=masterGain();if(!C||!out)return;
 const o=C.createOscillator(),g=C.createGain();o.type=wave||"triangle";o.frequency.value=freq;
 g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);
 o.connect(g).connect(out);o.start(t);o.stop(t+dur+.02)}
function beatStep(){const b=genreBeat(_beat.genre||(S?S.genre:"Pop"));
 const C=audioCtx();if(!C)return;const t=C.currentTime+.03,s=_beat.step%16;
 if(b.kick[s]==="x")drum("kick",t,.5);
 if(b.hat[s]==="x")drum("hat",t,s%4===2?.16:.09);
 if(b.snare[s]==="x")drum("snare",t,.3);
 const semi=b.bass[s];
 if(semi>=0)note(b.root*Math.pow(2,semi/12),t,.24,.22,b.wave);
 if(s%8===0){const chord=[0,3,7,10][Math.floor(_beat.step/16)%4];
  [0,4,7].forEach(iv=>note(b.root*2*Math.pow(2,(chord+iv)/12),t,.9,.045,"triangle"))}
 _beat.step++}
function startBeat(genre){const a=audioPrefs();
 if(!a.music||a.muted||!soundOn){toast("🔇 Music is muted — unmute in Beat Lab");return false}
 if(!audioCtx()){toast("Audio not available on this device");return false}
 stopBeat(true);_beat={playing:true,genre:genre||(S?S.genre:"Pop"),step:0,timer:null};
 const bpm=genreBeat(_beat.genre).bpm,ms=60000/bpm/4;
 beatStep();
 if(typeof setInterval==="function")_beat.timer=setInterval(beatStep,ms);
 updatePlayerBar();return true}
function stopBeat(silent){if(_beat.timer&&typeof clearInterval==="function")clearInterval(_beat.timer);
 _beat.playing=false;_beat.timer=null;if(!silent)updatePlayerBar()}
function toggleBeat(genre){return _beat.playing? (stopBeat(),false):startBeat(genre)}
function nowPlaying(){return{playing:_beat.playing,genre:_beat.genre||(S?S.genre:""),
 family:genreBeat(_beat.genre||(S?S.genre:"Pop")).family,
 bpm:genreBeat(_beat.genre||(S?S.genre:"Pop")).bpm}}
const SFX={click:[660],success:[659,880,1175],cash:[988,1319],error:[220,196],
 unlock:[784,988,1175,1568],week:[440,587,880]};
function sfx(name){const a=audioPrefs();if(!soundOn||a.muted||!a.sfx)return;
 const notes=SFX[name]||SFX.click,C=audioCtx(),out=masterGain();if(!C||!out)return;
 notes.forEach((f,i)=>note(f,C.currentTime+i*.08,.22,.09,"triangle"))}
function setAudio(patch){Object.assign(audioPrefs(),patch||{});
 soundOn=!audioPrefs().muted;prefs.sound=soundOn;saveAudioPrefs();masterGain();
 if(audioPrefs().muted||!audioPrefs().music)stopBeat(true);
 updatePlayerBar();return audioPrefs()}
function beatLabMenu(){const a=audioPrefs(),np=nowPlaying();
 const genres=(typeof rosterGenres==="function"?rosterGenres():GENRES);
 showModal("<h2>🎧 Beat Lab</h2><p>Generated live with WebAudio — original loops per genre, "+
  "no samples, works offline. Your genre: <b>"+esc(S?S.genre:"Pop")+"</b> · "+
  genreBeat(S?S.genre:"Pop").bpm+" BPM "+genreBeat(S?S.genre:"Pop").family+" groove.</p>"+
  "<div class='kv'><div><small>Now playing</small><strong style='font-size:16px'>"+
  (np.playing?esc(np.genre)+" · "+np.bpm+" BPM":"Stopped")+"</strong></div>"+
  "<div><small>Volume</small><strong>"+a.vol+"%</strong></div></div>"+
  "<label>Volume<input type='range' min='0' max='100' value='"+a.vol+
  "' class='v6-range' oninput='setAudio({vol:+this.value});beatLabMenu()'></label>"+
  "<div class='actions'>"+
  "<button class='action' onclick=\"toggleBeat();beatLabMenu()\"><b>"+(np.playing?"⏹ Stop beat":"▶ Play my genre beat")+"</b><span>Loop generated on device.</span><em>Free</em></button>"+
  "<button class='action' onclick=\"setAudio({muted:"+(!a.muted)+"});beatLabMenu()\"><b>"+(a.muted?"🔊 Unmute":"🔇 Mute all")+"</b><span>Music + UI sounds.</span><em>"+(a.muted?"Muted":"On")+"</em></button>"+
  "<button class='action' onclick=\"setAudio({sfx:"+(!a.sfx)+"});beatLabMenu()\"><b>🔔 UI sounds</b><span>Clicks, unlocks, cash.</span><em>"+(a.sfx?"On":"Off")+"</em></button>"+
  "<button class='action' onclick=\"setAudio({music:"+(!a.music)+"});beatLabMenu()\"><b>🎵 Music loops</b><span>Beat Lab playback.</span><em>"+(a.music?"On":"Off")+"</em></button></div>"+
  "<h4>Preview a genre groove</h4><div class='v6-chiprow'>"+
  genres.map(g=>"<button class='chip-btn' onclick=\"startBeat('"+esc(g).replace(/'/g,"\\'")+"');beatLabMenu()\">"+esc(g)+"</button>").join("")+
  "</div><button class='choice' onclick='closeModal()'><b>Close</b></button>")}
function updatePlayerBar(){try{const bar=document.querySelector("#v6Player");
 if(!bar||bar.innerHTML===undefined)return;const np=nowPlaying();
 bar.innerHTML=np.playing?"<button onclick='toggleBeat()'>⏹</button><span>🎧 "+esc(np.genre)+
  " groove · "+np.bpm+" BPM</span>":"";
 if(bar.classList)bar.classList.toggle("hidden",!np.playing)}catch(e){}}
try{document.addEventListener("click",e=>{const t=e&&e.target;
 if(t&&t.tagName==="BUTTON")sfx("click")})}catch(e){}

/* ================= STORY ARCS (branching chapters) ================= */
const STORY_ARCS=[
 {id:"firstDoor",icon:"🚪",name:"The First Door",chapters:[
  {title:"A producer hears you",minAge:12,minFame:0,
   text:"A local producer offers studio time — if you sign a paper you barely understand.",
   choices:[{t:"Read every line first",d:"Slow, safe, respected",fx:{smarts:4,happy:2},flag:"careful"},
            {t:"Sign and record tonight",d:"Fast track, real risk",fx:{fame:2,cash:-500},flag:"reckless"},
            {t:"Walk away, build your own",d:"Pride and patience",fx:{production:4,happy:-2},flag:"independent"}]},
  {title:"The demo leaks",minAge:13,minFame:3,
   text:"Your unreleased demo spreads through group chats overnight.",
   choices:[{t:"Drop it officially, fast",d:"Ride the wave",fx:{fans:4000,fame:2},flag:"rider"},
            {t:"Take it down, protect the art",d:"Mystique grows",fx:{fame:1,happy:-3},flag:"purist"},
            {t:"Remix it with the fans",d:"Community co-sign",fx:{fans:2500,happy:5},flag:"community"}]},
  {title:"Family needs money",minAge:15,minFame:5,
   text:"Home is struggling. Your first real cheque just landed.",
   choices:[{t:"Send most of it home",d:"Family first, always",fx:{cash:-3000,happy:8,karma:1},flag:"familyFirst"},
            {t:"Invest it in your studio",d:"Build the machine",fx:{production:5,happy:-4},flag:"builder"},
            {t:"Split it both ways",d:"Balance is a skill",fx:{cash:-1500,happy:4,production:2},flag:"balanced"}]},
  {title:"The door opens",minAge:16,minFame:8,
   text:"A bigger room wants a meeting. Your earlier choices walk in with you.",
   choices:[{t:"Pitch your catalogue",d:"Let the music talk",fx:{fame:3,fans:8000},flag:"catalogue"},
            {t:"Pitch your story",d:"The journey is the brand",fx:{fame:2,happy:6,fans:5000},flag:"storyteller"},
            {t:"Bring your people",d:"Loyalty on display",fx:{fame:2,karma:1,happy:5},flag:"loyal"}]}]},
 {id:"fameTax",icon:"📸",name:"The Fame Tax",chapters:[
  {title:"A clip goes viral",minAge:16,minFame:20,
   text:"Thirty seconds of you is suddenly everywhere — including the parts you regret.",
   choices:[{t:"Own it with humour",d:"Fans love honesty",fx:{fans:30000,happy:4},flag:"honest"},
            {t:"Disappear for a month",d:"Protect your peace",fx:{health:6,fame:-2},flag:"ghost"},
            {t:"Feed the algorithm daily",d:"Grind the moment",fx:{fans:50000,health:-5},flag:"grinder"}]},
  {title:"Old friends, new prices",minAge:18,minFame:30,
   text:"People from before fame start asking — some need help, some smell money.",
   choices:[{t:"Help quietly, set limits",d:"Generous with boundaries",fx:{cash:-8000,happy:6,karma:1},flag:"boundaries"},
            {t:"Say yes to everyone",d:"Loved, drained",fx:{cash:-20000,happy:-5},flag:"yesMan"},
            {t:"Cut everyone off",d:"Safe, lonely",fx:{happy:-8,fame:1},flag:"island"}]},
  {title:"The interview trap",minAge:20,minFame:40,
   text:"A host fishes for a headline about a rival. The cameras are live.",
   choices:[{t:"Praise the rival",d:"Class wins the clip",fx:{fame:3,fans:20000},flag:"classy"},
            {t:"Say the spicy thing",d:"Headlines for a week",fx:{fame:5,happy:-4},flag:"spicy"},
            {t:"Pivot to your new record",d:"Promo discipline",fx:{fans:15000,cash:5000},flag:"pro"}]},
  {title:"What fame costs",minAge:22,minFame:50,
   text:"You can afford anything except a normal Tuesday.",
   choices:[{t:"Buy back your time",d:"Team, systems, rest",fx:{cash:-30000,health:8,happy:8},flag:"systems"},
            {t:"Double the tour dates",d:"Strike while hot",fx:{cash:60000,health:-8,fame:3},flag:"machine"},
            {t:"Go home for a season",d:"Roots over reach",fx:{happy:10,fame:-3},flag:"roots"}]}]},
 {id:"empire",icon:"🏛️",name:"Build the House",chapters:[
  {title:"Sign or be signed",minAge:20,minFame:35,
   text:"A young artist reminds you of yourself. Their talent is raw and real.",
   choices:[{t:"Mentor them for free",d:"Pass the ladder down",fx:{karma:2,happy:6},flag:"mentor"},
            {t:"Sign them to your label",d:"Ownership thinking",fx:{cash:-20000,fame:2},flag:"mogul"},
            {t:"Introduce them to a major",d:"Favour banked",fx:{cash:10000,fame:1},flag:"connector"}]},
  {title:"The catalogue offer",minAge:25,minFame:45,
   text:"A fund offers life-changing money for your masters. Forever is a long time.",
   choices:[{t:"Keep your masters",d:"Ownership is freedom",fx:{happy:8,fame:2},flag:"owner"},
            {t:"Sell half, keep control",d:"Cash + say-so",fx:{cash:250000,happy:3},flag:"half"},
            {t:"Sell it all, start fresh",d:"Rich and unburdened",fx:{cash:600000,fame:-4,happy:-3},flag:"exit"}]},
  {title:"A rival label poaches",minAge:27,minFame:50,
   text:"Your best artist gets a bigger offer across town.",
   choices:[{t:"Match it and raise",d:"Loyalty costs money",fx:{cash:-80000,happy:4},flag:"matcher"},
            {t:"Let them fly, keep the friendship",d:"Grace compounds",fx:{karma:2,fame:2},flag:"grace"},
            {t:"Enforce the contract hard",d:"Business is business",fx:{cash:40000,happy:-6},flag:"enforcer"}]},
  {title:"The house stands",minAge:30,minFame:55,
   text:"Your label's office wall has gold records — only some are yours.",
   choices:[{t:"Open a community studio",d:"The house gives back",fx:{cash:-50000,karma:3,fans:40000},flag:"giver"},
            {t:"Expand to film & fashion",d:"Empire widens",fx:{cash:120000,fame:3},flag:"expander"},
            {t:"Slow down, enjoy it",d:"Wealth includes rest",fx:{health:10,happy:10},flag:"present"}]}]},
 {id:"legacyArc",icon:"🕊️",name:"The Long Echo",chapters:[
  {title:"A kid covers your song",minAge:35,minFame:40,
   text:"A teenager's cover of your early record out-streams your original this week.",
   choices:[{t:"Co-sign them publicly",d:"The torch, passed warmly",fx:{fans:60000,happy:8},flag:"torch"},
            {t:"Record it together",d:"Two generations, one record",fx:{fans:90000,cash:30000},flag:"duet"},
            {t:"Smile and say nothing",d:"Let them have their moment",fx:{happy:6,karma:1},flag:"quiet"}]},
  {title:"The documentary call",minAge:40,minFame:50,
   text:"Filmmakers want the real story — including the chapters you buried.",
   choices:[{t:"Tell it all",d:"Truth as legacy",fx:{fame:4,happy:-3,fans:50000},flag:"truth"},
            {t:"Curate the myth",d:"Protect the legend",fx:{fame:3,cash:80000},flag:"myth"},
            {t:"Decline, music only",d:"The catalogue speaks",fx:{happy:5},flag:"musicOnly"}]},
  {title:"Health sends a letter",minAge:45,minFame:45,
   text:"Your body files a formal complaint about the last twenty years.",
   choices:[{t:"Full reset: doctors, rest, routine",d:"Long game",fx:{cash:-40000,health:14},flag:"reset"},
            {t:"One more tour first",d:"The show must go on",fx:{cash:150000,health:-10},flag:"oneMore"},
            {t:"Retire to the studio",d:"Make music, skip airports",fx:{health:8,happy:8,fame:-2},flag:"studioLife"}]},
  {title:"What remains",minAge:50,minFame:55,
   text:"Awards gather dust. Songs keep working. What do you want to remain?",
   choices:[{t:"A foundation in your name",d:"Impact outlives charts",fx:{cash:-100000,karma:4,fame:3},flag:"foundation"},
            {t:"The catalogue, pristine",d:"Masters, publishing, order",fx:{cash:100000,happy:6},flag:"catalogueKeeper"},
            {t:"Family, close and provided for",d:"The real headline",fx:{happy:12,karma:2},flag:"familyLegacy"}]}]}];
function storyState(){return V6().story}
function currentChapter(){const st=storyState();
 const arc=STORY_ARCS[st.arc];if(!arc)return null;
 const ch=arc.chapters[st.chapter];if(!ch)return null;
 return{arc,chapter:ch,index:st.chapter,
  unlocked:S.age>=ch.minAge&&S.fame>=ch.minFame}}
function applyStoryFx(fx){const out=[];
 if(fx.cash){S.cash+=fx.cash;if(S.cash<0){S.debt+=-S.cash;S.cash=0}
  out.push((fx.cash>0?"+":"")+fmt$(fx.cash))}
 if(fx.fans){gainFans(fx.fans);out.push("+"+fmtN(fx.fans)+" fans")}
 if(fx.fame){S.fame=clamp(S.fame+fx.fame);out.push((fx.fame>0?"+":"")+fx.fame+" fame")}
 if(fx.happy){S.stats.happiness=clamp(S.stats.happiness+fx.happy)}
 if(fx.health){S.stats.health=clamp(S.stats.health+fx.health)}
 if(fx.smarts){S.stats.smarts=clamp(S.stats.smarts+fx.smarts)}
 if(fx.production){S.skills.production=clamp(S.skills.production+fx.production)}
 if(fx.karma){S.flags.karma=(S.flags.karma||0)+fx.karma;out.push("karma +"+fx.karma)}
 return out.join(" · ")}
function storyMenu(){const st=storyState(),cur=currentChapter();
 if(!cur){showModal("<h2>📖 Story arcs</h2><p>All "+STORY_ARCS.length+
   " arcs complete — "+st.choices.length+" choices made. Your flags: "+
   esc(Object.keys(st.flags).join(", ")||"none")+
   ".</p><button class='choice' onclick='closeModal()'><b>Close</b></button>");return}
 const {arc,chapter,index,unlocked}=cur;
 const prior=Object.keys(st.flags).slice(-3).join(", ");
 showModal("<h2>"+arc.icon+" "+esc(arc.name)+"</h2>"+
  "<p class='fine' style='text-align:left'>Chapter "+(index+1)+" / "+arc.chapters.length+
  (prior?" · Your story so far: "+esc(prior):"")+"</p>"+
  "<h3 style='margin:6px 0'>"+esc(chapter.title)+"</h3><p>"+esc(chapter.text)+"</p>"+
  (unlocked?chapter.choices.map((c,i)=>
   "<button class='choice' onclick='chooseStory("+i+")'><b>"+esc(c.t)+"</b><small>"+
   esc(c.d)+" · ⚡9</small></button>").join("")
  :"<div class='note'>🔒 Unlocks at age "+chapter.minAge+" and fame "+chapter.minFame+
   " (you: age "+S.age+", fame "+Math.round(S.fame)+"). Keep living — the chapter waits.</div>")+
  "<button class='choice' onclick='cancelMenu()'><b>Not now</b><small>Refund energy</small></button>")}
function chooseStory(i){const cur=currentChapter();if(!cur||!cur.unlocked)return false;
 const c=cur.chapter.choices[i];if(!c)return false;
 const st=storyState();st.flags[c.flag]=true;
 st.choices.push({arc:cur.arc.id,chapter:cur.index,choice:c.t,flag:c.flag,age:S.age});
 const fxTxt=applyStoryFx(c.fx||{});
 log("📖 "+cur.arc.name+" — "+cur.chapter.title+": "+c.t+(fxTxt?" ("+fxTxt+")":"")+".");
 st.chapter++;
 if(st.chapter>=cur.arc.chapters.length){st.done.push(cur.arc.id);st.arcsDone++;
  st.arc++;st.chapter=0;const bonus=5000*st.arcsDone;S.cash+=bonus;
  log("📖 Arc complete: "+cur.arc.name+". Legacy bonus "+fmt$(bonus)+".");
  sfx("unlock");confetti()}
 else sfx("success");
 checkProgress();save();render();
 showModal("<h2>📖 "+esc(c.t)+"</h2><p>"+esc(c.d)+"."+(fxTxt?"<br><b>"+esc(fxTxt)+"</b>":"")+
  "</p><button class='primary big' onclick='storyMenu()'>Next chapter →</button>"+
  "<button class='choice' onclick='closeModal()'><b>Back to life</b></button>");
 return true}

/* ================= STORE / ENTITLEMENTS (honest scaffolding) ================= */
const STORE_ITEMS=[
 {key:"premiumPass",icon:"👑",name:"Premium Pass",price:"$4.99",
  desc:"125⚡ max energy (100 free). One-time."},
 {key:"seasonPass",icon:"🎟️",name:"Season Pass",price:"$3.99",
  desc:"Premium track: +50% cash bonus when you claim seasonal challenges."},
 {key:"removeAds",icon:"🚫",name:"Remove Ads",price:"$2.99",
  desc:"Clean, uninterrupted life. (No ads run until a network approves.)"},
 {key:"supporterPack",icon:"💜",name:"Supporter Pack",price:"$9.99",
  desc:"Funds development. Cosmetics/credits planned, not in game yet."}];
function storeCfg(){return window.ALIEN_SEASON_CONFIG||{checkout:{},ads:{}}}
function entitlements(){const st=V6().store;
 const saved=prefs.entitlements||{};
 Object.keys(saved).forEach(k=>{if(saved[k])st.entitlements[k]=saved[k]});
 return st.entitlements}
function hasEntitlement(key){return !!entitlements()[key]||(key==="premiumPass"&&!!S.premium)}
function applyEntitlement(key,source){const st=V6().store;
 st.entitlements[key]={source:source||"restore",at:Date.now()};
 prefs.entitlements=st.entitlements;saveAudioPrefs();
 if(key==="premiumPass"){S.premium=true;prefs.premium=true;saveAudioPrefs();
  S.energy=Math.min(maxEnergy(),S.energy+25);v6Sync()}
 log("⭐ Entitlement active: "+key+" ("+(source||"restore")+").");
 checkProgress();save();return true}
function storeMenu(){const cfg=storeCfg(),ent=entitlements();
 showModal("<h2>🛍️ Store</h2><p>Honest store: checkout opens only when real payment links "+
  "are configured by the developer. Nothing here fakes a purchase, and the full game "+
  "stays free and offline.</p>"+
  STORE_ITEMS.map(it=>{const owned=hasEntitlement(it.key);
   const live=!!((cfg.checkout||{})[it.key]);
   return "<div class='shop-item' style='margin-bottom:10px'><b>"+it.icon+" "+it.name+
   "</b><p class='fine' style='text-align:left'>"+it.desc+"</p><div class='price'>"+
   (owned?"Owned ✓":it.price)+"</div>"+
   (owned?"<button class='secondary' style='width:100%;margin-top:8px' disabled>Active on this device</button>"
    :"<button class='primary' style='width:100%;margin-top:8px' onclick=\"buyItem('"+it.key+"')\">"+
     (live?"Buy — secure checkout":"Coming soon · join waitlist")+"</button>")+"</div>"}).join("")+
  "<button class='choice' onclick='restorePurchases()'><b>↩️ Restore purchases</b><small>"+
  (cfg.restoreEndpoint?"Check your entitlements":"Activates with checkout")+"</small></button>"+
  "<button class='choice' onclick='rewardedBoost()'><b>📺 Rewarded boost +50⚡</b><small>"+
  ((cfg.ads&&cfg.ads.provider)?"Watch a rewarded ad":"Ads coming soon — free yearly boost still works")+
  "</small></button>"+
  "<button class='choice' onclick='closeModal()'><b>Close</b></button>")}
const _v6BuyItem=buyItem;
buyItem=function(key){const cfg=storeCfg(),url=(cfg.checkout||{})[key];
 track("shop_click",{key,configured:!!url});
 if(hasEntitlement(key)){toast("⭐ Already active on this device");return}
 if(url){V6().store.pending=key;save();
  window.open(url,"_blank","noopener");
  showModal("<h2>🛍️ Checkout opened</h2><p>Complete payment in the checkout tab, then tap "+
   "<b>Restore purchases</b> here to activate. We never grant entitlements from a click alone.</p>"+
   "<button class='primary big' onclick='restorePurchases()'>↩️ Restore purchases</button>"+
   "<button class='choice' onclick='closeModal()'><b>Later</b></button>");return}
 const st=V6().store;
 if(!st.waitlist.includes(key))st.waitlist.push(key);
 save();
 showModal("<h2>⭐ Coming soon</h2><p>Checkout isn't live yet — no fake purchases here. "+
  "You're on the waitlist for <b>"+esc(key)+"</b>. The full game stays free and offline.</p>"+
  "<button class='primary big' onclick='closeModal()'>Keep playing free</button>")};
function restorePurchases(){const cfg=storeCfg(),st=V6().store;st.restored++;
 const local=Object.keys(entitlements());
 if(cfg.restoreEndpoint&&typeof fetch==="function"&&navigator.onLine){
  fetch(cfg.restoreEndpoint,{method:"POST",headers:{"Content-Type":"application/json"},
   body:JSON.stringify({pending:st.pending,known:local})})
   .then(r=>r.json()).then(data=>{const granted=(data&&data.entitlements)||[];
    granted.forEach(k=>applyEntitlement(k,"restore-endpoint"));
    toast(granted.length?"⭐ Restored: "+granted.join(", "):"No purchases found to restore");
    save();render()}).catch(()=>toast("Restore failed — check connection"));return}
 if(local.length){local.forEach(k=>applyEntitlement(k,"device"));
  toast("⭐ Restored on this device: "+local.join(", "));save();render();return}
 showModal("<h2>↩️ Restore purchases</h2><p>No purchases found on this device, and the "+
  "restore service activates together with checkout. When payments go live, purchases "+
  "restore here automatically — no account needed for the free game.</p>"+
  "<button class='primary big' onclick='closeModal()'>Got it</button>")}
function rewardedBoost(){const cfg=storeCfg();
 if(cfg.ads&&cfg.ads.provider&&window.AlienAds&&window.AlienAds.showRewarded){
  window.AlienAds.showRewarded(ok=>{if(ok){V6().store.rewarded++;
    S.energy=Math.min(maxEnergy(),S.energy+50);v6Sync();
    log("📺 Rewarded boost: +50⚡.");sfx("cash");save();render()}
   else toast("Ad not completed — no boost")});return}
 showModal("<h2>📺 Rewarded ads coming soon</h2><p>Rewarded ads activate after an ad "+
  "network approves the app — we won't fake an ad or a reward. Your free +50⚡ yearly "+
  "boost still works in Settings.</p>"+
  "<button class='primary big' onclick='closeModal();boost()'>Use free yearly boost</button>"+
  "<button class='choice' onclick='closeModal()'><b>Close</b></button>")}

/* ================= OWN LABEL DEPTH ================= */
function labelState(){return V6().label}
function scoutPool(){if(typeof rosterSorted!=="function")return[];
 const signed=new Set(labelState().roster.map(a=>a.id));
 return rosterSorted().filter(a=>!signed.has(a.id)&&
  ["Bedroom","Rising","Buzzing"].includes(tierFor(a.fame,a.fans))).slice(0,8)}
function signToLabel(id){const l=labelState();
 if(typeof X==="function"&&!X().labelEmpire){
  if(S.fame<35){toast("Founding a label needs fame 35+");return false}
  if(!pay(75000))return false;X().labelEmpire=1;
  l.name=l.name||(S.stage+" Records");
  log("👑 You founded "+l.name+". From signed to signer.")}
 const a=(typeof artistById==="function")?artistById(id):null;
 if(!a){toast("Artist not found");return false}
 if(l.roster.some(x=>x.id===id)){toast(a.name+" is already on your roster");return false}
 const advance=Math.round(4000+a.fame*a.fame*60+a.fans*.08);
 if(!pay(advance))return false;
 const entry={id:a.id,name:a.name,genre:a.genre,fame:Math.round(a.fame),fans:a.fans,
  advance,split:30,yearsLeft:3,earned:0,signedAge:S.age};
 l.roster.push(entry);l.deals++;a.bond=clamp(a.bond+12);
 if(typeof X==="function")X().labelArtists=l.roster.length;
 log("👑 "+l.name+" signed "+a.name+" ("+a.genre+") — advance "+fmt$(advance)+
  ", label keeps 30% for 3 years.");
 sfx("success");checkProgress();save();render();labelMenu();return true}
function developArtist(id){const l=labelState(),e=l.roster.find(x=>x.id===id);
 if(!e)return false;const cost=6000+Math.round(e.fame*220);
 if(!v6Spend(12))return false;
 if(!pay(cost)){refundEnergy();v6Sync();return false}
 const a=(typeof artistById==="function")?artistById(id):null;
 const fanGain=Math.round(2000+e.fans*rnd(.08,.25)+e.fame*300);
 e.fans+=fanGain;e.fame=clamp(e.fame+rnd(1.5,4));
 if(a){a.fans+=fanGain;a.fame=clamp(a.fame+rnd(1,3));a.bond=clamp(a.bond+6)}
 l.rep=clamp(l.rep+2);
 log("🎚️ Developed "+e.name+": studio, styling, playlist pitch ("+fmt$(cost)+
  ") → +"+fmtN(fanGain)+" fans.");
 sfx("success");checkProgress();save();render();labelMenu();return true}
function dropArtist(id){const l=labelState(),i=l.roster.findIndex(x=>x.id===id);
 if(i<0)return false;const e=l.roster[i];
 const settlement=Math.round(e.advance*.25);
 if(!pay(settlement))return false;
 l.roster.splice(i,1);l.rep=clamp(l.rep-4);
 if(typeof X==="function")X().labelArtists=l.roster.length;
 log("👑 Released "+e.name+" from "+(l.name||"your label")+" (settlement "+fmt$(settlement)+").");
 save();render();labelMenu();return true}
function renameLabel(){const l=labelState();
 showModal("<h2>👑 Your label</h2><label>Label name<input id='labelNameInput' "+
  "class='text-input' maxlength='36' value='"+esc(l.name||(S.stage+" Records"))+"'></label>"+
  "<button class='primary big' onclick='confirmRenameLabel()'>Save name</button>"+
  "<button class='choice' onclick='labelMenu()'><b>Back</b></button>")}
function confirmRenameLabel(){const el=document.querySelector("#labelNameInput");
 const name=el&&el.value?el.value.trim().slice(0,36):"";
 if(name){labelState().name=name;log("👑 Label renamed to "+name+".");save();render()}
 labelMenu()}
function negotiateLabel(){const l=labelState();
 if(S.label){toast("You're signed to "+S.label.name+" — negotiate at renewal");return false}
 if(!v6Spend(10))return false;
 l.negotiations++;
 const leverage=clamp(30+S.fame*.6+Math.log10(S.fans+1)*6,5,95);
 if(Math.random()*100<leverage){
  const bonus=Math.round(10000+S.fame*S.fame*40);
  S.cash+=bonus;l.rep=clamp(l.rep+3);
  log("🤝 Negotiation won: labels sweetened terms — signing leverage worth "+fmt$(bonus)+
   " banked as an advance top-up.");
  sfx("cash");
 }else{l.rep=clamp(l.rep-3);
  log("🤝 Negotiation stalled: the labels held firm. Your leverage grows with fame and fans.");
  sfx("error")}
 checkProgress();save();render();labelMenu();return true}
function labelMenu(){const l=labelState();
 const founded=typeof X==="function"&&!!X().labelEmpire;
 const rosterRows=l.roster.map(e=>
  "<li><div><b>"+esc(e.name)+"</b><small>"+esc(e.genre)+" · fame "+Math.round(e.fame)+
  " · "+fmtN(e.fans)+" fans · "+e.yearsLeft+"y left · earned you "+fmt$(e.earned)+
  "</small></div><div class='person-actions'>"+
  "<button class='ghost' onclick=\"developArtist('"+e.id+"')\">🎚️ Develop ⚡12</button>"+
  "<button class='ghost' onclick=\"dropArtist('"+e.id+"')\">Drop</button></div></li>").join("");
 const scouts=scoutPool().map(a=>
  "<button class='choice' onclick=\"signToLabel('"+a.id+"')\"><b>✍️ Sign "+esc(a.name)+
  "</b><small>"+esc(a.archetype)+" · "+esc(a.genre)+" · "+tierFor(a.fame,a.fans)+
  " · "+fmtN(a.fans)+" fans · advance "+fmt$(Math.round(4000+a.fame*a.fame*60+a.fans*.08))+
  "</small></button>").join("");
 showModal("<h2>👑 Label HQ</h2>"+
  (founded?"<p><b>"+esc(l.name||(S.stage+" Records"))+"</b> · reputation "+Math.round(l.rep)+
   "/100 · "+l.roster.length+" artist(s) · lifetime label earnings "+fmt$(l.earned)+
   ". Roster streams pay you weekly (label keeps 30%).</p>"+
   (l.roster.length?"<ul class='list'>"+rosterRows+"</ul>":
    "<p class='fine'>No artists signed yet. Scout below.</p>")+
   "<h4>Scout & sign</h4>"+(scouts||"<p class='fine'>No unsigned talent in reach this week.</p>")+
   "<button class='choice' onclick='renameLabel()'><b>✏️ Rename label</b></button>"
  :"<p>Found your own label for "+fmt$(75000)+" (fame 35+): sign roster artists, "+
   "develop them, and earn 30% of their streams. You are fame "+Math.round(S.fame)+".</p>"+
   "<button class='primary big' onclick=\"doAction('labelEmpire');labelMenu()\">Found my label</button>")+
  "<button class='choice' onclick='negotiateLabel()'><b>🤝 Negotiate with labels</b>"+
  "<small>Leverage from fame + fans · ⚡10</small></button>"+
  "<button class='choice' onclick='labelOffers()'><b>📄 View label offers</b>"+
  "<small>Advances vs royalty cuts</small></button>"+
  "<button class='choice' onclick='closeModal()'><b>Close</b></button>")}

/* ================= FESTIVAL CIRCUIT ================= */
const FESTIVALS=[
 {id:"warriRoots",icon:"🌴",name:"Warri Roots Fest",city:"Warri",month:2,minFame:8,capacity:4000,guarantee:3000},
 {id:"lagosWave",icon:"🌊",name:"Lagos Wave Weekend",city:"Lagos",month:4,minFame:18,capacity:15000,guarantee:12000},
 {id:"accraGold",icon:"🥇",name:"Accra Gold Coast Fest",city:"Accra",month:5,minFame:25,capacity:20000,guarantee:20000},
 {id:"joburgSun",icon:"☀️",name:"Joburg Sun Circuit",city:"Johannesburg",month:6,minFame:32,capacity:30000,guarantee:35000},
 {id:"londonFields",icon:"🎡",name:"London Fields Live",city:"London",month:7,minFame:45,capacity:45000,guarantee:70000},
 {id:"torontoNorth",icon:"🍁",name:"Toronto North Fest",city:"Toronto",month:8,minFame:52,capacity:50000,guarantee:90000},
 {id:"atlantaPeach",icon:"🍑",name:"Atlanta Peach Bowl Live",city:"Atlanta",month:9,minFame:60,capacity:65000,guarantee:140000},
 {id:"kingstonBass",icon:"🔊",name:"Kingston Bass Carnival",city:"Kingston",month:11,minFame:40,capacity:35000,guarantee:55000}];
function festivalState(){return V6().festivals}
function currentMonth(){return typeof monthOfWeek==="function"&&typeof MLS==="function"
 ?monthOfWeek(MLS().week):0}
function festivalLineup(f){if(typeof rosterSorted!=="function")return[];
 return rosterSorted().filter(a=>a.fame>=f.minFame-15).slice(0,5)}
function festivalSlot(f){return S.fame>=f.minFame+22?"HEADLINE":
 S.fame>=f.minFame+8?"Main stage":"Support slot"}
function playFestival(id){const f=FESTIVALS.find(x=>x.id===id);if(!f)return false;
 if(S.fame<f.minFame){toast(f.name+" books fame "+f.minFame+"+ artists");return false}
 if(!v6Spend(26))return false;
 const slot=festivalSlot(f),headline=slot==="HEADLINE";
 const sellThrough=clamp(.35+S.fame/130+rnd(-.1,.2),.15,1);
 const crowd=Math.round(f.capacity*sellThrough);
 const guarantee=Math.round(f.guarantee*(headline?1.8:slot==="Main stage"?1.15:.6)*rnd(.9,1.25));
 const merch=Math.round(crowd*rnd(1.2,4.5)*(headline?1.5:1));
 const costs=Math.round(guarantee*.28+crowd*.35);
 const net=guarantee+merch-costs;
 S.cash+=net;S.shows++;
 const fanGain=Math.round(crowd*rnd(.04,.14)*(headline?1.6:1));
 gainFans(fanGain);S.fame=clamp(S.fame+rnd(headline?2:1,headline?4.5:2.5));
 S.stats.health=clamp(S.stats.health-rnd(1,4));
 const st=festivalState();st.played++;if(headline)st.headlined++;
 st.history.unshift({id:f.id,name:f.name,slot,crowd,net,year:S.year,age:S.age});
 st.history=st.history.slice(0,24);
 if(typeof X==="function")X().festivals++;
 log(f.icon+" "+f.name+" ("+slot+"): "+fmtN(crowd)+" crowd, guarantee "+fmt$(guarantee)+
  " + merch "+fmt$(merch)+" − costs "+fmt$(costs)+" = "+fmt$(net)+" net, +"+fmtN(fanGain)+" fans.");
 sfx(headline?"unlock":"success");if(headline)confetti();
 checkProgress();save();render();
 showModal("<h2>"+f.icon+" "+esc(f.name)+"</h2><p><b>"+slot+"</b> in "+esc(f.city)+
  " · "+fmtN(crowd)+" people.<br>Guarantee "+fmt$(guarantee)+" · merch "+fmt$(merch)+
  " · costs −"+fmt$(costs)+"<br><b>Net "+fmt$(net)+"</b> · +"+fmtN(fanGain)+" fans</p>"+
  "<button class='primary big' onclick='festivalMenu()'>Back to circuit</button>"+
  "<button class='choice' onclick='closeModal()'><b>Close</b></button>");
 return true}
function festivalMenu(){const st=festivalState(),m=currentMonth();
 const rows=FESTIVALS.map(f=>{const inSeason=f.month===m;
  const lineup=festivalLineup(f).map(a=>esc(a.name)).join(", ");
  const locked=S.fame<f.minFame;
  return "<button class='choice' "+(locked?"disabled":"")+
   " onclick=\"playFestival('"+f.id+"')\"><b>"+f.icon+" "+esc(f.name)+
   (inSeason?" · 🔥 THIS MONTH":"")+"</b><small>"+esc(f.city)+" · "+
   MONTH_NAMES[f.month]+" · cap "+fmtN(f.capacity)+" · guarantee "+fmt$(f.guarantee)+
   " · your slot: "+(locked?"🔒 fame "+f.minFame+"+":festivalSlot(f))+" · ⚡26"+
   (lineup?"<br>Lineup: "+lineup:"")+"</small></button>"}).join("");
 showModal("<h2>🎡 Festival circuit</h2><p>"+st.played+" played · "+st.headlined+
  " headlined. Guarantee + merch − production/travel/crew = your net. "+
  "Headline slots unlock at fame +22 over the booking floor.</p>"+rows+
  (st.history.length?"<h4>History</h4><ul class='list'>"+st.history.slice(0,6).map(h=>
   "<li><div><b>"+esc(h.name)+"</b><small>"+h.slot+" · "+h.year+" · "+fmtN(h.crowd)+
   " crowd</small></div><span class='badge'>"+fmt$(h.net)+"</span></li>").join("")+"</ul>":"")+
  "<button class='choice' onclick='closeModal()'><b>Close</b></button>")}

/* ================= LEGACY: ARCHIVE / HALL OF FAME / DYNASTY ================= */
const ARCHIVE_KEY="alien-season-archive-v6";
function loadArchive(){try{return JSON.parse(localStorage.getItem(ARCHIVE_KEY)||"[]")}catch(e){return[]}}
function careerSnapshot(){return{stage:S.stage,name:S.name,genre:S.genre,town:S.town,
 age:S.age,year:S.year,generation:S.generation,fame:Math.round(S.fame),fans:S.fans,
 worth:Math.round(netWorth()),score:legacyScore(),awards:S.awards,
 certifications:S.certifications,songs:S.songs.length,albums:S.albums.length,
 streams:totalStreams(),tier:typeof tierFor==="function"?tierFor(S.fame,S.fans):careerTier(),
 arcs:V6().story.arcsDone,festivals:V6().festivals.played,
 headlined:V6().festivals.headlined,labelArtists:V6().label.roster.length,
 topRecord:(()=>{const all=[...S.songs,...S.albums].sort((a,b)=>b.streams-a.streams);
  return all.length?all[0].title:"—"})()}}
function archiveCareer(force){if(!S)return null;const v=V6();
 const key=S.stage+"|"+S.generation+"|"+S.age+"|"+legacyScore();
 if(!force&&v.legacy.archivedKey===key)return null;
 v.legacy.archivedKey=key;
 const snap=careerSnapshot();
 const archive=loadArchive();
 if(!archive.some(e=>e.stage===snap.stage&&e.generation===snap.generation&&
   e.age===snap.age&&e.score===snap.score)){
  archive.unshift(snap);archive.sort((a,b)=>b.score-a.score);
  try{localStorage.setItem(ARCHIVE_KEY,JSON.stringify(archive.slice(0,30)))}catch(e){}}
 if(!v.legacy.archive.some(e=>e.stage===snap.stage&&e.age===snap.age&&e.score===snap.score))
  v.legacy.archive.unshift(snap);
 v.legacy.archive=v.legacy.archive.slice(0,30);
 return snap}
function hallOfFame(){const entries=loadArchive().map(e=>({...e,source:"Your past careers"}));
 if(typeof rosterSorted==="function")
  rosterSorted().filter(a=>tierFor(a.fame,a.fans)==="Iconic").forEach(a=>
   entries.push({stage:a.name,genre:a.genre,age:a.age,fans:a.fans,
    score:Math.round(a.fame*90+Math.log10(a.fans+1)*400),tier:"Iconic",
    source:"Industry icon",awards:0,certifications:0}));
 if(S&&S.alive)entries.push({...careerSnapshot(),source:"You, right now"});
 return entries.sort((a,b)=>b.score-a.score).slice(0,15)}
function legacyMenu(){const archive=loadArchive(),hof=hallOfFame(),v=V6();
 showModal("<h2>🏛️ Hall of Fame & Legacy</h2>"+
  "<p>Dynasty generation <b>"+S.generation+"</b> · story arcs "+v.story.arcsDone+
  " · festivals "+v.festivals.played+" ("+v.festivals.headlined+" headlined) · "+
  "label artists "+v.label.roster.length+"</p>"+
  "<h4>🏛️ Hall of Fame</h4><ul class='list'>"+hof.map((e,i)=>
   "<li><div><b>"+(i+1)+". "+esc(e.stage)+"</b><small>"+esc(e.genre||"")+" · "+
   esc(e.tier||"")+" · "+fmtN(e.fans||0)+" fans · "+esc(e.source)+
   "</small></div><span class='badge'>"+fmtN(e.score)+"</span></li>").join("")+"</ul>"+
  "<h4>🗄️ Past careers archive ("+archive.length+")</h4>"+
  (archive.length?"<ul class='list'>"+archive.slice(0,10).map(e=>
   "<li><div><b>"+esc(e.stage)+"</b><small>Gen "+(e.generation||1)+" · age "+e.age+
   " · "+e.songs+" singles, "+e.albums+" albums · top: "+esc(e.topRecord||"—")+
   "</small></div><span class='badge'>"+fmtN(e.score)+"</span></li>").join("")+"</ul>"
  :"<p class='fine'>Finish a life and it is archived here forever (on this device).</p>")+
  "<h4>🌳 Dynasty & heirs</h4><p class='fine' style='text-align:left'>"+
  (S.kids?S.kids+" child(ren) can inherit cash, fans, your label roster and this archive "+
   "when you pass. Heir focus: <b>"+esc(v.legacy.heirFocus||"balanced")+"</b>."
  :"Have children and they can continue the name as the next generation.")+"</p>"+
  "<div class='actions'>"+
  ["voice","pen","business","balanced"].map(f=>
   "<button class='action' onclick=\"setHeirFocus('"+f+"')\"><b>Heir focus: "+f+
   "</b><span>Applied to the next generation.</span><em>"+
   (v.legacy.heirFocus===f?"Selected":"Tap to set")+"</em></button>").join("")+
  "</div><button class='choice' onclick='closeModal()'><b>Close</b></button>")}
function setHeirFocus(f){V6().legacy.heirFocus=f;save();legacyMenu();
 toast("🌳 Heir focus: "+f)}
const _v6RecordLeaderboard=(typeof recordLeaderboard==="function")?recordLeaderboard:null;
if(_v6RecordLeaderboard)recordLeaderboard=function(){_v6RecordLeaderboard();archiveCareer()};
const _v6NextGeneration=nextGeneration;
nextGeneration=function(){const v=V6();archiveCareer(true);
 const focus=v.legacy.heirFocus||"balanced";
 const archive=v.legacy.archive,labelRoster=v.label.roster,labelName=v.label.name;
 _v6NextGeneration();
 const nv=V6();nv.legacy.archive=archive;nv.legacy.dynasty=(v.legacy.dynasty||0)+1;
 nv.legacy.heirFocus=focus;
 if(labelRoster.length){nv.label.roster=labelRoster;nv.label.name=labelName;
  if(typeof X==="function"){X().labelEmpire=1;X().labelArtists=labelRoster.length}}
 if(focus==="voice")S.skills.voice=clamp(S.skills.voice+10);
 if(focus==="pen")S.skills.writing=clamp(S.skills.writing+10);
 if(focus==="business"){S.cash+=25000;S.skills.production=clamp(S.skills.production+6)}
 log("🌳 Dynasty continues: heir focus '"+focus+"' applied. The archive remembers.");
 save();render()};

/* ================= MULTIPLAYER (offline-honest) ================= */
function careerCode(){const snap=careerSnapshot();
 const payload={v:6,kind:"career",...snap,weekIndex:typeof MLS==="function"?MLS().weekIndex:0};
 const body=b64urlEncode(JSON.stringify(payload));
 V6().multi.codesMade++;save();
 return "AS6."+body+"."+fnv(body)}
function challengeCode(metric,weeks){metric=metric||"fans";weeks=weeks||4;
 const base=metricValue(metric);
 const payload={v:6,kind:"challenge",stage:S.stage,genre:S.genre,metric,weeks,
  base,score:legacyScore(),fans:S.fans,fame:Math.round(S.fame)};
 const body=b64urlEncode(JSON.stringify(payload));
 V6().multi.codesMade++;save();
 return "AS6."+body+"."+fnv(body)}
function metricValue(metric){return{fans:S.fans,fame:Math.round(S.fame),
 streams:totalStreams(),worth:Math.round(netWorth()),score:legacyScore(),
 songs:S.songs.length+S.albums.length}[metric]||0}
function decodeCode(code){const parts=String(code||"").trim().split(".");
 if(parts.length!==3||parts[0]!=="AS6")throw new Error("Not an Alien Season code");
 if(fnv(parts[1])!==parts[2])throw new Error("Code is corrupted or tampered");
 const data=JSON.parse(b64urlDecode(parts[1]));
 if(data.v!==6)throw new Error("Unsupported code version");
 return data}
function importCode(code){let data;try{data=decodeCode(code)}
 catch(e){toast("⚠️ "+e.message);return null}
 const m=V6().multi;
 if(data.kind==="challenge"){
  const ch={from:data.stage,metric:data.metric,weeks:data.weeks,
   theirBase:data.base,myBase:metricValue(data.metric),
   startWeek:typeof MLS==="function"?MLS().weekIndex:0,done:false,result:""};
  m.challenges.unshift(ch);
  log("⚔️ Async challenge accepted from "+data.stage+": most "+data.metric+
   " gained in "+data.weeks+" weeks wins. (Offline — compare by share code.)");
  sfx("unlock");
 }else{
  m.rivals.unshift({...data,importedAge:S.age});
  m.rivals=m.rivals.slice(0,12);
  log("👥 Rival imported: "+data.stage+" — legacy "+fmtN(data.score||0)+
   " vs your "+fmtN(legacyScore())+".");
  sfx("success")}
 checkProgress();save();render();arenaMenu();return data}
function resolveChallenges(){const m=V6().multi;if(typeof MLS!=="function")return;
 m.challenges.forEach(ch=>{if(ch.done)return;
  if(MLS().weekIndex-ch.startWeek>=ch.weeks){
   ch.done=true;const myGain=metricValue(ch.metric)-ch.myBase;
   /* rival's gain is unknown offline: target = beat their base growth proxy */
   const target=Math.max(1,Math.round(ch.theirBase*.05));
   const won=myGain>=target;
   ch.result=won?"Won":"Lost";ch.myGain=myGain;ch.target=target;
   if(won){m.wins++;const prize=2500;S.cash+=prize;
    log("⚔️ Challenge WON vs "+ch.from+": +"+fmtN(myGain)+" "+ch.metric+
     " (target +"+fmtN(target)+"). Prize "+fmt$(prize)+".");sfx("unlock")}
   else{m.losses++;
    log("⚔️ Challenge lost vs "+ch.from+": +"+fmtN(myGain)+" "+ch.metric+
     " (target +"+fmtN(target)+"). Rematch by share code.");sfx("error")}
   if(typeof sendMail==="function")sendMail("⚔️","Async Arena",
    "Challenge "+ch.result.toLowerCase()+" vs "+ch.from,
    "You gained "+fmtN(myGain)+" "+ch.metric+" in "+ch.weeks+
    " weeks (target +"+fmtN(target)+"). Share a fresh code for a rematch.","info");
  }})}
function startPassPlay(name){const m=V6().multi;
 m.passPlay={p2:String(name||"Player 2").slice(0,24),turn:0,scores:[0,0],roundsLeft:8};
 log("🎮 Pass-and-play duel started vs "+m.passPlay.p2+
  ": 8 weeks, points from buzz + streams each week. Pass the device each turn.");
 save();render();arenaMenu();return m.passPlay}
function passPlayWeekly(review){const m=V6().multi,pp=m.passPlay;if(!pp)return;
 const pts=Math.round((typeof MLS==="function"?MLS().buzz:50)+
  Math.log10((review&&review.streams||0)+10)*12);
 pp.scores[pp.turn]+=pts;pp.roundsLeft--;
 const who=pp.turn===0?S.stage:pp.p2;
 if(pp.roundsLeft<=0){const won=pp.scores[0]>=pp.scores[1];
  log("🎮 Pass-and-play final: "+S.stage+" "+pp.scores[0]+" — "+pp.p2+" "+
   pp.scores[1]+". "+(won?"You take the crown 👑":pp.p2+" takes the crown 👑"));
  if(won){m.wins++;S.cash+=1500}else m.losses++;
  m.passPlay=null;sfx("unlock")}
 else{pp.turn=1-pp.turn;
  toast("🎮 "+who+" scored "+pts+". Pass the device to "+
   (pp.turn===0?S.stage:pp.p2)+" ("+pp.roundsLeft+" weeks left)")}
 save()}
function copyText(txt,label){try{if(navigator.share){
   navigator.share({title:"Alien Season",text:txt}).catch(()=>{})}
  else if(navigator.clipboard)navigator.clipboard.writeText(txt)
   .then(()=>toast("📋 "+(label||"Copied")));
  else toast(txt)}catch(e){toast(txt)}}
function arenaMenu(){const m=V6().multi;
 const rivalRows=m.rivals.map(r=>"<li><div><b>"+esc(r.stage)+"</b><small>"+
  esc(r.genre||"")+" · "+fmtN(r.fans||0)+" fans · fame "+(r.fame||0)+
  "</small></div><span class='badge'>"+fmtN(r.score||0)+"</span></li>").join("");
 const chRows=m.challenges.slice(0,6).map(c=>"<li><div><b>vs "+esc(c.from)+
  "</b><small>"+c.metric+" over "+c.weeks+" weeks · "+
  (c.done?c.result+" (+"+fmtN(c.myGain||0)+" vs target +"+fmtN(c.target||0)+")"
   :"in progress")+"</small></div></li>").join("");
 showModal("<h2>⚔️ Async Arena</h2><p>Honest offline multiplayer: no server, no fake "+
  "matchmaking. Swap <b>share codes</b> with a friend (WhatsApp, anywhere), compare "+
  "careers, race a metric over the next weeks — or pass-and-play on this device. "+
  "Record: "+m.wins+"W – "+m.losses+"L.</p>"+
  "<div class='actions'>"+
  "<button class='action' onclick=\"copyText(careerCode(),'Career code copied')\"><b>📤 Share my career code</b><span>Friends import & compare.</span><em>AS6 code</em></button>"+
  "<button class='action' onclick=\"copyText(challengeCode('fans',4),'Challenge code copied')\"><b>⚔️ Challenge: fans in 4 weeks</b><span>Most fans gained wins.</span><em>AS6 code</em></button>"+
  "<button class='action' onclick=\"copyText(challengeCode('streams',4),'Challenge code copied')\"><b>🎧 Challenge: streams in 4 weeks</b><span>Catalogue race.</span><em>AS6 code</em></button>"+
  "<button class='action' onclick=\"copyText(challengeCode('score',8),'Challenge code copied')\"><b>👑 Challenge: legacy in 8 weeks</b><span>The long game.</span><em>AS6 code</em></button></div>"+
  "<label>Paste a friend's code<textarea id='codeInput' class='text-input' rows='3' "+
  "placeholder='AS6.…'></textarea></label>"+
  "<button class='primary big' onclick=\"importCode(document.querySelector('#codeInput').value)\">Import code</button>"+
  "<h4>🎮 Pass-and-play (same device)</h4>"+
  (m.passPlay?"<p class='fine' style='text-align:left'>"+esc(S.stage)+" "+
   m.passPlay.scores[0]+" — "+esc(m.passPlay.p2)+" "+m.passPlay.scores[1]+
   " · "+m.passPlay.roundsLeft+" weeks left · turn: "+
   esc(m.passPlay.turn===0?S.stage:m.passPlay.p2)+"</p>"
  :"<label>Player 2 name<input id='p2Input' class='text-input' maxlength='24' value='Player 2'></label>"+
   "<button class='secondary big' onclick=\"startPassPlay(document.querySelector('#p2Input').value)\">Start 8-week duel</button>")+
  (rivalRows?"<h4>👥 Imported rivals (you: "+fmtN(legacyScore())+")</h4><ul class='list'>"+rivalRows+"</ul>":"")+
  (chRows?"<h4>⚔️ Challenges</h4><ul class='list'>"+chRows+"</ul>":"")+
  "<button class='choice' onclick='closeModal()'><b>Close</b></button>")}

/* ================= MOD PACKS v2 (safe schema) ================= */
const MOD_SCHEMA={name:"string ≤40",version:"number",author:"string ≤40",
 description:"string ≤160",cashMult:"0.5–2",fanMult:"0.5–2",
 theme:"known theme",era:"known era",trendGenre:"known genre",
 songWordsA:"≤12 words ≤20 chars",songWordsB:"≤12 words ≤20 chars",
 fanLines:"≤8 lines ≤90 chars",startCash:"0–50000 (next life)",
 startFans:"0–100000 (next life)"};
const SAMPLE_MODS=[
 {name:"Lagos Nights",version:2,author:"XanForge",description:"Warm gold theme, Afrobeats trend, street-poet titles.",
  cashMult:1.1,fanMult:1.15,theme:"gold",era:"Peak",trendGenre:"Afrobeats",
  songWordsA:["Lagos","Midnight","Generator","Danfo"],songWordsB:["Nights","Hustle","Season","Prayers"],
  fanLines:["Lagos no dey carry last 🔥","This one na street anthem!"]},
 {name:"Bedroom Tapes",version:2,author:"XanForge",description:"Lo-fi grind: slower money, loyal fans, violet haze.",
  cashMult:.85,fanMult:1.3,theme:"violet",era:"Underground",trendGenre:"Lo-fi",
  songWordsA:["Tape","Rainy","Static","Paper"],songWordsB:["Window","Dreams","Letters","Static"],
  fanLines:["Studying to this on loop 📼","Tape hiss and feelings."]},
 {name:"Stadium Arc",version:2,author:"XanForge",description:"Big-stage fantasy: richer deals, pop trend, headliner titles.",
  cashMult:1.4,fanMult:1.1,theme:"crimson",era:"Peak",trendGenre:"Pop",
  songWordsA:["Stadium","Golden","Electric","Crown"],songWordsB:["Lights","Empire","Anthem","Season"],
  fanLines:["Stadium status confirmed 🏟️","Headliner energy only."]}];
function validateMod(raw){const errors=[];
 if(!raw||typeof raw!=="object"||Array.isArray(raw))
  return{ok:false,errors:["Mod must be a JSON object"],mod:null};
 const str=(v,max)=>typeof v==="string"?v.trim().slice(0,max):"";
 const num=(v,lo,hi,def)=>{const n=+v;return isFinite(n)?Math.max(lo,Math.min(hi,n)):def};
 const words=(v,max,len)=>Array.isArray(v)?v.filter(w=>typeof w==="string")
   .map(w=>w.trim().slice(0,len)).filter(Boolean).slice(0,max):[];
 const mod={name:str(raw.name,40),version:num(raw.version,1,99,2),
  author:str(raw.author,40)||"Unknown",description:str(raw.description,160),
  cashMult:num(raw.cashMult,.5,2,1),fanMult:num(raw.fanMult,.5,2,1),
  theme:typeof THEMES!=="undefined"&&THEMES[raw.theme]?raw.theme:"",
  era:typeof ERAS!=="undefined"&&ERAS.includes(raw.era)?raw.era:"",
  trendGenre:GENRE_BEAT[raw.trendGenre]?raw.trendGenre:"",
  songWordsA:words(raw.songWordsA,12,20),songWordsB:words(raw.songWordsB,12,20),
  fanLines:words(raw.fanLines,8,90),
  startCash:num(raw.startCash,0,50000,0),startFans:num(raw.startFans,0,100000,0)};
 if(!mod.name)errors.push("name is required");
 const allowed=Object.keys(MOD_SCHEMA);
 Object.keys(raw).forEach(k=>{if(!allowed.includes(k))
  errors.push("unknown field ignored: "+k)});
 /* unknown fields are stripped, not fatal; missing name is fatal */
 return{ok:!!mod.name,errors,mod}}
function applyMods(){const x=X(),installed=V6().mods.installed;
 let cash=1,fan=1;
 installed.forEach(m=>{cash*=m.cashMult||1;fan*=m.fanMult||1});
 x.modCashMult=Math.max(.5,Math.min(2,cash));
 x.modFanMult=Math.max(.5,Math.min(2,fan));
 x.mods=installed.map(m=>m.name);
 const last=installed[installed.length-1];
 if(last){if(last.theme){prefs.theme=last.theme}
  if(last.era)x.era=last.era;
  if(last.trendGenre&&GENRES.includes(last.trendGenre))S.trend=last.trendGenre;
  (last.songWordsA||[]).forEach(w=>{if(!SONG_A.includes(w))SONG_A.push(w)});
  (last.songWordsB||[]).forEach(w=>{if(!SONG_B.includes(w))SONG_B.push(w)});
  if(typeof FAN_LINES!=="undefined")(last.fanLines||[]).forEach(w=>{
   if(!FAN_LINES.includes(w))FAN_LINES.push(w)})}
 try{localStorage.setItem(PREF_KEY,JSON.stringify(prefs))}catch(e){}
 if(typeof applyPrefs==="function")applyPrefs()}
function installMod(raw){const v=validateMod(raw);
 if(!v.ok){toast("🧩 Invalid mod: "+v.errors.join("; "));return v}
 const installed=V6().mods.installed;
 const i=installed.findIndex(m=>m.name===v.mod.name);
 if(i>=0)installed[i]=v.mod;else installed.push(v.mod);
 applyMods();
 log("🧩 Mod installed: "+v.mod.name+" by "+v.mod.author+
  " (cash ×"+X().modCashMult.toFixed(2)+", fans ×"+X().modFanMult.toFixed(2)+").");
 sfx("unlock");checkProgress();save();render();return v}
function removeMod(name){const v=V6();
 v.mods.installed=v.mods.installed.filter(m=>m.name!==name);
 applyMods();log("🧩 Mod removed: "+name+".");
 save();render();modMenu()}
function exportModV2(){const x=X();
 const mod={name:S.stage+" mod pack",version:2,author:S.stage,
  description:"Exported from Alien Season v6",cashMult:x.modCashMult,
  fanMult:x.modFanMult,theme:prefs.theme||"gold",era:x.era,
  trendGenre:S.trend,songWordsA:SONG_A.slice(-6),songWordsB:SONG_B.slice(-6),
  fanLines:[],startCash:0,startFans:0};
 const blob=new Blob([JSON.stringify(mod,null,2)],{type:"application/json"});
 const a=document.createElement("a");a.href=URL.createObjectURL(blob);
 a.download="alien-season-mod-v2.json";a.click();URL.revokeObjectURL(a.href);
 return mod}
function importModV2(){const inp=document.createElement("input");
 inp.type="file";inp.accept=".json,application/json";
 inp.onchange=()=>{const f=inp.files[0];if(!f)return;
  f.text().then(t=>{try{const v=installMod(JSON.parse(t));
   if(v.ok)toast("🧩 Mod loaded: "+v.mod.name)}catch(e){toast("Invalid mod file")}})};
 inp.click()}
function modMenu(){const installed=V6().mods.installed;
 showModal("<h2>🧩 Mod packs v2</h2><p>Safe schema only — multipliers are clamped, "+
  "unknown fields stripped, no code ever runs. Fields: "+
  esc(Object.keys(MOD_SCHEMA).join(", "))+".</p>"+
  "<h4>Sample mods (one tap)</h4>"+
  SAMPLE_MODS.map((m,i)=>"<button class='choice' onclick='installMod(SAMPLE_MODS["+i+"]);modMenu()'>"+
   "<b>🧩 "+esc(m.name)+"</b><small>"+esc(m.description)+" Cash ×"+m.cashMult+
   " · fans ×"+m.fanMult+"</small></button>").join("")+
  "<h4>Installed ("+installed.length+")</h4>"+
  (installed.length?"<ul class='list'>"+installed.map(m=>
   "<li><div><b>"+esc(m.name)+"</b><small>by "+esc(m.author)+" · cash ×"+m.cashMult+
   " · fans ×"+m.fanMult+"</small></div>"+
   "<button class='ghost' onclick=\"removeMod('"+esc(m.name).replace(/'/g,"\\'")+"')\">Remove</button></li>").join("")+"</ul>"
  :"<p class='fine'>None installed. Active multipliers: cash ×"+X().modCashMult.toFixed(2)+
   ", fans ×"+X().modFanMult.toFixed(2)+".</p>")+
  "<div class='actions'>"+
  "<button class='action' onclick='exportModV2()'><b>📤 Export mod pack</b><span>Share your setup as JSON.</span><em>v2 schema</em></button>"+
  "<button class='action' onclick='importModV2()'><b>📂 Import mod pack</b><span>Validated + clamped.</span><em>Safe</em></button></div>"+
  "<button class='choice' onclick='closeModal()'><b>Close</b></button>")}
exportMod=exportModV2;importMod=importModV2;
/* fan multiplier applies everywhere, once */
const _v6GainFans=gainFans;
gainFans=function(n){const mult=(S&&typeof X==="function")?X().modFanMult||1:1;
 return _v6GainFans(Math.round(n*mult))};

/* ================= SEASONAL CALENDAR ================= */
const SEASON_EVENTS=[
 {id:"newYear",month:0,icon:"🎆",name:"New Year, New Sound",metric:"songs",target:1,reward:1500,desc:"Release a record in January"},
 {id:"loveSeason",month:1,icon:"💘",name:"Love Season",metric:"fans",target:3000,reward:2000,desc:"Gain 3,000 fans in February"},
 {id:"rootsMonth",month:2,icon:"🌴",name:"Roots Month",metric:"festivals",target:1,reward:3000,desc:"Play a festival in March"},
 {id:"springDrop",month:3,icon:"🌱",name:"Spring Drop",metric:"streams",target:200000,reward:3000,desc:"200K catalogue streams in April"},
 {id:"waveSeason",month:4,icon:"🌊",name:"Wave Season",metric:"fans",target:8000,reward:4000,desc:"Gain 8,000 fans in May"},
 {id:"summerTour",month:5,icon:"☀️",name:"Summer Tour Season",metric:"festivals",target:1,reward:5000,desc:"Play a festival in June"},
 {id:"fieldsLive",month:6,icon:"🎡",name:"Fields Live",metric:"streams",target:500000,reward:6000,desc:"500K streams in July"},
 {id:"northFest",month:7,icon:"🍁",name:"North Fest Run",metric:"fans",target:15000,reward:7000,desc:"Gain 15,000 fans in August"},
 {id:"awardsRun",month:8,icon:"🏆",name:"Awards Run",metric:"fame",target:3,reward:8000,desc:"Gain 3 fame in September"},
 {id:"spookySeason",month:9,icon:"🎃",name:"Spooky Season",metric:"songs",target:1,reward:5000,desc:"Release a record in October"},
 {id:"bassCarnival",month:10,icon:"🔊",name:"Bass Carnival",metric:"festivals",target:1,reward:8000,desc:"Play a festival in November"},
 {id:"holidayCatalogue",month:11,icon:"🎄",name:"Holiday Catalogue",metric:"streams",target:800000,reward:10000,desc:"800K streams in December"}];
function seasonMetric(metric){return metric==="festivals"?V6().festivals.played:
 metricValue(metric)}
function seasonState(){const s=V6().seasons;
 if(!s.baselines)s.baselines={};return s}
function seasonBaseline(ev){const s=seasonState(),key=ev.id+"-"+S.year;
 if(s.baselines[key]===undefined)s.baselines[key]=seasonMetric(ev.metric);
 return s.baselines[key]}
function seasonProgress(ev){return Math.max(0,seasonMetric(ev.metric)-seasonBaseline(ev))}
function claimSeason(id){const ev=SEASON_EVENTS.find(e=>e.id===id);if(!ev)return false;
 const s=seasonState(),key=ev.id+"-"+S.year;
 if(s.claimed[key]){toast("Already claimed this year");return false}
 if(currentMonth()!==ev.month){toast(ev.name+" runs in "+MONTH_NAMES[ev.month]);return false}
 if(seasonProgress(ev)<ev.target){
  toast("Progress "+fmtN(seasonProgress(ev))+" / "+fmtN(ev.target));return false}
 s.claimed[key]=true;s.done++;s.points+=10;
 const premiumBonus=hasEntitlement("seasonPass")?Math.round(ev.reward*.5):0;
 S.cash+=ev.reward+premiumBonus;
 log(ev.icon+" Seasonal challenge complete: "+ev.name+" — reward "+
  fmt$(ev.reward)+(premiumBonus?" + Season Pass bonus "+fmt$(premiumBonus):"")+
  " · +10 season points.");
 sfx("unlock");confetti();checkProgress();save();render();seasonMenu();return true}
function seasonPassTiers(){const pts=seasonState().points;
 return[10,30,60,100,150].map((need,i)=>({tier:i+1,need,
  free:pts>=need,premium:hasEntitlement("seasonPass")&&pts>=need,
  reward:"Milestone badge — no cash, just proof you ran the season"+(hasEntitlement("seasonPass")?
   " · Season Pass bonus applies on challenge claims":" · Season Pass adds +50% on challenge claims (coming soon)")}))}
function seasonMenu(){const m=currentMonth(),s=seasonState();
 const rows=SEASON_EVENTS.map(ev=>{const key=ev.id+"-"+S.year;
  const claimed=!!s.claimed[key],active=ev.month===m;
  const prog=active||claimed?seasonProgress(ev):0;
  return "<button class='choice' "+(active&&!claimed?"":"disabled")+
   " onclick=\"claimSeason('"+ev.id+"')\"><b>"+ev.icon+" "+esc(ev.name)+
   (active?" · 🔥 NOW":" · "+MONTH_NAMES[ev.month])+"</b><small>"+esc(ev.desc)+
   " · reward "+fmt$(ev.reward)+" · "+(claimed?"✅ claimed":
   active?fmtN(Math.min(prog,ev.target))+" / "+fmtN(ev.target):"upcoming")+
   "</small></button>"}).join("");
 showModal("<h2>🗓️ Seasonal calendar</h2><p>"+MONTH_NAMES[m]+" "+S.year+
  " · "+s.done+" challenges done · "+s.points+" season points. "+
  "Limited-time challenges refresh every year.</p>"+rows+
  "<h4>🎟️ Season pass</h4><ul class='list'>"+seasonPassTiers().map(t=>
   "<li><div><b>Tier "+t.tier+"</b><small>"+t.need+" points · "+esc(t.reward)+
   "</small></div><span class='badge'>"+(t.free?"Unlocked":"Locked")+"</span></li>").join("")+
  "</ul><button class='choice' onclick='storeMenu()'><b>🛍️ Season Pass in store</b>"+
  "<small>Honest coming-soon until checkout is live</small></button>"+
  "<button class='choice' onclick='closeModal()'><b>Close</b></button>")}

/* ================= ACTIONS / ACHIEVEMENTS / QUESTS ================= */
Object.assign(ENERGY_COSTS,{storyChapter:9,beatLab:5,labelHQ:6,festivalCircuit:6,
 asyncArena:6,legacyHall:5,modLab:5,seasonal:5,storeHub:5});
Object.assign(ACTIONS,{
 storyChapter:{tab:"life",icon:"📖",name:"Story chapter",desc:"Branching arcs: choices shape the legend.",min:12,
  fn(){storyMenu()}},
 seasonal:{tab:"life",icon:"🗓️",name:"Seasonal calendar",desc:"Limited-time monthly challenges + pass.",min:10,
  fn(){seasonMenu()}},
 legacyHall:{tab:"life",icon:"🏛️",name:"Hall of Fame",desc:"Past careers, dynasty, heirs.",min:12,
  fn(){legacyMenu()}},
 beatLab:{tab:"music",icon:"🎧",name:"Beat Lab",desc:"Generated genre beats + UI sounds, offline.",min:8,
  fn(){beatLabMenu()}},
 labelHQ:{tab:"career",icon:"👑",name:"Label HQ",desc:"Sign, develop & drop your own roster.",min:16,
  fn(){labelMenu()}},
 festivalCircuit:{tab:"career",icon:"🎡",name:"Festival circuit",desc:"Lineups, headline slots, real P&L.",min:14,
  fn(){festivalMenu()}},
 asyncArena:{tab:"social",icon:"⚔️",name:"Async Arena",desc:"Share-code challenges + pass-and-play.",min:12,
  fn(){arenaMenu()}},
 modLab:{tab:"social",icon:"🧩",name:"Mod packs",desc:"Safe v2 mods + sample packs.",min:12,
  fn(){modMenu()}},
 storeHub:{tab:"social",icon:"🛍️",name:"Store",desc:"Premium, season pass, restore — honest.",min:12,
  fn(){storeMenu()}}});
ACHIEVEMENTS.push(
 {id:"storyArc",icon:"📖",name:"Storyteller",desc:"Complete a story arc",test:()=>V6().story.arcsDone>=1},
 {id:"storyAll",icon:"📚",name:"Full Saga",desc:"Complete all story arcs",test:()=>V6().story.arcsDone>=STORY_ARCS.length},
 {id:"festHeadline",icon:"🎡",name:"Headliner",desc:"Headline a festival",test:()=>V6().festivals.headlined>=1},
 {id:"festCircuit",icon:"🎪",name:"Circuit Runner",desc:"Play 5 festivals",test:()=>V6().festivals.played>=5},
 {id:"labelRoster3",icon:"👑",name:"Roster Builder",desc:"Sign 3 artists to your label",test:()=>V6().label.roster.length>=3},
 {id:"arenaWin",icon:"⚔️",name:"Arena Winner",desc:"Win an async/pass-and-play duel",test:()=>V6().multi.wins>=1},
 {id:"modder",icon:"🧩",name:"Modder",desc:"Install a mod pack",test:()=>V6().mods.installed.length>=1},
 {id:"seasonal3",icon:"🗓️",name:"Season Regular",desc:"Complete 3 seasonal challenges",test:()=>V6().seasons.done>=3},
 {id:"dynasty",icon:"🌳",name:"Dynasty",desc:"Reach generation 2+",test:()=>S.generation>=2});
QUESTS.push(
 {id:"qStory",icon:"📖",name:"Live the story",desc:"Make 4 story choices",goal:4,prog:()=>V6().story.choices.length,reward:4000,rewardTxt:"$4,000"},
 {id:"qFestival",icon:"🎡",name:"Festival debut",desc:"Play a festival",goal:1,prog:()=>V6().festivals.played,reward:6000,rewardTxt:"$6,000"},
 {id:"qHeadline",icon:"👑",name:"Top billing",desc:"Headline a festival",goal:1,prog:()=>V6().festivals.headlined,reward:25000,rewardTxt:"$25,000"},
 {id:"qLabelRoster",icon:"🏛️",name:"Build the house",desc:"Sign 2 artists to your label",goal:2,prog:()=>V6().label.roster.length,reward:20000,rewardTxt:"$20,000"},
 {id:"qArena",icon:"⚔️",name:"Prove it",desc:"Win a duel or challenge",goal:1,prog:()=>V6().multi.wins,reward:5000,rewardTxt:"$5,000"},
 {id:"qSeason",icon:"🗓️",name:"In season",desc:"Complete a seasonal challenge",goal:1,prog:()=>V6().seasons.done,reward:5000,rewardTxt:"$5,000"});

/* ================= WEEKLY / YEARLY HOOKS ================= */
function labelWeekly(){const l=labelState();if(!l.roster.length)return 0;
 let total=0;
 l.roster.forEach(e=>{const streams=Math.round((Math.sqrt(Math.max(0,e.fans))*22+e.fame*220)*rnd(.6,1.5));
  const rate=typeof blendedStreamRate==="function"?blendedStreamRate():.002;
  const gross=Math.round(streams*rate);
  const cut=Math.round(gross*.3*(X().modCashMult||1));
  e.earned+=cut;total+=cut;
  e.fans=Math.round(e.fans*rnd(.992,1.008));e.fame=clamp(e.fame+rnd(-.3,.5))});
 if(total>0){l.earned+=total;S.cash+=total}
 return total}
function v6Weekly(review){if(!S)return;V6();
 const labelIncome=labelWeekly();
 if(labelIncome>0&&review)review.labelIncome=labelIncome;
 resolveChallenges();passPlayWeekly(review);
 /* seasonal baseline + completion nudge */
 const ev=SEASON_EVENTS.find(e=>e.month===currentMonth());
 if(ev){seasonBaseline(ev);
  const key=ev.id+"-"+S.year;
  if(!seasonState().claimed[key]&&seasonProgress(ev)>=ev.target&&
     typeof sendMail==="function"&&Math.random()<.5)
   sendMail(ev.icon,"Seasonal Calendar",ev.name+" complete — claim it!",
    "You hit the target for "+ev.name+". Open the seasonal calendar to claim "+
    fmt$(ev.reward)+".","info")}
 /* festival offer mail in-season */
 const st=festivalState();
 if(typeof MLS==="function"&&st.lastOfferWeek!==MLS().weekIndex&&Math.random()<.3){
  const f=FESTIVALS.find(x=>x.month===currentMonth()&&S.fame>=x.minFame);
  if(f){st.lastOfferWeek=MLS().weekIndex;
   if(typeof sendMail==="function")sendMail(f.icon,f.name+" booking",
    "Festival offer: "+f.name,
    "You're booked-eligible as "+festivalSlot(f)+" in "+f.city+
    " (guarantee "+fmt$(f.guarantee)+"). Open World → Festival circuit to play it. ⚡26.",
    "info")}}
 if(!S.alive)archiveCareer();
 sfx("week")}
const _v6NextWeek=nextWeek;
nextWeek=function(silent){const review=_v6NextWeek(silent);
 if(review)v6Weekly(review);return review};
const _v6AgeUp=ageUp;
ageUp=function(){_v6AgeUp();if(!S)return;const v=V6();
 v.label.roster=v.label.roster.filter(e=>{e.yearsLeft--;
  if(e.yearsLeft<=0){log("👑 "+e.name+"'s deal with "+(v.label.name||"your label")+
   " ended. They leave with your blessing (and their masters).");return false}
  return true});
 if(typeof X==="function")X().labelArtists=v.label.roster.length;
 if(!S.alive)archiveCareer();
 save()};
const _v6LegacyScore=legacyScore;
legacyScore=function(){const v=V6();
 return _v6LegacyScore()+v.story.arcsDone*300+v.festivals.headlined*220+
  v.festivals.played*60+v.label.roster.length*180+v.multi.wins*150+
  v.seasons.done*80+(S.generation-1)*500};

/* ================= HUB UI INJECTION ================= */
function v6HubHTML(){const v=V6(),np=nowPlaying();
 const cur=currentChapter();
 return "<section class='card v6-hub'><div class='section-head'><h3>👽 Seasons & Legacy · v6</h3>"+
  "<span class='chip gold'>"+(np.playing?"🎧 "+esc(np.genre):"Beat Lab ready")+"</span></div>"+
  "<div class='actions'>"+
  "<button class='action' onclick=\"doAction('beatLab')\"><b>🎧 Beat Lab</b><span>Generated "+esc(S.genre)+" groove · volume/mute.</span><em>⚡5</em></button>"+
  "<button class='action' onclick=\"doAction('storyChapter')\"><b>📖 Story arcs</b><span>"+(cur?esc(cur.arc.name)+" ch."+(cur.index+1):"All arcs complete")+" · "+v.story.choices.length+" choices.</span><em>⚡9</em></button>"+
  "<button class='action' onclick=\"doAction('festivalCircuit')\"><b>🎡 Festival circuit</b><span>"+v.festivals.played+" played · "+v.festivals.headlined+" headlined.</span><em>⚡6</em></button>"+
  "<button class='action' onclick=\"doAction('labelHQ')\"><b>👑 Label HQ</b><span>"+(v.label.name?esc(v.label.name)+" · ":"")+v.label.roster.length+" artist(s) signed.</span><em>⚡6</em></button>"+
  "<button class='action' onclick=\"doAction('seasonal')\"><b>🗓️ Seasonal</b><span>"+MONTH_NAMES[currentMonth()]+" challenge · "+v.seasons.points+" pts.</span><em>⚡5</em></button>"+
  "<button class='action' onclick=\"doAction('asyncArena')\"><b>⚔️ Async Arena</b><span>Share codes · pass-and-play · "+v.multi.wins+"W–"+v.multi.losses+"L.</span><em>⚡6</em></button>"+
  "<button class='action' onclick=\"doAction('legacyHall')\"><b>🏛️ Hall of Fame</b><span>Archive · dynasty gen "+S.generation+".</span><em>⚡5</em></button>"+
  "<button class='action' onclick=\"doAction('modLab')\"><b>🧩 Mod packs</b><span>"+v.mods.installed.length+" installed · safe v2.</span><em>⚡5</em></button>"+
  "<button class='action' onclick=\"doAction('storeHub')\"><b>🛍️ Store</b><span>Premium · season pass · restore.</span><em>Honest</em></button>"+
  "</div></section>"}
const _v6Render=render;
render=function(){_v6Render();if(!S)return;V6();
 try{const c=document.querySelector("#tabContent");
  if(c&&c.innerHTML!==undefined&&(tab==="home"||tab==="world"))
   c.innerHTML+=v6HubHTML();
  if(!document.querySelector("#v6Player")&&document.body&&document.createElement){
   const bar=document.createElement("div");bar.id="v6Player";
   bar.className="v6-player hidden";document.body.appendChild(bar)}
  updatePlayerBar()}catch(e){}};
Object.assign(window,{V6,genreBeat,startBeat,stopBeat,toggleBeat,nowPlaying,sfx,
 setAudio,audioPrefs,beatLabMenu,STORY_ARCS,currentChapter,storyMenu,chooseStory,
 STORE_ITEMS,storeMenu,restorePurchases,rewardedBoost,applyEntitlement,
 hasEntitlement,labelMenu,signToLabel,developArtist,dropArtist,renameLabel,
 confirmRenameLabel,negotiateLabel,FESTIVALS,festivalMenu,playFestival,
 festivalSlot,legacyMenu,setHeirFocus,archiveCareer,loadArchive,hallOfFame,
 careerCode,challengeCode,decodeCode,importCode,arenaMenu,startPassPlay,
 copyText,MOD_SCHEMA,SAMPLE_MODS,validateMod,installMod,removeMod,modMenu,
 exportModV2,importModV2,SEASON_EVENTS,seasonMenu,claimSeason,seasonProgress,
 v6HubHTML,labelWeekly});
