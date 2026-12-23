# NEBULA — The Aether Archipelago
*A little world, built by you.*

## 0.2 — Starfall: Star Catcher

### Included
- Illustrated floating-island scene with observatory, cottage, trees, clouds and time-of-day palette.
- Mochi companion actions: wave, rest, dance and tap-to-greet.
- **Playable Star Catcher:** 20-second round, click drifting stars, earn one Stardust per catch, finish at 10 stars or when time expires.
- Energy cost for play; rest restores energy.
- Synthesized ambient tone toggle using Web Audio (no audio asset download).
- Stardust, cloud-wisp pocket counters and observatory unlock.
- Local save through `localStorage`.
- Responsive desktop and compact layout.

### Run
Open `index.html` in a Chromium-based browser. For Lively Wallpaper, add this project folder as a web wallpaper.

### Controls
- Wave / Rest / Dance — companion actions.
- Play — open Star Catcher, then click Start catching and tap the stars.
- Sun/Moon — cycle afternoon, sunset and night.
- Music-note button — toggle synthesized ambience.
- Unlock — restore the observatory for 30 Stardust.
- Pocket / Journal — inspect current collection and journal entry.

### QA status
- Source files were committed and fetched back from GitHub after writing.
- Functional logic is implemented in source, but no live browser automation or Lively runtime test has been performed in this session.
- Remaining for later releases: bespoke illustrated character/asset pack, richer 3D scene, movement/navigation, room transitions, more meaningful item uses and expanded progression.

## Files
- `index.html` — world layout and game overlay
- `style.css` — scene, UI and responsive styling
- `main.js` — game logic, audio, state and local save
