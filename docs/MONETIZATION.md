# Alien Season — Monetization activation guide (v6.1)

Everything is built and honest with **zero spend**. Activation is editing
**one file — `js/config.js`** — pasting real public links, then redeploying.
Empty value = that feature shows "coming soon" / waitlist. Nothing fakes a
purchase, an ad, or an entitlement. Never put secret keys in `config.js`
(it is public).

## What is already live (no accounts needed)

- **Landing / supporter section** on the create screen: Premium Pass $4.99,
  Season Pass $3.99, Remove Ads $2.99, Supporter Pack $9.99, each showing
  Buy only when its checkout link exists, otherwise "Coming soon · waitlist".
- **Waitlist capture**: validates email, honeypot anti-bot, records interest
  per product. With no endpoint configured it saves on-device only **and
  says so** (no silent fake signup).
- **Share / viral loop**: Web Share API + copy fallback, WhatsApp/X/Telegram
  intents, per-device scout `?ref=` code + UTM tags, legacy shares carry the
  playable link, referral arrivals are recorded locally (no promised reward).
- **Install prompt**: real `beforeinstallprompt` when the browser offers it,
  honest Add-to-Home-Screen instructions otherwise (incl. iOS Safari).
- **SEO / social**: Open Graph + Twitter cards, canonical, JSON-LD VideoGame
  (free offer), `robots.txt`, `sitemap.xml`.
- **Rewarded-ad readiness**: `window.AlienAds.showRewarded(cb)` with daily
  cap (5) + cooldown (30 min), ad-free owners never see ads, 90s timeout,
  reward only on a verified completion callback.
- **Entitlement scaffolding**: device restore, checkout-return handling
  (`?checkout=success&product=premiumPass` prompts Restore — never grants
  from the URL), license-key redemption UI. Grants only ever come from a
  configured server endpoint response.

## Owner inputs needed (in priority order)

### 1. Checkout links (turns the store on) — free to create
Create one **payment page/link per product** and paste into
`config.checkout`. Options that work from Nigeria with no upfront fee
(verify current terms/fees/KYC yourself before choosing):
- **Paystack** Payment Pages, or **Flutterwave** Payment Links — set the
  amounts to match `config.prices` (or edit `prices` to your NGN amounts).
- Alternatives: Stripe Payment Links / Gumroad (availability varies).
Set each link's post-payment redirect, if offered, to:
`https://alien-season.vercel.app/?checkout=success&product=premiumPass`
(swap the product key per link). Buyers then tap **Restore purchases**.

### 2. Donation link (optional, free)
A Paystack/Flutterwave tip page, Ko-fi, or Buy Me a Coffee URL →
`config.support.donationUrl`. Until then the button routes to the
Supporter Pack waitlist.

### 3. Waitlist email endpoint (optional, free tiers exist)
A form endpoint that accepts a JSON POST `{email, product, ref, source}`
(e.g. Formspree / Getform / Buttondown) → `config.waitlistEndpoint`.
Or set `config.supportEmail` and the waitlist becomes a pre-filled email
the player sends. Update `privacy.html` wording when you connect a list.

### 4. Restore / license backend (needed to actually deliver paid unlocks)
Checkout links alone take money; something must verify payment before the
game unlocks Premium. Smallest honest setup: a tiny serverless function
(e.g. on Vercel) that receives the provider's **webhook** (verify its
signature with the provider secret — server-side only), records the
purchase, and answers:
- `restoreEndpoint`: `POST {pending, known}` → `{entitlements:["premiumPass"]}`
- `licenseEndpoint`: `POST {key}` → `{entitlements:[...]}` (keys emailed
  to buyers, single-device or account-bound as you prefer)
Do not launch paid checkout publicly until this verification exists —
otherwise buyers pay and nothing unlocks.

### 5. Ads (only after network approval)
Apply to an ad network (AdMob for the Android build; an H5 games network
for web). On approval set `config.ads.provider`, `rewardedUnitId`
(and `sdkScriptUrl` if web), and load a bridge exposing:
```js
window.AlienAdsBridge = {
  // resolve true ONLY after the rewarded ad fully completes
  showRewarded: ({provider, unitId}) => Promise<boolean>
};
```
In the Android wrapper this bridge calls the native AdMob rewarded API.
Update the privacy policy + Play data-safety form before ads go live.

### 6. Google Play (when ready to spend)
- $25 one-time Play Console developer account (owner decision — not spent).
- Generate a **private upload keystore**, keep it + passwords backed up
  offline, never commit it. Current APK/AAB use the dev keystore
  (sideload/testing grade only).
- Signed AAB, store listing, privacy policy URL
  (`https://alien-season.vercel.app/privacy.html`), data-safety form
  (no data collected by default; declare ads/analytics if enabled),
  content rating, and Play Billing if selling inside the Play build
  (external checkout links inside a Play app can violate Play policy —
  use Play Billing there, keep web checkout on the web build).

## Pricing notes
Prices are display-only in `config.prices`; the checkout link is the
source of truth for what is charged — keep them in sync, and consider
NGN pricing for the home audience once a local provider is connected.
