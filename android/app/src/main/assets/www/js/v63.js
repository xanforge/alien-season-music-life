"use strict";
/* Alien Season v6.3.0 — MOD PACKS expansion.
   Wrapper module in the v6.js/v62.js style: no core rewrites, old saves
   migrate silently in place (S.v63), fully offline, no external libs.
   Every pack is FREE (honest monetization untouched) and playable:
   economics multipliers (clamped, stack-safe), unique choice events,
   flavour, and category mechanics. Stacking rules / conflicts:
   - Era + City + Genre + Story: ONE active per category (picking a new
     one replaces the old in that category); categories stack together.
   - Gameplay: Hard / Manager / Label Boss / Speedrun all stack.
   - Cosmetics: one selection per slot (cover/outfit/studio/skin).
   - Custom genre occupies the Genre slot. Switching city/genre moves
     your hometown/sound for real; disabling a pack stops its
     multipliers/events but does not teleport you back (documented in UI).
   - Era packs set the trending genre every week; on a fresh career
     (weekIndex < 2) they also set the start year. Mid-career the year
     is left alone so age/year never desync.
   BX anonymity: all artists/events are fictional, no real names/photos. */
const V63_VERSION=1;
const _c63=(v,lo,hi,def)=>{const n=+v;return isFinite(n)?Math.max(lo,Math.min(hi,n)):def};
const _s63=(v,max)=>typeof v==="string"?v.trim().slice(0,max):"";
/* fx keys: cash fans fame happy health writing voice production stage */
const _e63=(t,d,a,afx,b,bfx)=>({t,d,choices:[{t:a,fx:afx},{t:b,fx:bfx}]});
const _p63=(id,cat,icon,name,desc,stream,fan,cost,flavour,events,extra)=>
 Object.assign({id,cat,icon,name,desc,stream,fan,cost,flavour,events},extra||{});
const PACKS63=[
/* ---------- ERA packs ---------- */
_p63("boom90","era","📼","90s Boom Bap","Dusty drums, cipher respect, physical-era money. Trend locks to Hip-Hop.",1.05,1.08,1.08,
 "Tape hiss, payphones and hand-to-hand flyers. Bars are currency.",
 [_e63("Cipher at the corner store","A circle forms. The beatboxer looks at you.",
   "Step in and spit",{fans:350,fame:.4,writing:2},"Watch and study",{writing:3,happy:2}),
  _e63("Vinyl pressing bill","The plant wants payment before your 12-inch ships.",
   "Pay and press it",{cash:-900,fans:600},"Go cassette-only",{cash:300,fans:150})],
 {year:1994,trend:"Hip-Hop"}),
_p63("blogera","era","💻","Blog Era","Mixtape blogs, comment sections, free downloads building real fans.",.92,1.18,.9,
 "Upload at midnight, wake up on every blog that matters.",
 [_e63("Blog premiere offer","A big blog wants the exclusive first post.",
   "Give them the premiere",{fans:900,fame:.5},"Drop it yourself first",{fans:400,cash:400}),
  _e63("Comment-section war","Two blogs are arguing about your tape. Both are loud.",
   "Feed the debate",{fans:700,happy:-2},"Let the music answer",{writing:2,fans:300})],
 {year:2008,trend:"Hip-Hop"}),
_p63("soundcloud","era","☁️","SoundCloud Era","Bedroom uploads, repost chains, face-tattoo economics (minus the tattoos).",1.1,1.12,.85,
 "One upload away from a cult. The waveform is the billboard.",
 [_e63("Repost chain","A curator with real reach offers a repost run.",
   "Ride the chain",{fans:1200,fame:.6},"Keep it underground",{fans:350,writing:2}),
  _e63("Producer DM flood","Twenty producers sent beats. Three are actually fire.",
   "Lock in the best three",{cash:-600,production:3},"Cook your own",{production:2,happy:2})],
 {year:2016,trend:"Electronic"}),
_p63("afrofusion","era","🌍","Afrobeats-Fusion Era","Lagos to the world: log drums, guitar licks, diaspora streaming.",1.15,1.1,.95,
 "The sound travels first class now. Home still hears it first.",
 [_e63("Diaspora playlist add","A London playlist editor is circling your record.",
   "Send the clean edit fast",{fans:1000,cash:600},"Send the street version",{fans:650,fame:.4}),
  _e63("Fusion session invite","A highlife guitarist wants to jam on your next single.",
   "Book the session",{cash:-700,writing:3,fans:500},"Sample the vibe yourself",{production:3})],
 {year:2022,trend:"Afrobeats"}),
/* ---------- CITY packs ---------- */
_p63("lagos","city","🌉","Lagos","Hustle capital: huge fan ceiling, real weekly costs, danfo-speed buzz.",1.05,1.15,1.12,
 "Lagos no dey carry last. Neither does the rent.",
 [_e63("Island showcase","A promoter offers a last-minute island slot tonight.",
   "Take the slot",{cash:900,fans:800,health:-2},"Protect the voice",{health:3,happy:2}),
  _e63("Generator economy","Light went mid-session. The studio wants fuel money.",
   "Pay and finish the take",{cash:-450,writing:2},"Record acoustic in the dark",{fans:300,writing:3})],
 {town:"Lagos, Nigeria",weekly:-55}),
_p63("warri","city","🛢️","Warri / Delta","Home soil: loyal core fans, cheaper life, slower industry doors.",.95,1.1,.82,
 "Warri no dey dull. The streets raised the pen.",
 [_e63("Street carnival set","The neighbourhood carnival wants a headline set.",
   "Shut it down for home",{fans:700,happy:5},"Send a recorded set",{cash:350,fans:200}),
  _e63("Delta radio run","Three local stations will spin you if you visit in person.",
   "Do the full run",{fans:550,health:-2},"Call in from home",{fans:250,happy:2})],
 {town:"Warri, Nigeria",weekly:-15}),
_p63("london","city","🇬🇧","London","Diaspora hub: strong stream rates, expensive everything.",1.18,1.05,1.25,
 "Grey skies, golden playlists. The diaspora streams heavy.",
 [_e63("Pirate-radio legacy","An old-school DJ wants a freestyle for the archive show.",
   "Freestyle live",{fans:800,fame:.5},"Send a polished demo",{fans:400,cash:500}),
  _e63("Rent vs studio","London rent ate the studio budget this month.",
   "Bedroom-record anyway",{production:3,happy:-2},"Book one premium hour",{cash:-1100,writing:2})],
 {town:"London, UK",weekly:-120}),
_p63("atlanta","city","🍑","Atlanta","Trap capital energy: features move fast, costs move faster.",1.12,1.12,1.18,
 "Every studio is a networking event. Every night is a session.",
 [_e63("Studio hallway feature","A buzzing artist in the next room needs a hook tonight.",
   "Lay the hook",{fans:1100,cash:700,health:-2},"Save it for your album",{writing:3}),
  _e63("Strip-club record test","DJs will test your single where Atlanta decides hits.",
   "Pay for the test spin",{cash:-800,fans:900},"Trust the streets free",{fans:350})],
 {town:"Atlanta, USA",weekly:-95}),
_p63("toronto","city","🍁","Toronto","Melodic, moody, global: loyal fans, winter discipline.",1.1,1.08,1.15,
 "Cold city, warm melodies. The 6ix streams on repeat.",
 [_e63("Winter writing camp","A cabin camp with melodic writers. No phones, all hooks.",
   "Go dark and write",{writing:4,happy:2},"Write from the city",{writing:2,fans:300}),
  _e63("Diaspora showcase","A Caribbean-meets-Afrobeats showcase wants a closer.",
   "Close the show",{cash:800,fans:750},"Open and network",{fans:450,fame:.3})],
 {town:"Toronto, Canada",weekly:-90}),
/* ---------- GENRE packs ---------- */
_p63("drill","genre","🥁","Drill","Sliding 808s and stark stories. Viral spikes, brand caution.",1.12,1.14,1.05,
 "Dark keys, darker drums. Every bar is a headline risk.",
 [_e63("Viral drill snippet","A 15-second clip is moving faster than the full song.",
   "Drop the full record now",{fans:1300,cash:500},"Tease for a week",{fans:700,fame:.4}),
  _e63("Brand safety talk","A sponsor loves the numbers, fears the lyrics.",
   "Clean edit for the bag",{cash:1600,fans:-200},"Keep it raw",{fans:600,happy:3})],
 {genreName:"Drill",beat:"trap"}),
_p63("alte","genre","🦋","Alté","Alternative everything: fashion, film, cult devotion over charts.",1.08,1.1,1.02,
 "Too weird for radio, perfect for the timeline that matters.",
 [_e63("Fashion-week sync","A designer wants your record for the runway show.",
   "License it",{cash:1800,fans:600},"Perform it live instead",{fans:950,fame:.5}),
  _e63("Cult fan art wave","Fans are making films out of your lyrics.",
   "Repost and reward them",{fans:800,happy:4},"Stay mysterious",{fans:350,writing:2})],
 {genreName:"Alté",beat:"rnb"}),
_p63("gospelrap","genre","🙏","Gospel Rap","Testimony over drums: church loyalty, community money, clean brands.",1.02,1.12,.92,
 "Bars with a altar call. The choir knows every word.",
 [_e63("Youth conference invite","A big youth conference wants a headline set.",
   "Minister through the music",{fans:900,cash:600,happy:5},"Send a video message",{fans:350}),
  _e63("Choir collaboration","A choir wants to re-record your hook in harmony.",
   "Record it together",{cash:-500,fans:1000,voice:2},"Bless them from afar",{fans:400,happy:3})],
 {genreName:"Gospel Rap",beat:"rnb"}),
_p63("amapianox","genre","🎹","Amapiano Crossover","Log drums meet your lane: dancefloor streams, DJ economy.",1.16,1.12,1.06,
 "The log drum does the marketing. Your job is the chant.",
 [_e63("DJ exclusive war","Two DJs want the exclusive first play this weekend.",
   "Give it to the bigger room",{fans:1200,cash:600},"Drop for everyone at once",{fans:900,fame:.4}),
  _e63("Dance challenge seed","Dancers are circling your hook for a challenge.",
   "Fund the first videos",{cash:-700,fans:1400},"Let it grow organic",{fans:600})],
 {genreName:"Amapiano Crossover",beat:"amapiano"}),
_p63("hyperpop","genre","🍬","Hyperpop","Sugar-rush synths, internet-native fans, chaotic virality.",1.14,1.16,1.04,
 "Everything pitched up, everything maxed out, feelings included.",
 [_e63("Meme remix explosion","A sped-up remix of your song is everywhere.",
   "Officially release the remix",{fans:1400,cash:700},"Fight for the original",{fans:500,writing:2}),
  _e63("Discord listening party","Your server wants a chaotic first-listen night.",
   "Host it live",{fans:900,happy:4,health:-2},"Drop and sleep",{health:4,fans:350})],
 {genreName:"Hyperpop",beat:"electronic"}),
/* ---------- STORY packs (4-stage arcs; events = stages) ---------- */
_p63("prison","story","⛓️","Prison Arc","A fictional fall-and-return arc: charges, time, letters, homecoming.",.9,1.06,1.1,
 "The cell is quiet. The catalogue is not. (Fictional arc — your choices write it.)",
 [_e63("Stage 1 · The knock","A fictional case lands on your name. Cameras outside.",
   "Face it with a lawyer",{cash:-2500,happy:-4},"Speak to the fans first",{fans:800,fame:.5,happy:-2}),
  _e63("Stage 2 · Inside","Time moves slow. A notebook is contraband gold.",
   "Write every day",{writing:5,happy:-3},"Train and stay ready",{health:4,stage:3}),
  _e63("Stage 3 · Letters","Fan letters arrive by the sack. One is from a kid who raps now.",
   "Write back to the kid",{fans:1200,happy:5},"Turn letters into songs",{writing:4,fans:700}),
  _e63("Stage 4 · Homecoming","Gate opens. A crowd, a beat, a second life.",
   "Drop the comeback record",{fans:3000,cash:2500,fame:1.2},"Rebuild quietly first",{happy:6,health:4,fans:1200})],
 {story:true}),
_p63("labelwar","story","⚔️","Label War","Your label wants the masters. You want your name back.",1.04,1.08,1.12,
 "Contracts are just lyrics somebody else wrote for you.",
 [_e63("Stage 1 · The clause","Buried in page 40: they own more than you thought.",
   "Hire a music lawyer",{cash:-3000},"Read every page yourself",{writing:2,happy:-3}),
  _e63("Stage 2 · The leak","An unreleased demo leaks. The label blames your camp.",
   "Own the leak, drop it free",{fans:1800,cash:-800},"Deny and investigate",{fame:.4,happy:-3}),
  _e63("Stage 3 · Fan army","Your fans are charting your old songs in protest.",
   "Thank them publicly",{fans:2200,happy:4},"Stay silent, negotiate",{cash:1500}),
  _e63("Stage 4 · Settlement","Final table: masters, money, or freedom. Pick two.",
   "Take freedom + masters",{fans:2000,fame:1},"Take the money",{cash:9000,fans:-600})],
 {story:true}),
_p63("viraldance","story","💃","Viral Dance","One hook, one dance, the whole planet copying your move.",1.12,1.18,1,
 "Fifteen seconds. That is all the internet needs.",
 [_e63("Stage 1 · The spark","A dancer posted your hook. Views are doubling hourly.",
   "Duet it immediately",{fans:2000,fame:.8},"Watch it grow first",{fans:900}),
  _e63("Stage 2 · Copycats","Bigger accounts are doing your dance without credit.",
   "Call it out with humour",{fans:1600,happy:2},"Out-create them daily",{fans:1900,health:-3}),
  _e63("Stage 3 · Brand flood","Brands want the dance in ads. All of them. Today.",
   "Pick one clean deal",{cash:6000,fans:600},"Say no, keep it pure",{fans:1500,happy:4}),
  _e63("Stage 4 · The follow-up","The world asks: what is the next move?",
   "Drop the sequel record",{fans:3200,cash:3000,fame:1.2},"Pivot to a ballad",{writing:4,fans:1100})],
 {story:true}),
_p63("snub","story","🏆","Award-Show Snub","You were robbed on live TV. Now what?",1.03,1.1,1.02,
 "The envelope said another name. The timeline said yours.",
 [_e63("Stage 1 · The envelope","Your category. Your song everywhere. Another name wins.",
   "Smile for the cameras",{fame:.6,happy:-4},"Walk out quietly",{fans:1200,happy:-2}),
  _e63("Stage 2 · The speech you didn't give","Fans are posting the speech you should have made.",
   "Post it as a freestyle",{fans:2000,writing:3},"Thank the fans only",{fans:1100,happy:3}),
  _e63("Stage 3 · Industry whispers","Voters admit the fix was political. A journalist calls.",
   "Tell the truth on record",{fame:1,happy:-2},"Protect future votes",{cash:1200,fans:500}),
  _e63("Stage 4 · Next year","Same award. Your new record is undeniable.",
   "Perform like a coronation",{fans:3000,cash:4000,fame:1.4},"Skip the show, tour instead",{cash:5500,fans:1400})],
 {story:true}),
_p63("comeback","story","🌅","Comeback","Written off, counted out, still here. The return arc.",1.06,1.12,.96,
 "They wrote the obituary early. You kept the pen.",
 [_e63("Stage 1 · Rock bottom","Streams flat, phone quiet, one loyal fan still posting daily.",
   "Call that fan",{happy:6,fans:600},"Disappear and rebuild",{writing:4,health:3}),
  _e63("Stage 2 · The small room","A 200-cap room. No press. Just the real ones.",
   "Play it like a stadium",{fans:1300,stage:4},"Film it raw for the net",{fans:1700,cash:500}),
  _e63("Stage 3 · New sound","Your comeback record sounds like nobody else. Risky.",
   "Trust the new sound",{fans:2100,fame:.8},"Blend old and new",{fans:1500,cash:1200}),
  _e63("Stage 4 · The return","Headline offer. Your name back on top of the poster.",
   "Take the headline",{fans:3400,cash:5000,fame:1.5},"Build one more year first",{writing:3,fans:1600,happy:4})],
 {story:true}),
/* ---------- GAMEPLAY packs ---------- */
_p63("hardmode","gameplay","💀","Hard Mode","Harsher economics, weekly burn, fan churn, meaner events. For the brave.",.85,.85,1.25,
 "No mercy, no playlist favours. Every fan is earned twice.",
 [_e63("Hard mode · Rent spike","Costs jumped. The grind does not care about your feelings.",
   "Grind through it",{cash:-1200,health:-3},"Cut the promo budget",{fans:-400,cash:600}),
  _e63("Hard mode · Algorithm freeze","Your reach fell off a cliff overnight.",
   "Post through the freeze",{fans:500,health:-2},"Rebuild the sound",{writing:3,fans:200})],
 {weekly:-70}),
_p63("manager","gameplay","🧑‍💼","Manager Mode","Manage a roster client: book gigs, develop them, take commission.",1,1,1.02,
 "Your ears are the product now. Their career, your percentage.",
 [_e63("Manager · Client meltdown","Your client wants to quit before the big show.",
   "Talk them back on stage",{cash:900,happy:-2},"Cancel and protect them",{happy:4,cash:-400}),
  _e63("Manager · Brand intro","A brand wants your client, not you. Commission time.",
   "Negotiate hard",{cash:1800},"Take the quick deal",{cash:1000,fans:300})],
 {}),
_p63("labelboss","gameplay","👑","Label Boss Mode","Sign and develop your own roster. Label income minus real upkeep.",1.02,1,1.06,
 "Ownership is the final genre. Advances out, catalogue in.",
 [_e63("Label boss · Scout war","A rival label is circling your best scout target.",
   "Raise the advance",{cash:-2500,fans:500},"Let them walk",{cash:800,happy:-2}),
  _e63("Label boss · Roster hit","One of your signings just charted. Phones ringing.",
   "Double down on promo",{cash:-1500,fans:1600},"Bank the win quietly",{cash:2200})],
 {}),
_p63("speedrun","gameplay","⏱️","Speedrun: 52 Weeks","One year, one score. Fans + streams + cash + fame vs the target.",1.05,1.05,1,
 "52 weeks. No second takes. Beat the target, share the result.",
 [_e63("Speedrun · Week-one gamble","Spend early for momentum, or save for the push?",
   "Spend on promo now",{cash:-800,fans:900},"Save the war chest",{cash:500}),
  _e63("Speedrun · Mid-run dip","Growth stalled. The clock did not.",
   "Release something raw",{fans:1100,health:-2},"Train for a bigger drop",{writing:3,stage:2})],
 {})];
const PACK63_BY_ID={};PACKS63.forEach(p=>PACK63_BY_ID[p.id]=p);
const PACK_CATS63=[["era","🌐 Era packs"],["city","🏙️ City packs"],
 ["genre","🎛️ Genre packs"],["story","📖 Story packs"],["gameplay","🎮 Gameplay packs"]];
/* ---------- Cosmetics (free, one per slot) ---------- */
const COVERS63=[["classic","💿 Classic Season","linear-gradient(135deg,#312e81,#6d28d9)"],
 ["bxblack","⬛ BX Blackout Cover","linear-gradient(135deg,#000,#1a1a1a)"],
 ["goldfoil","🌟 Gold Foil","linear-gradient(135deg,#92600a,#f5c542)"],
 ["lagosneon","🌉 Lagos Neon","linear-gradient(135deg,#052e2b,#0ea5a4 55%,#f5c542)"],
 ["static","📺 Static Shadow","repeating-linear-gradient(45deg,#111 0 8px,#26262e 8px 16px)"],
 ["sunrise","🌅 Comeback Sunrise","linear-gradient(135deg,#7c2d12,#f59e0b 60%,#fde68a)"]];
const OUTFITS63=[["none","— No outfit",""],["cap","🧢 Cap + shades","🧢🕶️"],
 ["crown","👑 Crown fit","👑"],["headphones","🎧 Studio fit","🎧"],
 ["chain","💎 Chain fit","💎"],["hood","🌑 BX hood","🌑"],
 ["butterfly","🦋 Alté fit","🦋"],["mic","🎙️ Mic fit","🎙️"]];
const STUDIOS63=[["bedroom","🛏️ Bedroom studio","#8b5cf6"],["bxbooth","⬛ BX Booth","#f5c542"],
 ["lagosroom","🌉 Lagos room","#34d399"],["tape","📼 Tape room","#fb923c"],
 ["glass","🪟 Glass studio","#38bdf8"]];
const SKINS63=[["season","👽 Season (default)",""],["bx","⬛ BX Blackout","bx"],
 ["goldrush","🌟 Gold Rush","goldrush"],["staticui","📺 Static UI","staticui"],
 ["paper","📄 Paper Season","paper"]];
/* Soundtrack unlocks: existing soundtrack links, milestone-gated teasers.
   Honest: links open the real tracks; nothing is sold here. */
const SOUNDTRACK63=[
 {id:"alien",title:"Alien",note:"The first transmission",cond:"Earn Gold Record (first certification)",
  test:()=>!!(S.achievements&&S.achievements.gold!==undefined)||S.certifications>=1},
 {id:"static",title:"Static In My Shadow",note:"The latest signal",cond:"7-week Daily 16 Bars streak or live the Shadow era",
  test:()=>!!(S.v62&&((S.v62.bars&&S.v62.bars.best>=7)||(S.v62.shadow&&S.v62.shadow.seen)))},
 {id:"firstdrop",title:"First Drop (in-game teaser)",note:"Your first release, remembered",cond:"Release your first record",
  test:()=>(S.songs.length+S.albums.length)>=1},
 {id:"tenk",title:"10K Season (in-game teaser)",note:"First real fanbase milestone",cond:"Reach 10,000 fans",
  test:()=>S.fans>=10000},
 {id:"storydone",title:"Arc Complete (in-game teaser)",note:"Finish a story pack arc",cond:"Complete any Story pack",
  test:()=>!!(S.v63&&Object.values(S.v63.arcs||{}).some(a=>a.done))},
 {id:"speedwin",title:"52-Week Champion (in-game teaser)",note:"Beat the Speedrun target",cond:"Win a Speedrun: 52 Weeks run",
  test:()=>!!(S.v63&&S.v63.speedrun&&S.v63.speedrun.wins>=1)}];

/* ---------- State / migration ---------- */
function defaultV63(){return{version:V63_VERSION,
 enabled:{era:{},city:{},genre:{},story:{},gameplay:{}},
 arcs:{},pending:null,eventsDone:0,lastEventWeek:-99,
 customGenre:null,customArtists:[],customEvents:[],
 cosmetics:{cover:"classic",outfit:"none",studio:"bedroom",skin:"season"},
 soundtrackUnlocked:{},
 manager:{client:null,earned:0,moves:0},
 labelBoss:{roster:[],earned:0,spent:0,signings:0},
 speedrun:{active:false,done:false,startWeek:0,baseFans:0,baseCash:0,
  baseStreams:0,baseFame:0,score:0,won:false,wins:0,runs:0,result:""}}}
function validateCustomGenre63(raw){
 if(!raw||typeof raw!=="object")return null;
 const name=_s63(raw.name,28);if(!name)return null;
 const lines=(Array.isArray(raw.lines)?raw.lines:[])
  .filter(x=>typeof x==="string").map(x=>x.trim().slice(0,90)).filter(Boolean).slice(0,3);
 const beats=["afrobeats","amapiano","hiphop","trap","pop","rnb","rock","electronic","lofi"];
 return{name,stream:_c63(raw.stream,.7,1.4,1),fan:_c63(raw.fan,.7,1.4,1),
  cost:_c63(raw.cost,.8,1.3,1),lines,
  beat:beats.includes(raw.beat)?raw.beat:"pop",
  flavour:_s63(raw.flavour,120)||"A sound only you could name."}}
function validateCustomArtist63(raw){
 if(!raw||typeof raw!=="object")return null;
 const name=_s63(raw.name,32);if(!name)return null;
 const faces=["🎙️","👑","🌟","🎧","🔥","🦋","👽","🎸","💎","🌙"];
 return{name,genre:_s63(raw.genre,28)||"Hip-Hop",
  fame:Math.round(_c63(raw.fame,1,80,20)),
  fans:Math.round(_c63(raw.fans,0,500000,5000)),
  face:faces.includes(raw.face)?raw.face:"🎙️"}}
function validateCustomEvent63(raw){
 if(!raw||typeof raw!=="object")return null;
 const title=_s63(raw.title,60);if(!title)return null;
 return{title,desc:_s63(raw.desc,180)||"Something happens in your season.",
  a:_s63(raw.a,60)||"Go for it",b:_s63(raw.b,60)||"Walk away",
  cash:Math.round(_c63(raw.cash,-5000,10000,0)),
  fans:Math.round(_c63(raw.fans,-2000,10000,500)),
  fame:_c63(raw.fame,-5,5,0)}}
function V63(){if(!S)return defaultV63();
 if(!S.v63||typeof S.v63!=="object"||Array.isArray(S.v63))S.v63=defaultV63();
 const v=S.v63,d=defaultV63();
 for(const k in d)if(v[k]===undefined)v[k]=d[k];
 if(!v.enabled||typeof v.enabled!=="object")v.enabled=d.enabled;
 for(const k in d.enabled)if(v.enabled[k]===undefined)v.enabled[k]=d.enabled[k];
 /* v6.4: every category is multi-select. Old saves stored one id
    string per category — migrate to a {id:true} map, keep the pack on. */
 ["era","city","genre","story","gameplay"].forEach(cat=>{
  let cur=v.enabled[cat];
  if(typeof cur==="string")cur=cur?{[cur]:true}:{};
  if(!cur||typeof cur!=="object"||Array.isArray(cur))cur={};
  Object.keys(cur).forEach(id=>{
   if(!cur[id]||(id!=="custom"&&(!PACK63_BY_ID[id]||PACK63_BY_ID[id].cat!==cat)))
    delete cur[id]});
  v.enabled[cat]=cur});
 if(!v.arcs||typeof v.arcs!=="object")v.arcs={};
 if(!v.cosmetics||typeof v.cosmetics!=="object")v.cosmetics=d.cosmetics;
 const cosOk={cover:COVERS63,outfit:OUTFITS63,studio:STUDIOS63,skin:SKINS63};
 for(const slot in cosOk)if(!cosOk[slot].some(x=>x[0]===v.cosmetics[slot]))
  v.cosmetics[slot]=d.cosmetics[slot];
 v.customGenre=validateCustomGenre63(v.customGenre);
 if(v.enabled.genre.custom&&!v.customGenre)delete v.enabled.genre.custom;
 v.customArtists=(Array.isArray(v.customArtists)?v.customArtists:[])
  .map(validateCustomArtist63).filter(Boolean).slice(0,24);
 v.customEvents=(Array.isArray(v.customEvents)?v.customEvents:[])
  .map(validateCustomEvent63).filter(Boolean).slice(0,24);
 if(!v.manager||typeof v.manager!=="object")v.manager=d.manager;
 if(!v.labelBoss||typeof v.labelBoss!=="object")v.labelBoss=d.labelBoss;
 if(!Array.isArray(v.labelBoss.roster))v.labelBoss.roster=[];
 if(!v.speedrun||typeof v.speedrun!=="object")v.speedrun=d.speedrun;
 if(!v.soundtrackUnlocked||typeof v.soundtrackUnlocked!=="object")v.soundtrackUnlocked={};
 v.version=V63_VERSION;return v}
if(typeof newLife==="function"){const _v63NewLife=newLife;
 newLife=function(o){const s=_v63NewLife(o);const keep=S;S=s;
  s.v63=defaultV63();S=keep;return s}}
if(typeof ensureFields==="function"){const _v63Ensure=ensureFields;
 ensureFields=function(s){s=_v63Ensure(s);
  if(s){const keep=S;S=s;try{V63()}catch(e){}S=keep}return s}}

/* ---------- Pack selection / economics ---------- */
function activePacks63(){if(!S)return[];const v=V63(),out=[];
 ["era","city","genre","story","gameplay"].forEach(cat=>{
  Object.keys(v.enabled[cat]||{}).forEach(id=>{
   if(id==="custom"&&cat==="genre"&&v.customGenre)
    out.push({id:"custom",cat:"genre",icon:"🧬",name:v.customGenre.name+" (custom genre)",
     desc:v.customGenre.flavour,stream:v.customGenre.stream,fan:v.customGenre.fan,
     cost:v.customGenre.cost,flavour:v.customGenre.flavour,events:[],custom:true});
   else if(PACK63_BY_ID[id])out.push(PACK63_BY_ID[id])})});
 return out}
function packCount63(){return{active:activePacks63().length,total:PACKS63.length}}
function packMults63(){let stream=1,fan=1,cost=1;
 activePacks63().forEach(p=>{stream*=p.stream||1;fan*=p.fan||1;cost*=p.cost||1});
 /* Stack-safe clamps: even the best legal stack cannot explode the
    v6.2.1 balance bands; Hard Mode stacks the other way, also bounded. */
 return{stream:_c63(stream,.6,1.6,1),fan:_c63(fan,.6,1.6,1),cost:_c63(cost,.7,1.8,1)}}
function packOn63(id){return activePacks63().some(p=>p.id===id)}
function registerGenre63(name,beat){
 if(typeof GENRES!=="undefined"&&name&&!GENRES.includes(name))GENRES.push(name);
 if(typeof GENRE_BEAT!=="undefined"&&name&&beat)GENRE_BEAT[name]=beat}
PACKS63.filter(p=>p.genreName).forEach(p=>registerGenre63(p.genreName,p.beat));
function enablePack63(id){
 const p=PACK63_BY_ID[id];if(!p||!S)return false;const v=V63();
 if(v.enabled[p.cat][id])return disablePack63(id);
 v.enabled[p.cat][id]=true; /* multi-select: stacks with everything else */
 if(p.cat==="gameplay"){
  if(id==="manager"&&!v.manager.client)makeManagerClient63();
  if(id==="speedrun"&&!v.speedrun.active)startSpeedrun63();
 }else{
  if(p.cat==="era"){S.trend=p.trend;
   const wi=(typeof MLS==="function")?MLS().weekIndex:0;
   if(wi<2)S.year=p.year;
   log("🌐 Era pack: "+p.name+" — trend locked to "+p.trend+
    (wi<2?", start year "+p.year:" (mid-career: year unchanged)")+". "+p.flavour)}
  if(p.cat==="city"){S.town=p.town;
   log("🏙️ City pack: "+p.name+" — hometown is now "+p.town+". "+p.flavour)}
  if(p.cat==="genre"){registerGenre63(p.genreName,p.beat);S.genre=p.genreName;S.trend=p.genreName;
   log("🎛️ Genre pack: you now make "+p.genreName+". "+p.flavour)}
  if(p.cat==="story"){const arc=v.arcs[id]||(v.arcs[id]={stage:0,done:false,readyWeek:0,choices:[]});
   if(!arc.done&&!v.pending)queueStoryStage63(id);
   log("📖 Story pack started: "+p.name+" — stage "+Math.min(arc.stage+1,4)+"/4. "+p.flavour)}
 }
 if(p.cat!=="era"&&p.cat!=="city"&&p.cat!=="genre"&&p.cat!=="story")
  log(p.icon+" Pack on: "+p.name+". "+p.flavour);
 const m=packMults63();
 log("🧩 Active pack multipliers — stream ×"+m.stream.toFixed(2)+
  " · fans ×"+m.fan.toFixed(2)+" · costs ×"+m.cost.toFixed(2)+" (clamped).");
 if(typeof sfx==="function")sfx("unlock");
 checkProgress();save();render();return true}
function disablePack63(id){
 const p=PACK63_BY_ID[id];if(!p||!S)return false;const v=V63();
 delete v.enabled[p.cat][id];
 if(v.pending&&v.pending.packId===id)v.pending=null;
 log(p.icon+" Pack off: "+p.name+". Multipliers/events stop; "+
  "hometown, genre and story progress stay where you left them.");
 save();render();return true}
function togglePack63(id){return packOn63(id)?disablePack63(id):enablePack63(id)}
/* Bulk activation: all at once, per category, or clear all.
   Side effects (town/genre/trend) apply in pack order — last one wins
   for those single-value fields; every multiplier/event stacks. */
function setAllPacks63(on,cat){
 const targets=PACKS63.filter(p=>!cat||p.cat===cat);
 let changed=0;
 targets.forEach(p=>{
  const isOn=packOn63(p.id);
  if(on&&!isOn){enablePack63(p.id);changed++}
  else if(!on&&isOn){disablePack63(p.id);changed++}});
 const m=packMults63(),c=packCount63();
 log("🧩 Mods "+(cat?cat+" ":"")+(on?"ALL ON":"ALL OFF")+": "+
  c.active+"/"+c.total+" packs active · stream ×"+m.stream.toFixed(2)+
  " · fans ×"+m.fan.toFixed(2)+" · costs ×"+m.cost.toFixed(2)+
  " (stack-clamped).");
 save();render();return{changed,active:c.active,total:c.total,mults:m}}
function activateAllPacks63(){return setAllPacks63(true)}
function deactivateAllPacks63(){return setAllPacks63(false)}
function activateCategory63(cat){return setAllPacks63(true,cat)}
function deactivateCategory63(cat){return setAllPacks63(false,cat)}
/* Economics hooks (all identity when no packs are on) */
if(typeof gainFans==="function"){const _v63GainFans=gainFans;
 gainFans=function(n){if(S&&n>0)n=Math.round(n*packMults63().fan);
  return _v63GainFans(n)}}
if(typeof blendedStreamRate==="function"){const _v63Rate=blendedStreamRate;
 blendedStreamRate=function(){return _v63Rate()*(S?packMults63().stream:1)}}
if(typeof audienceReach==="function"){const _v63Reach=audienceReach;
 audienceReach=function(){return Math.round(_v63Reach()*(S?packMults63().stream:1))}}
if(typeof pay==="function"){const _v63Pay=pay;
 pay=function(cost){const mult=S?packMults63().cost:1;
  return _v63Pay(Math.round(cost*mult))}}
function applyFx63(fx){
 fx=fx||{};const out=[];
 const cash=Math.round(_c63(fx.cash||0,-20000,30000,0));
 if(cash){S.cash+=cash;if(S.cash<0){S.debt+=-S.cash;S.cash=0}
  out.push((cash>0?"+":"")+fmt$(cash))}
 const fans=Math.round(_c63(fx.fans||0,-5000,20000,0));
 if(fans>0){gainFans(fans);out.push("+"+fmtN(fans)+" fans")}
 else if(fans<0){S.fans=Math.max(0,S.fans+fans);out.push(fmtN(fans)+" fans")}
 if(fx.fame){S.fame=clamp(S.fame+_c63(fx.fame,-5,5,0));
  out.push("fame "+(fx.fame>0?"+":"")+fx.fame)}
 if(fx.happy)S.stats.happiness=clamp(S.stats.happiness+_c63(fx.happy,-15,15,0));
 if(fx.health)S.stats.health=clamp(S.stats.health+_c63(fx.health,-15,15,0));
 ["writing","voice","production","stage"].forEach(k=>{
  if(fx[k]&&S.skills[k]!==undefined)S.skills[k]=clamp(S.skills[k]+_c63(fx[k],-8,8,0))});
 return out.join(" · ")}
/* ---------- Pack events / story stages ---------- */
function queueStoryStage63(id){
 const v=V63(),p=PACK63_BY_ID[id],arc=v.arcs[id];
 if(!p||!arc||arc.done||arc.stage>=p.events.length)return false;
 const ev=p.events[arc.stage];
 v.pending={packId:id,story:true,stage:arc.stage,t:ev.t,d:ev.d,
  choices:ev.choices};return true}
function queuePackEvent63(forcePackId){
 const v=V63();if(v.pending&&!forcePackId)return false;
 let pool=activePacks63().filter(p=>!p.story&&p.events&&p.events.length);
 if(forcePackId)pool=pool.filter(p=>p.id===forcePackId);
 if(!pool.length)return false;
 const p=pick(pool),ev=pick(p.events);
 v.pending={packId:p.id,story:false,t:p.icon+" "+ev.t,
  d:ev.d+" ("+p.name+" · "+p.flavour+")",choices:ev.choices};
 return true}
function packEventMenu63(){
 const v=V63();
 if(!v.pending){
  if(!queuePackEvent63()){toast("🧩 Enable a pack first — Mods screen has the full list.");return false}}
 const pend=v.pending;
 showModal("<h2>"+esc(pend.t)+"</h2><p>"+esc(pend.d)+"</p>"+
  pend.choices.map((c,i)=>"<button class='choice' onclick='choosePackEvent63("+i+")'><b>"+
   esc(c.t)+"</b><small>"+esc(fxLabel63(c.fx))+"</small></button>").join("")+
  "<button class='choice' onclick='closeModal()'><b>Decide later</b>"+
  "<small>Stays pending in the Mods card</small></button>",true);
 return true}
function fxLabel63(fx){const bits=[];
 if(fx.cash)bits.push((fx.cash>0?"+":"")+fmt$(fx.cash));
 if(fx.fans)bits.push((fx.fans>0?"+":"")+fmtN(fx.fans)+" fans");
 if(fx.fame)bits.push("fame "+(fx.fame>0?"+":"")+fx.fame);
 if(fx.happy)bits.push("happiness "+(fx.happy>0?"+":"")+fx.happy);
 if(fx.health)bits.push("health "+(fx.health>0?"+":"")+fx.health);
 ["writing","voice","production","stage"].forEach(k=>{
  if(fx[k])bits.push(k+" +"+fx[k])});
 return bits.join(" · ")||"Story flavour"}
function choosePackEvent63(i){
 const v=V63(),pend=v.pending;if(!pend)return false;
 const c=pend.choices[i];if(!c)return false;
 const fxTxt=applyFx63(c.fx);v.pending=null;v.eventsDone++;
 v.lastEventWeek=(typeof MLS==="function")?MLS().weekIndex:0;
 log("🧩 "+pend.t+": "+c.t+(fxTxt?" ("+fxTxt+")":"")+".");
 if(pend.story){
  const arc=v.arcs[pend.packId];
  if(arc){arc.choices.push(c.t);arc.stage++;
   const p=PACK63_BY_ID[pend.packId];
   if(arc.stage>=p.events.length){arc.done=true;
    const bonus=Math.round(1500+S.fame*60);S.cash+=bonus;
    gainFans(800+Math.round(S.fame*30));
    log("📖 Story complete: "+p.name+" — completion bonus "+fmt$(bonus)+
     ". The arc is yours forever.")}
   else arc.readyWeek=((typeof MLS==="function")?MLS().weekIndex:0)+2}}
 closeModal();if(typeof sfx==="function")sfx("success");
 checkProgress();save();render();return true}
/* ---------- Manager / Label Boss / Speedrun ---------- */
const MANAGER_NAMES63=["Nova Lark","Kemi Wave","Juno Static","Zara Bloom","Tobi Rivers","Ivy Meridian"];
function makeManagerClient63(){
 const v=V63();
 v.manager.client={name:pick(MANAGER_NAMES63),
  genre:pick(["Afrobeats","Alté","Drill","Hyperpop","Gospel Rap","Amapiano Crossover"]),
  fame:ri(8,30),fans:ri(2000,60000),earned:0};
 log("🧑‍💼 Manager Mode: you now manage "+v.manager.client.name+
  " ("+v.manager.client.genre+", "+fmtN(v.manager.client.fans)+" fans). Commission weekly.");
 return v.manager.client}
function managerMove63(kind){
 const v=V63();if(!packOn63("manager")){toast("Enable Manager Mode first");return false}
 if(!v.manager.client)makeManagerClient63();
 const c=v.manager.client;v.manager.moves++;
 if(kind==="gig"){const gross=Math.round((300+Math.sqrt(c.fans)*14+c.fame*40)*rnd(.7,1.5));
  const cut=Math.round(gross*.2);S.cash+=cut;c.earned+=cut;v.manager.earned+=cut;
  c.fans+=ri(200,1500);c.fame=clamp(c.fame+rnd(.3,1.2));
  log("🧑‍💼 Booked "+c.name+" a gig: gross "+fmt$(gross)+", your 20% = "+fmt$(cut)+".")}
 else if(kind==="develop"){const gain=Math.round(400+c.fans*rnd(.04,.12));
  c.fans+=gain;c.fame=clamp(c.fame+rnd(1,3));
  log("🧑‍💼 Developed "+c.name+": +"+fmtN(gain)+" fans, fame "+Math.round(c.fame)+".")}
 else{const deal=Math.round((800+c.fame*c.fame*8)*rnd(.7,1.4));
  const cut=Math.round(deal*.2);S.cash+=cut;c.earned+=cut;v.manager.earned+=cut;
  log("🧑‍💼 Negotiated a brand deal for "+c.name+": your cut "+fmt$(cut)+".")}
 checkProgress();save();render();return true}
function managerMenu63(){const v=V63();if(!v.manager.client)makeManagerClient63();
 const c=v.manager.client;
 showModal("<h2>🧑‍💼 Manager Mode</h2><p>Client: <b>"+esc(c.name)+"</b> · "+
  esc(c.genre)+" · fame "+Math.round(c.fame)+" · "+fmtN(c.fans)+" fans · "+
  "you have earned "+fmt$(v.manager.earned)+" in commission.</p>"+
  "<button class='choice' onclick=\"managerMove63('gig');closeModal()\"><b>🎪 Book a gig</b><small>20% commission, client fans up</small></button>"+
  "<button class='choice' onclick=\"managerMove63('develop');closeModal()\"><b>🌱 Develop the client</b><small>Fans + fame up, weekly commission grows</small></button>"+
  "<button class='choice' onclick=\"managerMove63('deal');closeModal()\"><b>🤝 Negotiate a brand deal</b><small>20% of the deal is yours</small></button>"+
  "<button class='choice' onclick='closeModal()'><b>Close</b></button>");return true}
function labelBossSign63(){
 const v=V63();if(!packOn63("labelboss")){toast("Enable Label Boss Mode first");return false}
 if(v.labelBoss.roster.length>=6){toast("Label roster full (6) — drop someone first");return false}
 let cand=null;
 if(typeof rosterSorted==="function"){
  const taken=new Set(v.labelBoss.roster.map(a=>a.id));
  cand=rosterSorted().find(a=>!taken.has(a.id)&&a.fame<55)}
 const name=cand?cand.name:pick(MANAGER_NAMES63);
 const genre=cand?cand.genre:"Afrobeats";
 const fame=cand?Math.round(cand.fame):ri(10,35);
 const fans=cand?cand.fans:ri(5000,120000);
 const advance=Math.round(3000+fame*fame*45+fans*.05);
 if(!pay(advance))return false;
 v.labelBoss.roster.push({id:cand?cand.id:"lb"+Date.now(),name,genre,fame,fans,advance,earned:0});
 v.labelBoss.spent+=advance;v.labelBoss.signings++;
 log("👑 Label Boss: signed "+name+" ("+genre+") — advance "+fmt$(advance)+
  " (pack cost multiplier applied). Weekly label income minus upkeep starts now.");
 checkProgress();save();render();return true}
function labelBossDevelop63(){
 const v=V63(),r=v.labelBoss.roster;
 if(!r.length){toast("Sign an artist first");return false}
 const a=r.slice().sort((x,y)=>x.fame-y.fame)[0];
 const gain=Math.round(600+a.fans*rnd(.05,.15));
 a.fans+=gain;a.fame=clamp(a.fame+rnd(1.5,4));
 log("👑 Label Boss: developed "+a.name+" — +"+fmtN(gain)+" fans, fame "+Math.round(a.fame)+".");
 checkProgress();save();render();return true}
function labelBossDrop63(){
 const v=V63(),r=v.labelBoss.roster;
 if(!r.length)return false;
 const a=r.pop();const settle=Math.round(a.advance*.2);
 S.cash=Math.max(0,S.cash-settle);
 log("👑 Label Boss: dropped "+a.name+" (settlement "+fmt$(settle)+"). Roster now "+r.length+".");
 save();render();return true}
function labelBossMenu63(){const v=V63();
 showModal("<h2>👑 Label Boss Mode</h2><p>Roster "+v.labelBoss.roster.length+
  "/6 · earned "+fmt$(v.labelBoss.earned)+" · advances paid "+fmt$(v.labelBoss.spent)+
  ". Weekly: 40% of roster stream value minus upkeep per artist.</p>"+
  (v.labelBoss.roster.length?"<ul class='list'>"+v.labelBoss.roster.map(a=>
   "<li><div><b>"+esc(a.name)+"</b><small>"+esc(a.genre)+" · fame "+Math.round(a.fame)+
   " · "+fmtN(a.fans)+" fans · earned you "+fmt$(a.earned)+"</small></div></li>").join("")+"</ul>"
   :"<p class='fine'>No signings yet. Scout the fictional roster and sign.</p>")+
  "<button class='choice' onclick='labelBossSign63();labelBossMenu63()'><b>✍️ Sign a scout target</b><small>Advance scales with fame/fans</small></button>"+
  "<button class='choice' onclick='labelBossDevelop63();labelBossMenu63()'><b>🌱 Develop weakest signing</b><small>Fans + fame up</small></button>"+
  "<button class='choice' onclick='labelBossDrop63();labelBossMenu63()'><b>🚪 Drop last signing</b><small>20% advance settlement</small></button>"+
  "<button class='choice' onclick='closeModal()'><b>Close</b></button>");return true}
const SPEEDRUN_TARGET63=350;
function speedrunScore63(){
 const v=V63(),sr=v.speedrun;
 const streams=(typeof totalStreams==="function")?totalStreams():0;
 return Math.round(Math.max(0,S.fans-sr.baseFans)/100+
  Math.max(0,streams-sr.baseStreams)/10000+
  Math.max(0,S.cash-sr.baseCash)/1000+
  Math.max(0,S.fame-sr.baseFame)*10+
  (S.songs.length+S.albums.length)*15)}
function startSpeedrun63(){
 const v=V63(),sr=v.speedrun;
 sr.active=true;sr.done=false;sr.won=false;sr.score=0;sr.result="";
 sr.startWeek=(typeof MLS==="function")?MLS().weekIndex:0;
 sr.baseFans=S.fans;sr.baseCash=S.cash;sr.baseFame=S.fame;
 sr.baseStreams=(typeof totalStreams==="function")?totalStreams():0;
 sr.runs++;
 log("⏱️ Speedrun started: 52 weeks, target score "+SPEEDRUN_TARGET63+
  " (fans/100 + streams/10K + cash/1K + fame×10 + records×15).");
 save();return sr}
function speedrunWeeksLeft63(){
 const sr=V63().speedrun;
 if(!sr.active)return sr.done?0:52;
 const wi=(typeof MLS==="function")?MLS().weekIndex:0;
 return Math.max(0,52-(wi-sr.startWeek))}
function evaluateSpeedrun63(){
 const v=V63(),sr=v.speedrun;
 sr.score=speedrunScore63();sr.active=false;sr.done=true;
 sr.won=sr.score>=SPEEDRUN_TARGET63;
 if(sr.won){sr.wins++;const prize=5000;S.cash+=prize;
  sr.result="🏆 SPEEDRUN WON — score "+sr.score+" / target "+SPEEDRUN_TARGET63+
   " in 52 weeks. Prize "+fmt$(prize)+"."}
 else sr.result="⏱️ Speedrun over — score "+sr.score+" / target "+SPEEDRUN_TARGET63+
  ". Run it back: the clock respects persistence.";
 log(sr.result);if(typeof toast==="function")toast(sr.result);
 checkProgress();save();return sr}
function speedrunShareText63(){
 const sr=V63().speedrun;
 return "⏱️ ALIEN SEASON Speedrun: 52 Weeks\n"+S.stage+" · score "+
  (sr.done?sr.score:speedrunScore63())+" / target "+SPEEDRUN_TARGET63+
  (sr.done?(sr.won?" · 🏆 WON":" · fell short"):" · "+speedrunWeeksLeft63()+" weeks left")+
  "\n👥 "+fmtN(S.fans)+" fans · 🎧 "+fmtN(totalStreams())+" streams · 💵 "+fmt$(S.cash)+
  "\nBX · Play free: https://blxkheartedxvn.itch.io/alien-season"+
  "\nAll links: https://alien-season.vercel.app/links"}

/* ---------- Custom genre / artist / event + share codes ---------- */
function applyCustomGenre63(raw){
 const g=validateCustomGenre63(raw);if(!g)return null;
 const v=V63();v.customGenre=g;v.enabled.genre.custom=true;
 registerGenre63(g.name,g.beat);S.genre=g.name;S.trend=g.name;
 if(typeof FAN_LINES!=="undefined")g.lines.forEach(w=>{
  if(!FAN_LINES.includes(w))FAN_LINES.push(w)});
 log("🧬 Custom genre live: "+g.name+" — stream ×"+g.stream.toFixed(2)+
  " · fans ×"+g.fan.toFixed(2)+" · costs ×"+g.cost.toFixed(2)+
  " (clamped). "+g.flavour+
  (g.lines.length?" Fan line: “"+g.lines[0]+"”":""));
 checkProgress();save();render();return g}
function createCustomArtist63(raw){
 const a=validateCustomArtist63(raw);if(!a)return null;
 const v=V63();
 if(v.customArtists.length>=24)v.customArtists.shift();
 v.customArtists.push(a);
 if(typeof MLS==="function"){const m=MLS();
  m.roster.push({id:"custom"+Date.now()+"_"+ri(100,999),name:a.name,genre:a.genre,
   archetype:"Custom creation",face:a.face,color:"#f5c542",age:ri(17,35),
   fame:a.fame,fans:a.fans,bond:40,momentum:0,retired:false,custom:true})}
 log("🎨 Custom artist added to the industry: "+a.name+" ("+a.genre+
  ", fame "+a.fame+", "+fmtN(a.fans)+" fans). Feature them from the roster.");
 checkProgress();save();render();return a}
function createCustomEvent63(raw){
 const e=validateCustomEvent63(raw);if(!e)return null;
 const v=V63();
 if(v.customEvents.length>=24)v.customEvents.shift();
 v.customEvents.push(e);
 log("🎲 Custom event saved: "+e.title+" (effects clamped). Trigger it from Mods.");
 checkProgress();save();render();return e}
function triggerCustomEvent63(idx){
 const v=V63(),e=v.customEvents[idx||0];if(!e)return false;
 v.pending={packId:"customEvent",story:false,t:"🎲 "+e.title,d:e.desc,
  choices:[{t:e.a,fx:{cash:e.cash,fans:e.fans,fame:e.fame}},
           {t:e.b,fx:{happy:2}}]};
 return packEventMenu63()}
function shareCode63(kind,data){
 const body=b64urlEncode(JSON.stringify({v:63,kind,data}));
 return "AS63"+kind+"."+body+"."+fnv(body)}
function decodeShare63(code){
 const parts=String(code||"").trim().split(".");
 if(parts.length!==3||!/^AS63[G AE]$/.test(parts[0].replace(" ",""))&&
    !["AS63G","AS63A","AS63E"].includes(parts[0]))
  throw new Error("Not an Alien Season v6.3 share code");
 if(fnv(parts[1])!==parts[2])throw new Error("Code checksum failed — tampered or truncated");
 const data=JSON.parse(b64urlDecode(parts[1]));
 if(!data||data.v!==63)throw new Error("Unknown code version");
 return data}
function importShare63(code){
 let data;try{data=decodeShare63(code)}catch(e){
  if(typeof toast==="function")toast("🧩 "+e.message);return null}
 /* Every field re-validated + clamped on import; no code ever runs. */
 if(data.kind==="G"){const g=applyCustomGenre63(data.data);
  if(g)toast("🧬 Imported genre: "+g.name);return g}
 if(data.kind==="A"){const a=createCustomArtist63(data.data);
  if(a)toast("🎨 Imported artist: "+a.name);return a}
 if(data.kind==="E"){const e=createCustomEvent63(data.data);
  if(e)toast("🎲 Imported event: "+e.title);return e}
 return null}
function shareCustomArtist63(i){const a=V63().customArtists[i];
 return a?copy63(shareCode63("A",a),"Artist share code copied"):""}
function shareCustomEvent63(i){const e=V63().customEvents[i];
 return e?copy63(shareCode63("E",e),"Event share code copied"):""}
function customGenreCode63(){const g=V63().customGenre;
 return g?shareCode63("G",g):""}
function copy63(txt,label){
 if(typeof copyText==="function")copyText(txt,label);
 else if(navigator.clipboard)navigator.clipboard.writeText(txt);
 if(typeof toast==="function")toast(label||"Copied");return txt}
/* ---------- Cosmetics + soundtrack unlocks ---------- */
function setCosmetic63(slot,id){
 const lists={cover:COVERS63,outfit:OUTFITS63,studio:STUDIOS63,skin:SKINS63};
 if(!lists[slot]||!lists[slot].some(x=>x[0]===id))return false;
 V63().cosmetics[slot]=id;applyCosmetics63();
 log("🎨 Cosmetic set: "+slot+" → "+lists[slot].find(x=>x[0]===id)[1]+
  " (free, saved in your career).");
 save();render();return true}
function applyCosmetics63(){
 if(!S)return;const c=V63().cosmetics;
 try{
  if(document.body&&document.body.dataset){
   document.body.dataset.skin=(SKINS63.find(x=>x[0]===c.skin)||[])[2]||"";
   document.body.dataset.cover=c.cover;document.body.dataset.studio=c.studio}
  const cover=COVERS63.find(x=>x[0]===c.cover);
  const card=document.querySelector("#profileCard");
  if(card&&card.style&&cover)card.style.background=cover[2];
  const studio=STUDIOS63.find(x=>x[0]===c.studio);
  if(document.documentElement&&document.documentElement.style&&studio)
   document.documentElement.style.setProperty("--studio-accent",studio[2]);
 }catch(e){}}
function syncSoundtrack63(silent){
 if(!S)return 0;const v=V63();let newly=0;
 SOUNDTRACK63.forEach(t=>{
  let ok=false;try{ok=!!t.test()}catch(e){}
  if(ok&&!v.soundtrackUnlocked[t.id]){v.soundtrackUnlocked[t.id]=S.age;newly++;
   if(!silent)log("🎧 Soundtrack unlock: "+t.title+" — "+t.note+
    ". Listen via Settings → Soundtrack / Mods → Cosmetics.")}});
 return newly}
function soundtrack63HTML(){
 syncSoundtrack63(true);const v=V63();
 const links=(typeof SOUNDTRACK!=="undefined")?SOUNDTRACK.tracks:[];
 return "<h4>🎧 Soundtrack unlocks</h4><ul class='list'>"+SOUNDTRACK63.map((t,i)=>{
  const unlocked=!!v.soundtrackUnlocked[t.id];
  const track=links[i<2?i:0];
  return "<li><div><b>"+(unlocked?"🔓":"🔒")+" "+esc(t.title)+"</b><small>"+
   esc(t.note)+" · "+(unlocked?"unlocked":"unlock: "+esc(t.cond))+"</small></div>"+
   (unlocked&&i<2&&track?"<span class='soundtrack-links'><a href='"+track.audiomack+
    "' target='_blank' rel='noopener noreferrer'>Audiomack ↗</a> <a href='"+
    track.bandlab+"' target='_blank' rel='noopener noreferrer'>BandLab ↗</a></span>"
    :"<span class='badge'>"+(unlocked?"Unlocked":"Locked")+"</span>")+"</li>"}).join("")+"</ul>"+
  "<p class='fine' style='text-align:left'>Real tracks by Blxkhearted Xvn open in a new tab. "+
  "All links: <a href='links' target='_blank' rel='noopener noreferrer'>alien-season.vercel.app/links ↗</a></p>"}
/* ---------- Weekly pack tick ---------- */
function v63Weekly(review){
 if(!S||!S.alive)return 0;const v=V63();let net=0;
 const packs=activePacks63();
 if(!packs.length){syncSoundtrack63(true);return 0}
 const wi=(typeof MLS==="function")?MLS().weekIndex:0;
 packs.forEach(p=>{
  if(p.cat==="era")S.trend=p.trend; /* trend lock */
  if(p.weekly){const amt=Math.round(p.weekly*(1+S.fame/60));
   net+=amt}
 });
 if(packOn63("hardmode")){
  const churn=Math.round(S.fans*.002);
  if(churn>0)S.fans=Math.max(0,S.fans-churn);
  if(review)review.hardChurn=churn}
 if(packOn63("manager")){
  if(!v.manager.client)makeManagerClient63();
  const c=v.manager.client;
  const commission=Math.round((Math.sqrt(Math.max(0,c.fans))*2.2+c.fame*3)*rnd(.6,1.4));
  net+=commission;c.earned+=commission;v.manager.earned+=commission;
  c.fans=Math.max(200,Math.round(c.fans*rnd(.995,1.02)))}
 if(packOn63("labelboss")&&v.labelBoss.roster.length){
  let labelNet=0;
  v.labelBoss.roster.forEach(a=>{
   const gross=Math.round((Math.sqrt(Math.max(0,a.fans))*9+a.fame*26)*rnd(.6,1.4));
   const cut=Math.round(gross*.4),upkeep=Math.round(120+a.fame*4);
   a.earned+=cut;labelNet+=cut-upkeep;
   a.fans=Math.max(200,Math.round(a.fans*rnd(.994,1.018)))});
  net+=labelNet;v.labelBoss.earned+=Math.max(0,labelNet)}
 if(net!==0){S.cash+=net;
  if(S.cash<0){S.debt+=-S.cash;S.cash=0}
  if(review)review.packNet=net;
  if(wi%4===0||Math.abs(net)>1000)
   log("🧩 Pack weekly net: "+(net>0?"+":"")+fmt$(net)+
    " (city/hard costs, manager commission, label income).")}
 /* story stage unlock timing + ambient pack events */
 Object.keys(v.enabled.story||{}).forEach(storyId=>{
  if(v.arcs[storyId]&&!v.arcs[storyId].done&&!v.pending&&
     wi>=v.arcs[storyId].readyWeek)queueStoryStage63(storyId)});
 if(!v.pending&&wi-v.lastEventWeek>=2&&Math.random()<.3)queuePackEvent63();
 if(packOn63("speedrun")&&v.speedrun.active&&
    wi-v.speedrun.startWeek>=52)evaluateSpeedrun63();
 syncSoundtrack63(false);
 return net}
if(typeof nextWeek==="function"){const _v63NextWeek=nextWeek;
 nextWeek=function(silent){const review=_v63NextWeek(silent);
  if(review)try{v63Weekly(review)}catch(e){}
  return review}}
if(typeof checkProgress==="function"){const _v63Check=checkProgress;
 checkProgress=function(silent){_v63Check(silent);
  try{syncSoundtrack63(silent)}catch(e){}}}
/* ---------- UI: Mods screen ---------- */
function packRow63(p){
 const on=packOn63(p.id);
 const arc=p.story&&V63().arcs[p.id];
 return "<button class='choice"+(on?" sel":"")+"' onclick=\"togglePack63('"+p.id+"');modsMenu63()\">"+
  "<b>"+p.icon+" "+esc(p.name)+(on?" ✅ ON":"")+"</b><small>"+esc(p.desc)+
  "<br>Stream ×"+p.stream.toFixed(2)+" · fans ×"+p.fan.toFixed(2)+
  " · costs ×"+p.cost.toFixed(2)+
  (p.weekly?" · weekly "+fmt$(p.weekly)+" base":"")+
  (arc?" · story stage "+Math.min(arc.stage+(arc.done?0:1),4)+"/4"+(arc.done?" ✅ complete":""):"")+
  "<br><i>"+esc(p.flavour)+"</i></small></button>"}
function cosmeticsHTML63(){
 const c=V63().cosmetics;
 const row=(slot,label,list)=>"<h4>"+label+"</h4><div class='v6-chiprow'>"+
  list.map(x=>"<button class='chip-btn"+(c[slot]===x[0]?" sel":"")+
   "' onclick=\"setCosmetic63('"+slot+"','"+x[0]+"');modsMenu63()\">"+
   esc(x[1])+(c[slot]===x[0]?" ✅":"")+"</button>").join("")+"</div>";
 const cover=COVERS63.find(x=>x[0]===c.cover);
 const outfit=OUTFITS63.find(x=>x[0]===c.outfit);
 return "<h3>🎨 Cosmetics (all free)</h3>"+
  "<div class='cover-preview' style='background:"+(cover?cover[2]:"")+"'>"+
  "<b>"+esc(S.stage)+"</b><small>"+esc(cover?cover[1]:"")+" · "+
  esc(outfit?outfit[1]:"")+" "+esc(outfit?outfit[2]:"")+"</small></div>"+
  row("cover","💿 Cover styles",COVERS63)+
  row("outfit","🧢 Avatar outfits",OUTFITS63)+
  row("studio","🎚️ Studio themes",STUDIOS63)+
  row("skin","🖥️ UI skins (incl. BX Blackout)",SKINS63)+
  soundtrack63HTML()}
function customHTML63(){
 const v=V63(),g=v.customGenre;
 return "<h3>🧬 Custom genre pack creator</h3>"+
  (g?"<p class='fine' style='text-align:left'>Current: <b>"+esc(g.name)+
   "</b> · stream ×"+g.stream.toFixed(2)+" · fans ×"+g.fan.toFixed(2)+
   " · costs ×"+g.cost.toFixed(2)+(v.enabled.genre.custom?" · ✅ active":"")+
   "<br>"+esc(g.flavour)+"</p>":"<p class='fine' style='text-align:left'>"+
   "Create your own genre. Multipliers clamp to safe ranges "+
   "(stream/fan 0.70–1.40, costs 0.80–1.30) so balance cannot explode.</p>")+
  "<label>Genre name<input id='cgName' class='text-input' maxlength='28' value='"+
   esc(g?g.name:"")+"' placeholder='e.g. Delta Wave'></label>"+
  "<div class='grid2'><label>Stream ×<input id='cgStream' class='text-input' type='number' step='0.05' min='0.7' max='1.4' value='"+(g?g.stream:1.1)+"'></label>"+
  "<label>Fan ×<input id='cgFan' class='text-input' type='number' step='0.05' min='0.7' max='1.4' value='"+(g?g.fan:1.1)+"'></label></div>"+
  "<div class='grid2'><label>Cost ×<input id='cgCost' class='text-input' type='number' step='0.05' min='0.8' max='1.3' value='"+(g?g.cost:1)+"'></label>"+
  "<label>Beat family<select id='cgBeat' class='text-input'>"+
   ["afrobeats","amapiano","hiphop","trap","pop","rnb","rock","electronic","lofi"]
   .map(b=>"<option"+(g&&g.beat===b?" selected":"")+">"+b+"</option>").join("")+
   "</select></label></div>"+
  "<label>Flavour line<input id='cgFlavour' class='text-input' maxlength='120' value='"+
   esc(g?g.flavour:"")+"' placeholder='What does it feel like?'></label>"+
  "<label>Fan lines (one per line, max 3)<textarea id='cgLines' class='text-input' rows='2'>"+
   esc(g?g.lines.join("\n"):"")+"</textarea></label>"+
  "<button class='primary big' onclick='saveCustomGenreUI63()'>🧬 Create / apply custom genre</button>"+
  (g?"<button class='secondary big' onclick=\"copy63(customGenreCode63(),'Genre share code copied')\">📤 Copy genre share code</button>":"")+
  "<h3>🎨 Custom artist</h3>"+
  "<div class='grid2'><label>Stage name<input id='caName' class='text-input' maxlength='32' placeholder='Fictional name'></label>"+
  "<label>Genre<input id='caGenre' class='text-input' maxlength='28' placeholder='Alté'></label></div>"+
  "<label>Face<select id='caFace' class='text-input'>"+
   ["🎙️","👑","🌟","🎧","🔥","🦋","👽","🎸","💎","🌙"].map(f=>"<option>"+f+"</option>").join("")+"</select></label>"+
  "<div class='grid2'><label>Fame 1–80<input id='caFame' class='text-input' type='number' min='1' max='80' value='25'></label>"+
  "<label>Fans (max 500K)<input id='caFans' class='text-input' type='number' min='0' max='500000' value='20000'></label></div>"+
  "<button class='secondary big' onclick='saveCustomArtistUI63()'>🎨 Add artist to the industry</button>"+
  (v.customArtists.length?"<ul class='list'>"+v.customArtists.slice(-5).map((a,i)=>
   "<li><div><b>"+a.face+" "+esc(a.name)+"</b><small>"+esc(a.genre)+" · fame "+
   a.fame+" · "+fmtN(a.fans)+" fans</small></div>"+
   "<button class='ghost' onclick='shareCustomArtist63("+
   (v.customArtists.length-Math.min(5,v.customArtists.length)+i)+")'>Share</button></li>").join("")+"</ul>":"")+
  "<h3>🎲 Custom event</h3>"+
  "<label>Title<input id='ceTitle' class='text-input' maxlength='60' placeholder='The generator symphony'></label>"+
  "<label>Description<input id='ceDesc' class='text-input' maxlength='180' placeholder='What happens?'></label>"+
  "<div class='grid2'><label>Choice A<input id='ceA' class='text-input' maxlength='60' value='Go for it'></label>"+
  "<label>Choice B<input id='ceB' class='text-input' maxlength='60' value='Walk away'></label></div>"+
  "<div class='grid2'><label>Cash effect −5K..10K<input id='ceCash' class='text-input' type='number' value='1000'></label>"+
  "<label>Fan effect −2K..10K<input id='ceFans' class='text-input' type='number' value='800'></label></div>"+
  "<label>Fame effect −5..5<input id='ceFame' class='text-input' type='number' step='0.5' value='0'></label>"+
  "<button class='secondary big' onclick='saveCustomEventUI63()'>🎲 Save custom event</button>"+
  (v.customEvents.length?"<ul class='list'>"+v.customEvents.slice(-5).map((e,i)=>
   "<li><div><b>"+esc(e.title)+"</b><small>"+esc(e.desc)+"</small></div>"+
   "<span><button class='ghost' onclick='triggerCustomEvent63("+(v.customEvents.length-Math.min(5,v.customEvents.length)+i)+")'>Trigger</button> "+
   "<button class='ghost' onclick='shareCustomEvent63("+(v.customEvents.length-Math.min(5,v.customEvents.length)+i)+")'>Share</button></span></li>").join("")+"</ul>":"")+
  "<h3>📥 Import a share code</h3>"+
  "<label>Genre (AS63G…), artist (AS63A…) or event (AS63E…) code"+
  "<textarea id='importCode63' class='text-input' rows='2' placeholder='Paste a friend’s code'></textarea></label>"+
  "<button class='primary big' onclick='importShareUI63()'>📥 Import (validated + clamped)</button>"}
function _val63(id){const el=document.querySelector("#"+id);
 return el?el.value:""}
function saveCustomGenreUI63(){
 const g=applyCustomGenre63({name:_val63("cgName"),stream:_val63("cgStream"),
  fan:_val63("cgFan"),cost:_val63("cgCost"),beat:_val63("cgBeat"),
  flavour:_val63("cgFlavour"),lines:String(_val63("cgLines")).split("\n")});
 if(g)modsMenu63();else toast("🧬 Give your genre a name first");return g}
function saveCustomArtistUI63(){
 const a=createCustomArtist63({name:_val63("caName"),genre:_val63("caGenre"),
  fame:_val63("caFame"),fans:_val63("caFans"),face:_val63("caFace")});
 if(a)modsMenu63();else toast("🎨 Give the artist a stage name");return a}
function saveCustomEventUI63(){
 const e=createCustomEvent63({title:_val63("ceTitle"),desc:_val63("ceDesc"),
  a:_val63("ceA"),b:_val63("ceB"),cash:_val63("ceCash"),fans:_val63("ceFans"),fame:_val63("ceFame")});
 if(e)modsMenu63();else toast("🎲 Give the event a title");return e}
function importShareUI63(){
 const r=importShare63(_val63("importCode63"));
 if(r)modsMenu63();return r}
function modsMenu63(){
 const v=V63(),m=packMults63(),active=activePacks63();
 const cnt=packCount63();
 let html="<h2>🧩 Mod Packs</h2><p>Every pack is <b>free</b> and playable — "+
  "economics, events and options change for real. <b>Activate them all at once, "+
  "a whole category, or toggle each pack individually with every click.</b> "+
  "Everything stacks; multipliers stay clamped so balance cannot explode. "+
  "Town/genre/trend follow the last pack you switched on.</p>"+
  "<div class='note'>🧩 <b>"+cnt.active+" / "+cnt.total+" packs active</b></div>"+
  "<button class='primary big' onclick='activateAllPacks63();modsMenu63()'>🚀 Activate ALL mods</button>"+
  "<button class='secondary big' onclick='deactivateAllPacks63();modsMenu63()'>🧹 Deactivate all</button>"+
  "<p class='fine' style='text-align:left'>Active ("+active.length+"): "+
  (active.length?active.map(p=>p.icon+" "+esc(p.name)).join(" · "):"none")+
  "<br>Multipliers now — stream ×"+m.stream.toFixed(2)+" · fans ×"+m.fan.toFixed(2)+
  " · costs ×"+m.cost.toFixed(2)+" (stack-clamped: stream/fan ≤1.60, costs ≤1.80)</p>";
 if(v.pending)html+="<button class='primary big' onclick='packEventMenu63()'>"+
  "🎲 Pending pack event: "+esc(v.pending.t)+"</button>";
 if(packOn63("speedrun")){const sr=v.speedrun;
  html+="<p class='fine' style='text-align:left'>⏱️ Speedrun: "+
   (sr.done?esc(sr.result):speedrunWeeksLeft63()+" weeks left · score "+
    speedrunScore63()+" / "+SPEEDRUN_TARGET63)+"</p>"+
   "<button class='secondary big' onclick=\"copy63(speedrunShareText63(),'Speedrun result copied')\">📤 Share speedrun result</button>"+
   (sr.done?"<button class='secondary big' onclick='startSpeedrun63();modsMenu63()'>⏱️ Run it again (52 weeks)</button>":"")}
 if(active.length)html+="<button class='secondary big' onclick='packEventMenu63()'>🎲 Live a pack event now</button>";
 if(packOn63("manager"))html+="<button class='secondary big' onclick='managerMenu63()'>🧑‍💼 Manager HQ</button>";
 if(packOn63("labelboss"))html+="<button class='secondary big' onclick='labelBossMenu63()'>👑 Label Boss HQ</button>";
 PACK_CATS63.forEach(([cat,label])=>{
  const inCat=PACKS63.filter(p=>p.cat===cat);
  const onCount=inCat.filter(p=>packOn63(p.id)).length;
  html+="<h3>"+label+" <small>("+onCount+"/"+inCat.length+" on)</small></h3>"+
   "<button class='secondary' onclick=\"activateCategory63('"+cat+"');modsMenu63()\">✅ Activate all "+label+"</button> "+
   "<button class='secondary' onclick=\"deactivateCategory63('"+cat+"');modsMenu63()\">✖ Clear "+label+"</button>"+
   inCat.map(packRow63).join("")});
 html+=customHTML63()+cosmeticsHTML63()+
  "<button class='choice' onclick='modMenu()'><b>🧩 Classic Mod Lab (v2 JSON mods)</b>"+
  "<small>Sample mods, import/export — still works alongside packs</small></button>"+
  "<button class='choice' onclick='closeModal()'><b>Close</b></button>";
 showModal(html);return true}
function modsCardHTML63(){
 const v=V63(),active=activePacks63(),m=packMults63();
 return "<section class='card mods63'><div class='section-head'><h3>🧩 Mod Packs · v6.3</h3>"+
  "<span class='chip gold'>"+active.length+"/"+PACKS63.length+" active · all free</span></div>"+
  "<p class='fine' style='text-align:left'>"+
  (active.length?active.map(p=>p.icon+" "+esc(p.name)).join(" · ")
   :"Era, city, genre, story, gameplay + cosmetics — stack them your way.")+
  "<br>Stream ×"+m.stream.toFixed(2)+" · fans ×"+m.fan.toFixed(2)+
  " · costs ×"+m.cost.toFixed(2)+
  (packOn63("speedrun")?"<br>⏱️ Speedrun: "+(v.speedrun.done?esc(v.speedrun.result)
   :speedrunWeeksLeft63()+" weeks left · score "+speedrunScore63()+"/"+SPEEDRUN_TARGET63):"")+
  "</p><div class='actions'>"+
  "<button class='action' onclick='modsMenu63()'><b>🧩 Open Mods</b><span>All packs, custom creators, cosmetics.</span><em>Free</em></button>"+
  (v.pending?"<button class='action' onclick='packEventMenu63()'><b>🎲 Pack event pending</b><span>"+esc(v.pending.t)+"</span><em>Choose</em></button>":"")+
  "</div></section>"}
/* ---------- Actions / achievements / quests ---------- */
if(typeof ENERGY_COSTS!=="undefined")
 Object.assign(ENERGY_COSTS,{modPacks63:5,packEvent63:10,managerMove63:10,labelBoss63:10});
Object.assign(ACTIONS,{
 modPacks63:{tab:"social",icon:"🧩",name:"Mod Packs v6.3",
  desc:"Era/city/genre/story/gameplay packs, custom creators, cosmetics. All free.",
  min:10,fn(){modsMenu63()}},
 packEvent63:{tab:"social",icon:"🎲",name:"Pack event",
  desc:"Live a choice event from your active packs.",
  min:12,need:()=>activePacks63().length>0,fn(){packEventMenu63()}},
 managerMove63:{tab:"career",icon:"🧑‍💼",name:"Manage your client",
  desc:"Manager Mode: gigs, development, brand deals for commission.",
  min:14,need:()=>packOn63("manager"),fn(){managerMenu63()}},
 labelBoss63:{tab:"career",icon:"👑",name:"Label Boss HQ",
  desc:"Label Boss Mode: sign, develop, drop your roster.",
  min:14,need:()=>packOn63("labelboss"),fn(){labelBossMenu63()}}});
ACHIEVEMENTS.push(
 {id:"packStack",icon:"🧩",name:"Pack Stacker",desc:"Run 4+ mod packs at once",
  test:()=>activePacks63().length>=4},
 {id:"customGenre",icon:"🧬",name:"Genre Inventor",desc:"Create a custom genre pack",
  test:()=>!!V63().customGenre},
 {id:"storyPackDone",icon:"📖",name:"Arc Survivor",desc:"Complete a story pack arc",
  test:()=>Object.values(V63().arcs).some(a=>a.done)},
 {id:"speedrunWin",icon:"⏱️",name:"52-Week Champion",desc:"Win Speedrun: 52 Weeks",
  test:()=>V63().speedrun.wins>=1},
 {id:"labelBoss3",icon:"👑",name:"Label Boss",desc:"Sign 3 artists in Label Boss Mode",
  test:()=>V63().labelBoss.signings>=3});
QUESTS.push(
 {id:"qPacks",icon:"🧩",name:"Stack the season",desc:"Run 3 mod packs at once",
  goal:3,prog:()=>activePacks63().length,reward:2500,rewardTxt:"$2,500"},
 {id:"qPackEvents",icon:"🎲",name:"Pack stories",desc:"Resolve 5 pack events",
  goal:5,prog:()=>V63().eventsDone,reward:3000,rewardTxt:"$3,000"},
 {id:"qCustom",icon:"🧬",name:"Make it yours",desc:"Create a custom genre, artist or event",
  goal:1,prog:()=>(V63().customGenre?1:0)+V63().customArtists.length+V63().customEvents.length,
  reward:2000,rewardTxt:"$2,000"});
/* ---------- Render injection ---------- */
if(typeof render==="function"){const _v63Render=render;
 render=function(){_v63Render();if(!S)return;
  try{V63();applyCosmetics63();
   const outfit=OUTFITS63.find(x=>x[0]===V63().cosmetics.outfit);
   const av=document.querySelector("#avatar");
   if(av&&outfit&&outfit[2]&&av.textContent!==undefined&&
      !String(av.textContent).includes(outfit[2]))
    av.textContent=String(av.textContent||S.avatar||"🎙️")+outfit[2];
   const chips=document.querySelector("#profileChips");
   if(chips&&chips.innerHTML!==undefined&&activePacks63().length)
    chips.innerHTML+="<span class='chip gold'>🧩 "+
     activePacks63().map(p=>p.icon).join(" ")+" packs</span>";
   const view=(typeof TAB_MAP!=="undefined"&&TAB_MAP[tab])||tab;
   const c=document.querySelector("#tabContent");
   if(c&&c.innerHTML!==undefined&&["home","world","settings"].includes(view))
    c.innerHTML+=modsCardHTML63();
  }catch(e){}}}
Object.assign(window,{V63,PACKS63,PACK_CATS63,COVERS63,OUTFITS63,STUDIOS63,
 SKINS63,SOUNDTRACK63,activePacks63,packMults63,packOn63,enablePack63,
 disablePack63,togglePack63,setAllPacks63,activateAllPacks63,deactivateAllPacks63,
 activateCategory63,deactivateCategory63,packCount63,queuePackEvent63,packEventMenu63,choosePackEvent63,
 applyFx63,managerMove63,managerMenu63,labelBossSign63,labelBossDevelop63,
 labelBossDrop63,labelBossMenu63,startSpeedrun63,evaluateSpeedrun63,
 speedrunScore63,speedrunWeeksLeft63,speedrunShareText63,SPEEDRUN_TARGET63,
 validateCustomGenre63,validateCustomArtist63,validateCustomEvent63,
 applyCustomGenre63,createCustomArtist63,createCustomEvent63,
 triggerCustomEvent63,shareCode63,decodeShare63,importShare63,
 customGenreCode63,shareCustomArtist63,shareCustomEvent63,setCosmetic63,applyCosmetics63,syncSoundtrack63,
 soundtrack63HTML,v63Weekly,modsMenu63,modsCardHTML63,cosmeticsHTML63,
 customHTML63,saveCustomGenreUI63,saveCustomArtistUI63,saveCustomEventUI63,
 importShareUI63,copy63});
