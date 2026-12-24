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

## How to play (first-time players)

Read the **HOW TO PLAY** guide on the mission-select screen before pressing Enter Observatory. The guide explains the node symbols, target marker, charge rule, and both levels. A three-step reminder also remains visible above the controls while playing.

1. Select **First Resonance** and press **Enter Observatory**.
2. Find the glowing circular node on each horizontal string.
3. Drag each node left or right until its centre sits on the vertical golden **RATIO MARK**.
4. Keep identical charges (+ with +, or − with −) on different strings.
5. Press **CHECK ALIGNMENT**. Read the feedback message; adjust and check again if needed.
6. Use **RESET** to restore the starting positions at any time.
7. Complete Level 1 to unlock **Penumbra Drift**. In Level 2, avoid the moving purple penumbra zones and finish before the 90-second timer expires.

### Controls
- **Phone / tablet:** touch and drag a glowing node along its string.
- **Computer:** click and drag a glowing node with the mouse.
- **Keyboard:** focus the game board, use the arrow keys to move the selected node (hold Shift for a larger step), and press Enter to check alignment.
- **Reset:** restore the current level's starting positions.
- **Sound:** use the music-note button in the top bar to toggle sound.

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
