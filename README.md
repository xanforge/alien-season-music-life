# Alien Season — Music Life Sim

An **original** life-and-music simulation game by **Blxkhearted Xvn / XanForge**.
Live a whole life — birth to legacy — while building a music catalogue:
train your craft, release singles and albums, chase charts and certifications,
read label contracts, tour, build relationships, survive fame, and pass the
name to the next generation.

> Inspired by the life-sim + music-career genre. All names, text, art and
> mechanics in this project are original. Not affiliated with BitLife,
> Candywriter, or any music-simulator publisher.

## Play

- **Web / PWA:** open `index.html` (or the deployed site), install to home
  screen, works **fully offline** after first load.
- **Android:** install the APK from Releases / `dist/` (offline, saves on device).

## Features

### v3.0 — Premium interface + full systems upgrade
- **Artist Command Center**: overall S–E rating, annual focus (Craft/Fame/
  Money/Health/Family/Empire), smart recommendations and risk level
- **Connected life systems**: stress, burnout, creativity, momentum,
  reputation, audience loyalty and credit respond to actions, releases,
  debt, fame, scandal, recovery and focus every year
- **Annual objectives**: three contextual goals with progress and cash
  rewards, regenerated around age, state and chosen focus
- **Health scores**: life balance, release readiness, financial health,
  relationship health, empire health and catalogue momentum
- **Legacy timeline**: automatic milestones from first record to empire,
  family, certifications and millionaire status
- **Save integrity**: v1/v2 migration, previous-save backup per slot and
  automatic recovery if the primary save is corrupted
- **Premium mobile interface**: artist cover card, floating age dock,
  bottom icon navigation, glass command dashboard, larger touch targets,
  density/high-contrast/reduced-motion/haptics controls, keyboard tabs 1–7
- 40 achievements and 22 quests; still fully offline

### v2.0 — Full Blown expansion
- **Empire tab**: manager/PR/security/entourage team, businesses (fashion,
  perfume, restaurant, sports team, podcast network, film studio…),
  employees, your own label signing artists, crypto, NFT drops, jewelry,
  mansion/penthouse, tour city stamps
- **Eras & seasons**, fanbase tiers, fan comments, chart history, family
  tree with partner careers + kids' talents
- **Beefs**: diss tracks, lyric battles, fan wars; **scandals** with court,
  fines, prison and rehab; retirement + comeback arcs
- **Beyond music**: podcast/streaming, TV, voice acting, movies, biopic,
  politics & elections, faith/community, charity galas, mansion parties,
  alien encounters, time capsules
- **Craft**: mixtapes, deluxe/remix, ghostwriting, production credits,
  sample clearing, setlist builder, studio rhythm mini-game, award
  ceremony, label bidding wars, world tour map, risky stream farms
- **Customisation**: avatar creator, 6 themes, Pidgin/English toggle,
  larger-text mode, custom scenarios, daily challenge seed, mod pack
  import/export, share-your-legacy, local leaderboard
- 40 achievements, 22 quests, 60+ actions — still fully offline


- Whole-life sim: childhood, school, university, jobs, love, marriage, kids,
  health, ageing, death, next-generation inheritance
- Stats (happiness/health/smarts/looks) + music skills (voice, instrument,
  writing, production, stage), traits, difficulty, hometowns, 8 genres
- Releases with quality model: skills + studio + yearly genre trend →
  streams, chart peak, royalties, Gold/Platinum/Diamond certifications
- Label deals: advances vs royalty cuts, contract length, buyouts; or stay
  independent at 85% royalties
- Gigs, tours, merch, promo, social content, networking, rivals, random
  life events with choices, awards season
- Money: salary, royalties, investments, assets, bills, debt, brand deals,
  sync placements, festival headlines, fan-club memberships
- **Quests & achievements**: 22 chapter goals with rewards, 40 trophies
- **Release strategy**: custom titles, promo budgets, rival/contact collabs,
  genre pivots, relocation, therapy, per-person hangouts/gifts
- Year recap card, certification badges, biggest-record callout, dual
  fans/net-worth chart, avatar picker, random names, Space = age up
- **Fully offline saves**: 3 save slots (localStorage), export/import, autosave
- Monetization-ready: Premium Pass / Remove Ads / Supporter Pack checkout
  links + rewarded-ads hooks in `js/config.js` (empty = "coming soon",
  never fake purchases)

## Run locally

```bash
python3 -m http.server 8000   # then open http://localhost:8000
node tests/sim-test.js        # headless 90-year simulation test
```

## Build Android (APK/AAB)

Requires JDK 17 + Android SDK (platform 34, build-tools 34).

```bash
# sync web assets into the Android wrapper
rsync -a --delete --exclude android --exclude tests --exclude docs \
  ./ android/app/src/main/assets/www/
cd android
gradle assembleDebug bundleRelease   # APK + AAB
```

Release builds currently use the debug signing key for sideloading/testing.
Use a private upload keystore before Play Store submission — never commit it.

## Monetization setup

1. Create checkout links (Paystack / Flutterwave / Stripe Payment Links /
   Gumroad) and paste them into `js/config.js`.
2. For ads, get approved by an ad network, then set provider/unit IDs in
   `js/config.js` and wire the rewarded boost.
3. Play Store: $25 developer account, signed AAB, privacy policy URL
   (`privacy.html`), data-safety form (no data collected by default).

## License

All rights reserved © Blxkhearted Xvn / XanForge. Source is public for
proof-of-work and portfolio purposes; no copying, resale, or re-uploading
without permission.
