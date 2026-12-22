# JENSEN'S DOWNFALL — Version 3.5.43

## Version 3.5.43
- Rebalanced both campaigns: **Wall Street is HARD (50 waves)** and **Silicon Valley is VERY HARD (100 waves)**.
- Increased enemy base health and late-wave scaling, raised wave sizes and tightened spawn pacing so tower count and late-game damage are challenged.
- Reworked the enemy roster cadence: runners, armored heavies, hackers, stealth infiltrators, drones, helicopters, saboteurs and (on Silicon Valley) jets appear earlier or more regularly.
- Added the **Saboteur** specialist. Its electronic jammer disrupts nearby towers for short bursts; hackers also use a stronger, more reliable disruption pulse.
- Regular bosses have higher health and class-specific durability. The Juggernaut and Iron Warlord are more resilient; Shadow Director and Sky Commander retain distinct roles.
- Final bosses have more health, stronger armor, more active shield phases and more frequent tower-disruption pulses. Their movement speed is tuned to keep a realistic damage window; Silicon Valley's final encounter can disrupt two nearby high-investment towers.
- Tuned Trump, Jensen and Elon base damage and power scaling modestly downward so upgrades, target priorities and hero combinations matter throughout both campaigns.
- Increased wave-clear and defeat rewards to keep the higher pressure financially playable.
- Reworked enemy canvas artwork with animated walking silhouettes and distinct spy/operative identities: tailored undercover agents, sprinting couriers, plated heavies, laptop-equipped hackers, hooded infiltrators, jammer saboteurs, drones, helicopters and jets.
- Final-boss pacing was fine-tuned after the first balance pass so both end encounters remain demanding but realistically clearable with a well-built defense.
- Preserved save format, campaign lengths, tower limits, maps, update checker and mobile/desktop layouts.
- Synchronized HTML metadata, runtime, service worker, version.json, visible version watermark and changelog to 3.5.43.

## Version 3.5.42
- Unified **Resume Game** and **Start New Game** as matching primary menu buttons.
- Both buttons now share identical flex sizing, width behavior, height constraints, spacing, padding, border, radius, typography and orange gradient styling.
- Removed the Resume-only sizing and bottom-margin class so it cannot make that button differ from Start New Game.
- Kept the Resume button's saved-game visibility logic unchanged.
- Synchronized HTML metadata, document title, runtime JavaScript, service-worker cache namespace, version.json, menu watermark and changelog to 3.5.42.
- No gameplay, maps, balance, saves, update-check UI or controls changed.

## Version 3.5.41
- Added a manual update center to the main menu and the in-game Settings screen.
- Both update panels display the installed app version and a clear status: not checked, checking, up to date, update available, server still deploying, offline, or check failed.
- When a newer version is found, the same control changes to **UPDATE NOW / JETZT AKTUALISIEREN** and starts the existing safe update flow.
- The version watermark at the bottom of the main menu is now populated from the runtime version, preventing a stale hard-coded label.
- Synchronized HTML metadata, document title, runtime JavaScript, service-worker cache namespace, version.json and changelog to 3.5.41.
- Preserved gameplay, maps, balance, saves, targeting and the calm green MARKET LIVE ticker.

## Version 3.5.40
- Fixed the version mismatch: the in-game JavaScript version, HTML metadata, version.json and service-worker cache namespace now all identify version 3.5.40.
- Reworked the in-app update action to recognize when the target service worker is already active instead of waiting indefinitely for a new waiting worker.
- Activation confirmation now checks both the page controller and registration's active worker, avoiding a missed controllerchange event.
- The update button returns a clear retry message when GitHub Pages or the connection is not ready; the current game remains open and the save is preserved.
- Preserved the calm green MARKET LIVE label and the existing scrolling ticker.
- No gameplay balance, map, tower, targeting, save-format or control changes.

## Version 3.5.39
- Removed the red pulsing animation, red border glow and red live indicator from the MARKET LIVE label.
- Restored a calm, static green label and indicator; the scrolling simulated market ticker and its positive/negative price colors remain unchanged.
- No gameplay, maps, balance, saves, controls or layout behavior changed.

## Version 3.5.38
- Verified and hardened per-tower targeting priorities for Trump, Jensen and Elon.
- FIRST deterministically chooses the living enemy furthest along the route; LAST chooses the living enemy least advanced on the route.
- STRONGEST now prioritizes maximum enemy health (enemy class strength), then remaining health, then route progress; this avoids switching away from a high-HP enemy class merely because it has already taken damage.
- Invalid or missing saved target modes normalize safely to FIRST; target modes remain persisted per tower.
- Target button now shows a clear description for the selected priority and gives feedback when cycled.
- Added a test-only deterministic target probe covering all three heroes and all three modes.
- Gameplay balance, maps, desktop/mobile layout and other controls unchanged.

## Version 3.5.37
- Added a dedicated desktop browser layout for mouse-driven PCs: a centered wide app shell, full-height game arena and a dedicated control sidebar.
- The desktop main menu uses a wide two-column layout with the selected JD branding banner and map cards.
- Existing pointer-event controls support desktop mouse selection, click-to-place, drag-and-drop hero placement, tower selection, upgrades, target mode, special ability, selling, wave start, auto-wave, speed and pause.
- Desktop browsers and desktop PWAs are allowed to use landscape; the portrait/rotation guard and orientation lock remain for touch-first compact phones/tablets.
- PWA manifest orientation changed to `any` so installed desktop builds are not forced into portrait.
- Mobile portrait layout, gameplay, map balance, saves and translations remain unchanged.

## Version 3.5.36
- Integrated the approved combined **JD Defense** emblem (silver JD monogram with the minimal green defense/target element) as the shared app and in-game icon.
- Replaced the main-menu hero with the exact user-selected dark data-center banner: server racks, green lighting and rising/falling stock candlesticks.
- Kept the banner artwork separate from the app icon; the square JD Defense master icon is used for the in-game header, startup screen, iOS touch icon, Android/PWA icons and browser icons.
- Kept the menu banner responsive and proportional on mobile screens. Gameplay, map balance, saves, settings, language behavior and controls are unchanged.


## Version 3.5.35
- Optically re-centered the JD AI-Core emblem inside its square app-icon artwork; the same centered icon is used in the main menu and in-game header.
- Centered the in-game “TOWER DEFENSE” subtitle directly beneath the JENSEN’S DOWNFALL title.
- Replaced the character/road menu backdrop with a restrained green-lit data-center, semiconductor-chip and rising stock-chart background.
- Refreshed iPhone, Android and browser icon assets from the approved original JD AI-Core design. Gameplay, map balance, saves and controls are unchanged.

## Version 3.5.32
- Added the original JD AI-Core emblem, generated specifically for Jensen’s Downfall from the approved eye/circuit visual direction.
- Replaced the NVIDIA-styled marks in the in-game header and main-menu brand panel with the same JD AI-Core asset.
- Added a full Jensen’s Downfall / Tower Defense lockup to the startup screen.
- Added purpose-built square app/PWA icons for iPhone, Android and browser installation.
- Removed the redundant bottom “GAME SPEED” toast; the in-map speed chip remains the single speed indicator.
- Existing gameplay, balancing, maps, saves, language behavior and controls remain unchanged.

## Version 3.5.31
- Centered the four top HUD stat cards; values use tabular numerals and shrink slightly only when a long value would overflow its card.
- Wall Street remains **NORMAL** and receives a modest late-wave ramp: enemy HP growth `.057` with exponent `2.9`, slightly more enemies per wave (`.90` spawn-count rate), and a gently tuned final boss curve. Early waves are almost unchanged.
- Silicon Valley remains **MEDIUM** with its existing balance unchanged.
- Both maps continue to start new games with **$1,000 cash** and **100 lives**; saved games are not reset.

## Version 3.5.28
- Standardized new-game starting resources on both maps: **$1,000 cash** and **100 lives** for Wall Street and Silicon Valley.
- Existing saved games are not reset; the new values apply when starting a new game.
- No other gameplay, map, balance, or layout changes.

## Version 3.5.26
- Updated the main-menu hero to match the NVIDIA-inspired in-game header: green NVIDIA badge, slim divider, JENSEN'S DOWNFALL title, and TOWER DEFENSE subtitle.
- Retained the existing subtle map-photo background and green market/candlestick accent in the hero panel.
- Kept map selection, hero strip, Resume / Start buttons, FAQ, Settings, version watermark, and all gameplay systems unchanged.

## Version 3.5.27
- Corrected the Settings language heading and helper text: German shows **SPRACHE** / **Deutsch oder Englisch**; English shows **LANGUAGE** / **Choose German or English**.
- Localized the language dropdown choices to **Deutsch / Englisch** in German and **German / English** in English, including the accessible label.
- No gameplay, map, layout, or control changes.

## Version 3.5.25
- Replaced the yellow JD header badge with a compact NVIDIA-inspired green eye badge and NVIDIA wordmark, matching the approved reference layout.
- Added a slim vertical divider between the NVIDIA badge and the game title.
- Kept `TOWER DEFENSE` as the only subtitle in the in-game header; version and copyright remain in the main-menu footer.

## Version 3.5.24
- Fixed the iPhone viewport-height issue that left a large unused area below the in-game controls.
- The app shell is now anchored to both the top and bottom of the webview instead of depending on a JavaScript height measurement that could be too short.
- Safe-area padding for the status bar and home indicator remains respected; the arena expands into the newly available height.
- Toast notifications remain absolutely positioned and do not shift the layout.
- Main-menu-only version and copyright display remains unchanged.

## Version 3.5.23
- Restored the game notification as an absolutely positioned overlay outside the flex layout; showing or hiding a toast no longer resizes or shifts the playfield.
- The Game Speed notification and all other toast messages remain visible without reserving extra layout space.
- Version and copyright remain exclusively in the main menu, stacked on two separate lines.
- Existing gameplay, maps, tower limits, and controls remain unchanged.

Mobile-first tower-defense game for iPhone/iOS and Android (Safari, Chrome and installable PWA), with German and English language support.

## Maps
- **Wall Street — Financial District:** 50 waves, normal difficulty, a gently increasing late-wave challenge, up to 5 towers per hero type. Final boss: **The Market Maker**.
- **Silicon Valley — Tech Corridor:** 100 waves, medium difficulty, up to 10 towers per hero type (30 total). Final boss: **The Singularity**.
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

## Version 3.5.12
- Removed the “The Dark Market Presents” pre-title from the main menu; the game title stands on its own.
- Replaced all visible hero full names with **Trump**, **Jensen**, and **Elon**.
- Localized the full end-screen report, including its heading and both action buttons, in German and English.
- Updated app, header, service-worker and version-check labels to 3.5.12.
- Auto-Wave starts the next wave immediately; disabling Auto-Wave returns control to the manual Start Wave button.


## PWA updates (Version 3.5.12)
- Registers `sw.js` with `updateViaCache: none` and keeps the filename stable so browsers can discover changed worker code.
- Checks `version.json` on launch, when the installed app returns to the foreground, and every 30 seconds while open.
- Shows an in-app **Update available** notice; tapping it saves the game, activates the waiting worker, and reloads the app without manually closing/reopening the Home Screen app.
- Uses network-first requests for the app shell and same-origin assets, with an offline fallback to previously fetched files. Version checks are never served from Cache Storage.
- The first installation of this updater requires the new V3.5.6 page to be loaded once; after that, future updates are detected in-app.

## Responsive controls (Version 3.5.12)
- Responsive viewport-height sizing using the live visual viewport for iOS Safari/PWA and Android Chrome.
- Layout uses the available screen height and adapts across compact phones, large phones and tablets while respecting safe areas.
- Heroes can be press-dragged directly from the selection cards onto a valid map build zone; the previous tap-to-select then tap-to-place method remains available.
- Drag preview follows the finger and keeps the existing green/red placement validation.


## Version 3.5.12
- Removed the small tower-count badges beneath Trump, Jensen and Elon cards; map-specific tower limits remain enforced and are still exposed through accessible labels.
- Localized selected-tower statistics: German uses SCHADEN / ATK-TEMPO / REICHWEITE; English uses DMG / ATK SPD / RANGE. Decimal formatting follows the selected language.
- Updated app version, service-worker cache namespace and version.json to 3.5.12. Startup now awaits service-worker registration before the initial version check, making the in-app update prompt more reliable on installed Home Screen apps.


## Version 3.5.12
- Removed the decorative colored upgrade-level dots rendered directly beneath placed hero towers on the map.
- Upgrade levels, upgrade purchases, damage, attack speed, range, and tower limits are unchanged; only the extra map decoration was removed.


## Version 3.5.12

Restores per-hero placed/max tower counts on the three hero cards, shown as small animated market-candlestick capacity indicators. The actual per-map tower limits remain unchanged; decorative upgrade pips below placed towers remain removed.


## Version 3.5.12 — Safe PWA update flow

- Update action waits for a new waiting service worker and verifies the exact version controlling the page before reloading.
- If GitHub Pages is still deploying or the worker cannot activate, the current game remains open; the player can retry.
- Older/stale version metadata cannot trigger a downgrade prompt.
- The service worker retains the previous runtime cache as an offline fallback and prunes older cache generations.
- Save data is written before the update handshake.


## Version 3.5.12
- Removed the decorative question-mark icon from both FAQ buttons.
- Main-menu and Settings labels are now simply `FAQ · SPIELANLEITUNG` in German and `FAQ · HOW TO PLAY` in English.
- FAQ button actions and FAQ content are unchanged.


## Version 3.5.12
- Map selection cards now show only map name, difficulty and wave count; per-hero limits are intentionally omitted from the map cards.
- The installed PWA now measures the full device screen viewport (including standalone iOS/Android display modes) and resizes on orientation and viewport changes. Safe-area insets remain respected inside the app.
- Per-hero tower capacity limits remain enforced and visible on the in-game hero cards.


## Version 3.5.12
- App shell now stretches from the top to the bottom of the actual webview viewport (`position: fixed` with `top: 0` and `bottom: 0`) instead of relying on a potentially undersized height measurement.
- Menu modal uses the safe-area-adjusted available height, compact responsive cards and controls, and an internal scroll fallback so the footer cannot be clipped.
- Layout adapts to short phones, large phones, tablets and landscape orientation.
- Map cards continue to show only map name, difficulty and wave count; tower capacity limits remain enforced in-game.


## Version 3.5.14
- Removed the descriptive sentence beneath the main title.
- Removed the 'Choose your battlefield' heading and '2 maps' counter.
- Removed the duplicate selected-map detail row and the bottom feature-summary footer.
- Kept the two map cards with map name, difficulty, and wave count, plus the hero strip, Resume/Start buttons, FAQ and Settings.
- Updated app version, service-worker cache namespace, and version.json to 3.5.14.


## V3.5.14
- Viewport-aware app shell using the current available app height.
- Main menu centered consistently on different phone sizes.
- Responsive compact layout for short displays and two-column layout for landscape phones.
- Safe-area support for notches and home indicators.


## Version 3.5.15
- Unified tower limits across both maps: each map allows up to five Trump towers, five Jensen towers, and five Elon towers (15 heroes total).
- Updated in-game capacity indicators, placement validation, and tower-card locking through the shared per-map limit.
- Updated the German and English FAQ to state that both maps allow five towers per hero type.
- Updated app version, service-worker cache namespace, and version.json to 3.5.15.

## Version 3.5.18
- Wall Street remains limited to five towers per hero type (five Trump, five Jensen, five Elon; 15 total).
- Silicon Valley now allows ten towers per hero type (ten Trump, ten Jensen, ten Elon; 30 total).
- The in-game animated capacity indicators, placement validation, tower-card locking, and localized FAQ use the selected map's own limit.
- Updated app version, service-worker cache namespace, and version.json to 3.5.18.

## V3.5.18 – Menu action recovery
- Resume Game and Start New Game use touch/pointer activation plus click fallback.
- Duplicate touch+click activation is suppressed.
- Errors during menu actions are reported visibly and return to the menu instead of leaving a half-transitioned screen.
- V3.5.16 tower limits remain: Wall Street 5 per hero, Silicon Valley 10 per hero.


## V3.5.18 Menu reliability
- Main menu actions use native click activation with inline fallback.
- Game animation loop starts immediately; service-worker registration and update checks run asynchronously.
- A small persistent version watermark is shown at the bottom of the app.

## V3.5.18 critical menu fix
- Fixed `#menu.hidden { display:none!important }`; a high-specificity `#menu { display:flex!important }` rule had kept the overlay visible over the game even after Start/Resume switched the game mode.
- Main menu actions now use native click activation with inline fallback.
- Game animation loop starts immediately; service-worker registration and update checks run asynchronously and cannot block the game.
- Added a small persistent V3.5.18 version watermark at the bottom of the app.


## Version 3.5.19
- Moved the persistent version watermark farther away from the bottom edge for clearer spacing.
- Added a subtle centered copyright line: © 2026 JENSEN’S DOWNFALL.
- Preserved all V3.5.18 gameplay, map settings, tower limits, and menu reliability fixes.
- Updated app version metadata and service-worker cache namespace to 3.5.19.


## Version 3.5.20
- Moved the persistent version and copyright mark into the app's normal layout flow, directly below the in-game dock.
- Removed fixed positioning that caused the footer to overlap the bottom control buttons on iPhone screens.
- Kept the footer as one compact, centered line with a subtle separator.
- Preserved all V3.5.19 gameplay, maps, tower limits, and menu behavior.
- Updated app metadata and service-worker cache namespace to 3.5.20.


## Version 3.5.30
- Redesigned tower capacity indicators as up to ten readable segments with an exact numeric count; the segments span the full width under each hero card.
- Capacity indicator DOM is rebuilt only when a tower count or map limit changes, preventing repeated animation restarts and unnecessary repaints.
- Upgrade button markup is cached and replaced only when its visible state changes.
- Removed transform scaling from active/dragged hero cards to avoid iOS Safari/WebKit compositor glitches during touch interaction.
- 5× mode now advances simulation in small fixed-size substeps and refreshes the HUD once per rendered frame, reducing large simulation jumps and UI churn.
- Preserved both maps, their existing per-hero tower limits (Wall Street 5, Silicon Valley 10), starting resources, game content, and saved-game format.
- Updated app metadata, service-worker cache namespace, and version.json to 3.5.30.


## Version 3.5.30
- Silicon Valley balance pass for the 100-wave campaign: softer HP curve, lighter boss armor/shield pressure, slightly fewer enemies per wave and more spacing between spawns. The 100-wave challenge remains a long campaign, now tuned toward medium difficulty.
- German HUD wording: CASH → GELD, KILLS → ABSCHÜSSE. English labels remain CASH / KILLS.
- Portrait-only layout with a localized rotate-device screen in landscape; Android orientation lock is attempted where supported, with CSS fallback for iOS.
- Startup cover hides the first layout/language paint to reduce menu flashing; small-phone responsive spacing tightened.
- Wall Street balance and saved-game schema remain unchanged.


## Version 3.5.33
- Centered the same square JD AI-Core app-icon artwork inside the in-game header emblem and main-menu emblem.
- Replaced the road photograph in the main-menu hero panel with a restrained, dark technology backdrop featuring the three game characters in the background.
- Removed the decorative scan-line overlay from the menu hero so the character artwork remains subtle and uncluttered.
- Kept the official full Jensen’s Downfall Tower Defense lockup for the boot screen and preserved the existing PWA app icons.
- Updated app metadata and service-worker cache namespace to 3.5.33.


## Version 3.5.35
- Replaced the diagonal pixel-fragmented eye with a clean, symmetrical JD AI-Core emblem.
- The eye is optically centered within its square.
- One master artwork now feeds the main menu, in-game brandmark, boot logo, iOS touch icon and Android/PWA icon variants.
- Added a safe-area Android maskable icon.
- Gameplay and balancing unchanged.
