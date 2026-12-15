# Upgrades

## v6.0.0 — Seasons & Legacy (implement-all pass)
- Beat Lab audio: generated WebAudio genre loops (12 families / 32 genres),
  UI SFX, volume/mute/music/SFX controls, now-playing bar. Offline, no samples.
- Story: 4 branching arcs × 4 chapters, flags, gates, bonuses.
- Store: Premium/Season Pass/Remove Ads/Supporter, entitlements + restore
  scaffolding (`restoreEndpoint`), waitlist, rewarded-ad hook — all honest
  coming-soon until checkout/ad accounts exist.
- Label HQ: name/scout/sign/develop/drop roster artists, weekly label
  income, reputation, negotiation leverage.
- Festival circuit: 8 festivals, lineups, headline slots, guarantee+merch
  −costs P&L, history, booking mail.
- Legacy: past-career archive, Hall of Fame, dynasty heir focus, carry-over.
- Async Arena: AS6 share codes (checksum), career comparison, metric
  challenges, pass-and-play duels. No fake server.
- Mods v2: validated safe schema, clamps, sample mods, title words/fan lines.
- Seasonal calendar: 12 monthly challenges, points, pass tiers.
- 94 actions (all energy-priced), 57 achievements, 32 quests, save migration.
- Android versionCode 9 / 6.0.0, same dev keystore (installs over v1.1+).

## v4.2.0 — 264-artist roster across 32 genres
- Roster 27 → 264 fictional artists: 27 hand-written seeds + 237 generated
  by a seeded PRNG (identical industry for every player), unique invented
  names, genre archetypes and skill biases. No real names/likenesses.
- 32 genres: Afrobeats, Amapiano, Hip-Hop, Trap, Drill, Pop, R&B, Soul,
  Gospel, Rock, Metal, Punk, Indie, Alt, Electronic, House, Techno,
  Drum & Bass, Jazz, Blues, Country, Folk, Reggae, Dancehall, Latin,
  Reggaeton, K-Pop, J-Pop, Classical, Highlife, Afroswing, Lo-fi.
- Tier pyramid: ~84 Bedroom, ~78 Rising, ~60 Buzzing, ~28 Established,
  ~10 Superstar, 4 Iconic at industry creation.
- Roster browser: live search (name/genre/archetype) + genre dropdown +
  tier filters; renders top 80 matches with a match count.
- Migration: existing saves keep their roster/bonds/features and are topped
  up to 264; yearly tick refills bedroom newcomers to keep 250+ active,
  retired legends pruned only beyond 340 total entries.

## v4.1.0 — 100⚡ variable-cost energy
- Replaced the 4-actions / flat-25⚡ model with a 100⚡ weekly pool
  (125⚡ premium), refilled to full every week.
- All 81 actions individually priced 5–38⚡ (20 distinct prices);
  single 18⚡, album 35⚡, promo 12⚡, hangout 6⚡.
- Buttons show ⚡ price, grey out with "need N more" when unaffordable;
  menu cancels and failed payments refund the exact price; boost is +50⚡.
- Energy bar replaces pips (turns orange under 20⚡); HUD shows ⚡ n/100.
- Old saves (0–4 actions / 25⚡ steps) migrate to the 100 pool.


## Shipped in v4.0.0 (weekly-loop premium UI + fictional roster)
- MLS-inspired original UI: 3-step creation (Identity/Origin/Destiny),
  intro sequence, HUD, Home/Studio/World/Social-Apps/Settings
- Weekly loop + Week in Review carousel + inbox mail + Artist Wrap
- Fictional roster (27 invented archetype artists, Bedroom → Iconic),
  feature requests/offers with fees, splits and chemistry, live rankings
- Destiny lifespan plans enforced; energy/cooldown/diminishing-return balance

## Shipped in v1.1.0 (premium cleanup)
- Premium visual pass: animated vinyl + equalizer hero, glass cards, gradient
  design system, energy pips, confetti, richer WebAudio jingles, haptics,
  reduced-motion support, focus-visible states
- **Quests**: 10 chapter goals with cash rewards + progress bars (Life/Legacy)
- **Achievements**: 18 trophies with unlock age (Legacy)
- **Release strategy**: custom/rerolled title, promo budget tiers
  (organic / indie / major), rival & contact features/collabs
- **Year recap card**: income, bills, royalties, fan-club, fans/fame/net-worth
  deltas, trending genre — dismissible, no modal interruption
- New actions: therapy, relocate city, genre pivot, brand deals, sync pitching,
  festival headline, fan club (recurring yearly income)
- People interactions: hang out / gift per person with bond bars
- 3 save slots (legacy save = slot 1), avatar picker, random name/stage name
- Discography certification badges (Gold/Platinum/Diamond), biggest-record
  callout, dual fans + net-worth history chart
- Space bar = age up; monthly-listener decay; university smarts gate fix

## Shipped in v2.0.0 (Full Blown expansion)
- Empire tab: team (manager/PR/security/entourage), 8 business types,
  employees, label empire, crypto, NFTs, jewelry, mansion, tour stamps
- Eras/seasons, fanbase tiers, fan comments, chart history, family tree
- Diss tracks/beef arcs, lyric battles, studio rhythm game, setlist builder,
  award ceremony, label bidding, world tour map, stream-farm risk
- Podcast/TV/voice/movies/biopic, politics/elections, faith, charity galas,
  mansion parties, scandals/court/prison/rehab, retirement/comeback,
  alien encounters, time capsules, mixtapes/deluxe/ghostwriting/production
  credits/sample clearing
- Avatar creator, 6 themes, Pidgin toggle, larger text, custom scenarios,
  daily challenge seed, mod packs, share legacy, local leaderboard
- 32 achievements / 16 quests / 60+ actions; APK+AAB v2.0.0 (code 3)

## Next feasible (no backend needed)
- Save-slot cloud export via share sheet / QR code transfer between phones
- Era system: debut / peak / comeback eras with different event pools
- Setlist builder for tours (pick songs, crowd reaction mini-game)
- Studio sessions mini-game: timing/rhythm tap for record quality
- Relationship depth: partner career, kids' talents, family tree view
- Rival beef arcs: multi-year storylines, chart battles week-by-week
- Award-show ceremony screen with nominees and acceptance choices
- Fashion/era cosmetics: avatar frames, profile themes (Premium)
- Daily challenge seed (same life for everyone that day, offline-comparable)
- Localization (Pidgin/EN toggle first), larger-text accessibility mode

## Needs accounts / money decisions (owner)
- Play Store: $25 dev account, private upload keystore, data-safety form
- Checkout links (Paystack/Flutterwave/Stripe) for Premium Pass in js/config.js
- Rewarded ads after ad-network approval (boost hook already wired)
- Optional leaderboard backend (would break pure-offline; keep opt-in)
- Licensed beat packs / real audio previews for releases


## v3.0.0 — Premium interface + full systems upgrade

- Artist Command Center with overall rating, focus planning, annual
  objectives, smart recommendations and combined risk level.
- Connected stress/burnout/creativity/momentum/reputation/loyalty/credit
  systems with action, release and yearly effects.
- Derived life-balance, release-readiness, financial, relationship,
  empire and catalogue-momentum scores.
- Automatic legacy timeline and additional achievements/quests.
- Backward-compatible save migration, per-slot backup and recovery.
- Premium mobile-first visual system: artist cover, floating docks,
  bottom navigation, glass panels and accessibility/interface controls.
