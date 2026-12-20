# JENSEN'S DOWNFALL — Version 3.5.4

Mobile-first tower-defense game for iPhone/iOS and Android (Safari, Chrome and installable PWA), with German and English language support.

## Maps
- **Wall Street — Financial District:** 50 waves, normal difficulty, up to 5 towers per hero type. Final boss: **The Market Maker**.
- **Silicon Valley — Tech Corridor:** 100 waves, hard difficulty, up to 4 towers per hero type. Final boss: **The Singularity**.
- Enemy movement follows the road centerline; placement is restricted to buildable areas beside the road.
- The final boss must be defeated to win. If it reaches the exit, the mission is lost.

## Heroes and abilities
- **Trump — Missile Artillery:** area damage from a visible multi-missile strike.
- **Jensen — Sentinel Scan:** marks, damages and slows a group of enemies.
- **Elon — Robot Swarm:** autonomous attack bots hit multiple targets and cause splash damage.
- Each hero has six levels in Power, Speed and Range.

## Gameplay
- German / English switch, FAQ on the main menu and inside Settings.
- Language, sound and FAQ controls are consolidated in the gear menu.
- Localized mission reports: boss name, wave count, results and buttons follow the selected language.
- Auto-wave starts the next wave immediately when the current wave ends (no inter-wave timer); 1×–5× game speed, pause, autosave and resume.
- Enemy roster includes Agents, Runners, Heavy units, Hackers, Stealth, Drones, Helicopters and Jets.
- Bosses every ten waves; two distinct final bosses.

## Market ticker
- Animated **MARKET LIVE** ticker with green positive and red negative percentage moves.
- Symbols include NVDA, AMD, AVGO, MU, GOOGL, MSFT, AMZN, META, ORCL, ARM, TSM, PLTR, TSLA, ANT (Anthropic) and SPCX (SpaceX).
- Percentage movement is simulated in-game, not live financial data.

## Upload to GitHub Pages
Upload the contents of this folder to the repository root (`main`). Keep `index.html` in the root. Existing same-named files are replaced; new files are added. This package has a flat structure and no nested project folder.

## Version 3.5.4
- Removed the “The Dark Market Presents” pre-title from the main menu; the game title stands on its own.
- Replaced all visible hero full names with **Trump**, **Jensen**, and **Elon**.
- Localized the full end-screen report, including its heading and both action buttons, in German and English.
- Updated app and header version labels to 3.5.2.

- Version 3.5.4: Auto-Wave no longer waits three seconds between waves; disabling Auto-Wave stops automatic continuation and returns control to the manual Start Wave button.


## PWA updates (Version 3.5.4)
- Registers `sw.js` with `updateViaCache: none` and keeps the filename stable so browsers can discover changed worker code.
- Checks `version.json` on launch, when the installed app returns to the foreground, and every 30 seconds while open.
- Shows an in-app **Update available** notice; tapping it saves the game, activates the waiting worker, and reloads the app without manually closing/reopening the Home Screen app.
- Uses network-first requests for the app shell and same-origin assets, with an offline fallback to previously fetched files. Version checks are never served from Cache Storage.
- The first installation of this updater requires the new V3.5.4 page to be loaded once; after that, future updates are detected in-app.
