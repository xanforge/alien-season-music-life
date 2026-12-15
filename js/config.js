// Monetization + analytics configuration.
// Fill these in when store/payment accounts exist. Empty = feature shows
// "coming soon" instead of faking a purchase. Never put secret keys here.
window.ALIEN_SEASON_CONFIG = {
  version: "6.0.0",
  // Checkout links (e.g. Paystack / Flutterwave / Stripe Payment Links / Gumroad)
  checkout: {
    premiumPass: "",   // one-time: 125⚡ max energy, exclusive traits, no ads
    removeAds: "",
    supporterPack: "", // cosmetics + name in credits
    seasonPass: ""     // seasonal premium track
  },
  // Rewarded ads: set provider + unit id when an ad network approves the app.
  ads: { provider: "", rewardedUnitId: "", bannerUnitId: "" },
  // Optional privacy-friendly analytics endpoint (POST JSON events).
  analyticsEndpoint: "",
  // Entitlement restore service (POST {pending,known} -> {entitlements:[...]}).
  // Empty = restore explains it activates with checkout; never fake-grants.
  restoreEndpoint: "",
  supportEmail: "",
  privacyUrl: "privacy.html"
};
