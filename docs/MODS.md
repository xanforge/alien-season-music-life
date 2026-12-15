# Mod packs v2 — safe schema

Mods are JSON files. No code ever runs: unknown fields are stripped,
multipliers are clamped, strings are length-capped.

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
