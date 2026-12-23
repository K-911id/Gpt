# NEBULA — The Aether Archipelago
*A little world, built by you.*

## 0.7 — Mochi & Starfall Restoration

### New in this build
- Replaces the placeholder SVG mascot with an original illustrated Mochi asset, used both in-world and in the companion panel.
- Mochi has distinct idle, wave, dance, rest and walk motion states; clicking open scenery moves the companion.
- Adds two persistent restoration quests: gather three blooms for 12 Stardust, and catch ten stars for 20 Stardust.
- Quest progress and claimed rewards are saved with the existing local save.
- Keeps the Star Catcher minigame, flower gathering, day/night cycle, observatory restoration, inventory and ambient audio.

### Gameplay loop
1. Explore Starfall and gather the three blooms.
2. Play Star Catcher and collect ten stars.
3. Claim both quest rewards to earn 32 Stardust.
4. Spend Stardust to restore the Little Observatory.
5. Return to the island; collected resources and quest claims persist locally.

### Run
Open `index.html` in Chromium, or add the project folder as a web wallpaper in Lively Wallpaper.

### QA status
- Source-level checks: JavaScript syntax and DOM wiring still need browser verification after this release.
- Automated browser tests are being run in GitHub Actions.
- Lively Wallpaper itself has not been runtime-tested here.
- This is a focused first rebuild slice, not the completed multi-island NEBULA roadmap. The scene environment and gameplay breadth still need further work.

## Files
- `index.html` — Starfall scene and interface
- `style.css` — world styling, character animation and responsive layout
- `main.js` — interactions, quests, minigame and persistence
- `assets/mochi-idle.webp` — original illustrated companion
- `LivelyInfo.json` — Lively Wallpaper metadata
