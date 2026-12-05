# jeoBROdey — Quality report

## Build status

Integrated Version 3.0 preview based on the user's uploaded Version 1.3 HTML, CSS, JavaScript and question bank. The source files were read from the uploads, and the original four files were used as the baseline. No changes were made to the live GitHub repository.

## Executed tests

- `node --check` on each of the six runtime JavaScript files: passed.
- `node tests/core.test.js`: 9 assertion groups passed (question validation, ID and tier balance, unseen selection, numerical answers, malformed input, preferences, embedded media signatures and ranking).
- Chromium + Playwright DOM tests: 77 assertions passed. See `qa-results.json` for each assertion. The actual application HTML, CSS and JS were injected into an isolated document. HTTP navigation was blocked by the execution environment; the JSON response and localStorage were simulated. The script tested the real DOM rendering, button actions and game state, not a deployed website. It completed without uncaught JavaScript errors.
- Python compared every original category and question against the uploaded file: 36 category metadata objects and all 228 question objects are unchanged. The expanded bank has 444 distinct IDs, 36 categories, and balanced point tiers (12 questions per category, except food and flags with 18 each).
- Python XML parsing and WAV decoding: all 54 SVG images and 12 WAV files parse/decode successfully. This does not independently validate every image's subject, every audio cue's perceived sound, or every fact/translation.
- The bank validator returned no structural errors. Repeated-prompt warnings are expected for several visual and sound questions; inspect repeated content in the editor when creating new questions.
- Manual visual review of rendered desktop board and mobile layout was performed using Chromium screenshots. Metallic text reports animation-name `none`. A staggered category entrance moves briefly at game start; all category headers align after it finishes. The compact layout helps fit six columns on a landscape display.

## Implemented by roadmap section

| Version | Build status | Details |
|---|---|---|
| 1.4 | Implemented | Four tabs, five board designs, sliders, static glow, preview, color controls, focus, contrast, reduced motion, emoji and roster switches, persistence. |
| 1.5 | Implemented | Timer controls, turn and exit switches, negative points, random start, default timer, manual score adjustment and session undo. |
| 1.6 | Implemented; playback verification partial | Synthesized music and all specified cues with master and individual controls. Audible output and iOS audio policies not tested in a real device. |
| 1.7 | Implemented; real-storage verification pending | State persistence, resume including active question, histories, presets, clearing and validation. Restore tested with mocked browser storage. |
| 1.8 | Implemented | Nine abilities; basic and conflicting paths tested. Rules are host-driven, not automatic speech recognition. |
| 1.9 | Implemented with limitations | Memory, closest answer, fictional price estimates, added spot-the-difference images, optional image reveal metadata, audio replay, video support, mystery tiles and streaks. No packaged video question. |
| 2.0 | Partial | 444 questions total, 216 new (6 per category). Target of 1,080 not reached; photographs, actual logo images and videos not included. |
| 2.1 | Implemented | Five modes, final showdown, tie-breaker, custom counts and point values. Rapid Fire uses short individual timed questions rather than a separate continuous rapid-fire buzzer round. |
| 2.2 | Implemented with limitations | Individual player credit, scores, rotation, MVP, random player, team symbol/emoji, presets, per-game results and local aggregate leaderboard. No image-upload team logos or cross-device player identity. |
| 2.3 | Implemented with limitations | Short screen entry, staggered category entrance, score-pop effect, confetti, highlighted ranked results, statistics, fullscreen button, compact TV layout and three themes. Ranking is a styled results list rather than a separate 3-D podium. |
| 2.4 | Implemented | Local editor, category/question creation, editing, deletion, import/export, preview, path generator and validation. No authenticated GitHub editing. |
| 3.0 | Partial | Runtime modularization, responsive layout, offline service worker, documentation, logic/DOM tests. Live GitHub, offline, Safari, physical TV and full accessibility verification remain open. |

## Known limitations and verification still required

- Test the release on the actual GitHub Pages site. The test environment blocked URL navigation; real deployment, HTTPS, service-worker lifecycle, native browser storage, Safari fullscreen and external font fetching have not been verified.
- Test audible background music, sound effects and media on iPad/Safari. The Chromium test verified a bundled WAV could load and had a positive duration; it did not measure sound output.
- Browser-based QA covered main flows, not every possible setting combination or extremely long player list. High contrast, reduced motion and keyboard focus have implementation support; this is not a certified accessibility audit.
- No claim of external source-by-source fact verification for all 444 trivia questions. The new questions use stable facts, explicit arithmetic and generated original media; difficulty assignment is approximate and should be play-tested. No real-time product prices are supplied.
- The original 228 entries remain unchanged, including their existing wording and media; preserving them does not imply a fresh independent content audit.
- Players must speak answers and a human host scores them. The timer is an indicator, not an automatic disqualification. Tie-breaking is limited to one extra question per game. Closest-estimate ties need host selection.
- Game state and history are device/browser-local. Auto-save stores a compact reference to question IDs; removing IDs can break a saved game. Undo history does not survive a page reload. The latest 100 completed games are kept. There is no migration of older saved games and preference versions, except preservation of the original language preference key.
- The editor checks structural validity, not network availability or the correctness of questions. Media errors are displayed when a resource cannot load. Newly imported local banks must be exported and uploaded for durable use; a game saved using a session-only bank may not resume after refresh.
- Optional question fields and ability/mode rules are documented in README.md. The code contains no remote API or paid service requirements.

## Suggested release verification

After upload, play a Quick game on Safari and Chromium, change language, check all Settings tabs, confirm custom colors survive refresh, test an audio and memory question, exit and resume a timed question, verify static metal reflections, and test offline after a successful initial online load. Keep a backup of the old version until these tests pass.
