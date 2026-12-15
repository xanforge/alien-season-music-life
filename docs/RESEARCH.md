# Research notes — life sim × music career (genre mechanics)

Studied public walkthroughs/guides for the genre before building. Mechanics
below are genre conventions, re-implemented originally (no copied text,
names, art, or assets).

## Life-sim loop (BitLife-style guides)
- Start at birth with randomised core stats (happiness, health, smarts,
  looks); hidden karma; one "Age" tap = one year.
- Age-gated activities: study/library/gym/meditate in childhood; education
  ladder gates careers; relationships (parents → dating → marriage → kids);
  money via salary, assets, inheritance; health declines with age; death
  and legacy/reincarnation close the loop.
- Random yearly events with choices keep runs fresh; stats gate outcomes.

## Music career (BitLife Musician + music-life sims)
- Train voice (from ~8) / instruments (from ~6) yearly to max skill bars
  before auditioning at 18; solo vs band; genre locked by contract.
- Labels offer advance + royalty split + term; releases limited per year
  (single/album/live), quality scales with skill; gold/platinum/diamond by
  sales; concerts and especially tours drive popularity and income; fame
  decays if you stop releasing.
- Deeper music sims add: songwriting/production skills, studio upgrades,
  promo/radio/video, chart competition vs rivals, trending genres,
  contracts with fine print, merch, sync placements, awards, catalogue
  royalties decaying over time, fanbase conversion.

## What Alien Season implements
Birth→death life loop + 4 life stats + 5 music skills + traits; yearly
actions budget; education/jobs; relationships/family; releases with
quality = skills+studio+trend; streams/charts/certifications/royalties;
4 label tiers + independent route + buyout; gigs/tours/merch/promo/social;
rivals + yearly genre trend; choice events; awards; investments/assets/
debt; legacy score + child generation inheritance; offline saves;
monetization hooks (premium pass, remove ads, supporter pack, rewarded
boost) with honest "coming soon" until checkout/ads are configured.

## Sources consulted (2026-12-15)
- BitLife beginner/mechanics guides (playvizo, playbitlifegame, jjaemu)
- BitLife musician/singer guides (lifesim.com, gamingroute, tryhardguides)
- Music-life sim store pages (Starlight, Void Musician, Music Star) and
  Life Simulator musician wiki — for feature scope comparison
