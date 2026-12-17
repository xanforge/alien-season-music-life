"use strict";
/* Alien Season — soundtrack integration.
   External links only (no bundled audio, keeps the offline game light).
   Entry point: Settings tab (appended card) + the create-screen landing.
   Easter egg: earning the existing "Gold Record" achievement (first
   certification, id "gold") unlocks a lyric teaser from "Alien".
   The unlock is persisted in the save as S.flags.alienLyricUnlocked. */
const SOUNDTRACK={
  artist:"Blxkhearted Xvn",
  linksPage:"links",
  tracks:[
    {title:"Alien",note:"The first transmission",
     audiomack:"https://audiomack.com/blxkheartedxvn/song/alien",
     bandlab:"https://www.bandlab.com/track/a218c54a-8dbe-44b8-adc6-c94e32e9f5f9"},
    {title:"Static In My Shadow",note:"The latest signal",
     audiomack:"https://audiomack.com/blxkheartedxvn/song/static-in-my-shadow",
     bandlab:"https://www.bandlab.com/track/f7119d86-b0d6-480f-a232-05ad920b6a56"}
  ]
};
const ALIEN_LYRIC_TEASER="Superstars don't sparkle, superstars beam.";
function alienLyricUnlocked(){
  return !!(typeof S!=="undefined"&&S&&
    ((S.flags&&S.flags.alienLyricUnlocked)||
     (S.achievements&&S.achievements.gold!==undefined)));
}
/* Persist the unlock the moment the Gold Record milestone is earned.
   Also migrates old saves that already hold the achievement. */
function syncAlienLyricUnlock(silent){
  if(typeof S==="undefined"||!S)return false;
  S.flags=S.flags||{};
  if(S.flags.alienLyricUnlocked)return true;
  if(!(S.achievements&&S.achievements.gold!==undefined))return false;
  S.flags.alienLyricUnlocked=S.age;
  if(typeof log==="function")
    log("👽 Hidden transmission unlocked: a lyric teaser from “Alien” is waiting in Settings → Soundtrack.");
  if(!silent&&typeof toast==="function")
    toast("👽 Hidden transmission unlocked — Settings → Soundtrack");
  return true;
}
function soundtrackHTML(){
  const unlocked=alienLyricUnlocked();
  const track=t=>
    "<div class='soundtrack-track'><div><b>"+esc(t.title)+"</b>"+
    "<small>"+esc(t.note)+"</small></div>"+
    "<span class='soundtrack-links'>"+
    "<a href='"+t.audiomack+"' target='_blank' rel='noopener noreferrer'>Audiomack ↗</a>"+
    "<a href='"+t.bandlab+"' target='_blank' rel='noopener noreferrer'>BandLab ↗</a>"+
    "</span></div>";
  const egg=unlocked
    ? "<div class='soundtrack-egg unlocked'><small>👽 Hidden transmission · unlocked</small>"+
      "<blockquote>“"+esc(ALIEN_LYRIC_TEASER)+"”</blockquote>"+
      "<p>— <i>Alien</i>, Blxkhearted Xvn · "+
      "<a href='"+SOUNDTRACK.tracks[0].audiomack+"' target='_blank' rel='noopener noreferrer'>listen to the full track ↗</a></p></div>"
    : "<div class='soundtrack-egg'><small>🔒 Hidden transmission</small>"+
      "<p>Earn the <b>Gold Record</b> achievement — your first certification — "+
      "to unlock a lyric teaser from <i>Alien</i>.</p></div>";
  return "<section class='card soundtrack' aria-label='Soundtrack'>"+
    "<h3>🎧 Soundtrack — Blxkhearted Xvn</h3>"+
    "<p class='fine' style='text-align:left'>The real records behind the Season. "+
    "Listening opens in a new tab — your career stays right here.</p>"+
    SOUNDTRACK.tracks.map(track).join("")+egg+
    "<p class='fine' style='text-align:left'><a href='"+SOUNDTRACK.linksPage+
    "' target='_blank' rel='noopener noreferrer'>All links — music, game &amp; socials ↗</a></p>"+
    "<p class='fine' style='text-align:left'>💛 <a href='https://selar.com/m/sevradar' "+
    "target='_blank' rel='noopener noreferrer'>Support the dev on Selar ↗</a> — "+
    "tips keep Alien Season and the music updating. No checkout inside the game.</p>"+
    "</section>";
}
/* Hook the existing achievement check so the unlock persists in saves. */
if(typeof checkProgress==="function"){
  const _origCheckProgress=checkProgress;
  checkProgress=function(silent){
    _origCheckProgress(silent);
    try{syncAlienLyricUnlock(silent)}catch(e){}
  };
}
/* Discoverable, not intrusive: one card at the foot of Settings. */
if(typeof settingsHTML4==="function"){
  const _origSettingsHTML4=settingsHTML4;
  settingsHTML4=function(){return _origSettingsHTML4()+soundtrackHTML()};
}
/* Same card on the create-screen landing, for players who never open
   Settings. (monetize.js injects its landing at load, before this file,
   so append alongside it rather than wrapping landingHTML.) */
try{
  const _screen=document.querySelector("#createScreen");
  if(_screen&&_screen.insertAdjacentHTML&&
     !document.querySelector(".soundtrack-landing"))
    _screen.insertAdjacentHTML("beforeend",
      "<div class='soundtrack-landing'>"+soundtrackHTML()+"</div>");
}catch(e){}
