# jeoBROdey 3.3 — Global themes

## Install
Back up your current GitHub repository. Extract the upgrade ZIP and upload **all 11 runtime files** together into the repository root. `themes.js` is new. Replace the other 10 files. Keep the existing `questions.json` and any assets. If installing from the full ZIP, it includes the unchanged 444-question bank from 3.2.1. Do not paste the new files below old code. After deployment, reload the site (Ctrl+Shift+R on desktop) and check the footer for 3.3. Existing browser saves and preferences use the same keys as 3.2.1. The service worker uses a new cache identifier and versioned script URLs.

## Theme controls
Open Settings → Appearance → Theme. Choose Original, Emerald, Royal Purple, Crimson, Midnight, Desert, Arctic or Light. The selection applies immediately and is saved locally. Select Create theme to name a custom palette and choose background, panels, buttons, accent and text using native color pickers. The preview updates while editing; Save and apply changes the actual interface. Select a saved custom theme to edit or delete it. Up to 50 custom palettes can be saved in the same browser. Reset Appearance selects the original theme but keeps custom palettes. A saved game's scoring, timer and power-up rules remain locked. The theme can be changed during a game.

All normal UI surfaces use shared color roles, including the editor and guide chrome. Red destructive buttons, green/yellow/red timer states, team and power-up identities, and metallic point tiers retain their meanings. Color variants of identity text are adjusted for contrast. Question tiles intentionally use dark tinted surfaces to retain metallic readability, including in Light mode. Category colors remain distinct; the palette adds a theme tint. The guide's original bilingual screenshots are fixed reference pictures and do not recolor. Custom theme contrast calculations target 4.5:1 for checked ordinary text/background pairs. This is not a complete accessibility certification (gradients, illustrations and other visual states are not all audited).

## Files
- `index.html`: screens and versioned script links
- `style.css`: global theme roles, existing responsive layouts
- `core.js`: shared rules, theme preference validation and migration
- `themes.js`: palettes, contrast checks and identity color roles
- `game.js`: game engine, theme application and version display
- `settings.js`: theme picker and custom theme editor, existing settings
- `audio.js`: existing audio engine
- `editor.js`: existing question editor
- `guide.js`: illustrated tutorial, theme-aware power-up cards
- `guide-images.js`: existing tutorial screenshots
- `sw.js`: versioned offline cache
- `questions.json`: unchanged question bank (full ZIP only)

## Testing and limits
See TEST_REPORT_3.3.md. Chromium was tested with files loaded into a DOM, simulated question-bank responses and storage, because direct navigation was blocked. Real service worker updates, GitHub deployment, Safari and physical devices remain unverified. There are no remote changes to the GitHub repository.
