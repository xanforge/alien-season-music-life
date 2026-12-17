"use strict";
/* Alien Season v5 — Real Life economics, relationships, drama & touring.
   Rates are planning averages from published 2024-2026 payout data, not fixed
   platform prices: services split revenue pools by market, tier and share. */
const STREAM_PLATFORMS=[
 {name:"Spotify",share:.38,global:.0037,nigeria:.00033},
 {name:"Apple Music",share:.18,global:.0062,nigeria:.00056},
 {name:"YouTube Music",share:.16,global:.0052,nigeria:.0007},
 {name:"Amazon Music",share:.08,global:.0084,nigeria:.0008},
 {name:"Deezer",share:.06,global:.0058,nigeria:.0006},
 {name:"TIDAL",share:.03,global:.0071,nigeria:.0009},
 {name:"Audiomack/Boomplay/other",share:.11,global:.0018,nigeria:.00045}];
const TOUR_CITIES=[["Lagos",.9,18],["Accra",.75,16],["London",1.35,45],["Paris",1.25,42],["Toronto",1.3,44],
 ["New York",1.5,55],["Atlanta",1.25,42],["Houston",1.2,40],["Johannesburg",.95,24],["Nairobi",.8,20],
 ["Berlin",1.2,40],["Amsterdam",1.25,42],["Kingston",.85,22],["Sydney",1.35,48],["Tokyo",1.45,52],["Dubai",1.4,60]];
function REAL(){if(!S.real)S.real={v:5,payable:0,publishingPayable:0,recoup:0,paidOut:0,grossStreams:0,
 taxReserve:0,lastPayoutWeek:0,drama:0,scandals:0,breakups:0,divorces:0,tour:null,tourHistory:[],
 ledger:[],audience:{home:.72,diaspora:.2,global:.08},vocalFatigue:0,relationshipStage:S.married?"married":S.partner?"dating":"single",
 weeksNeglected:0,childSupport:0,legal:0};const r=S.real;
 if(!r.audience)r.audience={home:.72,diaspora:.2,global:.08};
 if(!r.ledger)r.ledger=[];if(!r.tourHistory)r.tourHistory=[];
 S.people.forEach(p=>{if(p.trust===undefined){p.trust=clamp(p.bond+rnd(-8,8));p.love=/Partner|Spouse/.test(p.role)?clamp(p.bond):clamp(p.bond*.7);
  p.conflict=ri(0,25);p.jealousy=ri(5,45);p.support=clamp(p.bond+rnd(-10,10));p.communication=ri(35,85);
  p.compatibility=ri(40,92);p.neglect=0;p.mood=pick(["steady","proud","worried","distant","hopeful"])}});
 return r}
function homeMarket(){return /Nigeria/.test(S.town)?"nigeria":/Ghana/.test(S.town)?"ghana":"global"}
function audienceMix(){const r=REAL();const diaspora=clamp(.12+S.fame*.006+(S.genre==="Afrobeats"||S.genre==="Amapiano"?.08:0),.1,.62);
 const global=clamp(S.fame*.004,0,.3);const home=Math.max(.12,1-diaspora-global);
 r.audience={home,diaspora,global};return r.audience}
function blendedStreamRate(){const mix=audienceMix(),home=homeMarket();
 return STREAM_PLATFORMS.reduce((sum,p)=>{const local=home==="nigeria"?p.nigeria:home==="ghana"?p.nigeria*1.8:p.global;
  return sum+p.share*(mix.home*local+mix.diaspora*p.global*.92+mix.global*p.global)},0)}
function artistMasterShare(){return S.label?clamp((S.label.royalty||18)/100,.08,.6):.85}
function writerShare(){return clamp(.45+S.skills.writing/180,.45,.95)}
function streamingEconomics(streams,opts={}){const r=REAL();const rate=blendedStreamRate();
 const gross=streams*rate;const producer=gross*.03;
 const masterArtist=Math.max(0,gross*artistMasterShare()-producer);
 /* Publishing is a separate pot: roughly a fifth to a quarter of the master
    pool in this model, paid on the writer share, not label-recouped. */
 const publishing=gross*.22*writerShare()*.85;
 let recouped=0,paidMaster=masterArtist;
 if(S.label&&r.recoup>0){recouped=Math.min(r.recoup,masterArtist);r.recoup-=recouped;paidMaster-=recouped}
 const net=paidMaster+publishing;
 if(!opts.preview){r.payable+=paidMaster;r.publishingPayable+=publishing;r.grossStreams+=gross;
  r.ledger.unshift({year:S.year,week:typeof MLS==="function"?MLS().week:0,streams:Math.round(streams),
   gross:Math.round(gross),net:Math.round(net),recouped:Math.round(recouped),rate});r.ledger=r.ledger.slice(0,40)}
 return{gross,rate,producer,masterArtist,publishing,recouped,net,payable:net}}
function catalogueRoyaltyYear(){return 0} /* weekly catalogue is the royalty engine; no double-count */
function livingCostsYear(){if(S.age<18)return 0;const city=/London|Toronto|Atlanta/.test(S.town)?26000:/Lagos/.test(S.town)?9000:/Accra|Johannesburg/.test(S.town)?11000:7000;
 /* Lifestyle burn scales with fame (security, staff, homes, image):
    ~$97K/yr at fame 45, ~$230K/yr at fame 90 before assets/family. */
 const lifestyle=(S.fame>70?90000:S.fame>45?42000:S.fame>25?18000:S.fame>10?6000:0)+Math.round(Math.pow(S.fame,2)*14);
 return Math.round(city+lifestyle+S.kids*6500+(S.married?7000:0)+S.assets.length*3500+REAL().childSupport)}
function teamCommission(gross,kind){const t=(typeof X==="function")?X().team:{};let cut=0;
 if(t.manager)cut+=gross*.15;if(kind==="live")cut+=gross*.10; /* booking agent */
 if(S.fame>=35)cut+=gross*.05; /* business manager/accountant at scale */
 if(S.label&&S.label.threeSixty)cut+=gross*(S.label.threeSixty/100);
 return Math.round(cut)}
function payOutRoyalties(force){const r=REAL();const week=typeof MLS==="function"?MLS().weekIndex:0;
 const cycle=S.label?26:4;if(!force&&week-r.lastPayoutWeek<cycle)return 0;
 const amount=Math.round(r.payable+r.publishingPayable);if(amount<=0)return 0;
 const tax=Math.round(amount*(S.fame>50?.28:S.fame>25?.22:.15));r.taxReserve+=tax;
 S.cash+=amount-tax;r.paidOut+=amount-tax;r.payable=0;r.publishingPayable=0;r.lastPayoutWeek=week;
 log("💸 Royalty payout landed: "+fmt$(amount-tax)+" after "+fmt$(tax)+" tax reserve ("+(S.label?"label semi-annual":"distributor monthly")+" cycle).");
 if(typeof sendMail==="function")sendMail("💸",S.label?S.label.name:"Distributor","Royalty statement paid",
  "Gross payable "+fmt$(amount)+", tax reserve "+fmt$(tax)+", net to account "+fmt$(amount-tax)+
  ". Blended rate "+(blendedStreamRate()*1000).toFixed(2)+" per 1,000 streams; audience mix drives it.","info");
 return amount-tax}
function partnerPerson(){return S.people.find(p=>/Partner|Spouse/.test(p.role))}
function relationshipScore(p){p=p||partnerPerson();if(!p)return 0;
 return Math.round(clamp(p.bond*.28+p.trust*.24+p.love*.22+p.communication*.16+p.support*.1-p.conflict*.18-p.jealousy*.06))}
function addPerson(name,role){const p={name,role,bond:ri(45,75)};S.people.push(p);REAL();
 const q=S.people[S.people.length-1];q.compatibility=ri(45,94);return q}
function breakup(reason,divorce){const p=partnerPerson(),r=REAL();if(!p)return;
 const settlement=divorce?Math.round(Math.max(0,netWorth())*rnd(.18,.38)):Math.round(rnd(0,2500));
 S.cash-=settlement;if(S.cash<0){S.debt+=Math.abs(S.cash);S.cash=0}
 if(S.kids) {r.childSupport=Math.round(4500+S.kids*3500+Math.max(0,S.cash)*.01)}
 p.role=divorce?"Ex-spouse":"Ex-partner";p.bond=clamp(p.bond-35);p.conflict=clamp(p.conflict+35);
 S.partner=null;S.married=false;r.relationshipStage="single";r.weeksNeglected=0;
 if(divorce)r.divorces++;else r.breakups++;
 S.stats.happiness=clamp(S.stats.happiness-(divorce?22:14));S.fame=clamp(S.fame+rnd(.5,2.5));
 log((divorce?"⚖️ Divorce finalised":"💔 Breakup")+" with "+p.name+". "+reason+
  (settlement?" Settlement/legal cost "+fmt$(settlement)+".":"")+
  (r.childSupport?" Child support now "+fmt$(r.childSupport)+"/yr.":""));
 if(typeof sendMail==="function")sendMail("📰","PulseBoard","Relationship status: it's complicated",
  "Fans noticed the unfollows. Your team says: respect privacy, new music soon.","info")}
function dramaEvent(force){const r=REAL();if(S.age<14)return false;
 const heat=(S.fame/100)*.05+(typeof X==="function"?X().scandalRisk*.008:0)+(r.tour?.06:0);
 if(!force&&Math.random()>heat)return false;r.drama++;
 const p=partnerPerson();const events=[
  ["📱 Screenshot leak","A private chat screenshot is circulating. Context is missing, timelines are loud.",
   [["Post a calm statement","PR cost, protect trust",()=>{const c=Math.round(800+S.fame*90);S.cash=Math.max(0,S.cash-c);S.fame=clamp(S.fame-1);if(p)p.trust=clamp(p.trust+6);return "Statement posted ("+fmt$(c)+"). Storm cools."}],
    ["Say nothing","Free, but rumours grow",()=>{S.fame=clamp(S.fame+rnd(1,3));if(p){p.trust=clamp(p.trust-12);p.conflict=clamp(p.conflict+14)}return "Silence fed the blogs."}],
    ["Go live and rant","Fans love it, brands don't",()=>{gainFans(Math.round(Math.sqrt(Math.max(0,S.fans))*4+500));S.fame=clamp(S.fame+2);r.scandals++;return "Viral rant. Brand team is nervous."}]]],
  ["👀 Cheating rumour","Blogs link you to a roster artist after a studio photo. Your partner has seen it.",
   [["Tell the truth privately first","Trust before timeline",()=>{if(p){p.trust=clamp(p.trust+10);p.conflict=clamp(p.conflict-8)}return "Hard conversation, stronger ground."}],
    ["Deny everything publicly","Fast, risky if receipts exist",()=>{const bad=Math.random()<.35;if(p)p.trust=clamp(p.trust-(bad?28:4));if(bad)r.scandals++;return bad?"Receipts dropped. Trust took a hit.":"Denial held."}],
    ["Turn it into a song","Pain into catalogue",()=>{S.skills.writing=clamp(S.skills.writing+3);if(p)p.conflict=clamp(p.conflict+10);return "The demo is undeniable. Home is tense."}]]],
  ["🧾 Family money pressure","Relatives say success changed you. A family bill and a business idea arrive together.",
   [["Help with a clear budget","Support with boundaries",()=>{const c=Math.min(S.cash,Math.round(1500+S.fame*160));S.cash-=c;S.people.forEach(x=>{if(/Mother|Father/.test(x.role))x.bond=clamp(x.bond+8)});return "Helped with "+fmt$(c)+" and a boundary."}],
    ["Say no this time","Protect the career fund",()=>{S.people.forEach(x=>{if(/Mother|Father/.test(x.role)){x.bond=clamp(x.bond-9);x.conflict=clamp(x.conflict+10)}});return "No landed badly at home."}],
    ["Put family on payroll","Loyalty and complications",()=>{const c=Math.round(12000+S.fame*300);S.cash=Math.max(0,S.cash-c);return "Family payroll started: "+fmt$(c)+"/yr in obligations."}]]],
  ["⚖️ Sample / credit dispute","A producer claims an uncleared sample and missing credit on your record.",
   [["Settle and credit properly","Cost now, catalogue safe",()=>{const c=Math.round(2500+totalStreams()*.001);S.cash=Math.max(0,S.cash-c);r.legal+=c;return "Settled for "+fmt$(c)+". Credits fixed."}],
    ["Fight it in court","Lawyers are not cheap",()=>{const c=Math.round(8000+S.fame*250);S.cash=Math.max(0,S.cash-c);r.legal+=c;const win=Math.random()<.55;if(!win)S.fame=clamp(S.fame-3);return win?"You won, after "+fmt$(c)+" legal fees.":"You lost and paid "+fmt$(c)+"."}],
    ["Pull the record","Protect reputation, lose streams",()=>{const rec=[...S.songs,...S.albums][0];if(rec)rec.streams=Math.round(rec.streams*.55);return "Record pulled from playlists while it is sorted."}]]],
  ["🏥 Burnout warning","Voice cracks, sleep is broken, every notification feels like a demand.",
   [["Cancel and recover","Health over dates",()=>{S.stats.health=clamp(S.stats.health+8);r.vocalFatigue=Math.max(0,r.vocalFatigue-35);return "You rested. Fans sent love."}],
    ["Push through","Money now, body later",()=>{S.stats.health=clamp(S.stats.health-10);r.vocalFatigue+=25;S.cash+=Math.round(2000+S.fame*180);return "You pushed. The body kept receipts."}],
    ["Hire proper support","Team, therapy, vocal coach",()=>{const c=Math.round(3000+S.fame*120);S.cash=Math.max(0,S.cash-c);S.stats.health=clamp(S.stats.health+5);return "Support system upgraded for "+fmt$(c)+"."}]]]];
 const e=pick(events);window._realDrama=e;
 if(typeof showModal==="function"&&!window._simSilent){
  showModal("<h2>"+e[0]+"</h2><p>"+esc(e[1])+"</p>"+e[2].map((c,i)=>
   "<button class='choice' onclick='chooseDrama("+i+")'><b>"+esc(c[0])+"</b><small>"+esc(c[1])+"</small></button>").join(""),true)}
 else {const c=e[2][0];log(e[0]+": "+c[2]())}
 return true}
function chooseDrama(i){const e=window._realDrama;if(!e)return;const result=e[2][i][2]();
 log(e[0]+": "+result);window._realDrama=null;closeModal();checkProgress();save();render()}
function liveShow(kind){const r=REAL();const baseCap=kind==="festival"?ri(8000,45000):kind==="gig"?ri(120,1800):ri(500,6000);
 const demand=clamp(.18+S.fame/95+S.skills.stage/260+rnd(-.15,.2),.08,1.15);
 const cap=Math.round(baseCap*(kind==="gig"?(0.5+S.fame/55):(0.6+S.fame/70)));
 const sold=Math.min(cap,Math.round(cap*demand));const ticket=kind==="festival"?ri(45,140):kind==="gig"?ri(12,55):ri(25,95);
 const gross=sold*ticket;const guarantee=kind==="festival"?Math.round((8000+Math.pow(S.fame,2)*42)*rnd(.7,1.3)):
  kind==="gig"?Math.round((150+Math.pow(S.fame,1.7)*9)*rnd(.6,1.4)):0;
 const paidGross=Math.max(gross*(kind==="festival"?.55:.72),guarantee);
 const production=Math.round(paidGross*rnd(.16,.34)+cap*rnd(1,4));
 const travel=Math.round((kind==="festival"?2500:350)+S.fame*rnd(18,55));
 const crew=Math.round(paidGross*rnd(.08,.2));const commissions=teamCommission(paidGross,"live");
 const merchUnits=Math.round(sold*rnd(.03,.11));const merchNet=Math.round(merchUnits*35*.42);
 const net=Math.round(paidGross-production-travel-crew-commissions+merchNet);
 const cancelled=Math.random()<(r.vocalFatigue>70?.16:.035);
 if(cancelled){const loss=Math.round(production*.45+travel);S.cash-=loss;if(S.cash<0){S.debt+=Math.abs(S.cash);S.cash=0}
  S.fame=clamp(S.fame-2);log("🚫 Show cancelled ("+(r.vocalFatigue>70?"voice/health":"weather/logistics")+"). Sunk costs "+fmt$(loss)+", refunds handled by promoter.");return{net:-loss,sold:0}}
 S.cash+=net;S.shows++;r.vocalFatigue=clamp(r.vocalFatigue+(kind==="festival"?16:9),0,100);
 const fans=Math.round(sold*rnd(.04,.16));gainFans(fans);
 S.fame=clamp(S.fame+(sold/cap>.92?rnd(.5,1.2):rnd(.1,.5)));
 log("🎤 "+(kind==="festival"?"Festival":"Gig")+" P&L: "+fmtN(sold)+"/"+fmtN(cap)+" sold · ticket "+fmt$(ticket)+
  " · gross "+fmt$(paidGross)+" · production/travel/crew/commissions "+fmt$(production+travel+crew+commissions)+
  " · merch net "+fmt$(merchNet)+" · <b>net "+fmt$(net)+"</b> · +"+fmtN(fans)+" fans.");
 return{net,sold,cap,gross:paidGross,merchNet}}
function startTour(world){const r=REAL();if(r.tour){toast("Already on tour: "+r.tour.city);return}
 const legs=world?ri(10,16):ri(5,9);const cities=[...TOUR_CITIES].sort(()=>Math.random()-.5).slice(0,legs);
 const upfront=Math.round(legs*(world?18000:6500)*(0.6+S.fame/65));
 if(S.cash<upfront*.35){toast("Tour needs deposits/insurance float around "+fmt$(upfront));return}
 S.cash-=Math.round(upfront*.35);
 r.tour={world:!!world,legs,cities,leg:0,city:cities[0][0],gross:0,costs:Math.round(upfront*.35),
  net:0,sold:0,capacity:0,merch:0,rest:0,morale:ri(62,88),startedYear:S.year};
 const p=partnerPerson();if(p){p.neglect+=legs;p.conflict=clamp(p.conflict+legs*.7)}
 log("🚌 Tour routed: "+cities.map(c=>c[0]).join(" → ")+". Deposits/insurance float "+fmt$(Math.round(upfront*.35))+
  ". Weekly legs now run in Week in Review; home feels the distance.");
 if(typeof sendMail==="function")sendMail("🚌","Booking Agent","Tour routing confirmed",
  cities.map(c=>c[0]).join(", ")+". Guarantees vs door split vary by city; production, travel, crew, agent and manager come out before profit.","info")}
function tourWeekly(){const r=REAL(),t=r.tour;if(!t)return null;
 const city=t.cities[t.leg];const cap=Math.round((t.world?ri(2500,18000):ri(600,5000))*(0.45+S.fame/60)*city[1]);
 const sell=clamp(.25+S.fame/90+S.skills.stage/300+rnd(-.18,.22)-(r.vocalFatigue>75?.25:0),.05,1);
 const sold=Math.round(cap*sell);const ticket=Math.round(city[2]*rnd(.85,1.35));
 const gross=Math.round(Math.max(sold*ticket*.72,(4000+Math.pow(S.fame,2)*30)*city[1]*rnd(.65,1.25)));
 const costs=Math.round(gross*rnd(.42,.68)+(t.world?9000:3500)*city[1]);
 const commissions=teamCommission(gross,"live");const merch=Math.round(sold*rnd(.04,.12)*38*.42);
 const net=gross-costs-commissions+merch;t.gross+=gross;t.costs+=costs+commissions;t.merch+=merch;t.net+=net;
 t.sold+=sold;t.capacity+=cap;t.city=city[0];S.cash+=net;S.shows++;
 r.vocalFatigue=clamp(r.vocalFatigue+ri(8,16),0,100);t.morale=clamp(t.morale+rnd(-7,5)-(sell<.45?6:0));
 gainFans(Math.round(sold*rnd(.03,.12)));
 const incident=Math.random()<.16?pick(["bus broke down outside "+city[0],"visa paperwork delayed the crew",
  "a fan rushed the stage; security handled it","hotel noise complaint made local news",
  "support artist missed their flight","rain threatened the outdoor stage"]):null;
 if(incident){const c=ri(800,9000);S.cash-=c;t.costs+=c;t.net-=c;log("🧳 Tour incident: "+incident+". Extra cost "+fmt$(c)+".")}
 log("🚌 Tour leg "+(t.leg+1)+"/"+t.legs+" — "+city[0]+": "+fmtN(sold)+"/"+fmtN(cap)+" sold, gross "+fmt$(gross)+
  ", costs/commissions "+fmt$(costs+commissions)+", merch net "+fmt$(merch)+", leg net "+fmt$(net)+". Crew morale "+Math.round(t.morale)+"/100.");
 t.leg++;
 if(t.leg>=t.legs){S.tours++;const done={...t,finishedYear:S.year};r.tourHistory.unshift(done);r.tour=null;
  r.vocalFatigue=clamp(r.vocalFatigue-20,0,100);
  log("🏁 Tour complete: "+fmtN(done.sold)+" tickets, gross "+fmt$(done.gross)+", all-in costs "+fmt$(done.costs)+
   ", merch net "+fmt$(done.merch)+", <b>tour net "+fmt$(done.net)+"</b>. Homecoming hits different.");
  if(typeof sendMail==="function")sendMail("🏁","Tour Manager","Final tour settlement",
   "Gross "+fmt$(done.gross)+" · costs "+fmt$(done.costs)+" · merch "+fmt$(done.merch)+" · net "+fmt$(done.net)+
   ". Tax reserve and crew bonuses still need discipline.","info");
  return done}
 return t}
function realismWeekly(review){const r=REAL();payOutRoyalties(false);tourWeekly();
 r.vocalFatigue=clamp(r.vocalFatigue-(r.tour?2:7),0,100);
 const p=partnerPerson();
 if(p){const away=r.tour?2.2:0;const neglect=p.neglect>0?1:0;
  p.bond=clamp(p.bond-rnd(.2,1.1)-away-neglect+(p.communication>70?.35:0));
  p.trust=clamp(p.trust-rnd(0,.7)-(S.fame>55?.25:0));p.conflict=clamp(p.conflict+rnd(-1.5,2)+away);
  p.jealousy=clamp(p.jealousy+(S.fame>45?rnd(0,1.4):rnd(-.5,.5)));p.neglect=Math.max(0,p.neglect-1);
  if(relationshipScore(p)<28&&Math.random()<.22)breakup("Neglect, fame pressure and unresolved conflict reached breaking point.",S.married);
  else if(p.conflict>78&&Math.random()<.3)dramaEvent(true)}
 S.people.forEach(x=>{if(/Mother|Father|friend/.test(x.role)&&Math.random()<.25){
  x.bond=clamp(x.bond+rnd(-1.6,.7));x.conflict=clamp(x.conflict+rnd(-1,1.8))}});
 if(Math.random()<.10)dramaEvent(false);
 if(review){review.payable=Math.round(r.payable+r.publishingPayable);review.rate=blendedStreamRate();
  review.tour=r.tour?r.tour.city+" leg "+(r.tour.leg+1)+"/"+r.tour.legs:null;
  review.relationship=p?relationshipScore(p):null}
 return review}
/* Override money actions with real P&L */
Object.assign(ACTIONS,{
 gig:{tab:"career",icon:"🎪",name:"Book a gig",desc:"Capacity, ticket, sell-through, costs & merch P&L.",min:14,fn(){liveShow("gig")}},
 tour:{tab:"career",icon:"🚌",name:"Route a tour",desc:"Multi-week legs: guarantees, costs, crew, home strain.",min:16,need:()=>S.fame>=12&&!REAL().tour,fn(){startTour(false)}},
 worldTour:{tab:"career",icon:"🌍",name:"World tour",desc:"10–16 cities, visas, production, settlement.",min:16,need:()=>S.fame>=25&&!REAL().tour,fn(){startTour(true)}},
 festival:{tab:"career",icon:"🎡",name:"Festival slot",desc:"Guarantee vs production/travel/crew reality.",min:16,need:()=>S.fame>=30,fn(){liveShow("festival")}},
 merch:{tab:"career",icon:"👕",name:"Merch drop",desc:"Units, price, COGS, fulfilment & platform cuts.",min:14,need:()=>S.fans>=200,cost:()=>800+S.merchLevel*700,fn(){
   S.merchLevel++;const units=Math.round(Math.sqrt(Math.max(0,S.fans))*rnd(.35,1.1)*(1+S.merchLevel*.08));
   const price=ri(28,65),gross=units*price,cogs=Math.round(gross*rnd(.38,.55)),fees=Math.round(gross*.16);
   const net=gross-cogs-fees-teamCommission(gross,"merch");S.cash+=net;
   log("👕 Merch: "+fmtN(units)+" units × "+fmt$(price)+" = "+fmt$(gross)+" gross; COGS "+fmt$(cogs)+
    ", fulfilment/platform "+fmt$(fees)+", net "+fmt$(net)+".")}},
 brandDeal:{tab:"career",icon:"🤳",name:"Brand deal",desc:"Usage rights, exclusivity, agent/manager cuts.",min:16,need:()=>S.fame>=18,fn(){
   const gross=Math.round((2500+Math.pow(S.fame,2)*34)*rnd(.6,1.7));const net=gross-teamCommission(gross,"brand");
   S.cash+=net;const backlash=Math.random()<.18;if(backlash)S.fame=clamp(S.fame-rnd(1,3));
   log("🤳 Brand deal gross "+fmt$(gross)+" for posts + 90-day usage"+(Math.random()<.4?" + category exclusivity":"")+
    "; commissions out, net "+fmt$(net)+(backlash?". Fans called it a sell-out post.":"."))}},
 syncDeal:{tab:"career",icon:"🎬",name:"Pitch for sync",desc:"Master + publishing, term/territory/media splits.",min:16,need:()=>catalogueSize()>=1&&S.fame>=8,fn(){
   if(Math.random()<.28+S.fame/260){const gross=Math.round((1200+Math.pow(S.fame,2)*55+Math.min(60000,Math.sqrt(totalStreams())*7))*rnd(.5,2.2));
    const master=gross*.5*artistMasterShare(),publishing=gross*.5*writerShare();
    const net=Math.round(master+publishing-teamCommission(gross,"sync"));S.cash+=net;
    log("🎬 Sync placed: licence gross "+fmt$(gross)+" (master + publishing, 2-year term). Your net after splits/commissions "+fmt$(net)+".")}
   else log("🎬 Sync pitch passed. Music supervisors loved it, budget did not.")}},
 date:{tab:"social",icon:"💘",name:"Date someone",desc:"Compatibility, trust and fame pressure matter.",min:16,need:()=>!S.partner,fn(){
   const chance=.28+S.stats.looks/320+S.fame/420;if(Math.random()<chance){
    const name=pick(PEOPLE_FIRST)+" "+pick(["Love","Hart","Moon","Silva","Ade","Noor","Vale","Osei"]);
    const p=addPerson(name,"Partner");S.partner=name;REAL().relationshipStage="dating";
    log("💘 You started dating "+name+". Compatibility "+Math.round(p.compatibility)+"/100 — chemistry is not the same as peace.")}
   else{S.stats.happiness=clamp(S.stats.happiness-3);log("💘 Dates went nowhere. Fame makes intentions hard to read.")}}},
 partnerTime:{tab:"social",icon:"❤️",name:"Partner time",desc:"Presence, communication, repair.",min:16,need:()=>!!S.partner,cost:()=>250+S.fame*12,fn(){
   const p=partnerPerson();if(!p)return;p.bond=clamp(p.bond+rnd(5,11));p.trust=clamp(p.trust+rnd(3,8));
   p.love=clamp(p.love+rnd(4,9));p.conflict=clamp(p.conflict-rnd(5,13));p.neglect=0;REAL().weeksNeglected=0;
   S.stats.happiness=clamp(S.stats.happiness+rnd(3,8));
   log("❤️ Real time with "+p.name+". Relationship health "+relationshipScore(p)+"/100.")}},
 marry:{tab:"social",icon:"💍",name:"Propose / marry",desc:"Wedding, prenup talk, family pressure.",min:20,need:()=>!!S.partner&&!S.married,cost:()=>4000+S.fame*180,fn(){
   const p=partnerPerson();if(!p)return;const score=relationshipScore(p);
   if(score<42&&Math.random()<.65){p.conflict=clamp(p.conflict+16);log("💍 "+p.name+" said not yet. The relationship needs repair before rings.");return}
   S.married=true;p.role="Spouse";REAL().relationshipStage="married";S.stats.happiness=clamp(S.stats.happiness+12);
   log("💍 Married "+p.name+". Love, paperwork, family group chats — all official.")}},
 kid:{tab:"social",icon:"👶",name:"Have a child",desc:"Joy, costs, sleep, legacy.",min:20,need:()=>S.married,cost:()=>3500,fn(){
   S.kids++;S.stats.happiness=clamp(S.stats.happiness+10);S.stats.health=clamp(S.stats.health-3);
   const p=partnerPerson();if(p){p.bond=clamp(p.bond+6);p.conflict=clamp(p.conflict+5)}
   log("👶 Baby #"+S.kids+" arrived. Childcare, sleep and touring maths all changed.")}},
 relationshipTalk:{tab:"social",icon:"🫂",name:"Hard conversation",desc:"Repair trust/conflict before it explodes.",min:15,need:()=>!!S.partner,fn(){
   const p=partnerPerson();if(!p)return;const good=Math.random()<.45+p.communication/220;
   if(good){p.trust=clamp(p.trust+9);p.conflict=clamp(p.conflict-14);p.communication=clamp(p.communication+5);
    log("🫂 Hard conversation with "+p.name+" actually healed something. Health "+relationshipScore(p)+"/100.")}
   else{p.conflict=clamp(p.conflict+12);p.trust=clamp(p.trust-6);log("🫂 Conversation with "+p.name+" turned into an argument. Old wounds, loud room.")}}},
 couplesTherapy:{tab:"social",icon:"🛋️",name:"Couples therapy",desc:"Professional help for the relationship.",min:18,need:()=>!!S.partner,cost:()=>900,fn(){
   const p=partnerPerson();if(!p)return;p.communication=clamp(p.communication+rnd(7,14));p.conflict=clamp(p.conflict-rnd(8,16));
   p.trust=clamp(p.trust+rnd(4,9));log("🛋️ Couples therapy with "+p.name+". Tools, not magic. Health "+relationshipScore(p)+"/100.")}},
 boundaries:{tab:"social",icon:"🧱",name:"Set boundaries",desc:"Family, entourage, industry access.",min:15,fn(){
   S.people.forEach(p=>{if(/friend|contact/.test(p.role)){p.conflict=clamp(p.conflict+rnd(2,8));p.support=clamp(p.support+rnd(0,5))}});
   S.stats.happiness=clamp(S.stats.happiness+5);log("🧱 Boundaries set. Some people called it pride; your peace called it rent.")}},
 royaltyAudit:{tab:"career",icon:"🧾",name:"Royalty audit",desc:"Check statements, recoupment & missing money.",min:16,need:()=>catalogueSize()>=1,cost:()=>1500+S.fame*40,fn(){
   const r=REAL();const found=Math.random()<.42?Math.min(25000,Math.round(r.grossStreams*rnd(.02,.09)+ri(200,5000))):0;
   if(found){S.cash+=found;log("🧾 Audit found "+fmt$(found)+" in under-reported royalties. Statements matter.")}
   else log("🧾 Audit clean. Payable "+fmt$(r.payable+r.publishingPayable)+", recoupment left "+fmt$(r.recoup)+".")}}});
Object.assign(ENERGY_COSTS,{relationshipTalk:9,couplesTherapy:12,boundaries:7,royaltyAudit:11});
ACHIEVEMENTS.push(
 {id:"recouped",icon:"🧾",name:"Recouped",desc:"Clear label recoupment",test:()=>!!S.label&&REAL().recoup<=0&&REAL().paidOut>0},
 {id:"tourProfit",icon:"🚌",name:"Profitable Tour",desc:"Finish a tour in profit",test:()=>REAL().tourHistory.some(t=>t.net>0)},
 {id:"realLove",icon:"❤️",name:"Real Love",desc:"Relationship health 85+",test:()=>relationshipScore()>=85});
QUESTS.push({id:"qRealMoney",icon:"💸",name:"First royalty payout",desc:"Get paid from streams",goal:1,
 prog:()=>REAL().paidOut>0?1:0,reward:1000,rewardTxt:"$1,000"});
/* Wrap weekly loop so realism ticks after catalogue/inbox, before review shows. */
const _nextWeekReal=nextWeek;
nextWeek=function(silent){const review=_nextWeekReal(true);realismWeekly(review);
 if(!silent&&review){save();render();showWeekReview(review)}return review};
const _ageUpReal=ageUp;
ageUp=function(){_ageUpReal();if(!S||!S.alive)return;const r=REAL();
 if(S.debt>0){const interest=Math.round(S.debt*.14);S.debt+=interest;log("🏦 Debt interest added "+fmt$(interest)+" (14%/yr).")}
 if(S.salary){const tax=Math.round(S.salary*(S.salary>60000?.28:S.salary>30000?.2:.12));
  S.cash-=tax;if(S.cash<0){S.debt+=Math.abs(S.cash);S.cash=0}log("🧾 Income tax on salary: "+fmt$(tax)+".")}
 if(S.debt>600000&&S.cash<20000){const written=S.debt-120000;S.debt=120000;S.assets=[];
  S.fame=clamp(S.fame-6);log("⚖️ Debt restructuring/bankruptcy protection: "+fmt$(written)+" written down, assets sold, credit damaged. The catalogue survives; the lifestyle does not.")}
 payOutRoyalties(true)};
function economicsHTML(){const r=REAL(),mix=audienceMix(),rate=blendedStreamRate();
 const rows=STREAM_PLATFORMS.map(p=>"<li><div><b>"+p.name+"</b><small>"+Math.round(p.share*100)+"% of streams · global $"+
  (p.global*1000).toFixed(2)+"/1K · Nigeria $"+(p.nigeria*1000).toFixed(2)+"/1K</small></div></li>").join("");
 return "<section class='card'><h3>💸 Real streaming economics</h3>"+
 "<p class='fine' style='text-align:left'>No platform pays a fixed per-stream price. Pools split by market, subscription tier and share. "+
 "Your blended rate is <b>$"+(rate*1000).toFixed(2)+" per 1,000 streams</b> ($"+rate.toFixed(5)+"/stream). "+
 "Audience: home "+Math.round(mix.home*100)+"% · diaspora "+Math.round(mix.diaspora*100)+"% · global "+Math.round(mix.global*100)+
 "%. Nigerian streams pay far less because Premium costs far less; diaspora/global listeners raise the blend as fame grows.</p>"+
 "<div class='kv'><div><small>Payable</small><strong>"+fmt$(r.payable+r.publishingPayable)+"</strong></div>"+
 "<div><small>Recoupment left</small><strong>"+fmt$(r.recoup)+"</strong></div>"+
 "<div><small>Paid out</small><strong>"+fmt$(r.paidOut)+"</strong></div>"+
 "<div><small>Master share</small><strong>"+Math.round(artistMasterShare()*100)+"%</strong></div></div>"+
 "<ul class='list'>"+rows+"</ul><p class='fine' style='text-align:left'>Independent: distributor keeps 15% of master, you keep publishing writer share. "+
 "Label: artist royalty is only "+(S.label?S.label.royalty:15)+"–50% depending on deal, and advances/recording/marketing recoup before master royalties pay. "+
 "Producer points, feature splits, manager/agent/business-manager commissions and tax come out too. Touring/merch/sync/brand money is where most working artists actually eat.</p>"+
 actionCards(["royaltyAudit","gig","tour","worldTour","festival","merch","brandDeal","syncDeal"])+"</section>"}
function relationshipsHTML(){REAL();const p=partnerPerson();
 const rows=S.people.map((x,i)=>"<li><div><b>"+esc(x.name)+"</b><small>"+esc(x.role)+" · bond "+Math.round(x.bond)+
  " · trust "+Math.round(x.trust||0)+" · conflict "+Math.round(x.conflict||0)+" · support "+Math.round(x.support||0)+
  " · "+esc(x.mood||"steady")+"</small></div><span><button class='ghost' onclick='interactPerson("+i+",\"hang\")'>Time ⚡6</button> "+
  "<button class='ghost' onclick='interactPerson("+i+",\"gift\")'>Gift $250</button></span></li>").join("");
 return "<section class='card'><h3>❤️ Relationships & drama</h3>"+
 (p?"<p class='fine' style='text-align:left'><b>"+esc(p.name)+"</b> ("+esc(p.role)+") · health <b>"+relationshipScore(p)+
  "/100</b> · love "+Math.round(p.love)+" · trust "+Math.round(p.trust)+" · conflict "+Math.round(p.conflict)+
  " · jealousy "+Math.round(p.jealousy)+" · communication "+Math.round(p.communication)+
  ". Touring, fame, neglect and rumours move these every week.</p>":
  "<p class='fine' style='text-align:left'>Single. Dating gets easier with fame and harder to trust.</p>")+
 actionCards(["date","partnerTime","relationshipTalk","couplesTherapy","marry","kid","family","boundaries"])+
 "<ul class='list'>"+rows+"</ul></section>"}
function tourHTML(){const r=REAL(),t=r.tour;
 return "<section class='card'><h3>🚌 Touring reality</h3>"+
 (t?"<p class='fine' style='text-align:left'><b>On tour:</b> "+esc(t.city)+" · leg "+(t.leg+1)+"/"+t.legs+
  " · sold "+fmtN(t.sold)+"/"+fmtN(t.capacity)+" · gross "+fmt$(t.gross)+" · costs "+fmt$(t.costs)+
  " · merch net "+fmt$(t.merch)+" · running net <b>"+fmt$(t.net)+"</b> · crew morale "+Math.round(t.morale)+
  "/100 · vocal fatigue "+Math.round(r.vocalFatigue)+"/100</p>":
  "<p class='fine' style='text-align:left'>No active tour. Gross is not profit: venue/promoter, production, travel, crew, insurance, agent 10%, manager 15% and tax all eat first. Merch per head often saves the night.</p>")+
 actionCards(["gig","tour","worldTour","festival","setlist"])+
 (r.tourHistory.length?"<ul class='list'>"+r.tourHistory.slice(0,5).map(x=>"<li><div><b>"+x.legs+"-leg tour · "+x.finishedYear+
  "</b><small>"+fmtN(x.sold)+" tickets · gross "+fmt$(x.gross)+" · costs "+fmt$(x.costs)+"</small></div><span class='badge'>net "+fmt$(x.net)+"</span></li>").join("")+"</ul>":"")+"</section>"}
Object.assign(window,{REAL,STREAM_PLATFORMS,blendedStreamRate,audienceMix,artistMasterShare,writerShare,
 streamingEconomics,catalogueRoyaltyYear,livingCostsYear,teamCommission,payOutRoyalties,partnerPerson,
 relationshipScore,breakup,dramaEvent,chooseDrama,liveShow,startTour,tourWeekly,realismWeekly,
 economicsHTML,relationshipsHTML,tourHTML});
