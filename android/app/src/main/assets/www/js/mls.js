"use strict";
/* Alien Season v4.2 — premium weekly-loop interface layer.
   Original design inspired by mobile music-life sims: 3-step creation
   (Identity → Origin → Destiny), cinematic intro, Home / Studio / World /
   Social-Apps / Settings, weekly loop with Week in Review + inbox mail,
   and a 264-strong fully fictional artist roster across 32 genres
   (Bedroom → Iconic) with features.
   No real artist names, likenesses, branding or assets are used.
   Wraps the v1–v3 engine; old saves migrate in place. Fully offline. */
const MLS_VERSION=4;
const MONTHS=["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];
const MONTH_NAMES=["January","February","March","April","May","June","July","August","September","October","November","December"];

const ORIGINS=[
 {id:"street",icon:"🧢",name:"Street Hustle",desc:"High talent, $0 cash. First single is quest-funded. Earned, never handed.",reward:"+Skills"},
 {id:"silver",icon:"🥄",name:"Silver Spoon",desc:"$5,000 cash, low buzz. Comfort is the trap.",reward:"+$5,000"},
 {id:"viral",icon:"📱",name:"Viral Kid",desc:"+2,000 fans, low skill. The clip came first.",reward:"+2K Fans"},
 {id:"prodigy",icon:"🎹",name:"Prodigy",desc:"Balanced stats. The gift is real, so is the pressure.",reward:"Balanced"},
 {id:"choir",icon:"⛪",name:"Choir Roots",desc:"Voice + stage shine. Community behind you.",reward:"+Voice"},
 {id:"bedroom",icon:"🎧",name:"Bedroom Producer",desc:"Production + writing. Laptop, headphones, hunger.",reward:"+Production"},
];
const DESTINIES=[
 {id:"natural",icon:"⌛",name:"Natural Timeline",desc:"Live it out. Fate decides the final page."},
 {id:"club27",icon:"🕯️",name:"The 27 Club",desc:"Die young at 27. A short, blazing arc."},
 {id:"tragic",icon:"👑",name:"Tragic Legend",desc:"Taken at your peak, once fame hits 75+."},
 {id:"exact",icon:"📅",name:"Pick Exact Age",desc:"Choose the age of the final encore."},
];
const DIFF_MAP={easy:"chill",medium:"normal",hard:"hard",extreme:"hard"};

/* ---------- Fictional roster: invented artists, archetypes, tiers ---------- */
const TIERS=["Bedroom","Rising","Buzzing","Established","Superstar","Iconic"];
const TIER_ICONS={Bedroom:"🛏️",Rising:"🌱",Buzzing:"🐝",Established:"⭐",Superstar:"🌟",Iconic:"👑"};
function tierFor(fame,fans){
  if(fame>=85&&fans>=2000000)return"Iconic";
  if(fame>=68&&fans>=400000)return"Superstar";
  if(fame>=45&&fans>=60000)return"Established";
  if(fame>=24&&fans>=6000)return"Buzzing";
  if(fame>=8||fans>=800)return"Rising";
  return"Bedroom";
}
function nextTierInfo(fame,fans){
  const t=tierFor(fame,fans),i=TIERS.indexOf(t);
  if(i>=TIERS.length-1)return{tier:t,next:null,pct:100};
  const gates=[[8,800],[24,6000],[45,60000],[68,400000],[85,2000000]];
  const g=gates[i];
  const pct=Math.round(clamp(Math.max(fame/g[0],fans/g[1])*100,2,99));
  return{tier:t,next:TIERS[i+1],pct,gate:g};
}
/* name, genre, archetype, fame, fans, age, face, colour, voice/writing/production/stage */
const ROSTER_SEED=[
 ["Pico Lane","Indie","Bedroom Dreamer",6,900,17,"🌙","#38bdf8",38,52,44,30],
 ["Nia Solace","R&B","Lo-fi Confessional",9,2400,19,"🦋","#f472b6",55,58,36,34],
 ["Bram Hollow","Rock","Garage Poet",7,1500,20,"🎸","#a3a380",40,49,30,46],
 ["Tilly Voss","Pop","Bedroom Pop Spark",11,5200,18,"🍓","#fb7185",48,44,40,42],
 ["Echo Marlowe","Electronic","Loop Architect",8,3100,21,"🎛️","#22d3ee",34,40,63,36],
 ["Ren Kaito","Hip-Hop","Notebook Rapper",10,4300,19,"📓","#facc15",44,61,38,45],
 ["Sable Rey","Alt","Dark-Pop Outsider",19,26000,22,"🖤","#a855f7",62,66,48,55],
 ["Milo Quill","Hip-Hop","Storyteller MC",21,34000,24,"✒️","#f97316",52,74,42,60],
 ["Ada Volt","Electronic","Dancefloor Architect",23,48000,23,"⚡","#34d399",46,50,78,64],
 ["Cyrus Bloom","R&B","Soul Revivalist",20,29000,26,"🌹","#e879f9",76,62,40,58],
 ["Dex Marrow","Rock","Stage Diver",18,21000,25,"🔥","#ef4444",58,52,34,79],
 ["Imani Cross","Afrobeats","Street-Pop Queen",26,72000,23,"🌍","#f5c542",68,64,52,74],
 ["Velvet June","Pop","Pop Machine",38,210000,24,"💜","#c084fc",72,58,55,76],
 ["Kairo Vale","Hip-Hop","Underground Royalty",36,180000,27,"👑","#fbbf24",64,82,50,72],
 ["Onyx Fable","Alt","Cult Favourite",33,120000,28,"🦉","#94a3b8",70,80,60,62],
 ["Rhea Storm","Rock","Festival Headliner",41,320000,29,"🌪️","#60a5fa",78,60,44,88],
 ["Felix Noir","Electronic","Crossover Chameleon",39,260000,30,"🎭","#2dd4bf",55,57,84,70],
 ["Theo Lark","Indie","Festival Darling",35,150000,27,"🕊️","#a3e635",66,72,52,68],
 ["Nadia Frost","Pop","Arena Songbird",57,980000,31,"❄️","#7dd3fc",86,70,58,84],
 ["Orion Blake","Hip-Hop","Chart General",60,1400000,33,"🛰️","#f59e0b",70,85,62,86],
 ["Selene Hart","R&B","Velvet Voice",55,860000,34,"🌕","#f9a8d4",92,74,50,80],
 ["Marco Vane","Afrobeats","Global Groove Merchant",58,1200000,32,"🕺","#4ade80",74,68,66,90],
 ["Aurora Kane","Pop","Stadium Supernova",78,5200000,36,"🌌","#e879f9",90,76,64,94],
 ["Roman Ash","Rock","Legacy Rocker",74,4100000,44,"🗿","#cbd5e1",82,78,58,92],
 ["Vivienne Lux","R&B","Luxury Icon",80,6800000,39,"💎","#f5c542",94,80,60,90],
 ["Marble Saint","Hip-Hop","Living Legend",92,16000000,52,"🏛️","#fde68a",84,95,70,88],
 ["Queen Nebula","Electronic","Cosmic Icon",90,19000000,47,"🪐","#a855f7",88,82,90,95],
];
/* 32 fictional-roster genres. Each entry: genre, face, colour,
   archetypes, skill bias [voice, writing, production, stage]. */
const ROSTER_GENRES=[
 ["Afrobeats","🌍","#f5c542",["Street-Pop Royalty","Lagos Groove Merchant","Highlife Heir","Afro-Soul Crooner"],[8,2,4,10]],
 ["Amapiano","🎹","#22d3ee",["Log-Drum Architect","Yanos Night Owl","Piano Groove Dealer","Township Melodist"],[2,0,14,8]],
 ["Hip-Hop","🎤","#facc15",["Storyteller MC","Notebook Rapper","Corner Philosopher","Boom-Bap Purist"],[0,16,4,6]],
 ["Trap","🔥","#ef4444",["Trap Melodist","808 Cartel Voice","Midnight Flexer","Auto-Tune Poet"],[4,8,10,6]],
 ["Drill","🥷","#94a3b8",["Drill Storyteller","Block Reporter","Cold-Flow Specialist","Estate Poet"],[0,12,6,8]],
 ["Pop","💜","#c084fc",["Pop Machine","Arena Songbird","Hook Factory","Glitter Balladeer"],[12,6,4,10]],
 ["R&B","🌙","#f472b6",["Velvet Voice","Lo-fi Confessional","Slow-Burn Crooner","Silk Harmoniser"],[16,8,2,4]],
 ["Soul","🌹","#e879f9",["Soul Revivalist","Motown Ghost","Heartbreak Preacher","Golden-Era Voice"],[18,8,0,8]],
 ["Gospel","⛪","#fde68a",["Choir Voice","Sunday-Morning Shouter","Hymn Rewriter","Praise Leader"],[18,4,0,12]],
 ["Rock","🎸","#a3a380",["Garage Poet","Stage Diver","Stadium Rocker","Leather-Jacket Romantic"],[8,8,0,14]],
 ["Metal","🤘","#64748b",["Riff Warlord","Scream Architect","Doom Prophet","Thrash General"],[10,6,4,12]],
 ["Punk","🧷","#84cc16",["Basement Shouter","DIY Riot Starter","Three-Chord Rebel","Zine Poet"],[2,8,0,14]],
 ["Indie","🌿","#a3e635",["Festival Darling","Bedroom Dreamer","Twee Confessional","Cassette Romantic"],[6,12,4,4]],
 ["Alt","🖤","#a855f7",["Dark-Pop Outsider","Cult Favourite","Shoegaze Ghost","Art-School Rebel"],[8,12,6,6]],
 ["Electronic","🎛️","#22d3ee",["Loop Architect","Synth Cartographer","Modular Hermit","Bass Scientist"],[0,2,18,6]],
 ["House","🏠","#34d399",["Warehouse DJ","Four-on-the-Floor Poet","Sunrise Selector","Club Hypnotist"],[2,0,16,10]],
 ["Techno","⚙️","#38bdf8",["Berlin Basement Ghost","Machine-Funk Engineer","Warehouse Minimalist","Acid Pilgrim"],[0,0,18,8]],
 ["Drum & Bass","🥁","#fb7185",["Jungle Veteran","Amen-Break Surgeon","Rave MC","Liquid Roller"],[4,4,16,10]],
 ["Jazz","🎷","#f59e0b",["Blue-Note Wanderer","Bebop Storyteller","Smoky Club Voice","Improvisation Monk"],[12,6,2,10]],
 ["Blues","🎺","#60a5fa",["Delta Ghost","Twelve-Bar Preacher","Roadhouse Growler","Slide-Guitar Confessor"],[12,10,0,10]],
 ["Country","🤠","#d97706",["Dust-Road Balladeer","Small-Town Storyteller","Honky-Tonk Heart","Pickup-Truck Poet"],[10,14,0,8]],
 ["Folk","🪕","#a8a29e",["Campfire Chronicler","Riverbank Balladeer","Harmony Wanderer","Protest Singer"],[10,14,0,6]],
 ["Reggae","🦁","#4ade80",["Roots Messenger","Dub Poet","One-Drop Prophet","Island Philosopher"],[10,10,4,8]],
 ["Dancehall","🔊","#f97316",["Sound-System General","Riddim Rider","Kingston Firebrand","Bashment Star"],[6,8,6,14]],
 ["Latin","🌺","#fb923c",["Bolero Romantic","Salsa Firebrand","Cumbia Dreamer","Bossa Nova Ghost"],[12,8,4,12]],
 ["Reggaeton","🐬","#2dd4bf",["Perreo Architect","Dembow General","Barrio Crooner","Neon Romantic"],[6,8,10,12]],
 ["K-Pop","✨","#f9a8d4",["Idol Perfectionist","Concept Chameleon","Synchronised Star","Fan-Army General"],[12,4,6,16]],
 ["J-Pop","🌸","#fda4af",["City-Pop Revivalist","Anime-Theme Voice","Harajuku Dreamer","Shibuya Melodist"],[12,8,8,10]],
 ["Classical","🎻","#e7e5e4",["Concert-Hall Virtuoso","Neo-Classical Pianist","String Quartet Rebel","Opera Crossover"],[16,4,2,8]],
 ["Highlife","🎺","#fbbf24",["Palm-Wine Guitarist","Highlife Elder","Brass-Band Bandleader","Dancefloor Historian"],[10,6,4,12]],
 ["Afroswing","🌊","#38bdf8",["Afroswing Crooner","Diaspora Melodist","Bashment Romantic","Wave Rider"],[10,8,8,8]],
 ["Lo-fi","📼","#a78bfa",["Tape-Hiss Dreamer","Study-Beat Hermit","Rainy-Window Producer","Chillhop Poet"],[2,6,14,0]],
];
const ROSTER_TARGET=264; /* 27 hand-written seeds + 237 generated */
const ROSTER_FIRST=["Juno","Cleo","Silas","Mira","Dario","Lena","Omar","Priya","Hugo","Sana","Elio","Freya","Kofi","Alma","Ruben","Iris","Tariq","Noor","Caspar","Lila","Amara","Bodhi","Caspian","Delia","Emeka","Farah","Gael","Hana","Idris","Jae","Kira","Luca","Mina","Niko","Odette","Pavel","Quinn","Rosa","Soren","Talia","Umar","Vera","Wren","Ximena","Yara","Zain","Anaya","Basil","Celine","Dante","Esme","Felix","Gaia","Harun","Ines","Jonas","Kemi","Lars","Maya","Nils","Oona","Petra","Rafi","Suki","Tomas","Uma","Vito","Willa","Yusuf","Zola","Ade","Bianca","Cyrus","Dalia","Enzo","Frida","Gideon","Halima","Ilya","Jolene","Kian","Lotte","Mateo","Nadia","Oskar","Paloma","Rhea","Stellan","Tova","Uri","Vala","Willem","Xiomara","Yemi","Zainab"];
const ROSTER_LAST=["Fenn","Marsh","Okafor","Lindqvist","Barros","Hale","Nasser","Vidal","Osei","Marino","Kaur","Beck","Adeyemi","Sorin","Vega","Holm","Rios","Frost","Marek","Iversen","Abebe","Balogun","Castillo","Diallo","Eze","Fontaine","Garcia","Haddad","Ibrahim","Johansson","Kowalski","Laurent","Mensah","Novak","Owusu","Petrov","Quintero","Rahman","Silva","Tanaka","Ueda","Vasquez","Watanabe","Xu","Yilmaz","Zielinski","Achebe","Boateng","Costa","Dubois","Eriksson","Ferrara","Gomez","Haugen","Iqbal","Jensen","Kane","Larsen","Moreau","Ndiaye","Onyema","Park","Quaye","Rossi","Santos","Thompson","Urbano","Varga","Weber","Yamada","Zhang","Adeyemi","Brennan","Chowdhury","Delacroix","Ellis","Fischer","Grant","Hernandez","Ivanov","Johnson","Kim","Lopez","Meyer","Nguyen","O'Brien","Patel","Quinn","Reyes","Schmidt","Taylor","Umar","Vidal","Walker","Young","Zimmerman"];
const ARCHETYPES=["Bedroom Dreamer","Lo-fi Confessional","Street Poet","Choir Voice","Viral Spark","Producer-Artist","Alt Rebel","Pop Machine","Soul Revivalist","Cult Favourite","Dancefloor Architect","Storyteller MC"];
/* Deterministic PRNG so every player meets the same 264-artist industry. */
function rosterRng(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const TIER_BANDS={ /* fame/fans/age/skill ranges that land inside tierFor() */
 Bedroom:{fame:[2,7],fans:[60,750],age:[15,26],skill:[22,52]},
 Rising:{fame:[8,23],fans:[800,5900],age:[16,30],skill:[30,62]},
 Buzzing:{fame:[24,44],fans:[6000,59000],age:[18,34],skill:[40,72]},
 Established:{fame:[45,67],fans:[60000,390000],age:[21,42],skill:[52,82]},
 Superstar:{fame:[68,84],fans:[400000,1900000],age:[24,50],skill:[64,92]},
 Iconic:{fame:[85,97],fans:[2000000,28000000],age:[30,62],skill:[74,98]}};
const GENERATED_TIERS=[["Bedroom",84],["Rising",72],["Buzzing",48],["Established",24],["Superstar",7],["Iconic",2]];
function generatedRoster(){
  const rand=rosterRng(0xA11E55),used=new Set(ROSTER_SEED.map(x=>x[0])),out=[];
  const R=(lo,hi)=>lo+Math.floor(rand()*(hi-lo+1));
  const RF=(lo,hi)=>lo+rand()*(hi-lo);
  let n=0;
  for(const[tier,count]of GENERATED_TIERS){
    const band=TIER_BANDS[tier];
    for(let i=0;i<count;i++,n++){
      /* cycle genres evenly so all 32 are represented at every level */
      const g=ROSTER_GENRES[n%ROSTER_GENRES.length];
      let name="",guard=0;
      do{name=ROSTER_FIRST[R(0,ROSTER_FIRST.length-1)]+" "+ROSTER_LAST[R(0,ROSTER_LAST.length-1)];guard++}
      while(used.has(name)&&guard<200);
      if(used.has(name))name=name+" "+["II","Jr","the Younger","of the Vale"][n%4];
      used.add(name);
      const fame=R(band.fame[0],band.fame[1]);
      const fans=Math.round(Math.exp(RF(Math.log(band.fans[0]),Math.log(band.fans[1]))));
      const sk=g[4].map(b=>clamp(R(band.skill[0],band.skill[1])+b,5,99));
      out.push({id:"g"+n+"-"+name.toLowerCase().replace(/[^a-z]+/g,""),name,genre:g[0],
        archetype:g[3][R(0,g[3].length-1)],fame,fans,age:R(band.age[0],band.age[1]),
        face:g[1],color:g[2],skills:{voice:sk[0],writing:sk[1],production:sk[2],stage:sk[3]},
        bond:R(0,35),momentum:Math.round(RF(-1,1.4)*100)/100,features:0,retired:false,enteredYear:0});
    }
  }
  return out;
}
let _fullRoster=null;
function fullRoster(){ /* fresh copies each call so saves never share objects */
  if(!_fullRoster)_fullRoster=ROSTER_SEED.map(makeArtist).concat(generatedRoster());
  return JSON.parse(JSON.stringify(_fullRoster));
}
function rosterGenres(){return ROSTER_GENRES.map(g=>g[0])}
function topUpRoster(m){ /* old saves: keep their artists, add the missing industry */
  if(!Array.isArray(m.roster))m.roster=[];
  if(m.roster.length>=ROSTER_TARGET)return m.roster;
  const have=new Set(m.roster.map(a=>a.name));
  for(const a of fullRoster()){
    if(m.roster.length>=ROSTER_TARGET)break;
    if(!have.has(a.name)){m.roster.push(a);have.add(a.name)}
  }
  return m.roster;
}
function makeArtist(seed,i){
  const[name,genre,arch,fame,fans,age,face,color,v,w,p,st]=seed;
  return{id:"r"+i+"-"+name.toLowerCase().replace(/[^a-z]+/g,""),name,genre,archetype:arch,
    fame, fans, age, face, color, skills:{voice:v,writing:w,production:p,stage:st},
    bond:ri(5,35),momentum:rnd(-1,1),features:0,retired:false,enteredYear:0};
}
function randomBedroomArtist(year){
  const g=pick(ROSTER_GENRES);
  let name=pick(ROSTER_FIRST)+" "+pick(ROSTER_LAST),guard=0;
  const have=new Set((S&&S.mls&&S.mls.roster||[]).map(a=>a.name));
  while(have.has(name)&&guard++<60)name=pick(ROSTER_FIRST)+" "+pick(ROSTER_LAST);
  const sk=g[4].map(b=>clamp(ri(22,55)+b,5,99));
  return{id:"r"+Date.now().toString(36)+ri(100,999),name,genre:g[0],
    archetype:pick(g[3]),fame:ri(2,7),fans:ri(60,750),age:ri(15,26),
    face:g[1],color:g[2],
    skills:{voice:sk[0],writing:sk[1],production:sk[2],stage:sk[3]},
    bond:ri(0,20),momentum:rnd(0,1.4),features:0,retired:false,enteredYear:year||0};
}
function featureFee(a){
  const t=tierFor(a.fame,a.fans);
  const base={Bedroom:150,Rising:900,Buzzing:4500,Established:22000,Superstar:95000,Iconic:380000}[t];
  return Math.round(base*rnd(.85,1.25));
}
function featureSplit(a){ /* % of record earnings the featured artist keeps */
  const t=tierFor(a.fame,a.fans);
  return{Bedroom:8,Rising:12,Buzzing:16,Established:22,Superstar:30,Iconic:40}[t];
}
function chemistry(a){
  let c=42+(a.genre===S.genre?22:0)+Math.round((a.bond||0)*.5);
  c+=Math.round((skillAvg()-45)*.25)-Math.max(0,Math.round((a.fame-S.fame)*.45));
  return clamp(c,4,97);
}

/* ---------- Original in-game apps (Social tab) ---------- */
const APPS=[
 {id:"wavely",icon:"🎵",color:"linear-gradient(145deg,#22c55e,#065f46)",name:"Wavely",sub:"Stream, discover and grow",metric:()=>fmtN(S.monthlyListeners)+" Listeners"},
 {id:"tuneloop",icon:"🔁",color:"linear-gradient(145deg,#38bdf8,#1d4ed8)",name:"TuneLoop",sub:"Music discovery, daily loops",metric:()=>fmtN(Math.round(totalStreams()*.31))+" Plays"},
 {id:"orbitmusic",icon:"🪐",color:"linear-gradient(145deg,#f472b6,#9d174d)",name:"Orbit Music",sub:"Your library & discography",metric:()=>fmt$(catalogueEarned())+" Revenue"},
 {id:"indiewave",icon:"🌊",color:"linear-gradient(145deg,#2dd4bf,#0f766e)",name:"IndieWave",sub:"Independent music, direct fans",metric:()=>fmtN(Math.round(totalStreams()*.14))+" Streams"},
 {id:"hiwave",icon:"🎧",color:"linear-gradient(145deg,#1f2937,#000)",name:"HiWave",sub:"High-fidelity listening",metric:()=>fmt$(Math.round(catalogueEarned()*.18))+" Earned"},
 {id:"pulseboard",icon:"📈",color:"linear-gradient(145deg,#f97316,#b91c1c)",name:"PulseBoard",sub:"What's trending now",metric:()=>"Trending: "+S.trend},
 {id:"chartorbit",icon:"🌐",color:"linear-gradient(145deg,#8b5cf6,#4c1d95)",name:"ChartOrbit",sub:"Charts, rankings & music data",metric:()=>bestChartPeak()?"Peak #"+bestChartPeak():"Uncharted"},
 {id:"chirpline",icon:"💬",color:"linear-gradient(145deg,#0ea5e9,#075985)",name:"ChirpLine",sub:"Talk, post and connect",metric:()=>fmtN(S.followers)+" Followers"},
 {id:"snapframe",icon:"📸",color:"linear-gradient(145deg,#ec4899,#f59e0b)",name:"SnapFrame",sub:"Share your moments",metric:()=>fmtN(Math.round(S.followers*.82))+" Followers"},
 {id:"viewtube",icon:"▶️",color:"linear-gradient(145deg,#ef4444,#7f1d1d)",name:"ViewTube",sub:"Watch, upload and go viral",metric:()=>fmtN(Math.round(S.followers*.46))+" Subscribers"},
 {id:"cliptok",icon:"🎬",color:"linear-gradient(145deg,#111827,#374151)",name:"ClipTok",sub:"Short video, big vibes",metric:()=>fmtN(Math.round(S.followers*1.35))+" Followers"},
 {id:"fanverdict",icon:"⭐",color:"linear-gradient(145deg,#f5c542,#b45309)",name:"FanVerdict",sub:"Fan reviews & ratings",metric:()=>fanScore()+" / 10"},
 {id:"criticmeter",icon:"🍅",color:"linear-gradient(145deg,#dc2626,#450a0a)",name:"CriticMeter",sub:"Aggregated critic scores",metric:()=>criticScore()+" / 100"},
 {id:"theculture",icon:"📰",color:"linear-gradient(145deg,#e5e7eb,#6b7280)",name:"The Culture Desk",sub:"Music reviews & culture",metric:()=>S.awards+" honours"},
 {id:"coverstory",icon:"📖",color:"linear-gradient(145deg,#a855f7,#581c87)",name:"CoverStory",sub:"Covers, interviews, editorials",metric:()=>coverCount()+" Covers"},
 {id:"fortuneledger",icon:"💰",color:"linear-gradient(145deg,#14532d,#052e16)",name:"Fortune Ledger",sub:"Business & net worth",metric:()=>fmt$(netWorth())+" Net Worth"},
 {id:"starfile",icon:"📚",color:"linear-gradient(145deg,#f8fafc,#94a3b8)",name:"StarFile",sub:"Artist profiles & game knowledge",metric:()=>tierFor(S.fame,S.fans)+" tier"},
];
function catalogueEarned(){return[...S.songs,...S.albums].reduce((a,r)=>a+(r.earned||0),0)}
function bestChartPeak(){const cs=[...S.songs,...S.albums].map(r=>r.chart).filter(Boolean);return cs.length?Math.min(...cs):0}
function fanScore(){const all=[...S.songs,...S.albums];if(!all.length)return"—";
  return (clamp(all.reduce((a,r)=>a+r.quality,0)/all.length/10+rnd(-.2,.4),1,10)).toFixed(1)}
function criticScore(){const all=[...S.songs,...S.albums];if(!all.length)return"—";
  return Math.round(clamp(all.reduce((a,r)=>a+r.quality,0)/all.length+rnd(-3,3)))}
function coverCount(){return Math.floor(S.fame/18)+S.awards}

/* ---------- MLS state ---------- */
function defaultMls(){return{version:MLS_VERSION,week:1,energy:100,buzz:50,fanbase:"",presentation:"",
  origin:"prodigy",destiny:"natural",destinyAge:0,difficultyLabel:"medium",startAge:0,photo:"",
  inbox:[],news:[],mailSeq:0,pauseNotifs:false,lastReview:null,pendingFeature:null,
  featuresDone:0,featureIncome:0,iconicFeature:false,cooldowns:{},reps:{},weekIndex:0,
  roster:null,rosterYear:0,introSeen:false,wrappedYears:{}}}
function MLS(){if(!S)return defaultMls();if(!S.mls||typeof S.mls!=="object")S.mls=defaultMls();
  const d=defaultMls();for(const k in d)if(S.mls[k]===undefined)S.mls[k]=d[k];
  if(!S.mls.roster||!S.mls.roster.length){S.mls.roster=fullRoster();S.mls.rosterYear=S.year}
  else if(S.mls.roster.length<ROSTER_TARGET)topUpRoster(S.mls);
  S.mls.version=MLS_VERSION;return S.mls}
function monthOfWeek(w){return Math.min(11,Math.floor((w-1)*12/52))}
function dateLabel(){const m=MLS();return MONTHS[monthOfWeek(m.week)]+" "+S.year+" · Week "+m.week}
function unreadMail(){return MLS().inbox.filter(x=>!x.read).length}
function sendMail(icon,from,subject,body,kind,payload){
  const m=MLS();m.mailSeq++;
  m.inbox.unshift({id:m.mailSeq,icon,from,subject,body,kind:kind||"info",payload:payload||null,
    read:false,week:m.week,year:S.year,age:S.age,acted:false});
  m.inbox=m.inbox.slice(0,60);
  if(!m.pauseNotifs&&typeof toast==="function")toast("📬 "+subject);
  return m.inbox[0];
}
function pushNews(txt){const m=MLS();m.news.unshift({txt,week:m.week,year:S.year});m.news=m.news.slice(0,24)}
function rosterSorted(){return[...MLS().roster].filter(a=>!a.retired)
  .sort((a,b)=>(b.fame+Math.log10(b.fans+1)*9)-(a.fame+Math.log10(a.fans+1)*9))}
function artistById(id){return MLS().roster.find(a=>a.id===id)}
function playerRank(){
  const list=rosterSorted();const score=S.fame+Math.log10(S.fans+1)*9;
  let rank=1;list.forEach(a=>{if(a.fame+Math.log10(a.fans+1)*9>score)rank++});
  return{rank,of:list.length+1};
}

/* ---------- Achievements & quests (v4) ---------- */
ACHIEVEMENTS.push(
 {id:"firstFeature",icon:"🤝",name:"First Feature",desc:"Land a feature with a roster artist",test:()=>MLS().featuresDone>=1},
 {id:"featurePro",icon:"🎤",name:"Feature Magnet",desc:"Complete 5 features",test:()=>MLS().featuresDone>=5},
 {id:"iconicFeature",icon:"👑",name:"Touching Greatness",desc:"Feature with an Iconic-tier artist",test:()=>MLS().iconicFeature},
 {id:"iconicTier",icon:"🏛️",name:"Iconic",desc:"Reach Iconic tier (85 fame, 2M fans)",test:()=>tierFor(S.fame,S.fans)==="Iconic"},
 {id:"inboxZero",icon:"📬",name:"Inbox Zero",desc:"Read 10 inbox mails",test:()=>MLS().inbox.filter(x=>x.read).length>=10},
);
QUESTS.push(
 {id:"qFeature",icon:"🤝",name:"Get a feature",desc:"Secure a feature from the roster",goal:1,prog:()=>MLS().featuresDone,reward:2500,rewardTxt:"$2,500"},
 {id:"qTier",icon:"🌱",name:"Leave the bedroom",desc:"Reach Buzzing tier",goal:1,prog:()=>TIERS.indexOf(tierFor(S.fame,S.fans))>=2?1:0,reward:3000,rewardTxt:"$3,000"},
 {id:"qWeeks",icon:"🗓️",name:"52-week grind",desc:"Live 52 weeks",goal:52,prog:()=>MLS().weekIndex,reward:2000,rewardTxt:"$2,000"},
);

/* ---------- Energy: 100 pool, every action priced differently ---------- */
const ENERGY_COSTS={
 study:8,library:5,gym:9,meditate:5,doctor:7,vacation:16,therapy:8,relocate:18,charity:10,rehab:20,stargaze:5,timeCapsule:6,
 voice:10,instrument:9,write:8,produce:11,freestyle:10,genrePivot:14,mixtape:16,deluxe:15,ghostwrite:14,prodCredit:14,
 sampleClear:10,dissTrack:15,lyricBattle:10,studioRhythm:7,setlist:8,eraShift:14,streamFarm:16,featureRoster:12,
 social:8,network:11,family:6,date:10,partnerTime:8,marry:24,kid:26,fanWar:14,fanCult:12,religion:6,politics:14,
 election:34,charityGala:18,mansionParty:18,
 jobHunt:12,workHard:13,university:28,quitJob:6,gig:16,tour:30,merch:14,brandDeal:13,syncDeal:13,festival:26,fanClub:14,
 podcast:13,tvShow:16,voiceAct:15,movieRole:28,biopic:34,awardCeremony:15,labelBidding:16,worldTour:38,viralStunt:15,retire:10,comeback:24,
 invest:9,studio:16,house:24,car:18,jewelry:14,mansion:30,crypto:9,nftDrop:13,
 hireManager:10,hirePR:9,hireSecurity:9,hireEntourage:8,business:24,employees:15,labelEmpire:26};
const RELEASE_ENERGY={single:18,album:35},PROMO_ENERGY=12,HANGOUT_ENERGY=6;
function syncEnergy(){const m=MLS();
  if(typeof S.energy!=="number")S.energy=m.energy;
  /* One-time old-save migration only, gated on the persisted flag:
     spending down to <=6 must never refill from the mirrored pool. */
  S.flags=S.flags||{};
  if(!S.flags.energyMigrated&&S.energy<=6&&m.energy>S.energy+6)S.energy=m.energy;
  S.flags.energyMigrated=true;
  S.energy=clamp(Math.round(S.energy),0,maxEnergy());m.energy=S.energy;return S.energy}
/* ---------- Feature system ---------- */
ACTIONS.featureRoster={tab:"music",icon:"🤝",name:"Request a feature",desc:"264 fictional artists, 32 genres, Bedroom → Iconic. Fee + royalty split.",min:13,
  fn(){rosterMenu("All")}};
function rosterMenu(filter){
  try{if(!document.querySelector("#rosterToolsStyle")){
    const st=document.createElement("style");st.id="rosterToolsStyle";
    st.textContent=".roster-tools{display:grid;grid-template-columns:1fr auto;gap:9px;margin:12px 0 4px}"+
    ".roster-tools input,.roster-tools select{min-height:46px;border-radius:14px;border:1px solid #2b2b36;background:#101016;color:#fff;padding:0 13px;font:inherit;font-weight:700;min-width:0}"+
    ".roster-tools select{max-width:44vw}@media(max-width:520px){.roster-tools{grid-template-columns:1fr}.roster-tools select{max-width:none;width:100%}}";
    document.head.appendChild(st);}}catch(e){}
  const m=MLS();
  if(filter!==undefined)window._rosterFilter=filter||"All";
  if(!window._rosterFilter)window._rosterFilter="All";
  const genre=window._rosterGenre||"All genres";
  const query=(window._rosterQuery||"").trim().toLowerCase();
  const filters=["All"].concat(TIERS);
  const all=rosterSorted();
  let list=all;
  if(window._rosterFilter!=="All")list=list.filter(a=>tierFor(a.fame,a.fans)===window._rosterFilter);
  if(genre!=="All genres")list=list.filter(a=>a.genre===genre);
  if(query)list=list.filter(a=>(a.name+" "+a.genre+" "+a.archetype).toLowerCase().includes(query));
  const shown=list.slice(0,80);
  const rows=shown.map(a=>{const t=tierFor(a.fame,a.fans);
    return "<button class='artist-card-row' onclick=\"artistCard('"+a.id+"')\">"+
    "<span class='artist-face' style='--ring:"+a.color+"'>"+a.face+"</span>"+
    "<span><b>"+esc(a.name)+"</b><small>"+esc(a.archetype)+" · "+esc(a.genre)+"</small>"+
    "<span class='tier-pill t-"+t.toLowerCase()+"'>"+TIER_ICONS[t]+" "+t+"</span></span>"+
    "<span class='a-meta'><b>"+fmtN(a.fans)+"</b><small>fans · fame "+Math.round(a.fame)+"</small><small>chem "+chemistry(a)+"%</small></span></button>"}).join("");
  const genreOpts=["All genres"].concat(rosterGenres()).map(g=>
    "<option value=\""+esc(g)+"\""+(g===genre?" selected":"")+">"+esc(g)+"</option>").join("");
  showModal("<h2>🤝 Artist Roster</h2><p><b>"+all.length+" fictional artists</b> across <b>"+rosterGenres().length+" genres</b> — invented names, archetypes and careers that evolve week by week. "+
    "Request a feature: pay their fee, they keep a royalty split, your next release crosses over to their fans."+
    (m.pendingFeature?"<br><b>Pending feature:</b> "+esc(m.pendingFeature.name)+" — release a record to use it.":"")+"</p>"+
    "<div class='roster-tools'><input id='rosterSearch' type='search' placeholder='Search name, genre, archetype…' value=\""+esc(window._rosterQuery||"")+"\" oninput='rosterSearch(this)'>"+
    "<select id='rosterGenre' onchange='rosterGenre(this.value)'>"+genreOpts+"</select></div>"+
    "<div class='filter-row'>"+filters.map(f=>"<button class='"+(f===window._rosterFilter?"sel":"")+"' onclick=\"rosterMenu('"+f+"')\">"+f+"</button>").join("")+"</div>"+
    "<p class='fine' style='text-align:left;margin:2px 0 8px'>Showing "+shown.length+" of "+list.length+" matching artists"+(list.length>shown.length?" — search or filter to narrow it down.":".")+"</p>"+
    "<div class='roster-list'>"+(rows||"<p class='fine'>No artists match that search right now.</p>")+"</div>"+
    "<button class='choice' onclick='closeModal()'><b>Close</b></button>");
}
function rosterGenre(g){window._rosterGenre=g;rosterMenu()}
function rosterSearch(el){
  window._rosterQuery=el.value;const pos=el.selectionStart;
  rosterMenu();
  const inp=document.querySelector("#rosterSearch");
  if(inp&&inp.focus){inp.focus();try{inp.setSelectionRange(pos,pos)}catch(e){}}
}
function artistCard(id){
  const a=artistById(id);if(!a)return;const t=tierFor(a.fame,a.fans);
  const fee=featureFee(a),split=featureSplit(a),chem=chemistry(a);
  window._featureOffer={id,fee,split};
  const bars=["voice","writing","production","stage"].map(k=>
    "<div class='skill-bar'><span>"+k[0].toUpperCase()+k.slice(1)+"</span><span class='track'><i style='width:"+clamp(a.skills[k])+"%'></i></span><b>"+Math.round(a.skills[k])+"</b></div>").join("");
  showModal("<div style='text-align:center'><span class='artist-face' style='--ring:"+a.color+";width:92px;height:92px;font-size:46px;display:inline-grid'>"+a.face+"</span>"+
    "<h2 style='margin:12px 0 4px'>"+esc(a.name)+"</h2>"+
    "<p style='margin:0'><span class='tier-pill t-"+t.toLowerCase()+"'>"+TIER_ICONS[t]+" "+t+"</span></p>"+
    "<p class='fine'>"+esc(a.archetype)+" · "+esc(a.genre)+" · Age "+a.age+" · "+fmtN(a.fans)+" fans · Fame "+Math.round(a.fame)+"<br>Bond "+Math.round(a.bond)+"/100 · Features done together: "+a.features+"</p></div>"+
    "<div class='skill-bars'>"+bars+"</div>"+
    "<div class='kv'><div><small>Feature fee</small><strong>"+fmt$(fee)+"</strong></div>"+
    "<div><small>Royalty split</small><strong>"+split+"%</strong></div>"+
    "<div><small>Chemistry</small><strong>"+chem+"%</strong></div>"+
    "<div><small>Your cash</small><strong>"+fmt$(S.cash)+"</strong></div></div>"+
    "<p class='fine' style='text-align:left'>Acceptance rides on chemistry, your fame and your bond. A secured feature boosts your <b>next release</b>: quality, streams and fan crossover.</p>"+
    "<button class='primary big' onclick=\"requestFeature('"+a.id+"')\">Request feature · "+fmt$(fee)+"</button>"+
    "<button class='choice' onclick=\"rosterMenu(window._rosterFilter||'All')\"><b>← Back to roster</b></button>");
}
function requestFeature(id){
  const a=artistById(id),o=window._featureOffer;if(!a||!o)return;
  const m=MLS();
  if(m.pendingFeature){toast("Use your pending feature first: "+m.pendingFeature.name);return}
  if(S.cash<o.fee){toast("Need "+fmt$(o.fee)+" for "+a.name);return}
  S.cash-=o.fee;
  const chance=clamp(chemistry(a)+ (S.fame>=a.fame?14:0) + (a.bond>=50?10:0),5,96);
  if(Math.random()*100<chance){
    m.pendingFeature={id:a.id,name:a.name,fee:o.fee,split:o.split,tier:tierFor(a.fame,a.fans)};
    a.bond=clamp(a.bond+8);
    if(tierFor(a.fame,a.fans)==="Iconic")m.iconicFeature=true;
    log("🤝 Feature secured: "+a.name+" ("+tierFor(a.fame,a.fans)+") will guest on your next release. Fee "+fmt$(o.fee)+", split "+o.split+"%.");
    sendMail("🤝",a.name+" · Management","Feature confirmed 🎙️",
      a.name+" is locked in for your next record. Release it from Studio and the crossover fans arrive with the drop.","info");
    showModal("<h2>🤝 Feature secured!</h2><p><b>"+esc(a.name)+"</b> ("+esc(a.archetype)+") guests on your next release.<br>Fee paid "+fmt$(o.fee)+" · they keep "+o.split+"% of that record's earnings.<br>Head to <b>Studio</b> and drop it.</p>"+
      "<button class='primary big' onclick=\"closeModal();tab='studio';render()\">Go to Studio</button>");
    jingle([659,880,1175]);confetti();
  }else{
    const refund=Math.round(o.fee*.6);S.cash+=refund;a.bond=clamp(a.bond-3);
    log("🤝 "+a.name+"'s camp passed on the feature. "+fmt$(refund)+" of the fee returned.");
    showModal("<h2>Not this time</h2><p><b>"+esc(a.name)+"</b>'s team passed — timing, chemistry, or your buzz needs to grow. "+fmt$(refund)+" returned.<br>Raise fame, bond, or try a tier closer to yours.</p>"+
      "<button class='primary big' onclick=\"rosterMenu(window._rosterFilter||'All')\">Back to roster</button>");
  }
  checkProgress();save();
}
/* incoming feature request via inbox */
function maybeFeatureRequest(){
  const m=MLS();if(S.age<14||S.fame<10)return;
  const pool=rosterSorted().filter(a=>Math.abs(a.fame-S.fame)<38);
  if(!pool.length)return;
  const a=pick(pool);
  const fee=Math.round((600+S.fame*S.fame*26)*rnd(.8,1.5));
  sendMail("🎙️",a.name+" · Management","Feature request: "+a.name+" wants you on a track",
    a.name+" ("+a.archetype+", "+tierFor(a.fame,a.fans)+" tier) is recording and wants your verse/hook. Fee offered: "+fmt$(fee)+", plus crossover exposure to "+fmtN(a.fans)+" fans.",
    "featureRequest",{artistId:a.id,fee});
}

/* ---------- Weekly loop ---------- */
function weeklyCatalogue(){
  /* v6.2.1: the tail is a decaying slice of the DEBUT spike, never a %
     of lifetime streams, and cumulative tail is hard-capped at 75% of
     debut. A record can have a long life; it cannot compound forever. */
  const all=[...S.songs,...S.albums];let streams=0,revenue=0,top=null,topStreams=0;
  const wi=(typeof weekIndexNow==="function")?weekIndexNow():0;
  all.forEach(r=>{
    if(typeof r.initStreams!=="number")r.initStreams=Math.max(300,Math.round((r.streams||0)*.35));
    if(typeof r.tailStreams!=="number")r.tailStreams=0;
    if(typeof r.releaseWeek!=="number")r.releaseWeek=Math.max(0,wi-Math.max(0,S.year-(r.year||S.year))*52);
    const ageWeeks=Math.max(0,wi-r.releaseWeek);
    const tailCap=Math.round(r.initStreams*.75);
    const tailLeft=Math.max(0,tailCap-r.tailStreams);
    if(tailLeft<=0)return;
    const decay=Math.pow(.94,ageWeeks);
    const discovery=(20+S.fame*1.5)*Math.pow(.97,ageWeeks);
    let wk=Math.round((r.initStreams*.035*decay+discovery)*rnd(.6,1.4));
    wk=Math.min(wk,Math.round(r.initStreams*.05)+300,tailLeft);
    if(wk<=0)return;
    r.streams+=wk;r.tailStreams+=wk;streams+=wk;
    const econ=window.streamingEconomics?streamingEconomics(wk):{net:wk*.0035*.85,gross:wk*.0035};const earn=Math.round(econ.net);
    r.earned=(r.earned||0)+earn;revenue+=earn;
    if(wk>topStreams){topStreams=wk;top=r}
  });
  return{streams,revenue:0,payable:revenue,top,topStreams,rate:window.blendedStreamRate?blendedStreamRate():.0035};
}
function rosterWeeklyTick(){
  const m=MLS();
  m.roster.forEach(a=>{
    if(a.retired)return;
    a.momentum=clamp(a.momentum+rnd(-.25,.3),-2,2.4);
    a.fame=clamp(a.fame+a.momentum*rnd(.05,.3)+rnd(-.35,.4),1,99);
    const growth=1+(a.momentum*.006)+rnd(-.004,.008);
    a.fans=Math.max(60,Math.round(a.fans*growth));
    if(Math.random()<.02)a.bond=clamp(a.bond+rnd(-2,3));
  });
  /* a bedroom newcomer sometimes enters the story */
  if(Math.random()<.10&&m.roster.filter(a=>!a.retired).length<285){
    const na=randomBedroomArtist(S.year);m.roster.push(na);
    pushNews("🌱 New bedroom artist "+na.name+" ("+na.genre+") is turning heads locally.");
  }
  /* headline: biggest mover */
  const sorted=rosterSorted();
  if(sorted.length&&Math.random()<.5){
    const a=pick(sorted.slice(0,10));
    pushNews(pick(["📰 ","🔥 ","🎧 "])+a.name+" ("+tierFor(a.fame,a.fans)+") "+pick([
      "teased a surprise drop.","sold out a hometown show.","is trending on PulseBoard.",
      "sparked a fan war with a cryptic post.","announced a tour leg.","covered a classic and broke the internet."]));
  }
}
function rosterYearlyTick(){
  const m=MLS();
  if(m._rosterTickYear===S.year)return;m._rosterTickYear=S.year;
  m.roster.forEach(a=>{
    if(a.retired)return;a.age++;
    if(a.age>62&&Math.random()<.35){a.retired=true;
      pushNews("🏛️ "+a.name+" announced retirement. A "+tierFor(a.fame,a.fans)+" legacy, sealed.");
      if(a.fame>=55)sendMail("🏛️","ChartOrbit","Legacy alert: "+a.name+" retires",
        a.name+" ("+a.archetype+") has retired at "+a.age+" with "+fmtN(a.fans)+" fans. The catalogue keeps earning; the throne is emptier.","info");}
  });
  /* keep the 250+ industry alive: bedroom newcomers replace retirees */
  let guard=0;
  while(m.roster.filter(a=>!a.retired).length<ROSTER_TARGET&&guard++<40)
    m.roster.push(randomBedroomArtist(S.year));
  if(m.roster.length>340){const retired=m.roster.filter(a=>a.retired).sort((x,y)=>x.fame-y.fame);
    const drop=new Set(retired.slice(0,m.roster.length-340).map(a=>a.id));
    m.roster=m.roster.filter(a=>!drop.has(a.id))}
}
function weeklyInboxEvents(review){
  const m=MLS();
  if(Math.random()<.16)maybeFeatureRequest();
  if(Math.random()<.14&&catalogueSize()>0){
    const gain=ri(200,4000)+Math.round(S.fame*40);
    sendMail("🎧","Wavely Editorial","Playlist add! 🎧",
      "Your catalogue just landed on a Wavely editorial playlist. Expect a listener bump this week.","playlist",{fans:gain});
  }
  if(Math.random()<.10&&S.fame>=15){
    const fee=Math.round((1500+S.fame*S.fame*18)*rnd(.8,1.4));
    sendMail("🎙️","Neon Mic Podcast","Interview invite",
      "Neon Mic wants you for a sit-down: story, craft, controversy. Appearance fee "+fmt$(fee)+".","interview",{fee});
  }
  if(Math.random()<.08&&S.fans>=1000){
    sendMail("💌",m.fanbase||"Your fanbase","Fan mail that hits different",
      pick(["\"Your song got me through the hardest year of my life.\"",
            "\"We streamed it at our wedding. You were there in spirit.\"",
            "\"Started writing because of you. First open mic next week.\"",
            "\"The whole dorm knows every word. Every. Word.\""]),"fanmail");
  }
  if(review&&review.streams>50000&&Math.random()<.4){
    sendMail("📈","ChartOrbit","Chart movement",
      "Strong streaming week: "+fmtN(review.streams)+" streams. "+(bestChartPeak()?"Your peak sits at #"+bestChartPeak()+".":"A chart entry is getting closer."),"info");
  }
}
function nextWeek(silent){
  if(!S||!S.alive)return null;
  const m=MLS();
  const before={fans:S.fans,buzz:m.buzz,cash:S.cash,listeners:S.monthlyListeners};
  const cat=weeklyCatalogue();
  S.cash+=cat.revenue;
  /* buzz drifts toward fame + recent activity; fans follow buzz */
  const target=clamp(18+S.fame*.85+(cat.streams>20000?14:cat.streams>2000?7:0));
  m.buzz=clamp(Math.round(m.buzz+(target-m.buzz)*.22+rnd(-3,3)));
  let fanDelta=0;
  if(S.age>=10){
    /* Churn % grows with fanbase size; buzz and catalogue conversion are
       sub-linear, so growth must be earned by releases/actions, not by
       already being big. */
    const sizeT=Math.min(1,Math.log10(S.fans+1)/7);
    const churn=Math.round(S.fans*(.0012+.0048*sizeT)*rnd(.7,1.3));
    const buzzGain=Math.max(0,m.buzz-42)*(1.5+Math.sqrt(Math.max(0,S.fans))*.03);
    const buzzLoss=Math.max(0,42-m.buzz)*(1+Math.sqrt(Math.max(0,S.fans))*.02);
    const streamGain=Math.sqrt(cat.streams)*rnd(.15,.45);
    fanDelta=Math.round(buzzGain-buzzLoss+streamGain+rnd(-20,60)-churn);
    if(fanDelta>0)gainFans(fanDelta);else{S.fans=Math.max(0,S.fans+fanDelta);
      S.followers=Math.max(0,S.followers+Math.round(fanDelta*.8))}
  }
  /* Fame cannot long outrun the fanbase that sustains it: soft ceiling
     ~58 at 1K fans, ~77 at 50K, ~88 at 500K, 98 only near 5M. */
  const fameCeiling=Math.min(98,25+Math.log10(S.fans+1)*11);
  if(S.fame>fameCeiling)S.fame=clamp(S.fame-(S.fame-fameCeiling)*.04);
  S.monthlyListeners=Math.max(0,Math.round(S.fans*rnd(.8,2.4)+cat.streams*.12));
  /* energy refill: back to full 100⚡ (125 premium) every week */
  S.energy=maxEnergy();m.energy=S.energy;
  rosterWeeklyTick();
  m.weekIndex++;
  const review={week:m.week,year:S.year,month:MONTH_NAMES[monthOfWeek(m.week)],
    revenue:cat.payable||cat.revenue,streams:cat.streams,newFans:S.fans-before.fans,totalFans:S.fans,
    listeners:S.monthlyListeners,buzz:m.buzz,buzzDelta:m.buzz-before.buzz,
    topTitle:cat.top?cat.top.title:null,topStreams:cat.topStreams,
    events:m.news.slice(0,3).map(n=>n.txt)};
  weeklyInboxEvents(review);
  review.unread=unreadMail();
  m.lastReview=review;
  const yearEnd=m.week>=52;
  if(yearEnd){m.week=1}else{m.week++}
  if(!silent){
    if(yearEnd){finishYear(review)}else{save();render();showWeekReview(review)}
  }else if(yearEnd){finishYear(review,true)}
  return review;
}
function finishYear(review,silent){
  const m=MLS();
  /* Artist Wrap mail for the year that just ended */
  if(!m.wrappedYears[review.year]){
    m.wrappedYears[review.year]=1;
    sendMail("🎁","Wavely","Your "+review.year+" Artist Wrap is here",
      "Streams, fans, top record, top city — your "+review.year+" in music, wrapped. "+fmtN(totalStreams())+" lifetime streams and counting.","wrapped");
  }
  ageUp(); /* yearly engine: ageing, bills, royalties, death, event */
  rosterYearlyTick();
  S.energy=maxEnergy();m.energy=S.energy;m.reps={};
  if(S&&S.alive&&!silent){
    save();render();
    if(window._event&&!$("#modal").classList.contains("hidden")){
      window._pendingEvent=window._event;
    }
    showWeekReview(review,true);
  }
  save();
}
function simulateMonth(){
  if(!S||!S.alive)return;
  let last=null;
  for(let i=0;i<4;i++){last=nextWeek(true);if(!S.alive)break}
  save();render();
  if(S.alive&&last)showWeekReview(last);
  toast("🗓️ 4 weeks simulated");
}

/* ---------- Week in Review ---------- */
function showWeekReview(r,yearEnd){
  if(!r)return;window._review=r;window._reviewPage=0;window._reviewYearEnd=!!yearEnd;
  renderReviewPage();
}
function reviewPageHTML(r,page){
  if(page===0){
    return "<div class='revenue-card'><div><small>NET ROYALTIES PAYABLE THIS WEEK</small><b>"+fmt$(r.revenue)+"</b></div><span style='font-size:44px'>💸</span></div>"+
    "<div class='review-grid'>"+
    "<div class='review-kpi'><small>🎧 Streams</small><b>"+fmtN(r.streams)+"</b><span>this week</span></div>"+
    "<div class='review-kpi'><small>👥 New fans</small><b>"+(r.newFans>=0?"+":"")+fmtN(r.newFans)+"</b><span>"+fmtN(r.totalFans)+" total</span></div>"+
    "<div class='review-kpi'><small>💸 Blended rate</small><b style='font-size:20px'>$"+((r.rate||0)*1000).toFixed(2)+"/1K</b><span>payable balance "+fmt$(r.payable||0)+" · paid on cycle</span></div>"+
    "<div class='review-kpi'><small>🌐 Listeners</small><b>"+fmtN(r.listeners)+"</b><span>monthly reach</span></div>"+
    "<div class='review-kpi'><small>🔥 Buzz change</small><b>"+(r.buzzDelta>=0?"+":"")+r.buzzDelta+"</b><span>buzz now "+r.buzz+"/100</span></div></div>"+
    (r.unread?"<button class='mail-item unread' onclick='openInbox()'><span class='m-icon'>🔔</span><span><b>"+r.unread+" unread mail</b><small>Offers, playlists, fan mail — check your inbox.</small></span><span class='m-when'>›</span></button>":"");
  }
  if(page===1){
    const total=Math.max(1,r.streams);
    const a=Math.round(total*.52/total*100),b=a+Math.round(31),c=b+Math.round(11);
    return "<h3 style='text-align:center;margin:16px 0 0'>Stream breakdown</h3>"+
    "<div class='donut' style='--a:"+a+"%;--b:"+b+"%;--c:"+c+"%'><div><b>"+fmtN(r.streams)+"</b><small>streams</small></div></div>"+
    "<div class='legend'><span><i style='background:#8b5cf6'></i>Wavely 52%</span><span><i style='background:#38bdf8'></i>TuneLoop 31%</span><span><i style='background:#f5c542'></i>IndieWave 11%</span><span><i style='background:#26262f'></i>Other 6%</span></div>"+
    (r.streams===0?"<p class='fine'>No streams yet this week. Release music to start earning.</p>":"");
  }
  if(page===2){
    return "<h3 style='margin:16px 0 8px'>🏆 Top performer</h3>"+
    (r.topTitle?"<div class='review-kpi'><small>Top record</small><b style='font-size:21px'>"+esc(r.topTitle)+"</b><span>"+fmtN(r.topStreams)+" streams this week</span></div>"
      :"<div class='empty-dashed'>No active tracks.<br>Release music to start earning.</div>")+
    "<div class='review-grid'><div class='review-kpi'><small>Career tier</small><b style='font-size:20px'>"+tierFor(S.fame,S.fans)+"</b><span>rank #"+playerRank().rank+" of "+playerRank().of+"</span></div>"+
    "<div class='review-kpi'><small>Cash</small><b style='font-size:20px'>"+fmt$(S.cash)+"</b><span>net worth "+fmt$(netWorth())+"</span></div></div>";
  }
  return "<h3 style='margin:16px 0 8px'>🗞️ This week's events</h3>"+
    (r.events&&r.events.length?r.events.map(e=>"<div class='mail-item'><span class='m-icon'>🗞️</span><span><small style='color:var(--text);font-size:14px'>"+esc(e)+"</small></span></div>").join("")
      :"<p class='fine'>Quiet week in the industry. Quiet is where hits are made.</p>");
}
function renderReviewPage(){
  const r=window._review,page=window._reviewPage||0;
  const dots=[0,1,2,3].map(i=>"<button class='"+(i===page?"on":"")+"' onclick='reviewGo("+i+")' aria-label='Analytics page "+(i+1)+"'></button>").join("");
  showModal("<div class='review-head'><h2>WEEK IN REVIEW</h2><span class='week-done'>✓ WEEK COMPLETE</span>"+
    "<p class='fine' style='text-align:left;margin:10px 0 0'>"+esc(r.month)+" "+r.year+" · Week "+r.week+" · Cash "+fmt$(S.cash)+"</p></div>"+
    reviewPageHTML(r,page)+
    "<p class='fine' style='margin-top:16px'>Weekly analytics · swipe or tap</p><div class='carousel-dots'>"+dots+"</div>"+
    "<button class='primary big' onclick='closeReview()'>Continue Career →</button>",true);
}
function reviewGo(i){window._reviewPage=i;renderReviewPage()}
function closeReview(){
  closeModal();
  if(window._pendingEvent){
    const e=window._pendingEvent;window._pendingEvent=null;window._event=e;
    const desc=typeof e.d==="function"?e.d():e.d;
    showModal("<h2>🎲 "+esc(e.t)+"</h2><p>"+esc(desc)+"</p>"+
      e.c.map((c,i)=>"<button class='choice' onclick='chooseEvent("+i+")'><b>"+esc(c[0])+"</b><small>"+esc(c[1])+"</small></button>").join(""),true);
  }
  render();
}

/* ---------- Inbox ---------- */
function openInbox(){
  const m=MLS();
  const items=m.inbox.map(x=>
    "<button class='mail-item "+(x.read?"":"unread")+"' onclick='openMail("+x.id+")'>"+
    "<span class='m-icon'>"+x.icon+"</span><span><b>"+esc(x.subject)+"</b><small>"+esc(x.from)+"</small></span>"+
    "<span class='m-when'>W"+x.week+" "+x.year+"</span></button>").join("");
  showModal("<h2>📬 Inbox</h2><p>"+unreadMail()+" unread · offers, playlists, interviews, fan mail and your Artist Wrap land here.</p>"+
    (items||"<div class='empty-dashed'>Inbox empty. Live a few weeks — the industry will write.</div>")+
    "<button class='choice' onclick='closeModal()'><b>Close</b></button>");
}
function openMail(id){
  const m=MLS(),x=m.inbox.find(v=>v.id===id);if(!x)return;
  x.read=true;save();
  let actions="";
  if(!x.acted&&x.kind==="featureRequest"&&x.payload){
    actions="<button class='primary big' onclick='acceptMailFeature("+x.id+")'>Accept feature · "+fmt$(x.payload.fee)+"</button>"+
      "<button class='choice' onclick='declineMail("+x.id+")'><b>Decline politely</b><small>Bond stays neutral</small></button>";
  }else if(!x.acted&&x.kind==="interview"&&x.payload){
    actions="<button class='primary big' onclick='acceptMailInterview("+x.id+")'>Do the interview · "+fmt$(x.payload.fee)+"</button>"+
      "<button class='choice' onclick='declineMail("+x.id+")'><b>Skip it</b><small>Protect the mystique</small></button>";
  }else if(!x.acted&&x.kind==="playlist"&&x.payload){
    actions="<button class='primary big' onclick='claimMailPlaylist("+x.id+")'>Claim the bump · +"+fmtN(x.payload.fans)+" fans</button>";
  }else if(x.kind==="wrapped"){
    actions="<div class='kv'><div><small>Lifetime streams</small><strong>"+fmtN(totalStreams())+"</strong></div>"+
      "<div><small>Fans</small><strong>"+fmtN(S.fans)+"</strong></div>"+
      "<div><small>Tier</small><strong>"+tierFor(S.fame,S.fans)+"</strong></div>"+
      "<div><small>Rank</small><strong>#"+playerRank().rank+"</strong></div></div>";
  }
  showModal("<div style='font-size:52px'>"+x.icon+"</div><h2 style='margin:8px 0 4px'>"+esc(x.subject)+"</h2>"+
    "<p class='fine' style='text-align:left'>From "+esc(x.from)+" · Week "+x.week+", "+x.year+"</p>"+
    "<p>"+esc(x.body)+"</p>"+actions+
    "<button class='choice' onclick='openInbox()'><b>← Back to inbox</b></button>");
  render();
}
function mailById(id){return MLS().inbox.find(v=>v.id===id)}
function acceptMailFeature(id){
  const x=mailById(id);if(!x||x.acted)return;x.acted=true;
  const a=artistById(x.payload.artistId),m=MLS();
  S.cash+=x.payload.fee;m.featuresDone++;m.featureIncome+=x.payload.fee;
  if(a){a.bond=clamp(a.bond+10);a.features++;
    if(tierFor(a.fame,a.fans)==="Iconic")m.iconicFeature=true;
    gainFans(Math.round(Math.sqrt(Math.max(0,a.fans))*rnd(6,14))+ri(100,2000));}
  S.fame=clamp(S.fame+rnd(.6,1.8));
  log("🎙️ Featured on "+(a?a.name:"a roster artist")+"'s track: +"+fmt$(x.payload.fee)+" and crossover fans.");
  closeModal();jingle([659,880,1175]);checkProgress();save();render();
  toast("🎙️ Feature done · +"+fmt$(x.payload.fee));
}
function acceptMailInterview(id){
  const x=mailById(id);if(!x||x.acted)return;x.acted=true;
  S.cash+=x.payload.fee;gainFans(ri(300,4000)+Math.round(S.fame*35));
  S.fame=clamp(S.fame+rnd(.4,1.2));S.stats.happiness=clamp(S.stats.happiness+2);
  log("🎙️ Neon Mic interview: +"+fmt$(x.payload.fee)+". Your story, your words.");
  closeModal();checkProgress();save();render();toast("🎙️ Interview done · +"+fmt$(x.payload.fee));
}
function claimMailPlaylist(id){
  const x=mailById(id);if(!x||x.acted)return;x.acted=true;
  gainFans(x.payload.fans);MLS().buzz=clamp(MLS().buzz+6);
  log("🎧 Playlist bump claimed: +"+fmtN(x.payload.fans)+" fans.");
  closeModal();checkProgress();save();render();toast("🎧 +"+fmtN(x.payload.fans)+" fans");
}
function declineMail(id){
  const x=mailById(id);if(!x)return;x.acted=true;save();openInbox();
}

/* ---------- Premium render layer ---------- */
const TAB_MAP={life:"home",music:"studio",career:"world",assets:"world",empire:"world",social:"social",legacy:"settings",
  home:"home",studio:"studio",world:"world",settings:"settings"};
function actionCards(keys){
  return "<div class='actions'>"+keys.filter(k=>ACTIONS[k]).map(actionBtn).join("")+"</div>";
}
function homeHTML(){
  const m=MLS(),ti=nextTierInfo(S.fame,S.fans),rank=playerRank();
  const stageLine={Bedroom:"Recording tracks in the bedroom, dreaming of making it big.",
    Rising:"Local buzz is real. Strangers know the hook.",
    Buzzing:"Playlists, blogs and group chats all have your name.",
    Established:"You are a working star with a catalogue that pays.",
    Superstar:"Arenas, covers, endorsements — the machine moves with you.",
    Iconic:"Your name is a reference point. Generations study the blueprint."}[ti.tier];
  const news=m.news[0]?m.news[0].txt:"Tap to read the latest industry news…";
  return "<button class='news-card' onclick='openNews()'><span class='n-icon'>📰</span><span><b>NEWS</b><span>"+esc(news)+"</span></span><span style='margin-left:auto'>›</span></button>"+
  "<button class='next-week-btn' onclick='nextWeek()'>⏩ FINISH NEXT WEEK</button>"+
  "<div class='kpi-row'>"+
    "<div class='kpi'><span class='k-icon'>🪙</span><b>"+fmt$(netWorth())+"</b><small>Net Worth</small></div>"+
    "<div class='kpi'><span class='k-icon'>👥</span><b>"+fmtN(S.fans)+"</b><small>Fans"+(m.fanbase?" · "+esc(m.fanbase):"")+"</small></div>"+
    "<div class='kpi'><div class='buzz-ring' style='--p:"+m.buzz+"'><span>"+m.buzz+"</span></div><small>Buzz</small></div></div>"+
  "<section class='stage-card'><div class='stage-level' style='--p:"+ti.pct+"'><span>"+(TIERS.indexOf(ti.tier)+1)+"</span></div>"+
    "<div><span class='next-tier'>"+(ti.next?"Next: "+ti.next+" · "+ti.pct+"%":"Top tier reached")+"</span>"+
    "<h3>"+TIER_ICONS[ti.tier]+" "+ti.tier+" Artist</h3><p>"+stageLine+"</p>"+
    "<p style='margin-top:6px'><span class='tier-pill t-"+ti.tier.toLowerCase()+"'>Rank #"+rank.rank+" of "+rank.of+"</span> "+
    "<button class='ghost small' onclick=\"rosterMenu('All')\">View roster</button></p></div></section>"+
  "<section class='reach-card'><div class='reach-nums'><div><b>"+fmtN(S.monthlyListeners)+"</b><small>Reach</small></div>"+
    "<div><b>"+fmtN(S.fans)+"</b><small>Fans</small></div></div><div class='globe' aria-hidden='true'></div>"+
    "<button class='secondary' onclick=\"tab='social';render()\">📊 Open apps & analytics</button></section>"+
  "<section class='card'><div class='section-head'><h3>🎯 This week's focus</h3><span class='chip gold'>⚡ "+Math.round(m.energy)+" / "+maxEnergy()+" energy</span></div>"+
    "<p class='fine' style='text-align:left'>100⚡ each week. Every action costs a different amount (5–38⚡) — cheap moves stack, big moves drain. Major moves cool down.</p>"+
    questsHTML(2)+"</section>"+
  "<section class='card'><h3>🧬 Life moves</h3>"+actionsFor("life")+"</section>";
}
function openNews(){
  const m=MLS();
  showModal("<h2>📰 Industry news</h2>"+
    (m.news.length?m.news.slice(0,10).map(n=>"<div class='mail-item'><span class='m-icon'>🗞️</span><span><small style='color:var(--text);font-size:14px'>"+esc(n.txt)+"</small><small>Week "+n.week+", "+n.year+"</small></span></div>").join("")
      :"<p class='fine'>No headlines yet. Live a few weeks.</p>")+
    "<button class='choice' onclick='closeModal()'><b>Close</b></button>");
}
