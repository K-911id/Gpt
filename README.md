# NEBULA — The Aether Archipelago

**A little world, built by you.**

## 0.1 — Starfall: First Light

This is the first playable web build of NEBULA, designed as a self-contained Lively Wallpaper project.

### Included
- Illustrated floating-island scene with observatory, cottage, trees, clouds and day/night palette.
- Mochi companion with idle, wave, rest and dance reactions.
- Stardust collection and energy.
- Pocket inventory and one unlockable building.
- Local progress saving via `localStorage`.
- Responsive desktop and compact layout.

### Run
Open `index.html` in a modern Chromium-based browser. For Lively Wallpaper, add the folder as a web wallpaper and use the Chromium-based web engine.

### Controls
- **Wave / Rest / Dance** — companion actions.
- **Catch** — collect 5 Stardust (uses a little energy).
- **Rest** — recover energy.
- **Sun/Moon button** — cycle afternoon, sunset and night.
- **Unlock** — restore the observatory for 30 Stardust.
- Click Mochi to greet them.

### Honest status
- Implemented in source: scene, UI, interactions, inventory counters, time palette, local save.
- Not yet verified in Lively Wallpaper runtime.
- Ambient audio, real 3D assets, multi-room travel, and advanced minigame mechanics are not part of 0.1 yet.

## Project structure
- `index.html` — world layout
- `style.css` — illustration and responsive styling
- `main.js` — interactions, game state and persistence
