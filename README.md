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

### v6.3.0 — Mod Packs expansion (all free)
- **23 playable packs, stackable across categories** (one Era + one City +
  one Genre + one Story, plus any Gameplay packs and cosmetics; picking a
  new pack replaces the old one *within* its category): Era (90s Boom Bap,
  Blog Era, SoundCloud Era, Afrobeats-Fusion — trend lock + fresh-career
  start year), City (Lagos, Warri/Delta, London, Atlanta, Toronto — real
  hometown + weekly economics), Genre (Drill, Alté, Gospel Rap, Amapiano
  Crossover, Hyperpop — real genre + Beat Lab groove), Story (Prison Arc,
  Label War, Viral Dance, Award-Show Snub, Comeback — 4-stage arcs over
  multiple weeks), Gameplay (Hard Mode, Manager Mode, Label Boss Mode,
  Speedrun: 52 Weeks with timer/score/win-lose/share).
- Every pack changes stream/fan/cost economics (stack-clamped so the
  v6.2.1 balance bands hold), has 2+ unique choice events (story packs:
  4 stages) and flavour. Mods screen from Home/World/Settings cards or
  Social → Mod Packs v6.3. Persisted in `S.v63`; old saves migrate silently.
- **Custom creators**: custom genre pack (name, clamped stream/fan/cost
  multipliers, beat family, flavour + fan lines), custom artist (joins the
  fictional roster) and custom event (clamped effects) — each shareable via
  checksum codes (`AS63G/AS63A/AS63E…`), re-validated and re-clamped on
  import; tampered codes are rejected. No code ever runs.
- **Cosmetics (free)**: 6 cover styles, 8 avatar outfits, 5 studio themes,
  5 UI skins including **BX Blackout**, plus soundtrack unlocks tied to
  milestones (Gold Record, 16 Bars streak/Shadow era, first release, 10K
  fans, story completion, Speedrun win) linking the existing soundtrack.
- Packs are free — no fake paid packs; monetization config stays honestly
  empty. Full pack/conflict/economics reference: `docs/MODS.md`.

### v6.2.1 — Balance & truth patch
- **No more exponential economy**: release reach / stream→fan
  conversion scale sub-linearly, catalogue tails decay from each
  record's debut spike with a hard cap, fan churn grows with size,
  and the fame floor from fans is capped. A seeded casual-sim
  regression test keeps year-1/year-5 fans and cash in sane bands.
- **Singles**: one every 4 weeks (visible cooldown + price); the
  **first single is quest-funded ($0)** on every origin/difficulty.
- **Truth in copy**: label offers state your artist royalty %,
  Premium is exactly 125⚡ max energy (100 free), season-pass tiers
  promise no unclaimable dollars (real benefit: +50% cash on
  seasonal challenge claims), Alt is a playable genre, corrupted
  prefs can't crash startup, and the old-save energy rescale is
  one-time only. Old saves migrate silently.

### v6.2.0 — First Week / Dev-to-Artist (retention + reach)
- **First-week goals checklist** on Home: record a demo, release a record,
  gain 100 fans, finish a week — with progress bars, a clear first-action
  hint, and a dismiss button. Persisted in the save; veteran saves
  (8+ weeks in) migrate silently without the nag.
- **Dev-to-artist content**: **Daily 16 Bars** (⚡7, weekly streak with
  3/7/14/30-week milestones), **Open Verse collab** (⚡12, roster partner,
  4-week cooldown), and the **Static In My Shadow era** story beat (⚡9,
  three ways through) — all integrated into the existing action/energy
  system, with new achievements + quests.
- **Week in Review share card**: screenshot-friendly BX card (artist,
  week stats, top record, streak, itch + `/links` URLs) with Web Share
  API and copy-text fallback. No external libraries.
- **QoL/accessibility**: 44px+ tap targets (small buttons, carousel dots,
  modal close, soundtrack links), brighter small-text contrast, and
  clearer stat feedback (value + Low/Building/Strong/Elite + meter ARIA).
- Old saves migrate silently; soundtrack card, Gold Record Easter egg and
  `/links` unchanged. Checkout/ads config still honestly empty.

### v6.1 — Monetization & growth layer (zero-spend, honest)
- **Landing/supporter section** on the create screen (Premium $4.99 /
  Season $3.99 / Remove Ads $2.99 / Supporter $9.99), **waitlist email
  capture** (backend-free; on-device-only until an endpoint is set, and
  the UI says so), **donation placeholder**, **share/viral loop**
  (Web Share + WhatsApp/X/Telegram intents, scout `?ref=` codes, UTM),
  **install prompt** with iOS instructions, **SEO/social meta**
  (OG/Twitter/JSON-LD/robots/sitemap).
- **Rewarded-ad bridge readiness** (daily cap + cooldown, ad-free owners
  excluded, reward only on verified completion) and **license-key +
  checkout-return scaffolding** — entitlements grant only from a
  configured server endpoint, never from a click or URL.
- Activation = paste real links into `js/config.js` only.
  Owner checklist: `docs/MONETIZATION.md`.

### v6.0 — Seasons & Legacy (all feasible improvements)
- **Audio / Beat Lab**: original WebAudio loops generated on-device per genre
  (12 groove families covering all 32 genres — Afrobeats, Amapiano, trap,
  lo-fi…), UI sound effects, volume slider, mute / music / SFX toggles,
  floating now-playing bar. No samples, no copyrighted audio, offline.
- **Story arcs**: 4 branching arcs × 4 chapters (The First Door, The Fame
  Tax, Build the House, The Long Echo) with age/fame gates, 3 choices per
  chapter, persistent story flags and arc-completion bonuses (⚡9/chapter).
- **Monetization readiness**: store UI with Premium Pass, Season Pass,
  Remove Ads and Supporter Pack; entitlement scaffolding (device restore +
  optional `restoreEndpoint` in `js/config.js`), waitlist when checkout is
  empty, rewarded-ad hook (`window.AlienAds.showRewarded`) that honestly
  says "coming soon" until an ad network approves. No fake purchases —
  entitlements are never granted from a click alone.
- **Own-label depth**: name your label, scout & sign fictional roster
  artists (advance + 30% label cut, 3-year deals), develop them (⚡12),
  drop them with settlement, weekly roster streaming income, label
  reputation, and negotiate-with-labels leverage moves.
- **Festival circuit**: 8 fictional festivals across the year with lineups
  from the roster, support/main/headline slots by fame, guarantee + merch
  − costs P&L, history and in-season booking mail (⚡26 to play).
- **Legacy**: past-careers archive (device-persistent), Hall of Fame
  (your careers + industry icons + current run), dynasty heir focus
  (voice/pen/business) applied to the next generation, label + archive
  carry over on inheritance.
- **Offline multiplayer (honest)**: async share codes (`AS6.…` with
  checksum — tamper-evident) to compare careers and race fans/streams/
  legacy over 4–8 weeks, imported rival cards, W–L record, and local
  pass-and-play 8-week duels. No server, no fake matchmaking.
- **Mod packs v2**: safe validated schema (multipliers clamped 0.5–2,
  unknown fields stripped, no code execution), custom song-title words,
  fan lines, theme/era/trend, 3 one-tap sample mods (Lagos Nights,
  Bedroom Tapes, Stadium Arc), install/remove/export/import.
- **Seasons**: 12 monthly limited-time challenges with progress tracking,
  yearly refresh, season points and a free/premium season-pass track.
- 94 energy-priced actions, 57 achievements, 32 quests; old saves migrate.


### v4.2 — 264-artist roster, 32 genres
- **Roster expanded 27 → 264 fictional artists** (27 hand-written seeds +
  237 deterministically generated, same industry for every player), all
  invented names/archetypes — no real artist names or likenesses
- **32 genres**: Afrobeats, Amapiano, Hip-Hop, Trap, Drill, Pop, R&B, Soul,
  Gospel, Rock, Metal, Punk, Indie, Alt, Electronic, House, Techno,
  Drum & Bass, Jazz, Blues, Country, Folk, Reggae, Dancehall, Latin,
  Reggaeton, K-Pop, J-Pop, Classical, Highlife, Afroswing, Lo-fi — each
  with its own archetypes and skill biases
- Tier pyramid Bedroom → Rising → Buzzing → Established → Superstar →
  Iconic; roster browser gains **search + genre filter** (top 80 rendered)
- Old saves keep their artists/bonds and are topped up to the full industry;
  yearly bedroom newcomers keep 250+ active as legends retire

### v4.1 — 100⚡ variable-cost energy
- **Energy pool replaces action counts**: 100⚡ every week (125⚡ premium),
  refilled to full on Finish Next Week. Every one of the 81 actions has its
  own price (5–38⚡): family time 6⚡, voice lessons 10⚡, promo 12⚡,
  single 18⚡, album 35⚡, tour 30⚡, world tour 38⚡. Cheap moves stack,
  big moves drain; buttons show their ⚡ price and grey out when you can't
  afford them; cancelling a menu refunds its exact price; +50⚡ boost once
  a year; old saves migrate.

### v4.0 — Weekly-loop premium UI + fictional roster
- **3-step artist creation**: Identity (stage name, fanbase name, presentation,
  avatar/photo) → Origin (genre, region, start year/age, origin-story cards)
  → Destiny (lifespan plan: Natural / 27 Club / Tragic Legend / Exact Age,
  four difficulties, career preview), then a cinematic intro sequence
- **Weekly loop**: Finish Next Week, 100⚡ energy pool — every action costs a different amount (5–38⚡; single 18⚡, album 35⚡, promo 12⚡), refilled to full each week,
  cooldowns + diminishing returns, weekly catalogue streams/revenue, buzz,
  news ticker, and a **Week in Review** analytics carousel
- **Inbox mail system**: feature offers, playlist adds, interview invites,
  fan mail, chart movement and your yearly Artist Wrap
- **Home / Studio / World / Social-Apps / Settings** navigation with HUD
  (date, cash, energy, inbox badge), career-tier stage card and reach globe
- **Fictional artist roster**: 264 invented artists (v4.2) across archetypes
  (Bedroom Dreamer → Living Legend) in six tiers — Bedroom, Rising, Buzzing,
  Established, Superstar, Iconic — evolving weekly, retiring, and being
  replaced by newcomers. **Feature system**: request features (fee + royalty
  split + chemistry), accept incoming feature offers, climb the rankings.
  No real artist names or likenesses anywhere
- 17 original in-game apps (streaming, charts, social, critics, magazine,
  net-worth ledger), World hub (touring, label, awards, charts, jobs,
  festivals, management, cinema, investments…), grouped Settings
- 45 achievements, 25 quests; old saves migrate; still fully offline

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

### Soundtrack & links
- **Soundtrack — Blxkhearted Xvn** card in Settings (and on the create
  screen): *Alien* + *Static In My Shadow* on Audiomack/BandLab, external
  links only — no bundled audio. Earning the existing **Gold Record**
  achievement (first certification) unlocks a hidden lyric teaser from
  *Alien*, persisted in the save (`flags.alienLyricUnlocked`).
- **`/links`** (`links.html`): dark link page consolidating both tracks
  (Audiomack/BandLab/TikTok), the game, SEV Radar download, and socials.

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

See **`docs/MONETIZATION.md`** for the full owner checklist. Short version:
paste Paystack/Flutterwave/Stripe/Gumroad checkout links (plus optional
donation + waitlist endpoints) into `js/config.js` and redeploy — that one
file activates the store. A tiny webhook-verifying restore/license
endpoint is required before paid unlocks can be delivered honestly.
Play Store additionally needs the $25 developer account and a private
upload keystore (not spent/committed).

## License

All rights reserved © Blxkhearted Xvn / XanForge. Source is public for
proof-of-work and portfolio purposes; no copying, resale, or re-uploading
without permission.
