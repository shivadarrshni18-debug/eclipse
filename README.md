# Eclipse — Monochord

A responsive, single-page HTML5 Canvas action-puzzle game inspired by an observatory monochord.

## Play
Open the deployed site or run locally with any static server:

```bash
python -m http.server 8080
```
Then visit http://localhost:8080.

## Objective
Move the charged nodes along the vibrating strings until each reaches its exact ratio marker. Identically charged nodes must never occupy the same rail. Level 2 adds moving solar penumbra hazards.

## Controls
- Mouse / touch: drag a node along its rail.
- Keyboard: Tab to focus the board; arrow keys move the selected node; Enter checks alignment.
- Reset: restore the current level.
- Sound: toggle ambient feedback.

## Levels
1. **First Resonance** — guided two-rail ratio alignment.
2. **Penumbra Drift** — tighter tolerances and moving shadow zones.

## Technology
Vanilla JavaScript ES modules, HTML5 Canvas, CSS, Web App Manifest and Service Worker. No build step or external dependencies.

## Deploy
The GitHub Actions workflow in `.github/workflows/pages.yml` publishes the repository root to GitHub Pages. Enable Pages with **GitHub Actions** as the build source in repository Settings → Pages if it is not already enabled.

## Project structure
- `src/` — game state, levels, mechanics, rendering, input, audio and UI.
- `styles/` — design tokens, desktop layout and mobile adaptations.
- `tests/` — lightweight logic checks.
- `assets/` — app icon and visual assets.
