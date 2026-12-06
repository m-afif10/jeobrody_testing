# jeoBROdey 3.7

## Install
Extract the full package into the root of the GitHub Pages repository, or replace the 12 runtime files using the upgrade package. Preserve `questions.json` if using the upgrade. Commit the changes, reload the site, and hard-refresh once if the old version remains cached. The footer should say 3.7.

## Release changes
- Think Tank is the default continuous main theme; The Detective uses a layered arrangement with increasing tempo. The Grand Quiz motif plays for game start, gold and final questions, tie-breakers, correct answers, winners and results. Legacy default music selections migrate once; other selections remain available. Music fades and ducks under event cues. Separate event music and volume controls.
- Responsive question layout, compact scoring phase, image preview (except Visual Memory), and numerical guess summaries.
- Gentle warning at 37.5% remaining, red at below 15%, top bar excluded, reduced-motion static warning; metallic snap into separated, rotated stone halves.
- Host tools above team cards, centered current turn, questions left directly beneath.
- Power-ups on for new preference profiles, existing explicit off settings retained; distinct shuffle buttons.
- Two tiles per rarity row, inset spacing, aligned headings; only even counts above six stack. Custom modes preserve additional questions in extra pairs.
- Player-name Enter behavior from 3.6.1 retained.

## Verification
35 browser checks passed in local Chromium with simulated storage/fetch, and all JS syntax checks passed. Question bank unchanged byte for byte: 444 questions, 36 categories; SHA-256 `bba4b6f2e8047588554af81238657ae9a611a1d4ae34156d4f9f1ebea62a7f81`. Browser audio was not assessed by listening, and the complete previous regression suite, GitHub Pages deployment, service-worker offline operation and physical device behavior were not independently verified. Very long content or small screens may still require scrolling.
