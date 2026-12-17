# Mod packs — v6.3 expansion + v2 JSON schema

All packs are **free**. No fake paid packs; checkout config stays in
`js/config.js` and is untouched by mods.

## v6.3 packs (23, playable, stackable)

Open **Mods** from the Home/World/Settings card or Social → Mod Packs v6.3.
State persists in `S.v63`; old saves migrate silently.

**Stacking / conflicts**

- One active pack per **Era / City / Genre / Story** category — picking a
  new one replaces the old one *in that category*. Categories stack:
  Era + City + Genre + Story together is the intended full stack.
- **Gameplay** packs (Hard, Manager, Label Boss, Speedrun) all stack with
  each other and with everything else.
- **Cosmetics**: one selection per slot (cover / outfit / studio / skin).
- A **custom genre** occupies the Genre slot.
- City packs move your hometown for real; genre packs change your genre
  for real. Disabling a pack stops its multipliers/events but does not
  teleport you back or change your sound back — switch packs to move.
- Era packs lock the trending genre weekly; on a fresh career
  (weekIndex < 2) they also set the start year (1994 / 2008 / 2016 /
  2022). Mid-career the year is left alone so age/year never desync.
- Story progress is kept per arc when you switch story packs.

**Economics (balance-safe)**

Each pack has stream / fan / cost multipliers. They hook the real engines:
blended stream rate + audience reach, fan gains, and every `pay()` cost.
The stacked product is clamped — stream/fan 0.60–1.60, costs 0.70–1.80 —
so even the best legal stack stays inside the v6.2.1 sane bands (asserted
by a seeded stacked-packs casual sim in `tests/sim-test.js`). With no
packs on, multipliers are exactly 1. City/Hard packs also tick weekly
costs; Manager Mode pays weekly commission; Label Boss pays weekly roster
income minus upkeep.

| Category | Packs | Beyond multipliers |
|---|---|---|
| Era | 90s Boom Bap, Blog Era, SoundCloud Era, Afrobeats-Fusion | trend lock, fresh start year, 2 events |
| City | Lagos, Warri/Delta, London, Atlanta, Toronto | hometown, weekly economics, 2 events |
| Genre | Drill, Alté, Gospel Rap, Amapiano Crossover, Hyperpop | real genre + Beat Lab groove, 2 events |
| Story | Prison Arc, Label War, Viral Dance, Award-Show Snub, Comeback | 4-stage arc, stages unlock 2 weeks apart, completion bonus |
| Gameplay | Hard Mode | weekly burn + fan churn + meaner events |
| Gameplay | Manager Mode | fictional client: book gigs / develop / brand deals, 20% commission + weekly commission |
| Gameplay | Label Boss Mode | sign/develop/drop roster (max 6), advances, weekly income − upkeep |
| Gameplay | Speedrun: 52 Weeks | timer, score = fans/100 + streams/10K + cash/1K + fame×10 + records×15, target 350, win/lose at week 52, share text |

Pack/story events queue as **pending** (Mods card) and resolve through
choice modals; ambient pack events can queue every 2+ weeks. The
**Pack event** action (Social, ⚡10) forces one from your active packs.

## Custom creators + share codes

- **Custom genre**: name, stream/fan multipliers (clamped 0.70–1.40),
  cost multiplier (0.80–1.30), Beat Lab family, flavour + up to 3 fan
  lines. Applies immediately as your genre/trend.
- **Custom artist**: fictional stage name, genre, fame (1–80), fans
  (0–500K), face — joins the roster and can be featured.
- **Custom event**: title/description, two choices, cash effect
  (−$5K…$10K), fan effect (−2K…10K), fame (−5…5) — all clamped.
- **Share codes**: `AS63G.…` (genre), `AS63A.…` (artist), `AS63E.…`
  (event), base64url JSON + FNV checksum. Import re-validates and
  re-clamps every field, strips unknown fields, and rejects tampered or
  truncated codes. No code ever runs.

## Cosmetics + soundtrack unlocks (free)

6 cover styles, 8 avatar outfits (emoji), 5 studio themes, 5 UI skins
including **BX Blackout** (CSS variables, `body[data-skin="bx"]`).
Selections persist in the save and apply visibly (profile cover, avatar
outfit, studio accent, UI skin). Soundtrack unlocks are milestone-gated
(Gold Record → *Alien*; 7-week 16 Bars streak or Shadow era → *Static In
My Shadow*; first release; 10K fans; story-arc completion; Speedrun win)
and link the existing soundtrack pages. Nothing here is sold.

## Classic mod packs v2 — safe JSON schema

Mods are JSON files. No code ever runs: unknown fields are stripped,
multipliers are clamped, strings are length-capped. The v2 Mod Lab still
works alongside v6.3 packs (its cash/fan multipliers combine with pack
multipliers through the same engines).

| Field | Type | Notes |
|---|---|---|
| `name` | string ≤40 | required |
| `version` | number | schema version (2) |
| `author` | string ≤40 | credit |
| `description` | string ≤160 | shown in Mod Lab |
| `cashMult` | 0.5–2 | label/festival cash multiplier (clamped) |
| `fanMult` | 0.5–2 | fan-gain multiplier (clamped) |
| `theme` | gold/violet/emerald/crimson/mono/light | |
| `era` | Debut/Peak/Experimental/Comeback/Classic/Underground | |
| `trendGenre` | one of the 32 roster genres | sets trending genre |
| `songWordsA` / `songWordsB` | ≤12 words ≤20 chars | title generator words |
| `fanLines` | ≤8 lines ≤90 chars | fan comment pool |
| `startCash` / `startFans` | 0–50,000 / 0–100,000 | reserved for next life |

Sample mods ship in-game (Mod Lab): **Lagos Nights**, **Bedroom Tapes**,
**Stadium Arc**. Export your own setup from Mod Lab → Export mod pack.
