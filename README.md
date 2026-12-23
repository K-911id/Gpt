# NEBULA — The Aether Archipelago
*A little world, built by you.*

## 0.5 — Starfall interaction repair

### Included
- Illustrated floating-island SVG scene with cottage, observatory, distant islands, trees, flowers and Mochi.
- The visible SVG Mochi is now the actual interactive character: click to greet, use Wave/Rest/Dance, and click open scenery to move Mochi.
- Visible SVG flowers are connected to Bloom collection and can each be gathered once per in-game day.
- Observatory unlock now changes the visible observatory lighting as well as the saved unlock state.
- Star Catcher, Stardust rewards, energy, day/night cycle, cloud wisps and local save persistence.
- No external image or audio assets required; ambience is synthesized locally.

### Run
Open `index.html` in Chromium, or add the project folder as a web wallpaper in Lively Wallpaper.

### QA status
- Checked that every JavaScript DOM ID reference exists in the HTML and that HTML IDs are unique.
- The visible character, flowers and observatory are wired directly to the game logic.
- JavaScript syntax and live rendering still require a browser/Lively runtime test; not claimed as completed here.
- Still not included: original 3D asset pack, multiple islands, advanced character sprite animation or full building interiors.

## Files
- `index.html` — world SVG and interface
- `style.css` — visuals, animation and responsive layout
- `main.js` — interactions, minigame, state and local save
- `LivelyInfo.json` — Lively Wallpaper metadata
