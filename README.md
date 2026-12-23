# NEBULA — The Aether Archipelago
*A little world, built by you.*

## 0.3 — Starfall: Living Island

### Included
- Floating-island scene with observatory, cottage, layered sky, drifting clouds and time-of-day palette.
- Mochi companion actions: wave, rest, dance and tap-to-greet.
- **Click-to-move exploration:** click an open patch of the island and Mochi walks there.
- **Bloom gathering:** click either flower to collect it; each flower can be gathered once per in-game day.
- **Playable Star Catcher:** 20-second round, click drifting stars, earn one Stardust per catch, finish at 10 stars or when time expires.
- Energy cost for play; rest restores energy.
- Synthesized ambient tone toggle using Web Audio.
- Night-time shooting-star effects.
- Stardust, cloud-wisp and bloom pocket counters; observatory unlock.
- Local save through `localStorage`.
- Responsive desktop and compact layout.

### Run
Open `index.html` in a Chromium-based browser. For Lively Wallpaper, add this project folder as a web wallpaper.

### Controls
- Click open ground on the island — Mochi walks there.
- Click a flower — collect a Bloom (once per flower per in-game day).
- Wave / Rest / Dance — companion actions.
- Play — open Star Catcher, then click Start catching and tap the stars.
- Sun/Moon — cycle afternoon, sunset and night.
- Music-note button — toggle synthesized ambience.
- Unlock — restore the observatory for 30 Stardust.
- Pocket / Journal — inspect current collection and journal entry.

### QA status
- Source files committed and fetched back from GitHub.
- No live Lively runtime test has been performed in this session; the new interactions still need visual verification in Lively.
- Remaining: original illustrated asset pack, richer 3D scene, additional island zones, more item uses and expanded progression.

## Files
- `index.html` — world layout and game overlay
- `style.css` — scene, UI and responsive styling
- `main.js` — game logic, interactions, audio, state and local save
