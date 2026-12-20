# JENSEN'S DOWNFALL — Version 3.5.1

Mobile-first tower-defense game for iPhone/iOS and Android (Safari, Chrome and installable PWA), with German and English language support.

## Maps
- **Wall Street — Financial District:** 50 waves, normal difficulty, up to 5 towers per hero type. Final boss: **The Market Maker**.
- **Silicon Valley — Tech Corridor:** 100 waves, hard difficulty, up to 4 towers per hero type. Final boss: **The Singularity**.
- Enemy movement follows the road centerline; placement is restricted to buildable areas beside the road.
- The final boss must be defeated to win. If it reaches the exit, the mission is lost.

## Heroes and abilities
- **Donald Trump — Missile Artillery:** area damage from a visible multi-missile strike.
- **Jensen Huang — Sentinel Scan:** marks, damages and slows a group of enemies.
- **Elon Musk — Robot Swarm:** autonomous attack bots hit multiple targets and cause splash damage.
- Each hero has six levels in Power, Speed and Range.

## Gameplay
- German / English switch, FAQ on the main menu and inside Settings.
- Language and sound controls are consolidated in the gear menu.
- Auto-wave, 1×–5× game speed, pause, autosave and resume.
- Enemy roster includes Agents, Runners, Heavy units, Hackers, Stealth, Drones, Helicopters and Jets.
- Bosses every ten waves; two distinct animated final bosses.
- Final-boss health, shield windows and tower disruption tuned down from v3.4 to make both finales challenging but fair.

## Market ticker
- Animated **MARKET LIVE** ticker with green positive and red negative percentage moves.
- Symbols include NVDA, AMD, AVGO, MU, GOOGL, MSFT, AMZN, META, ORCL, ARM, TSM, PLTR, TSLA, ANT (Anthropic) and SPCX (SpaceX).
- Percentage movement is simulated in-game, not live financial data. The animated candlestick overlay previously drawn over the map has been removed.

## Upload to GitHub Pages
Upload the contents of this folder to the repository root (`main`). Keep `index.html` in the root. Existing same-named files are replaced; new files are added. This package has a flat structure and no nested project folder.


## Version 3.5.1
- Victory report now names the defeated final boss.
- Removed the visible SIM badge from the MARKET LIVE strip.
- Tower placement is committed on pointer release, matching the final finger position.
- Added distinct artillery, scanning, and short-lived robot-swarm impact effects.
- Disabled pinch and double-tap browser zoom on mobile.
