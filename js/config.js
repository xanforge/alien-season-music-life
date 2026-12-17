// ============================================================
// Alien Season — monetization configuration (THE one file to edit)
// ------------------------------------------------------------
// OWNER ACTIVATION: paste real links below and redeploy. That is the
// only change needed — every button in the game reads from here.
// Empty string = feature honestly shows "coming soon" / waitlist.
// NEVER put secret keys (sk_..., API secrets, webhook secrets) here:
// this file is public. Only public checkout/donation page links.
// Full step-by-step: docs/MONETIZATION.md
// ============================================================
window.ALIEN_SEASON_CONFIG = {
  version: "6.4.0",
  siteUrl: "https://alien-season.vercel.app/",

  // 1) CHECKOUT LINKS — create one payment link per product, e.g.
  //    Paystack Payment Pages / Flutterwave Payment Links /
  //    Stripe Payment Links / Gumroad. Paste the public URL.
  checkout: {
    premiumPass: "",   // $4.99 one-time: 125⚡ max energy (100 free) — the whole benefit
    seasonPass: "",    // $3.99: +50% cash bonus on seasonal challenge claims
    removeAds: "",     // $2.99
    supporterPack: ""  // $9.99 cosmetics + name in credits
  },
  // Display prices (keep in sync with what the checkout link charges).
  prices: {
    premiumPass: "$4.99", seasonPass: "$3.99",
    removeAds: "$2.99", supporterPack: "$9.99"
  },

  // 2) DONATIONS / TIPS — e.g. a Paystack/Flutterwave tip page,
  //    Ko-fi, Buy Me a Coffee. Empty = "coming soon" (no fake button).
  support: {
    donationUrl: "",
    donationLabel: "Support development"
  },

  // 3) WAITLIST / EMAIL CAPTURE — POST {email, product, ref, source}
  //    as JSON. Works backend-free with a free form endpoint such as
  //    Formspree / Getform / Buttondown embed endpoint. Empty = the
  //    email is kept only on the player's device and the UI says so.
  waitlistEndpoint: "",
  // If set (and no waitlistEndpoint), waitlist offers a pre-filled
  // email the player sends themselves. Also shown as support contact.
  supportEmail: "",

  // 4) REWARDED ADS — set after an ad network approves the app
  //    (e.g. AdMob via the Android wrapper, or an H5 games network).
  //    The SDK bridge contract is in docs/MONETIZATION.md; until a
  //    bridge is loaded, rewarded boosts honestly say "coming soon".
  ads: {
    provider: "",        // e.g. "admob" / "adsense-h5"
    rewardedUnitId: "",
    bannerUnitId: "",
    sdkScriptUrl: "",    // optional: public SDK script to lazy-load
    dailyCap: 5,         // max rewarded boosts per day per device
    cooldownMinutes: 30  // min gap between rewarded boosts
  },

  // 5) ENTITLEMENT RESTORE / LICENSE KEYS — optional tiny backend:
  //    restoreEndpoint: POST {pending, known} -> {entitlements:[...]}
  //    licenseEndpoint: POST {key}          -> {entitlements:[...]}
  //    Empty = restore explains it activates with checkout and
  //    never fake-grants. Verification must happen server-side.
  restoreEndpoint: "",
  licenseEndpoint: "",

  // 6) OPTIONAL privacy-friendly analytics (POST JSON events).
  analyticsEndpoint: "",

  // 7) SOCIAL LINKS shown on the landing section (empty = hidden).
  socials: { x: "", instagram: "", tiktok: "", youtube: "" },

  privacyUrl: "privacy.html"
};
