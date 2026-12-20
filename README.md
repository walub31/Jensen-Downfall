# JENSEN'S DOWNFALL — Version 3.3.0

Mobile-first, bilingual tower-defense game.

## Maps
- **Map 1 — Wall Street:** 50 waves, normal difficulty, starting resources: 850 cash / 120 lives, up to 5 towers per hero type (15 total).
- **Map 2 — Silicon Valley / Tech Corridor:** 100 waves, hard difficulty, starting resources: 780 cash / 105 lives, up to 4 towers per hero type (12 total).

## Difficulty and enemy systems
- Enemy health scales non-linearly with each wave; Map 2 has a higher difficulty multiplier and more expensive upgrades.
- Enemy groups get denser and faster as waves advance.
- Ground agents follow the drawn road route; drones, helicopters and jets use animated airborne movement along the route.
- Bosses appear every 10 waves, with Juggernaut, Shadow Director, Sky Commander and Iron Warlord variants.
- Hacker units can temporarily disrupt nearby towers; heavy units have armor; runners and stealth agents have different movement profiles.

## Main systems
- German / English language dropdown.
- Six upgrade levels per path: Power / Speed / Range (Stärke / Schnelligkeit / Reichweite).
- Per-hero tower limits with live counters and disabled selection when a type is capped.
- Auto-wave, 1×–5× game speed, pause, sound effects, music, auto-save and resume.
- Animated market ticker: NVIDIA, Tesla, Alphabet, Broadcom, Micron and Anthropic AI Watch. It displays company symbols, not live financial quotes.

## Files
- `index.html` — game and UI
- `map_new_york.jpg` — Wall Street map
- `map_silicon_valley.jpg` — Silicon Valley / Tech Corridor map
- Character portraits, PWA icons and `manifest.json`

## GitHub Pages
Upload the contents of this folder to the repository root (`main`). `index.html` must stay in the root. Existing same-named files are replaced; new files are added. Older, unused map images from previous versions may remain in the repository but are not referenced by this build.
