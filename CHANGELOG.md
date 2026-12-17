# Changelog — Alien Season

## v6.4.0 — Feel / Depth / Retention + all-mods activation
- Mods are now fully multi-select: **Activate ALL mods**, **Deactivate all**,
  per-category activate/clear, and per-pack toggle on every click, with a
  clear active count (n/23) in the Mods screen and home card. Everything
  stacks; multipliers stay clamped (stream/fan 0.60–1.60, costs 0.70–1.80)
  even with all 23 on. Town/genre/trend follow the last pack switched on.
  Old single-select saves migrate with their packs still on.
- Feel (`js/v64.js` wrapper, old saves migrate via `S.v64`): WebAudio synth
  sound design — UI clicks, crowd swells, chart-rise sting, optional studio
  ambience (room tone + soft keys) — with mute/volume/UI/ambience controls,
  respecting existing audio prefs and autoplay (starts only on user tap).
  Animated tab/modal transitions (reduced-motion respected), avatar mood
  reactions, and deterministic procedural SVG cover art generated per
  release and saved on the record.
- Depth: rival artists release against you in a weekly chart battle
  (positions, history, battle wins); diss action with beef heat and a
  guaranteed rival reply drop. Producer system: 8 fictional producers,
  chemistry that improves records, weekly beat auctions with rival
  counter-bids, sample-clearance risk that can settle or pull streams
  after release. Fanbase segments (day-ones vs casuals, loyalty vs hype)
  with weekly churn/conversion and fan-meet/hype-stunt tradeoffs.
  Contracts readable and negotiable clause by clause (advance, royalty,
  term, masters, creative control, marketing, 360, exit) with leverage
  and walk-away risk; signed terms drive the real royalty/recoup engine.
- Retention: real-calendar daily streak rewards, weekly challenge seasons
  with season points, friend challenge codes with checksum result codes
  (AS64C/AS64R), honest local drop reminders via Notification permission
  (no server push exists — fires when the app/PWA is open or next opened),
  and a checksum save transfer code (AS64S) honestly labelled as device
  transfer, not cloud. First-10 feedback hook: consenting aliases enter
  the industry as NPC rivals.
- Polish: 360px small-phone CSS pass; Season HQ home card.
- Money unchanged and honest: checkout/ads/supporter config remains empty
  until payment/AdMob exists. Service worker cache v16 (+js/v64.js),
  Android versionCode 15.

## v6.3.0 — Mod Packs expansion
- 23 free, playable, stackable packs in `js/v63.js` (wrapper module, minimal
  core edits): 4 Era, 5 City, 5 Genre, 5 Story (4-stage multi-week arcs),
  4 Gameplay (Hard, Manager, Label Boss, Speedrun 52 Weeks). One active per
  Era/City/Genre/Story category (replacing within category), Gameplay and
  cosmetics stack; conflicts documented in the Mods screen and docs/MODS.md.
- Economics: stream-rate/reach, fan-gain and cost multipliers hook the real
  engines and stack-clamp (stream/fan 0.60–1.60, costs 0.70–1.80); city/hard
  weekly costs, manager commission and label-boss income/upkeep tick weekly.
  Seeded stacked-packs casual sim asserts year-1 fans/cash stay in sane
  bands; no-pack multipliers are identity, so v6.2.1 balance is untouched.
- Custom genre/artist/event creators with clamped effects and checksum
  share codes (AS63G/AS63A/AS63E), re-validated on import.
- Cosmetics: cover styles, avatar outfits, studio themes, UI skins incl.
  BX Blackout (CSS variables), milestone soundtrack unlocks linking the
  existing soundtrack. Selections persist in `S.v63`.
- Mods screen reachable from Home/World/Settings cards and Social actions;
  pending pack/story events surface there. Old saves migrate silently.
- Service worker cache v15 (+js/v63.js), Android versionCode 14.
  Monetization config remains honestly empty; all packs are free.

## v6.2.1 — Balance & truth patch
- Killed the exponential economy: release reach and stream→fan
  conversion now scale sub-linearly (sqrt / power curve), catalogue
  weekly streams are a decaying slice of each record's debut spike
  with a hard lifetime tail cap (75% of debut), weekly/yearly fan
  churn grows with fanbase size, and the fame floor from fans alone
  is capped. Social/promo/tour/merch/fan-club/open-verse gains moved
  from % of audience to sqrt scaling; lifestyle burn scales with fame.
- Singles: one every 4 weeks (visible cooldown + price in Studio).
  The first single is quest-funded ($0 base cost) on every origin and
  difficulty — Street Hustle and Extreme keep their identity without
  being locked out of releasing. Promo/collab extras still cost.
- Truth fixes: label offers now say "You get X% artist royalty"
  (matching signing/economics); Premium copy says exactly what it
  does (125⚡ max energy vs 100 free — no exclusive traits exist);
  season-pass tiers no longer promise unclaimable dollar rewards
  (the real Season Pass benefit is +50% cash on seasonal challenge
  claims); Alt added to the playable genre list; corrupted prefs
  JSON can no longer crash startup; the old-save energy rescale is
  one-time (flag-gated) so it cannot be farmed as a refill.
- Balance regression test: seeded casual sim (day job, weekly
  16 Bars/social/write, single on cooldown, monthly gig) asserts
  year-1/year-5 fans and cash stay in documented sane bands, plus
  cooldown, label-copy and first-single-free assertions.
- Service worker cache v14. Saves migrate silently (catalogue tail
  fields backfilled; old inflated catalogues decay instead of
  compounding). Monetization config remains honestly empty.

## v6.2.0 — First Week / Dev-to-Artist
- First-week goals checklist on Home (record a demo, release a record,
  gain 100 fans, finish a week) with progress, first-action guidance,
  and dismissal persisted in the save. Veteran saves migrate silently.
- New dev-to-artist content in the existing action/energy system:
  Daily 16 Bars (⚡7, weekly streak + milestones), Open Verse collab
  (⚡12, 4-week cooldown), Static In My Shadow era story beat (⚡9,
  three choices). New achievements and quests for each.
- Week in Review share card: screenshot-friendly BX card with artist
  name, week stats and itch + alien-season.vercel.app/links URLs;
  Web Share API with copy-text fallback. No external libraries.
- QoL/accessibility: 44px+ tap targets, small-text contrast fixes,
  stat values now show Low/Building/Strong/Elite with meter ARIA.
- Service worker cache bumped to v13. Saves backward compatible
  (silent migration); soundtrack, Gold Record Easter egg and /links
  intact. Monetization config remains honestly empty until real
  checkout/ads links are pasted into js/config.js.

## v6.1.1
- Mobile viewport overflow fix (Android WebView wide-viewport mode +
  web layout hardening). Soundtrack card, Gold Record lyric Easter
  egg, and /links page.

## v6.1
- Monetization & growth layer: landing/supporter section, waitlist,
  share/referral loop, install prompt, SEO/social meta, rewarded-ad
  bridge readiness, license-key + checkout-return scaffolding.
  Entitlements grant only from a configured server endpoint.

## v6.0 — Seasons & Legacy
- Beat Lab audio, branching story arcs, own-label depth, festival
  circuit, legacy archive/Hall of Fame, async share-code challenges,
  mod packs v2, seasonal calendar, honest store scaffolding.
