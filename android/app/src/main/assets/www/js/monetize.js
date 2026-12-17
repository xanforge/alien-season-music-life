"use strict";
/* Alien Season v6.1 — monetization & growth layer (no-spend build).
   Landing/supporter section, share + referral loop, backend-free
   waitlist capture, install prompt, donation placeholder, rewarded-ad
   bridge readiness, checkout-return + license-key scaffolding.
   HONESTY RULES: empty config = "coming soon"; entitlements are never
   granted from a click, a URL parameter, or a locally typed key —
   only a configured server endpoint (restore/license) can grant.
   Activation is one file: js/config.js (see docs/MONETIZATION.md). */
(function(){
const CFG=()=>window.ALIEN_SEASON_CONFIG||{};
const escH=s=>String(s??"").replace(/[&<>\"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const ev=(n,d)=>{try{if(typeof track==="function")track(n,d||{})}catch(e){}};
function savePrefs(){try{localStorage.setItem("alien-season-prefs-v1",JSON.stringify(prefs))}catch(e){}}
function siteUrl(){const u=CFG().siteUrl;if(u)return u;
  try{return location.origin+location.pathname}catch(e){return "https://alien-season.vercel.app/"}}
function refCode(){try{if(!prefs.refCode){prefs.refCode="AS-"+Math.random().toString(36).slice(2,8).toUpperCase();savePrefs()}
  return prefs.refCode}catch(e){return "AS-SHARE"}}
function shareUrl(medium){return siteUrl()+"?ref="+encodeURIComponent(refCode())+
  "&utm_source="+(medium||"share")+"&utm_medium=viral&utm_campaign=alien-season"}
const SHARE_TEXT="👽 Alien Season — a free offline music life sim. Live a whole life, make hits, build a fanbase, become a legend. Play free:";
function products(){const base=(typeof STORE_ITEMS!=="undefined")?STORE_ITEMS:[
  {key:"premiumPass",icon:"👑",name:"Premium Pass",price:"$4.99",desc:"125⚡ max energy (100 free). One-time."},
  {key:"seasonPass",icon:"🎟️",name:"Season Pass",price:"$3.99",desc:"Premium track: +50% cash bonus when you claim seasonal challenges."},
  {key:"removeAds",icon:"🚫",name:"Remove Ads",price:"$2.99",desc:"No ads run today; removes them if ads launch."},
  {key:"supporterPack",icon:"💜",name:"Supporter Pack",price:"$9.99",desc:"Funds development. Cosmetics/credits planned, not in game yet."}];
  const prices=CFG().prices||{};
  return base.map(p=>({...p,price:prices[p.key]||p.price,
    live:!!((CFG().checkout||{})[p.key]),
    owned:(typeof hasEntitlement==="function")?hasEntitlement(p.key):!!((prefs.entitlements||{})[p.key])}))}

/* ---------- share / viral loop ---------- */
function shareGame(medium){const url=shareUrl(medium||"share");ev("share_click",{medium:medium||"share"});
  const data={title:"Alien Season — Music Life Sim",text:SHARE_TEXT,url};
  if(navigator.share){navigator.share(data).catch(()=>{});return}
  if(navigator.clipboard&&navigator.clipboard.writeText)
    navigator.clipboard.writeText(SHARE_TEXT+" "+url)
      .then(()=>toast("📋 Share link copied — send it to a friend"))
      .catch(()=>toast(url));
  else toast(url)}
function shareIntent(network){const url=encodeURIComponent(shareUrl(network)),
  text=encodeURIComponent(SHARE_TEXT);ev("share_click",{medium:network});
  const links={whatsapp:"https://wa.me/?text="+text+"%20"+url,
    x:"https://twitter.com/intent/tweet?text="+text+"&url="+url,
    telegram:"https://t.me/share/url?url="+url+"&text="+text};
  if(links[network])window.open(links[network],"_blank","noopener")}
/* richer legacy share: stats + playable link (wraps v2 shareSave) */
if(typeof shareSave==="function"){const _origShare=shareSave;
  window.shareSave=function(){try{
    if(typeof S!=="undefined"&&S){const txt="👽 "+S.stage+" · Age "+S.age+" · "+
      fmtN(S.fans)+" fans · Legacy "+legacyScore()+" in Alien Season. Can your career beat mine? Play free:";
      const url=shareUrl("legacy");ev("share_click",{medium:"legacy"});
      if(navigator.share){navigator.share({title:"Alien Season",text:txt,url}).catch(()=>{});return}
      if(navigator.clipboard){navigator.clipboard.writeText(txt+" "+url)
        .then(()=>toast("Copied — share your legacy 📋"));return}}}
    catch(e){} _origShare()}}

/* ---------- waitlist (backend-free, honest) ---------- */
function joinWaitlist(evt){if(evt&&evt.preventDefault)evt.preventDefault();
  const emailEl=document.querySelector("#waitlistEmail"),
    prodEl=document.querySelector("#waitlistProduct"),
    hp=document.querySelector("#waitlistHp"),
    out=document.querySelector("#waitlistResult");
  if(hp&&hp.value)return false; /* honeypot: silently drop bots */
  const email=(emailEl?emailEl.value:"").trim(),
    product=prodEl?prodEl.value:"premiumPass";
  const say=h=>{if(out)out.innerHTML=h};
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){
    say("<p class='fine' style='text-align:left'>⚠️ Enter a valid email so we can reach you at launch.</p>");return false}
  prefs.waitlist=prefs.waitlist||[];
  if(!prefs.waitlist.some(w=>w.email===email&&w.product===product))
    prefs.waitlist.push({email,product,at:Date.now()});
  savePrefs();ev("waitlist_join",{product,configured:!!CFG().waitlistEndpoint});
  const endpoint=CFG().waitlistEndpoint;
  if(endpoint&&typeof fetch==="function"&&navigator.onLine){
    say("<p class='fine' style='text-align:left'>⏳ Joining…</p>");
    fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},
      body:JSON.stringify({email,product,ref:refCode(),source:"alien-season-landing"})})
      .then(r=>{if(!r.ok)throw new Error(r.status);
        say("<p class='fine' style='text-align:left'>✅ You're on the list for <b>"+escH(product)+
          "</b>. We'll email you when checkout opens — no spam, no charge today.</p>")})
      .catch(()=>say("<p class='fine' style='text-align:left'>⚠️ Couldn't reach the list just now. "+
        "Your interest is saved on this device — please try again when you're online.</p>"));
    return false}
  if(CFG().supportEmail){
    const mail="mailto:"+CFG().supportEmail+"?subject="+encodeURIComponent("Alien Season waitlist: "+product)+
      "&body="+encodeURIComponent("Please add "+email+" to the "+product+" waitlist.");
    say("<p class='fine' style='text-align:left'>Almost there — the list runs by email for now. "+
      "<a href='"+mail+"'>Tap to send your waitlist email</a> and you're in.</p>");return false}
  say("<p class='fine' style='text-align:left'>✅ Interest saved on this device for <b>"+escH(product)+
    "</b>. Heads-up: the developer hasn't connected an email list yet, so nothing was sent anywhere. "+
    "Share the game below to help Premium launch sooner. 👽</p>");
  return false}
function landingBuy(key){const url=(CFG().checkout||{})[key];ev("shop_click",{key,configured:!!url,from:"landing"});
  if(url){prefs.pendingCheckout=key;savePrefs();window.open(url,"_blank","noopener");
    toast("🛍️ Checkout opened — after paying, use Restore purchases in-game to activate");return}
  prefs.waitlistProducts=prefs.waitlistProducts||[];
  if(!prefs.waitlistProducts.includes(key))prefs.waitlistProducts.push(key);
  savePrefs();
  const sel=document.querySelector("#waitlistProduct");if(sel)sel.value=key;
  const box=document.querySelector("#waitlistBox");
  if(box&&box.scrollIntoView)box.scrollIntoView({behavior:"smooth",block:"center"});
  const em=document.querySelector("#waitlistEmail");if(em&&em.focus)setTimeout(()=>em.focus(),450);
  toast("⭐ Coming soon — join the waitlist and we'll tell you first")}
function donate(){const url=(CFG().support||{}).donationUrl;ev("donate_click",{configured:!!url});
  if(url){window.open(url,"_blank","noopener");return}
  landingBuy("supporterPack")}

/* ---------- install prompt ---------- */
function isStandalone(){try{return window.matchMedia("(display-mode: standalone)").matches||
  navigator.standalone===true}catch(e){return false}}
function installGame(){ev("install_click",{});
  if(typeof deferredInstall!=="undefined"&&deferredInstall){
    deferredInstall.prompt();
    Promise.resolve(deferredInstall.userChoice).then(c=>{
      ev("install_choice",{outcome:c&&c.outcome});deferredInstall=null;
      const b=document.querySelector("#installBtn");if(b)b.classList.add("hidden")});return}
  if(isStandalone()){toast("✅ Already installed — you're playing the app");return}
  const ios=/iphone|ipad|ipod/i.test(navigator.userAgent||"");
  showModal("<h2>📲 Install Alien Season</h2><p>Free, offline, no account. "+
    (ios?"In Safari tap <b>Share</b> ⬆️ then <b>Add to Home Screen</b>."
        :"Open your browser menu (⋮) and tap <b>Install app</b> / <b>Add to Home screen</b>.")+
    "</p><p>Your saves stay on this device either way.</p>"+
    "<button class='primary big' onclick='closeModal()'>Got it</button>")}
window.addEventListener&&window.addEventListener("appinstalled",()=>{ev("app_installed",{});
  toast("👽 Alien Season installed — see you on the home screen")});

/* ---------- rewarded ads bridge (readiness, never fake) ---------- */
let _adSdkLoading=false;
function loadAdSdk(){const u=(CFG().ads||{}).sdkScriptUrl;
  if(!u||_adSdkLoading||typeof document==="undefined"||!document.createElement)return;
  _adSdkLoading=true;const s=document.createElement("script");
  s.src=u;s.async=true;document.head&&document.head.appendChild(s)}
window.AlienAds={showRewarded:function(cb){
  const ads=CFG().ads||{};const done=ok=>{try{cb(!!ok)}catch(e){}};
  if(!ads.provider||!ads.rewardedUnitId)return done(false);
  if(typeof hasEntitlement==="function"&&(hasEntitlement("removeAds")||hasEntitlement("premiumPass")))
    return done(false); /* ad-free owners are never shown ads */
  const today=new Date().toISOString().slice(0,10);
  prefs.adRewards=prefs.adRewards||{day:today,count:0,last:0};
  if(prefs.adRewards.day!==today)prefs.adRewards={day:today,count:0,last:prefs.adRewards.last||0};
  if(prefs.adRewards.count>=(ads.dailyCap||5)){toast("📺 Daily rewarded-boost limit reached");return done(false)}
  if(Date.now()-prefs.adRewards.last<(ads.cooldownMinutes||30)*60000){
    toast("📺 Rewarded boost cooling down — try again later");return done(false)}
  loadAdSdk();
  const bridge=window.AlienAdsBridge;
  if(!bridge||typeof bridge.showRewarded!=="function"){
    toast("📺 Ads are configured but the ad SDK isn't loaded yet — no fake ad, no fake reward");
    return done(false)}
  let settled=false;const finish=ok=>{if(settled)return;settled=true;
    if(ok){prefs.adRewards.count++;prefs.adRewards.last=Date.now();savePrefs();
      ev("rewarded_complete",{provider:ads.provider})}done(ok)};
  setTimeout(()=>finish(false),90000);
  try{Promise.resolve(bridge.showRewarded({provider:ads.provider,unitId:ads.rewardedUnitId}))
    .then(finish).catch(()=>finish(false))}catch(e){finish(false)}}};

/* ---------- license keys + checkout return (server-verified only) ---------- */
function grantFromServer(list,source){(list||[]).forEach(k=>{
  if(typeof applyEntitlement==="function"&&typeof S!=="undefined"&&S)applyEntitlement(k,source);
  else{prefs.entitlements=prefs.entitlements||{};
    prefs.entitlements[k]={source,at:Date.now()};
    if(k==="premiumPass")prefs.premium=true;savePrefs()}})}
function redeemLicense(){const endpoint=CFG().licenseEndpoint;
  if(!endpoint){showModal("<h2>🔑 Redeem a license key</h2><p>License keys activate together "+
    "with checkout. When payments go live, keys from your receipt redeem here — "+
    "we never unlock paid features from an unverified key.</p>"+
    "<button class='primary big' onclick='closeModal()'>Got it</button>");return}
  showModal("<h2>🔑 Redeem a license key</h2>"+
    "<label>Key from your receipt<input id='licenseKey' maxlength='64' autocomplete='off' "+
    "placeholder='XXXX-XXXX-XXXX'></label>"+
    "<button class='primary big' onclick='submitLicense()'>Verify & activate</button>"+
    "<button class='choice' onclick='closeModal()'><b>Cancel</b></button>")}
function submitLicense(){const el=document.querySelector("#licenseKey"),
  key=(el?el.value:"").trim().toUpperCase();
  if(!/^[A-Z0-9][A-Z0-9-]{7,63}$/.test(key)){toast("⚠️ That key format doesn't look right");return}
  ev("license_redeem",{});
  fetch(CFG().licenseEndpoint,{method:"POST",headers:{"Content-Type":"application/json"},
    body:JSON.stringify({key})}).then(r=>r.json()).then(data=>{
      const granted=(data&&data.entitlements)||[];
      if(granted.length){grantFromServer(granted,"license-key");
        showModal("<h2>⭐ Activated</h2><p>"+escH(granted.join(", "))+
          " is now active on this device.</p><button class='primary big' onclick='closeModal()'>Play</button>");
        if(typeof render==="function"&&typeof S!=="undefined"&&S)render()}
      else toast("❌ Key not recognised — check your receipt")})
    .catch(()=>toast("Restore failed — check connection"))}
function handleReturnParams(){try{
  if(typeof URLSearchParams==="undefined"||!location.search)return;
  const q=new URLSearchParams(location.search);
  const ref=q.get("ref");
  if(ref&&!prefs.referredBy&&ref!==refCode()){prefs.referredBy=ref.slice(0,32);savePrefs();
    ev("referral_arrival",{});setTimeout(()=>toast("👽 A friend sent you — welcome to the Season"),800)}
  const product=q.get("product");
  if(q.get("checkout")==="success"&&product){
    prefs.pendingCheckout=product.slice(0,32);savePrefs();ev("checkout_return",{product});
    setTimeout(()=>showModal("<h2>🛍️ Payment received?</h2><p>Thanks for supporting Alien Season. "+
      "Tap <b>Restore purchases</b> to verify and activate — entitlements are confirmed "+
      "server-side, never from this link alone.</p>"+
      "<button class='primary big' onclick='closeModal();restorePurchases()'>↩️ Restore purchases</button>"+
      "<button class='choice' onclick='closeModal()'><b>Later</b></button>"),600)}
  if((ref||q.get("checkout")||q.get("utm_source"))&&window.history&&history.replaceState)
    history.replaceState(null,"",location.pathname)}catch(e){}}

/* ---------- landing / supporter section ---------- */
function landingHTML(){const cfg=CFG(),items=products(),
  donation=(cfg.support||{}).donationUrl,
  socials=Object.entries(cfg.socials||{}).filter(([,u])=>u);
  return "<section class='landing' aria-label='Premium, supporter and sharing'>"+
  "<div class='landing-head'><h2>👽 Free forever. Premium when you're ready.</h2>"+
  "<p>The full life sim is free and offline — no account, no paywall on the story. "+
  "Premium & Supporter packs fund development by Blxkhearted Xvn / XanForge. "+
  (items.some(i=>i.live)?"Checkout is live below.":"Checkout isn't live yet — join the waitlist and you'll be first to know. No fake purchases, ever.")+"</p></div>"+
  "<div class='shop-grid landing-grid'>"+items.map(it=>
    "<div class='shop-item'><b>"+it.icon+" "+escH(it.name)+"</b>"+
    "<p class='fine' style='text-align:left'>"+escH(it.desc)+"</p>"+
    "<div class='price'>"+(it.owned?"Owned ✓":escH(it.price))+"</div>"+
    (it.owned?"<button class='secondary' style='width:100%;margin-top:8px' disabled>Active on this device</button>"
      :"<button class='primary' style='width:100%;margin-top:8px' onclick=\"landingBuy('"+it.key+"')\">"+
       (it.live?"Buy — secure checkout":"Coming soon · join waitlist")+"</button>")+"</div>").join("")+"</div>"+
  "<div class='landing-box' id='waitlistBox'><h3>📬 Premium launch waitlist</h3>"+
  "<form onsubmit='return joinWaitlist(event)' novalidate>"+
  "<label>Email<input id='waitlistEmail' type='email' autocomplete='email' placeholder='you@example.com'></label>"+
  "<label>I'm interested in<select id='waitlistProduct'>"+
  items.map(it=>"<option value='"+it.key+"'>"+escH(it.name)+" · "+escH(it.price)+"</option>").join("")+
  "</select></label>"+
  "<input id='waitlistHp' type='text' tabindex='-1' autocomplete='off' aria-hidden='true' style='position:absolute;left:-9999px'>"+
  "<button class='primary big' type='submit'>Notify me at launch</button></form>"+
  "<div id='waitlistResult' aria-live='polite'></div>"+
  "<p class='fine' style='text-align:left'>One launch email. No spam. "+
  (cfg.waitlistEndpoint?"Your email goes only to the launch list."
    :"No email list is connected yet — submitting saves your interest on this device only and says so.")+"</p></div>"+
  "<div class='landing-box'><h3>💜 Support & share</h3>"+
  "<div class='landing-actions'>"+
  "<button class='primary' onclick='donate()'>"+escH((cfg.support||{}).donationLabel||"Support development")+
    (donation?"":" · coming soon")+"</button>"+
  "<button class='secondary' onclick='installGame()'>📲 Install app (free)</button>"+
  "<button class='secondary' onclick='redeemLicense()'>🔑 Redeem license key</button></div>"+
  "<p class='fine' style='text-align:left'>Sharing is the biggest free support: every friend who plays "+
  "brings Premium closer. Your share link carries your scout code <b>"+escH(refCode())+"</b>.</p>"+
  "<div class='landing-actions'>"+
  "<button class='secondary' onclick=\"shareGame('share')\">📤 Share game</button>"+
  "<button class='secondary' onclick=\"shareIntent('whatsapp')\">WhatsApp</button>"+
  "<button class='secondary' onclick=\"shareIntent('x')\">X</button>"+
  "<button class='secondary' onclick=\"shareIntent('telegram')\">Telegram</button></div>"+
  (socials.length?"<p class='fine' style='text-align:left'>Follow: "+
    socials.map(([n,u])=>"<a href='"+escH(u)+"' target='_blank' rel='noopener'>"+escH(n)+"</a>").join(" · ")+"</p>":"")+
  "<p class='fine' style='text-align:left'><a href='"+escH(cfg.privacyUrl||"privacy.html")+"'>Privacy</a>"+
  (cfg.supportEmail?" · <a href='mailto:"+escH(cfg.supportEmail)+"'>Support</a>":"")+
  " · Alien Season v"+escH(cfg.version||"6.1.0")+" · © Blxkhearted Xvn / XanForge</p></div></section>"}
function injectLanding(){try{
  const screen=document.querySelector("#createScreen");
  if(!screen||!screen.insertAdjacentHTML||document.querySelector(".landing"))return;
  screen.insertAdjacentHTML("beforeend",landingHTML());ev("landing_view",{})}catch(e){}}
/* enrich the in-game store with share / donate / redeem */
if(typeof storeMenu==="function"){const _origStore=storeMenu;
  window.storeMenu=function(){_origStore();try{
    const body=document.querySelector("#modalBody");
    if(body&&body.insertAdjacentHTML)body.insertAdjacentHTML("beforeend",
      "<button class='choice' onclick='redeemLicense()'><b>🔑 Redeem license key</b><small>"+
      (CFG().licenseEndpoint?"Verify a key from your receipt":"Activates with checkout")+"</small></button>"+
      "<button class='choice' onclick='donate()'><b>💜 "+escH((CFG().support||{}).donationLabel||"Support development")+
      "</b><small>"+((CFG().support||{}).donationUrl?"Tip the developer":"Coming soon")+"</small></button>"+
      "<button class='choice' onclick=\"shareGame('store')\"><b>📤 Share Alien Season</b><small>Free support that actually helps</small></button>")}
    catch(e){}}}

Object.assign(window,{shareGame,shareIntent,joinWaitlist,landingBuy,donate,
  installGame,redeemLicense,submitLicense,landingHTML});
handleReturnParams();
if(typeof document!=="undefined"&&document.querySelector)injectLanding();
})();
