"use strict";
/* Alien Season MLS UI part 2 (studio/world/social/settings/render/creation).
   Loaded after js/mls.js; shares its global scope. */
function studioHTML(){
  const m=MLS();
  const disco=[...S.albums,...S.songs].sort((a,b)=>b.year-a.year||b.streams-a.streams);
  const vault=X().mixtapes||0;
  return "<div class='mega-head'><div><small>Manage your discography</small><h2>STUDIO</h2></div>"+
    "<button class='plus-btn' onclick='studioMenu()' aria-label='Create music'>+</button></div>"+
  "<div class='studio-stats'><div><small>Lifetime Streams</small><b>"+fmtN(totalStreams())+"</b></div>"+
    "<div class='green'><small>Gross Earnings</small><b>"+fmt$(catalogueEarned())+"</b></div></div>"+
  "<p class='fine' style='text-align:left'>"+S.songs.length+" Tracks Released • "+S.albums.length+" Albums Released • "+vault+" in Vault"+
    (m.pendingFeature?" • 🤝 Feature pending: <b>"+esc(m.pendingFeature.name)+"</b>":"")+"</p>"+
  (disco.length?"<section class='card'><h3>💿 Released</h3><ul class='list'>"+disco.map(r=>
      "<li><div><b>"+esc(r.title)+"</b>"+(r.collab?" <small style='display:inline'>ft. "+esc(r.collab)+"</small>":"")+
      " <span class='badge'>"+r.type+"</span>"+(r.streams>=10e6?" <span class='badge plat'>💎 Diamond</span>":r.streams>=2e6?" <span class='badge plat'>🏆 Platinum</span>":r.streams>=5e5?" <span class='badge'>🥇 Gold</span>":"")+
      "<small>"+r.year+" · quality "+r.quality+" · "+fmtN(r.streams)+" streams · earned "+fmt$(r.earned)+"</small></div>"+
      (r.chart?"<span class='badge'>#"+r.chart+"</span>":"")+"</li>").join("")+"</ul></section>"
    :"<div class='empty-dashed'>No released music yet.<br>Create a track to get started.</div>")+
  "<section class='card'><h3>🎙️ Create & train</h3><div class='actions'>"+
    "<button class='action' onclick=\"releaseSetup('single')\"><b>🎵 Write a song</b><span>Single: title, promo, collab.</span><em>"+singlePriceLabel()+"</em></button>"+
    "<button class='action' onclick=\"releaseSetup('album')\"><b>💿 Create a project</b><span>Album: bigger streams, legacy.</span><em>"+fmt$(2500+S.studioLevel*800)+" · ⚡35 · 1/year</em></button>"+
    "<button class='action' onclick=\"rosterMenu('All')\"><b>🤝 Features</b><span>Fictional roster, Bedroom → Iconic.</span><em>"+MLS().featuresDone+" done</em></button>"+
    "<button class='action' onclick='promo()'><b>📣 Promo campaign</b><span>Playlists, radio, ads.</span><em>"+fmt$(500+S.fame*120)+" · ⚡12</em></button>"+
    "<button class='action' onclick='labelOffers()'><b>📄 Label offers</b><span>Advances vs royalty cuts.</span><em>"+(S.label?esc(S.label.name):"Independent · 85%")+"</em></button>"+
    (S.label?"<button class='action' onclick='leaveLabel()'><b>🚪 Leave label</b><span>Buy out or wait it out.</span><em>Free</em></button>":"")+
    "</div><h4>Skills & craft</h4>"+actionsFor("music")+"</section>";
}
function studioMenu(){
  showModal("<h2>➕ Create</h2><div class='sheet-menu'>"+
  [["🎵","Write a Song","First single free · then $600 · 1 per 4 weeks","closeModal();releaseSetup('single')"],
   ["💿","Create a Project","Album, mixtape or deluxe wave","closeModal();releaseSetup('album')"],
   ["🤝","Request a Feature","264 artists · 32 genres · Bedroom → Iconic","rosterMenu('All')"],
   ["🎤","Skills","Voice, writing, production, stage","closeModal();tab='studio';render()"],
   ["🤖","Auto Music","Mixtapes & catalogue plays","closeModal();doAction('mixtape')"],
   ["📼","Unreleased / Vault","Mixtapes, demos and deluxe waves","vaultMenu()"],
   ["💿","Released","Your discography","closeModal();tab='studio';render()"]]
   .map(x=>"<button onclick=\""+x[3]+"\"><span class='s-icon'>"+x[0]+"</span><span><b>"+x[1]+"</b><small>"+x[2]+"</small></span></button>").join("")+
  "</div><button class='choice' onclick='closeModal()'><b>Close</b></button>");
}
function vaultMenu(){
  const x=X();
  showModal("<h2>📼 Vault</h2><p>"+x.mixtapes+" mixtape(s) · "+x.ghost+" ghostwritten · "+x.prodCredits+" production credits · "+x.samples+" samples cleared.</p>"+
  "<div class='sheet-menu'>"+
  [["📼","Drop a mixtape","Free project: street buzz","closeModal();doAction('mixtape')"],
   ["💎","Deluxe / remix","Second wave for your biggest record","closeModal();doAction('deluxe')"],
   ["👻","Ghostwrite","Secret money, secret credit","closeModal();doAction('ghostwrite')"],
   ["🎚️","Produce for others","Credits + cash","closeModal();doAction('prodCredit')"]]
   .map(v=>"<button onclick=\""+v[3]+"\"><span class='s-icon'>"+v[0]+"</span><span><b>"+v[1]+"</b><small>"+v[2]+"</small></span></button>").join("")+
  "</div><button class='choice' onclick='closeModal()'><b>Close</b></button>");
}
const WORLD_CARDS=[
 ["🚌","Touring","Plan your next tour","touring"],
 ["📄","Label",()=>S.label?S.label.name+" · "+S.labelYearsLeft+"y left":"Independent artist","label"],
 ["🏆","Awards",()=>S.awards+" trophies & honours","awards"],
 ["📊","Charts",()=>"Official rankings · Week "+MLS().week,"charts"],
 ["💼","Jobs",()=>S.job?S.job+" · "+fmt$(S.salary)+"/yr":"Find career work","jobs"],
 ["🤝","Artist Roster","264 fictional stars · 32 genres","roster"],
];
const WORLD_ROWS=[
 ["🎡","Festivals","Headline the big stages","festivals"],
 ["🧑‍💼","Management","Team, PR, security, entourage","management"],
 ["📈","Career Evolution","Eras, tiers, retirement, comeback","evolution"],
 ["🥇","Certifications",()=>S.certifications+" gold / platinum / diamond","certs"],
 ["🎙️","Interviews","Podcasts, TV, press","interviews"],
 ["💎","Luxury","Homes, cars, jewelry, mansion","luxury"],
 ["🎬","Cinema","Movies, voice roles, biopic","cinema"],
 ["📅","Social Calendar","Parties, galas, fan rituals","socialcal"],
 ["📊","Investments","Markets, crypto, businesses","invest"],
 ["🎪","Concerts","Gigs and live shows","concerts"],
 ["📻","Radio","Promo, sync and airplay","radio"],
 ["💿","Catalog","Discography and vault","catalog"],
 ["📈","Analytics","Streams, fans, history","analytics"],
 ["🏅","Records","Legacy, quests, achievements","records"],
];
function worldHTML(){
  const country=S.town.split(", ").pop();
  return "<div class='mega-head'><div><small>Your industry</small><h2>WORLD</h2></div>"+
    "<span class='hud-pill'>🌍 "+esc(country)+"</span></div>"+
  "<div class='world-grid'>"+WORLD_CARDS.map(c=>
    "<button class='world-card' onclick=\"worldPanel('"+c[3]+"')\"><span class='w-icon'>"+c[0]+"</span><b>"+c[1]+"</b><small>"+esc(typeof c[2]==="function"?c[2]():c[2])+"</small></button>").join("")+"</div>"+
  "<div class='world-rows'>"+WORLD_ROWS.map(c=>
    "<button class='world-row' onclick=\"worldPanel('"+c[3]+"')\"><span class='w-icon'>"+c[0]+"</span>"+c[1]+
    "<small>"+esc(typeof c[2]==="function"?c[2]():c[2])+"</small><span>›</span></button>").join("")+"</div>";
}
function panelHTML(title,sub,body){
  return "<button class='ghost' onclick=\"tab='world';render()\">← World</button>"+
    "<div class='mega-head'><div><small>"+esc(sub)+"</small><h2 style='font-size:38px'>"+esc(title)+"</h2></div></div>"+body;
}
function worldPanel(key){
  window._worldPanel=key;tab="world";render();
}
function worldPanelHTML(key){
  const x=X();
  switch(key){
    case "touring":return panelHTML("Touring","Live money",
      "<section class='card'><div class='kv'><div><small>Tours</small><strong>"+S.tours+"</strong></div><div><small>Shows</small><strong>"+S.shows+"</strong></div><div><small>Stamps</small><strong>"+x.tourStamps.length+"/16</strong></div><div><small>Fame</small><strong>"+Math.round(S.fame)+"</strong></div></div>"+
      tourHTML()+"</section>");
    case "label":return panelHTML("Label","Deals & freedom",
      "<section class='card'><p class='fine' style='text-align:left'>"+(S.label?"Signed to <b>"+esc(S.label.name)+"</b> · you get "+S.label.royalty+"% artist royalty · recoupment left "+fmt$(window.REAL?REAL().recoup:0)+" · "+S.labelYearsLeft+" year(s) left.":"Independent: distributor keeps 15% of master; you keep publishing writer share. No advance, full freedom.")+"</p>"+
      "<div class='actions'><button class='action' onclick='labelOffers()'><b>📄 Label offers</b><span>Advances vs royalty cuts.</span><em>Free to view</em></button>"+
      (S.label?"<button class='action' onclick='leaveLabel()'><b>🚪 Leave label</b><span>Buy out or wait.</span><em>Free</em></button>":"")+
      "</div>"+actionCards(["labelHQ","labelBidding","labelEmpire"])+"</section>");
    case "awards":return panelHTML("Awards","Trophies & honours",
      "<section class='card'><div class='kv'><div><small>Awards</small><strong>"+S.awards+"</strong></div><div><small>Certifications</small><strong>"+S.certifications+"</strong></div><div><small>Best chart</small><strong>"+(bestChartPeak()?"#"+bestChartPeak():"—")+"</strong></div><div><small>Legacy</small><strong>"+legacyScore()+"</strong></div></div>"+
      actionCards(["awardCeremony"])+achievementsHTML()+"</section>");
    case "charts":return panelHTML("Charts","Official rankings · Week "+MLS().week,chartsHTML());
    case "roster":return panelHTML("Artist Roster","264 fictional stars · 32 genres · Bedroom → Iconic",
      "<section class='card'><p class='fine' style='text-align:left'>All "+rosterSorted().length+" roster artists are invented, across "+rosterGenres().length+" genres. Their fame, fans and tiers evolve weekly; newcomers enter at Bedroom, legends retire.</p>"+
      "<button class='primary big' onclick=\"rosterMenu('All')\">🤝 Open roster & features</button></section>"+chartsHTML());
    case "jobs":return panelHTML("Jobs","Career work",
      "<section class='card'><div class='kv'><div><small>Job</small><strong>"+esc(S.job||"None")+"</strong></div><div><small>Salary</small><strong>"+fmt$(S.salary)+"/yr</strong></div><div><small>Education</small><strong>"+esc(S.education)+"</strong></div><div><small>Smarts</small><strong>"+Math.round(S.stats.smarts)+"</strong></div></div>"+
      actionCards(["jobHunt","workHard","university","quitJob"])+"</section>");
    case "festivals":return panelHTML("Festivals","Big stages",
      "<section class='card'>"+actionCards(["festivalCircuit","festival","gig","tour","worldTour"])+"</section>");
    case "management":return panelHTML("Management","Team & empire",
      "<section class='card'><p class='fine' style='text-align:left'>Team cost "+fmt$(teamCost())+"/yr · "+x.businesses.length+" businesses · "+x.employees+" employees · "+x.labelArtists+" label artists.</p>"+
      actionCards(["hireManager","hirePR","hireSecurity","hireEntourage","business","employees","labelEmpire"])+"</section>");
    case "evolution":return panelHTML("Career Evolution","Eras & tiers",
      "<section class='card'><p class='fine' style='text-align:left'>Tier <b>"+tierFor(S.fame,S.fans)+"</b> · Era <b>"+x.era+"</b> · Fanbase <b>"+fanTier()+"</b>"+(x.retired?" · 🌅 Retired":"")+"</p>"+
      actionCards(["eraShift","retire","comeback","genrePivot","relocate"])+"</section>");
    case "certs":return panelHTML("Certifications","Gold · Platinum · Diamond",
      "<section class='card'><p class='fine' style='text-align:left'>Gold 500K · Platinum 2M · Diamond 10M streams per record. You hold <b>"+S.certifications+"</b>.</p>"+
      "<ul class='list'>"+[...S.songs,...S.albums].filter(r=>r.streams>=5e5).map(r=>"<li><div><b>"+esc(r.title)+"</b><small>"+fmtN(r.streams)+" streams</small></div><span class='badge'>"+(r.streams>=10e6?"💎 Diamond":r.streams>=2e6?"🏆 Platinum":"🥇 Gold")+"</span></li>").join("")+"</ul></section>");
    case "interviews":return panelHTML("Interviews","Press & media",
      "<section class='card'>"+actionCards(["podcast","tvShow","viralStunt","politics"])+
      "<p class='fine' style='text-align:left'>Interview invites also arrive in your 📬 inbox.</p></section>");
    case "luxury":return panelHTML("Luxury","Flex assets",
      "<section class='card'>"+(S.assets.length?"<ul class='list'>"+S.assets.map(a=>"<li><b>"+esc(a.name)+"</b><span>"+fmt$(a.value)+"</span></li>").join("")+"</ul>":"<p class='fine'>No luxury assets yet.</p>")+
      actionCards(["house","car","jewelry","mansion","vacation"])+"</section>");
    case "cinema":return panelHTML("Cinema","Screen crossover",
      "<section class='card'><div class='kv'><div><small>Movies</small><strong>"+x.movies+"</strong></div><div><small>Voice roles</small><strong>"+x.voiceRoles+"</strong></div><div><small>TV</small><strong>"+x.tv+"</strong></div><div><small>Biopic</small><strong>"+(x.biopic?"Done":"—")+"</strong></div></div>"+
      actionCards(["movieRole","voiceAct","biopic","syncDeal"])+"</section>");
    case "socialcal":return panelHTML("Social Calendar","People & parties",
      "<section class='card'>"+relationshipsHTML()+actionCards(["mansionParty","charityGala","fanCult","fanWar","religion","election"])+familyTreeHTML()+"</section>");
    case "invest":return panelHTML("Investments","Ownership",
      "<section class='card'><div class='kv'><div><small>Cash</small><strong>"+fmt$(S.cash)+"</strong></div><div><small>Investments</small><strong>"+fmt$(S.investments)+"</strong></div><div><small>Crypto</small><strong>"+fmt$(x.crypto*x.cryptoPrice)+"</strong></div><div><small>Net worth</small><strong>"+fmt$(netWorth())+"</strong></div></div>"+
      actionCards(["invest","crypto","nftDrop","business","studio"])+"</section>");
    case "concerts":return panelHTML("Concerts","Live shows",
      "<section class='card'>"+actionCards(["gig","tour","festival","setlist"])+"</section>");
    case "radio":return panelHTML("Radio","Airplay & promo",
      "<section class='card'><p class='fine' style='text-align:left'>Trending genre: <b>"+S.trend+"</b>"+(S.trend===S.genre?" — that's you 🔥":"")+"</p>"+
      "<div class='actions'><button class='action' onclick='promo()'><b>📣 Promo campaign</b><span>Playlists, radio, ads.</span><em>"+fmt$(500+S.fame*120)+" · ⚡12</em></button></div>"+
      actionCards(["syncDeal","brandDeal","fanClub"])+"</section>");
    case "catalog":return panelHTML("Catalog","Discography & vault",
      "<section class='card'><div class='kv'><div><small>Singles</small><strong>"+S.songs.length+"</strong></div><div><small>Albums</small><strong>"+S.albums.length+"</strong></div><div><small>Streams</small><strong>"+fmtN(totalStreams())+"</strong></div><div><small>Earned</small><strong>"+fmt$(catalogueEarned())+"</strong></div></div>"+
      actionCards(["mixtape","deluxe","ghostwrite","prodCredit","sampleClear","streamFarm"])+chartHistoryHTML()+"</section>");
    case "analytics":return panelHTML("Analytics","Numbers that matter",
      "<section class='card'><div class='kv'><div><small>Monthly listeners</small><strong>"+fmtN(S.monthlyListeners)+"</strong></div><div><small>Followers</small><strong>"+fmtN(S.followers)+"</strong></div><div><small>Buzz</small><strong>"+MLS().buzz+"/100</strong></div><div><small>Fan score</small><strong>"+fanScore()+"</strong></div></div>"+
      (S.history.length>2?"<canvas class='chart' id='histChart' width='800' height='300'></canvas><p class='fine'>Fans (gold) & net worth (violet)</p>":"<p class='fine'>History chart appears after a few years.</p>")+
      economicsHTML()+commentsHTML()+"</section>");
    case "records":return panelHTML("Records","Legacy & honours",
      "<section class='card'><h3>🎯 Quests · "+Object.keys(S.questsDone).length+"/"+QUESTS.length+"</h3>"+questsHTML()+
      "<h4>🏅 Achievements · "+Object.keys(S.achievements).length+"/"+ACHIEVEMENTS.length+"</h4>"+achievementsHTML()+"</section>"+leaderboardHTML());
    default:return worldHTML();
  }
}
function chartsHTML(){
  const list=rosterSorted().slice(0,15);
  const rank=playerRank();
  const rows=list.map((a,i)=>{const t=tierFor(a.fame,a.fans);
    return "<button class='rank-row' style='width:100%;text-align:left;color:#fff' onclick=\"artistCard('"+a.id+"')\">"+
    "<span class='rank-num'>"+(i+1)+"</span><span class='artist-face' style='--ring:"+a.color+";width:46px;height:46px;flex-basis:46px;font-size:22px'>"+a.face+"</span>"+
    "<span><b>"+esc(a.name)+"</b><small style='display:block;color:var(--muted)'>"+esc(a.archetype)+" · "+t+"</small></span>"+
    "<span style='margin-left:auto;text-align:right'><b>"+fmtN(a.fans)+"</b><small style='display:block;color:var(--muted)'>fame "+Math.round(a.fame)+"</small></span></button>"}).join("");
  return "<section class='card'><h3>📊 Artist rankings</h3>"+
    "<div class='rank-row you'><span class='rank-num'>#"+rank.rank+"</span><span class='artist-face' style='--ring:#f5c542;width:46px;height:46px;flex-basis:46px;font-size:22px'>"+(S.avatar||"🎙️")+"</span>"+
    "<span><b>"+esc(S.stage)+" (you)</b><small style='display:block;color:var(--muted)'>"+tierFor(S.fame,S.fans)+" · "+esc(S.genre)+"</small></span>"+
    "<span style='margin-left:auto;text-align:right'><b>"+fmtN(S.fans)+"</b><small style='display:block;color:var(--muted)'>fame "+Math.round(S.fame)+"</small></span></div>"+
    rows+"<p class='fine'>Fictional roster — rankings move every week.</p></section>";
}
function socialHTML(){
  return "<div class='mega-head'><div><small>Global reach "+fmtN(S.monthlyListeners)+"</small><h2>APPS</h2></div><span style='font-size:40px'>🌐</span></div>"+
  "<div class='app-list'>"+APPS.map(a=>
    "<button class='app-card' onclick=\"openApp('"+a.id+"')\"><span class='app-tile' style='background:"+a.color+"'>"+a.icon+"</span>"+
    "<span><b>"+a.name+"</b><small>"+a.sub+"</small></span>"+
    "<span class='app-metric'><b>"+esc(a.metric())+"</b><small>›</small></span></button>").join("")+"</div>"+
  "<section class='card'><h3>👥 People & social moves</h3>"+
    "<ul class='list'>"+S.people.map((p,i)=>"<li><div><b>"+esc(p.name)+"</b><small>"+esc(p.role)+" · bond "+Math.round(p.bond)+"</small></div>"+
      "<div class='person-actions'><button class='ghost' onclick='interactPerson("+i+",\"hang\")'>☕ Hang out</button>"+
      "<button class='ghost' onclick='interactPerson("+i+",\"gift\")'>🎁 $250</button></div></li>").join("")+"</ul>"+
    "<p class='fine' style='text-align:left'>Partner: "+esc(S.partner||"—")+(S.married?" (married)":"")+" · Kids: "+S.kids+
    (MLS().fanbase?" · Fanbase: <b>"+esc(MLS().fanbase)+"</b>":"")+"</p>"+actionsFor("social")+"</section>"+commentsHTML();
}
function openApp(id){
  const a=APPS.find(v=>v.id===id);if(!a)return;
  const top=[...S.songs,...S.albums].sort((x,y)=>y.streams-x.streams)[0];
  let extra="";
  if(id==="chirpline"||id==="snapframe"||id==="cliptok"||id==="viewtube")
    extra="<button class='primary big' onclick=\"closeModal();doAction('social')\">Post content · ⚡8</button>";
  else if(id==="wavely"||id==="tuneloop"||id==="indiewave"||id==="hiwave"||id==="orbitmusic")
    extra="<button class='primary big' onclick=\"closeModal();tab='studio';render()\">Open Studio</button>";
  else if(id==="chartorbit")extra="<button class='primary big' onclick=\"closeModal();worldPanel('charts')\">View charts</button>";
  else if(id==="starfile")extra="<button class='primary big' onclick=\"rosterMenu('All')\">Browse artist roster</button>";
  else if(id==="fortuneledger")extra="<button class='primary big' onclick=\"closeModal();worldPanel('invest')\">Open investments</button>";
  showModal("<div style='text-align:center'><span class='app-tile' style='background:"+a.color+";width:84px;height:84px;font-size:42px;display:inline-grid'>"+a.icon+"</span>"+
    "<h2 style='margin:12px 0 4px'>"+a.name+"</h2><p class='fine'>"+a.sub+"</p>"+
    "<p style='font-size:26px;font-weight:950;margin:14px 0'>"+esc(a.metric())+"</p>"+
    (top?"<p class='fine'>Top record: <b>"+esc(top.title)+"</b> · "+fmtN(top.streams)+" streams"+(top.chart?" · #"+top.chart:"")+"</p>"
        :"<p class='fine'>Release music and this page comes alive.</p>")+"</div>"+extra+
    "<button class='choice' onclick='closeModal()'><b>Close</b></button>");
}
function settingsHTML4(){
  const m=MLS();
  const avatarInner=m.photo?"<img src='"+m.photo+"' alt='' style='width:100%;height:100%;object-fit:cover;border-radius:inherit'>":(S.avatar||"🎙️");
  return "<div class='mega-head'><div><small>Your career</small><h2>Settings</h2></div></div>"+
  "<button class='settings-profile' onclick=\"worldPanel('records');tab='world';render()\">"+
    "<span class='avatar'>"+avatarInner+"</span><span><b style='font-size:19px'>"+esc(S.stage)+"</b>"+
    "<small style='display:block;color:var(--muted)'>View your career · "+tierFor(S.fame,S.fans)+" · Age "+S.age+"</small></span><span style='margin-left:auto'>›</span></button>"+
  "<div class='set-group'>"+
    "<button class='set-row' onclick=\"tab='settings';window._settingsPanel='membership';render()\"><span class='s-icon'>👑</span><span>Memberships<small>"+(S.premium?"Premium active":"Free tier · Premium coming soon")+"</small></span><span class='chev'>›</span></button>"+
    "<button class='set-row' onclick='mainMenu()'><span class='s-icon'>🏠</span><span>Main Menu<small>Slots, new life, continue</small></span><span class='chev'>›</span></button>"+
    "<button class='set-row' onclick='togglePauseNotifs()'><span class='s-icon'>🔔</span><span>Pause notifications<small>Inbox toasts</small></span><span class='switch "+(m.pauseNotifs?"on":"")+"'></span></button>"+
    "<button class='set-row' onclick=\"window._settingsPanel='general';render()\"><span class='s-icon'>⚙️</span><span>General settings<small>Sound, haptics, pace</small></span><span class='chev'>›</span></button>"+
    "<button class='set-row' onclick=\"window._settingsPanel='appearance';render()\"><span class='s-icon'>🎨</span><span>Appearance<small>Theme, text size, avatar</small></span><span class='chev'>›</span></button>"+
    "<button class='set-row' onclick='toggleLang()'><span class='s-icon'>🌍</span><span>Language<small>"+(prefs.lang==="pcm"?"Pidgin":"English")+"</small></span><span class='chev'>›</span></button>"+
    "<button class='set-row' onclick=\"window._settingsPanel='performance';render()\"><span class='s-icon'>⚡</span><span>Performance<small>Density, motion, contrast</small></span><span class='chev'>›</span></button>"+
    "<button class='set-row' onclick=\"window._settingsPanel='save';render()\"><span class='s-icon'>💾</span><span>Save & backup<small>Slots, export, import</small></span><span class='chev'>›</span></button>"+
    "<button class='set-row' onclick='helpMenu()'><span class='s-icon'>🆘</span><span>Help & support<small>How to play</small></span><span class='chev'>›</span></button>"+
    "<button class='set-row' onclick=\"window._settingsPanel='past';render()\"><span class='s-icon'>🏅</span><span>Past careers<small>Local leaderboard</small></span><span class='chev'>›</span></button>"+
  "</div>"+
  "<section class='card'><h3>👑 Legacy</h3><div class='kv'>"+
    "<div><small>Legacy score</small><strong>"+legacyScore()+"</strong></div>"+
    "<div><small>Awards</small><strong>"+S.awards+"</strong></div>"+
    "<div><small>Certifications</small><strong>"+S.certifications+"</strong></div>"+
    "<div><small>Destiny</small><strong>"+esc((DESTINIES.find(d=>d.id===m.destiny)||{}).name||"Natural")+"</strong></div></div>"+
    timelineHTML()+"</section>";
}
function settingsPanelHTML(key){
  const back="<button class='ghost' onclick=\"window._settingsPanel=null;render()\">← Settings</button>";
  if(key==="membership"){
    const cfg=window.ALIEN_SEASON_CONFIG||{checkout:{}};
    const item=(k,t,d,p)=>"<div class='shop-item'><b>"+t+"</b><p class='fine' style='text-align:left'>"+d+"</p><div class='price'>"+p+"</div>"+
      "<button class='primary' style='width:100%;margin-top:8px' onclick=\"buyItem('"+k+"')\">"+(cfg.checkout[k]?"Buy":"Join waitlist")+"</button></div>";
    return back+"<section class='card'><h3>👑 Memberships</h3><p class='fine' style='text-align:left'>Current: <b>"+(S.premium?"Premium":"Free tier")+"</b>. Checkout activates only when real payment links are configured — no fake purchases.</p>"+
      "<div class='shop-grid'>"+item("premiumPass","Premium Pass","125⚡ max energy (100 free). One-time.","$4.99")+
      item("removeAds","Remove Ads","No ads run today; removes them if ads launch.","$2.99")+
      item("supporterPack","Supporter Pack","Fund development. Cosmetics/credits planned, not in game yet.","$9.99")+
      item("seasonPass","Season Pass","Premium track: +50% cash bonus on seasonal challenge claims.","$3.99")+"</div>"+
      "<div class='actions' style='margin-top:12px'>"+
      "<button class='action' onclick='storeMenu()'><b>🛍️ Full store</b><span>Entitlements & waitlist.</span><em>v6</em></button>"+
      "<button class='action' onclick='restorePurchases()'><b>↩️ Restore purchases</b><span>Activate what you bought.</span><em>Honest</em></button>"+
      "<button class='action' onclick='rewardedBoost()'><b>📺 Rewarded boost</b><span>+50⚡ when ads are live.</span><em>Coming soon</em></button></div></section>";
  }
  if(key==="general")return back+"<section class='card'><h3>⚙️ General</h3><div class='actions'>"+
    "<button class='action' onclick='toggleSound4()'><b>"+(soundOn?"🔊 Sound on":"🔇 Sound off")+"</b><span>Jingles & feedback.</span><em>Tap to toggle</em></button>"+
    "<button class='action' onclick='boost()'><b>⚡ +50 energy boost</b><span>"+(S.boostUsedYear===S.year?"Used this year":"Once per year")+"</span><em>Free / rewarded</em></button>"+
    "<button class='action' onclick='scenarioMenu()'><b>🎬 Custom scenario</b><span>Next life modifiers.</span><em>"+SCENARIOS[prefs.scenario||"none"].name+"</em></button>"+
    "<button class='action' onclick='dailyMenu()'><b>📅 Daily challenge</b><span>Seeded life for today.</span><em>"+dailyChallengeInfo().seed+"</em></button>"+
    "<button class='action' onclick='beatLabMenu()'><b>🎧 Beat Lab</b><span>Genre beats, volume, mute.</span><em>v6</em></button>"+
    "<button class='action' onclick='modMenu()'><b>🧩 Mod packs</b><span>Safe v2 mods + samples.</span><em>v6</em></button></div></section>"+systemsSettingsHTML();
  if(key==="appearance")return back+settingsHTML();
  if(key==="performance")return back+systemsSettingsHTML();
  if(key==="save")return back+"<section class='card'><h3>💾 Save & backup</h3>"+
    "<div class='slot-row'>"+[1,2,3].map(n=>{const sv=loadSave(n);
      return "<button onclick='switchSlot("+n+")' class='"+(n===activeSlot()?"sel":"")+"'><b>Slot "+n+(n===activeSlot()?" · current":"")+"</b><small>"+(sv?esc(sv.stage)+" · Age "+sv.age:"Empty")+"</small></button>"}).join("")+"</div>"+
    "<div class='actions' style='margin-top:12px'>"+
    "<button class='action' onclick='exportSave()'><b>💾 Export save</b><span>Download your life.</span><em>Offline backup</em></button>"+
    "<button class='action' onclick='importSave()'><b>📂 Import save</b><span>Restore a file.</span><em>Offline</em></button>"+
    "<button class='action' onclick='shareSave()'><b>📤 Share legacy</b><span>Share sheet / copy stats.</span><em>Offline</em></button>"+
    "<button class='action' onclick='newGame()'><b>🔄 New life</b><span>Erase & restart.</span><em>Careful</em></button></div></section>";
  if(key==="past")return back+leaderboardHTML()+
    "<section class='card'><h3>🗓️ Life history</h3>"+(S.history.length?"<ul class='list'>"+[...S.history].reverse().slice(0,12).map(h=>"<li><div><b>Age "+h.age+"</b><small>"+fmtN(h.fans)+" fans · fame "+h.fame+"</small></div><span>"+fmt$(h.worth)+"</span></li>").join("")+"</ul>":"<p class='fine'>History builds as years pass.</p>")+"</section>";
  return settingsHTML4();
}
function togglePauseNotifs(){const m=MLS();m.pauseNotifs=!m.pauseNotifs;save();render();
  toast(m.pauseNotifs?"🔕 Notifications paused":"🔔 Notifications on")}
function toggleSound4(){soundOn=!soundOn;prefs.sound=soundOn;localStorage.setItem(PREF_KEY,JSON.stringify(prefs));
  const b=$("#soundBtn");if(b)b.textContent=soundOn?"♪":"∅";render()}
function mainMenu(){
  showModal("<h2>🏠 Main Menu</h2><p>Progress saves automatically on this device, fully offline.</p>"+
  "<button class='choice' onclick='closeModal()'><b>Resume career</b><small>"+esc(S.stage)+" · "+dateLabel()+"</small></button>"+
  "<button class='choice' onclick=\"closeModal();tab='settings';window._settingsPanel='save';render()\"><b>Save slots</b><small>Switch, export, import</small></button>"+
  "<button class='choice' onclick='closeModal();newGame()'><b>New life</b><small>Erase current slot</small></button>");
}
function helpMenu(){
  showModal("<h2>🆘 How to play</h2>"+
  "<p><b>Weekly loop:</b> spend your <b>100⚡</b> — every action costs a different amount (family time 6⚡, a single 18⚡, a world tour 38⚡) — then <b>Finish Next Week</b> to refill to full. Streams, fans, buzz, news and inbox mail update weekly; Week in Review shows the numbers. Week 52 rolls into a new year of life.</p>"+
  "<p><b>Home</b> tier & reach · <b>Studio</b> releases & features · <b>World</b> touring, label, charts, jobs · <b>Social</b> apps & people · <b>Settings</b> saves & legacy.</p>"+
  "<p><b>Roster:</b> fictional artists from Bedroom to Iconic. Request features, accept inbox feature offers, climb the rankings.</p>"+
  "<p>Keyboard: 1–5 tabs · Space next week. Fully offline, no account.</p>"+
  "<button class='primary big' onclick='closeModal()'>Got it</button>");
}

/* ---------- Engine wrappers: energy, cooldowns, destiny, render ---------- */
const COOLDOWNS={gig:3,tour:20,worldTour:26,festival:20,merch:6,brandDeal:6,syncDeal:6,podcast:4,tvShow:8,
  movieRole:20,voiceAct:8,viralStunt:6,fanWar:8,streamFarm:8,nftDrop:8,mixtape:6,deluxe:10,ghostwrite:4,
  prodCredit:4,dissTrack:6,lyricBattle:3,studioRhythm:2,featureRoster:2,jobHunt:8,workHard:8,invest:4,crypto:2,royaltyAudit:12};
const _mlsDoAction=doAction;
doAction=function(key){
  if(!S||!ACTIONS[key])return _mlsDoAction(key);
  const m=MLS(),cd=COOLDOWNS[key]||0;
  if(cd&&m.cooldowns[key]&&m.weekIndex<m.cooldowns[key]){
    toast("⏳ "+ACTIONS[key].name+" cools down in "+(m.cooldowns[key]-m.weekIndex)+" week(s)");return;
  }
  syncEnergy();
  const ec=energyCost(key);
  if(S.energy<ec){toast("⚡ "+ACTIONS[key].name+" needs "+ec+" energy — you have "+S.energy+". Finish Next Week to refill to "+maxEnergy()+".");return}
  const before=S.energy,journalBefore=S.journal.length;
  const snap={stats:{...S.stats},skills:{...S.skills},fame:S.fame,fans:S.fans,followers:S.followers};
  const reps=m.reps[key]||0;
  _mlsDoAction(key);
  const spent=before-S.energy;MLS().energy=S.energy;
  const executed=spent>0||S.journal.length>journalBefore;
  if(executed){
    if(cd)m.cooldowns[key]=m.weekIndex+cd;
    m.reps[key]=reps+1;
    if(reps>=1){ /* diminishing returns on repeat grinding within a year */
      const f=[1,.65,.45,.3,.2,.15][Math.min(reps,5)];
      ["stats","skills"].forEach(g=>{for(const k in snap[g]){
        const d=S[g][k]-snap[g][k];if(d>0)S[g][k]=clamp(snap[g][k]+d*f)}});
      if(S.fame>snap.fame)S.fame=clamp(snap.fame+(S.fame-snap.fame)*f);
      /* fan gains from repeat grinding diminish too, not just skills */
      if(S.fans>snap.fans)S.fans=Math.round(snap.fans+(S.fans-snap.fans)*f);
      if(S.followers>snap.followers)S.followers=Math.round(snap.followers+(S.followers-snap.followers)*f);
    }
    save();render();
  }
};
const _mlsRelease=release;
release=function(type,opts){
  if(!S)return _mlsRelease(type,opts);
  const m=MLS(),beforeCount=catalogueSize();
  syncEnergy();
  const ec=RELEASE_ENERGY[type]||18;
  if(S.energy<ec){toast("⚡ Releasing needs "+ec+" energy — you have "+S.energy+". Finish Next Week to refill.");return}
  _mlsRelease(type,opts||{});
  MLS().energy=S.energy;
  if(catalogueSize()>beforeCount&&m.pendingFeature){
    const pf=m.pendingFeature,a=artistById(pf.id);
    const rec=(type==="album"?S.albums:S.songs)[0];
    if(rec){
      const boost={Bedroom:.08,Rising:.16,Buzzing:.30,Established:.55,Superstar:.95,Iconic:1.6}[pf.tier]||.2;
      const extraStreams=Math.round(rec.streams*boost);
      const extraEarn=Math.round(window.streamingEconomics?streamingEconomics(extraStreams).net:extraStreams*.0035*.85);
      const origEarn=rec.earned;
      const net=Math.round((origEarn+extraEarn)*(1-pf.split/100));
      S.cash+=net-origEarn;
      rec.streams+=extraStreams;rec.earned=net;rec.collab=pf.name;
      rec.quality=clamp(rec.quality+Math.round(boost*10));
      if(rec.chart>1&&boost>=.55)rec.chart=Math.max(1,Math.round(rec.chart*.6));
      const cross=a?Math.round(Math.sqrt(Math.max(0,a.fans))*(4+boost*10)):0;
      if(cross)gainFans(cross);
      if(a){a.bond=clamp(a.bond+6);a.features++;a.fans=Math.round(a.fans*1.01)}
      m.featuresDone++;
      log("🤝 Feature landed: '"+rec.title+"' ft. "+pf.name+" — +"+fmtN(extraStreams)+" crossover streams, +"+fmtN(cross)+" fans ("+pf.split+"% split paid).");
      const mb=$("#modalBody");
      if(mb&&mb.innerHTML!==undefined)mb.innerHTML+="<p>🤝 <b>ft. "+esc(pf.name)+"</b> ("+pf.tier+") — +"+fmtN(extraStreams)+" streams · +"+fmtN(cross)+" crossover fans · "+pf.split+"% split</p>";
      m.pendingFeature=null;
      checkProgress();save();render();
    }
  }
};
const _mlsPromo=promo;
promo=function(){
  if(!S)return _mlsPromo();
  syncEnergy();
  if(S.energy<PROMO_ENERGY){toast("⚡ Promo needs "+PROMO_ENERGY+" energy — you have "+S.energy+". Finish Next Week to refill.");return}
  _mlsPromo();MLS().energy=S.energy;save();render()
};
function destinyDue(){
  const m=MLS();if(!S.alive)return false;
  if(m.destiny==="club27")return S.age>=27;
  if(m.destiny==="exact")return m.destinyAge>0&&S.age>=m.destinyAge;
  if(m.destiny==="tragic")return S.age>=21&&S.fame>=75;
  return false;
}
function forceDestinyDeath(){
  const m=MLS();S.alive=false;S.legacyScore=legacyScore();
  const flavour={club27:"The 27 Club claims another blazing name. Short arc, eternal echo.",
    tragic:"Taken at the peak — the tragic legend ending you chose at creation.",
    exact:"The final encore arrived exactly on schedule, as written in your destiny."}[m.destiny]||"";
  log("🕊️ "+S.stage+" passed away at "+S.age+". "+flavour+" Legacy score: "+S.legacyScore+".");
  try{recordLeaderboard()}catch(e){}
  showModal("<h2>🕊️ The final encore</h2><p><b>"+esc(S.stage)+"</b> lived to "+S.age+".<br>"+esc(flavour)+"<br>"+
    S.songs.length+" singles · "+S.albums.length+" albums · "+S.awards+" awards · "+fmtN(S.fans)+" fans<br>"+
    "Tier reached: <b>"+tierFor(S.fame,S.fans)+"</b> · Net worth "+fmt$(netWorth())+" · Legacy score <b>"+S.legacyScore+"</b></p>"+
    (S.kids?"<button class='primary big' onclick='nextGeneration()'>Continue as your child (Gen "+(S.generation+1)+")</button>":"")+
    "<button class='secondary big' onclick='closeModal();newGame()'>Start a new life</button>",true);
}
const _mlsAgeUp=ageUp;
ageUp=function(){
  if(!S)return _mlsAgeUp();
  const prevAge=S.age;
  _mlsAgeUp();
  if(!S||S.age===prevAge)return;
  const m=MLS();
  if(m.rosterYear!==S.year){m.rosterYear=S.year;rosterYearlyTick()}
  S.energy=maxEnergy();m.energy=S.energy;m.reps={};
  if(S.alive&&destinyDue())forceDestinyDeath();
  save();
};
const _mlsRender=render;
render=function(){
  if(!S){_mlsRender();return}
  syncEnergy();
  const m=MLS();
  const view=TAB_MAP[tab]||"home";
  const legacyTab={home:"life",studio:"music",world:"career",social:"social",settings:"legacy"}[view];
  const keepTab=tab;tab=legacyTab;
  _mlsRender();
  tab=view;
  try{$$(".tabs button").forEach(b=>{if(b.dataset)b.classList.toggle("active",b.dataset.tab===view)})}catch(e){}
  /* HUD */
  const hud=$("#hud");
  if(hud&&hud.innerHTML!==undefined){
    const dots=Array.from({length:4},(_,i)=>"<i class='"+((m.week-1)%4>=i?"on":"")+"'></i>").join("");
    hud.innerHTML=
      "<span class='hud-pill'><span><small>"+MONTHS[monthOfWeek(m.week)]+" "+S.year+" · W"+m.week+"</small>"+esc(S.stage)+"</span>"+
      "<span class='tier-tag'>"+(S.premium?"PREMIUM":"FREE TIER")+"</span><span class='week-dots'>"+dots+"</span></span>"+
      "<span class='hud-pill'>💵 "+fmt$(S.cash)+"</span>"+
      "<span class='hud-pill'>⚡ "+Math.round(m.energy)+"/"+maxEnergy()+"</span>"+
      "<span class='spacer'></span>"+
      "<button class='hud-btn' onclick='openInbox()' aria-label='Inbox'>📬"+(unreadMail()?"<span class='badge'>"+unreadMail()+"</span>":"")+"</button>"+
      "<button class='hud-btn' onclick='mainMenu()' aria-label='Menu'>☰</button>";
  }
  /* visibility by view */
  const show=(sel,on)=>{const el=$(sel);if(el&&el.classList)el.classList.toggle("hidden",!on)};
  show("#profileCard",view==="home");
  show("#statsCard",view==="home"||view==="settings");
  show("#recapSlot",view==="home");
  show("#journalCard",view==="settings");
  const av=$("#avatar");
  if(av&&m.photo&&av.innerHTML!==undefined)av.innerHTML="<img src='"+m.photo+"' alt='' style='width:100%;height:100%;object-fit:cover;border-radius:inherit'>";
  /* main content */
  const c=$("#tabContent");
  if(c&&c.innerHTML!==undefined){
    if(view==="home")c.innerHTML=commandCenterHTML()+homeHTML();
    else if(view==="studio")c.innerHTML=studioHTML();
    else if(view==="world")c.innerHTML=window._worldPanel?worldPanelHTML(window._worldPanel):worldHTML();
    else if(view==="social")c.innerHTML=socialHTML();
    else if(view==="settings")c.innerHTML=window._settingsPanel?settingsPanelHTML(window._settingsPanel):settingsHTML4();
    if($("#histChart"))drawHistory();
  }
  /* age bar = weekly loop */
  const al=$("#ageLabel");if(al)al.textContent="Age "+S.age+" · "+dateLabel();
  const el=$("#energyLabel");if(el)el.textContent="⚡ "+Math.round(m.energy)+" / "+maxEnergy();
  const pips=$("#energyPips");
  if(pips&&pips.innerHTML!==undefined)pips.innerHTML="<i class='on"+(m.energy<20?" low":"")+"' style='width:"+clamp(m.energy/maxEnergy()*100)+"%'></i>";
  const ab=$("#ageBtn");
  if(ab){ab.disabled=!S.alive;
    if(ab.innerHTML!==undefined)ab.innerHTML="<span>FINISH NEXT WEEK</span><small>⏩</small>"}
};

/* ---------- Creation: Identity → Origin → Destiny ---------- */
const createState={step:1,origin:"prodigy",destiny:"natural",difficulty:"medium",presentation:"Male",photo:""};
function gotoStep(n){
  createState.step=n;
  try{
    $$(".create-step").forEach(s=>s.classList.toggle("hidden",+s.dataset.step!==n));
    $$("[data-step-label]").forEach(s=>s.classList.toggle("on",+s.dataset.stepLabel===n));
    const k=$("#stepKicker"),c=$("#stepCount"),b=$("#stepBar");
    if(k)k.textContent=["","IDENTITY","ORIGIN","DESTINY"][n];
    if(c)c.textContent=n+" / 3";
    if(b&&b.style)b.style.width=(n*33.333)+"%";
    if(n===3)updatePreview();
    window.scrollTo&&window.scrollTo({top:0,behavior:"smooth"});
  }catch(e){}
  jingle([660+n*110]);
}
function updatePreview(){
  const el=$("#careerPreview");if(!el||el.innerHTML===undefined)return;
  const stage=($("#stageInput")||{}).value||"—";
  const genre=($("#genreInput")||{}).value||"—";
  const town=($("#townInput")||{}).value||"—";
  const year=($("#startYearInput")||{}).value||"2026";
  const age=($("#startAgeInput")||{}).value||"18";
  const origin=ORIGINS.find(o=>o.id===createState.origin)||{};
  const destiny=DESTINIES.find(d=>d.id===createState.destiny)||{};
  el.innerHTML="<h4>Career preview</h4>"+
    "<div class='row'><span>Artist</span><b>"+esc(stage)+"</b></div>"+
    "<div class='row'><span>Genre</span><b>"+esc(genre)+"</b></div>"+
    "<div class='row'><span>Origin</span><b>"+esc(origin.name||"")+"</b></div>"+
    "<div class='row'><span>Starts</span><b>"+esc(town)+" · "+esc(year)+" · age "+esc(age)+"</b></div>"+
    "<div class='row'><span>Destiny</span><b>"+esc(destiny.name||"")+"</b></div>"+
    "<div class='row'><span>Difficulty</span><b>"+createState.difficulty.toUpperCase()+"</b></div>";
}
function destinySheet(){
  showModal("<h2>⌛ Choose Destiny</h2><p>Your lifespan plan. The middle chapters are still yours to write.</p>"+
  "<div class='sheet-menu'>"+DESTINIES.map(d=>
    "<button onclick=\"pickDestiny('"+d.id+"')\"><span class='s-icon'>"+d.icon+"</span><span><b>"+d.name+"</b><small>"+d.desc+"</small></span>"+
    (createState.destiny===d.id?"<span style='margin-left:auto'>✓</span>":"")+"</button>").join("")+"</div>"+
  "<button class='choice' onclick='closeModal()'><b>Close</b></button>");
}
function pickDestiny(id){
  createState.destiny=id;
  const d=DESTINIES.find(v=>v.id===id);
  const n=$("#destinyName"),desc=$("#destinyDesc"),wrap=$("#destinyExactWrap");
  if(n)n.textContent=d.name;if(desc)desc.textContent=d.desc;
  if(wrap&&wrap.classList)wrap.classList.toggle("hidden",id!=="exact");
  closeModal();updatePreview();jingle([784,988]);
}
function applyOrigin(){
  const m=MLS(),o=createState.origin;
  m.origin=o;
  if(o==="street"){Object.keys(S.skills).forEach(k=>S.skills[k]=clamp(S.skills[k]+8));S.cash=0;m.buzz=46}
  else if(o==="silver"){S.cash+=5000;m.buzz=32;S.stats.happiness=clamp(S.stats.happiness+6)}
  else if(o==="viral"){S.fans+=2000;S.followers+=2600;S.monthlyListeners+=3400;S.fame=clamp(S.fame+4);
    Object.keys(S.skills).forEach(k=>S.skills[k]=clamp(S.skills[k]-3));m.buzz=64}
  else if(o==="prodigy"){Object.keys(S.skills).forEach(k=>S.skills[k]=clamp(S.skills[k]+4));m.buzz=50}
  else if(o==="choir"){S.skills.voice=clamp(S.skills.voice+12);S.skills.stage=clamp(S.skills.stage+8);
    S.fans+=300;S.followers+=380;m.buzz=52}
  else if(o==="bedroom"){S.skills.production=clamp(S.skills.production+12);S.skills.writing=clamp(S.skills.writing+8);m.buzz=48}
}
function applyDifficulty(){
  const m=MLS();
  if(createState.difficulty==="extreme"){S.cash=Math.min(S.cash,100);m.buzz=clamp(m.buzz-14);
    S.stats.health=clamp(S.stats.health-5)}
  if(createState.difficulty==="easy")S.cash+=1500;
  /* Every origin/difficulty can afford the first single: its base cost is
     quest-funded ($0); promo/collab remain optional paid extras. */
}
const _mlsStartLife=startLife;
startLife=function(){
  const fanbase=(($("#fanbaseInput")||{}).value||"").trim();
  const startYear=clamp(parseInt((($("#startYearInput")||{}).value||"2026"),10)||2026,1960,2026);
  const startAge=parseInt((($("#startAgeInput")||{}).value||"18"),10)||0;
  const destinyAge=clamp(parseInt((($("#destinyAgeInput")||{}).value||"80"),10)||80,19,105);
  _mlsStartLife();
  if(!S)return;
  const m=MLS();
  S.age=startAge;S.year=startYear;
  S.education=startAge>=18?"Secondary graduate":startAge>=12?"Secondary school":startAge>=5?"Primary school":"None";
  Object.keys(S.skills).forEach(k=>S.skills[k]=clamp(S.skills[k]+Math.round(startAge*.7)));
  m.week=1;m.weekIndex=0;S.energy=maxEnergy();m.energy=S.energy;m.inbox=[];m.news=[];m.cooldowns={};m.reps={};
  m.fanbase=fanbase||(S.stage+" Nation");
  m.presentation=createState.presentation;
  m.destiny=createState.destiny;
  m.destinyAge=createState.destiny==="exact"?destinyAge:createState.destiny==="club27"?27:0;
  m.difficultyLabel=createState.difficulty;
  m.startAge=startAge;m.photo=createState.photo||"";
  m.roster=fullRoster();m.rosterYear=startYear;m._rosterTickYear=startYear;
  applyOrigin();
  applyDifficulty();
  S.journal=[];
  log("🎙️ "+S.stage+" enters the industry in "+S.town+", "+startYear+", age "+startAge+". Origin: "+
    (ORIGINS.find(o=>o.id===m.origin)||{}).name+". Destiny: "+(DESTINIES.find(d=>d.id===m.destiny)||{}).name+".");
  pushNews("📰 New name alert: "+S.stage+" ("+S.genre+") just entered the industry in "+S.town+".");
  sendMail("🎁","Wavely","Welcome to the industry, "+S.stage,
    "Your Artist Wrap, playlist adds and feature offers will land in this inbox. Release from Studio, watch the roster, finish each week. The "+m.fanbase+" are waiting.","info");
  sendMail("📊","ChartOrbit","Your starting rank",
    "You enter the fictional artist rankings at #"+playerRank().rank+" of "+playerRank().of+" ("+tierFor(S.fame,S.fans)+" tier). Bedroom today, Iconic is the address.","info");
  tab="home";window._worldPanel=null;window._settingsPanel=null;
  save();render();
  showIntro();
};
const INTRO=[
 {icon:"👽",title:"WELCOME TO THE INDUSTRY",body:"Your journey starts now. Start from the bottom — nobody hands you the crown."},
 {icon:"🎙️",title:"Make Hits.",body:"Write, record, release. Singles, albums, features with a living roster of fictional stars."},
 {icon:"👥",title:"Build a Fanbase.",body:"Week by week: streams, buzz, inbox offers, playlists and fan mail."},
 {icon:"👑",title:"Become a Legend.",body:"Bedroom → Rising → Buzzing → Established → Superstar → Iconic. Write the ending you chose."},
];
let introIdx=0;
function showIntro(){
  introIdx=0;
  const box=$("#intro");
  if(!box||!box.classList)return;
  box.classList.remove("hidden");renderIntro();
}
function renderIntro(){
  const card=$("#introCard"),s=INTRO[introIdx];
  if(!card||!s)return;
  card.innerHTML="<span class='i-icon'>"+s.icon+"</span><h2>"+s.title+"</h2><p>"+s.body+"</p>";
  jingle([523+introIdx*130]);
}
function introNext(){
  introIdx++;
  if(introIdx>=INTRO.length){
    const box=$("#intro");if(box&&box.classList)box.classList.add("hidden");
    if(S){MLS().introSeen=true;save()}
    toast("🎯 Week 1: train a skill or drop a snippet");
    return;
  }
  renderIntro();
}
function wireCreation(){
  try{
    const ol=$("#originList");
    if(ol&&ol.innerHTML!==undefined){
      ol.innerHTML=ORIGINS.map(o=>"<button type='button' class='origin-card "+(o.id===createState.origin?"sel":"")+"' data-origin='"+o.id+"'>"+
        "<span class='o-icon'>"+o.icon+"</span><span><b>"+o.name+"</b><small>"+o.desc+"</small></span>"+
        "<span class='o-reward'>"+o.reward+"</span></button>").join("");
      $$("#originList .origin-card").forEach(b=>b.addEventListener("click",()=>{
        createState.origin=b.dataset.origin;
        $$("#originList .origin-card").forEach(x=>x.classList.toggle("sel",x===b));
        jingle([740]);updatePreview();
      }));
    }
    $$(".step-next,.step-back").forEach(b=>b.addEventListener("click",()=>gotoStep(+b.dataset.goto)));
    $$("#difficultyGrid button").forEach(b=>b.addEventListener("click",()=>{
      createState.difficulty=b.dataset.diff;
      $$("#difficultyGrid button").forEach(x=>x.classList.toggle("sel",x===b));
      const sel=$("#difficultyInput");if(sel)sel.value=DIFF_MAP[createState.difficulty];
      jingle([700]);updatePreview();
    }));
    $$("#presentationSeg button").forEach(b=>b.addEventListener("click",()=>{
      createState.presentation=b.dataset.pres;
      $$("#presentationSeg button").forEach(x=>x.classList.toggle("sel",x===b));
    }));
    const db=$("#destinyBtn");if(db)db.addEventListener("click",destinySheet);
    const dice=$("#diceBtn");
    if(dice)dice.addEventListener("click",()=>{
      const rn=$("#randomNameBtn");if(rn)rn.click&&rn.click();
      const g=$("#genreInput");if(g)g.value=pick(GENRES);
      const t=$("#townInput");if(t)t.value=pick(TOWNS);
      const tr=$("#traitInput");if(tr)tr.value=pick(["voice","pen","hustle","charisma","producer"]);
      const o=pick(ORIGINS);createState.origin=o.id;
      $$("#originList .origin-card").forEach(x=>x.classList.toggle("sel",x.dataset.origin===o.id));
      const fb=$("#fanbaseInput"),st=$("#stageInput");
      if(fb&&st)fb.value=st.value.replace(/\s+/g," ")+" Nation";
      chosenAvatar=pick(AVATARS);refreshCreate();syncIdentityFace();
      jingle([880,1175,1568]);updatePreview();
    });
    const stage=$("#stageInput"),fb=$("#fanbaseInput");
    if(stage&&fb)stage.addEventListener("input",()=>{
      if(!fb.dataset.touched)fb.value=(stage.value.trim()||"Season")+" Nation";
      updatePreview();
    });
    if(fb)fb.addEventListener("input",()=>{fb.dataset.touched="1"});
    ["genreInput","townInput","startYearInput","startAgeInput","traitInput"].forEach(id=>{
      const el=$("#"+id);if(el)el.addEventListener("change",updatePreview);
    });
    const ap=$("#avatarPicker");
    if(ap)ap.addEventListener("click",()=>setTimeout(syncIdentityFace,0));
    const photo=$("#photoInput");
    if(photo)photo.addEventListener("change",()=>{
      const f=photo.files&&photo.files[0];if(!f)return;
      const img=new Image(),url=URL.createObjectURL(f);
      img.onload=()=>{
        try{
          const cv=document.createElement("canvas");cv.width=cv.height=256;
          const ctx=cv.getContext("2d");
          const side=Math.min(img.width,img.height);
          ctx.drawImage(img,(img.width-side)/2,(img.height-side)/2,side,side,0,0,256,256);
          createState.photo=cv.toDataURL("image/jpeg",.82);
          syncIdentityFace();toast("📷 Photo set — stays on this device");
        }catch(e){toast("Could not read that photo")}
        URL.revokeObjectURL(url);
      };
      img.src=url;
    });
    const intro=$("#intro");
    if(intro)intro.addEventListener("click",introNext);
    gotoStep(1);syncIdentityFace();updatePreview();
  }catch(e){}
}
function syncIdentityFace(){
  const ring=$("#identityRing"),face=$("#identityFace");
  if(!ring)return;
  if(createState.photo&&ring.innerHTML!==undefined){
    ring.innerHTML="<img src='"+createState.photo+"' alt='Your artist photo'>"+
      "<label class='photo-btn' title='Change photo'>📷<input type='file' id='photoInput2' accept='image/*' hidden></label>";
    const p2=$("#photoInput2");
    if(p2)p2.addEventListener("change",()=>{const p=$("#photoInput");if(p){p.files=p2.files;p.dispatchEvent(new Event("change"))}});
  }else if(face)face.textContent=chosenAvatar;
}

/* ---------- Wiring ---------- */
try{
  const ageBtn=$("#ageBtn");
  if(ageBtn)ageBtn.addEventListener("click",e=>{
    e.stopImmediatePropagation&&e.stopImmediatePropagation();
    e.preventDefault&&e.preventDefault();
    nextWeek();
  },true);
  const monthBtn=$("#monthBtn");
  if(monthBtn)monthBtn.addEventListener("click",simulateMonth);
  document.addEventListener("keydown",e=>{
    if(!S||e.metaKey||e.ctrlKey||e.altKey)return;
    const tag=(e.target&&e.target.tagName)||"";
    if(/INPUT|SELECT|TEXTAREA/.test(tag))return;
    const modal=$("#modal");
    if(modal&&modal.classList&&!modal.classList.contains("hidden"))return;
    if(e.code==="Space"&&S.alive){
      e.preventDefault();e.stopImmediatePropagation&&e.stopImmediatePropagation();
      nextWeek();return;
    }
    const tabs=["home","studio","world","social","settings"],i=Number(e.key)-1;
    if(i>=0&&i<tabs.length){tab=tabs[i];if(tabs[i]!=="world")window._worldPanel=null;
      if(tabs[i]!=="settings")window._settingsPanel=null;render()}
  },true);
  $$(".tabs button").forEach(b=>b.addEventListener("click",()=>{
    if(b.dataset.tab!=="world")window._worldPanel=null;
    if(b.dataset.tab!=="settings")window._settingsPanel=null;
  }));
}catch(e){}
/* continue / slot switch land on Home */
try{
  const cb=$("#continueBtn");
  if(cb)cb.addEventListener("click",()=>{tab="home";window._worldPanel=null;window._settingsPanel=null;
    setTimeout(()=>render(),0)});
}catch(e){}
wireCreation();
Object.assign(window,{nextWeek,simulateMonth,showWeekReview,reviewGo,closeReview,openInbox,openMail,
  acceptMailFeature,acceptMailInterview,claimMailPlaylist,declineMail,rosterMenu,rosterGenre,rosterSearch,artistCard,requestFeature,
  studioMenu,vaultMenu,worldPanel,openApp,openNews,togglePauseNotifs,toggleSound4,mainMenu,helpMenu,
  destinySheet,pickDestiny,gotoStep,MLS,tierFor,playerRank,startLife,doAction,release,promo,ENERGY_COSTS,RELEASE_ENERGY,PROMO_ENERGY,syncEnergy,energyCost,applyOrigin,applyDifficulty,createState});
