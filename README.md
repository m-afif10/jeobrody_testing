# jeoBROdey — Version 3.0 preview

A bilingual, same-device trivia game for friends. Royal blue game-show styling, optional distinct category panels, static metallic points, no account and no database. This is an integrated preview release, not a claim that every item in the roadmap is production-tested.

## Install on GitHub Pages

1. Back up the current repository. Finish any in-progress game first.
2. Extract the update ZIP. Open the folder containing `index.html`.
3. In the **root** of the existing `jeoBROdey` repository, upload these nine files in one commit: `index.html`, `style.css`, `core.js`, `audio.js`, `game.js`, `settings.js`, `editor.js`, `sw.js`, `questions.json`. Replace the old files with the same names. Do not append code and do not upload the ZIP as a single file.
4. Keep your existing `assets/` folder, media and other personal files. The supplied question bank includes all 228 of the uploaded original questions, plus 216 new ones. You can back up your existing question bank separately before replacing it.
5. Keep GitHub Pages configured for the `main` branch and `/(root)`. Open your deployed game after the build succeeds. The expected project address is `https://m-afif10.github.io/jeoBROdey/` if this is still the same repository and account.
6. If a previous version appears, reload, open a private tab, or clear site data only after backing up any game history you wish to keep. Test one short game before hosting a larger group.

The docs and test files are optional repository files. Older unused empty JavaScript files can remain; the new page does not load them. You do not need Firebase, npm, an API key or a server. For local development, serve the folder via HTTP (for example, `python -m http.server 8000`); opening `index.html` directly from disk may block the JSON fetch.

## Repository layout

```
jeoBROdey/
  index.html           UI and script entry point
  style.css            responsive, accessible game show appearance
  core.js              validation, preferences, random selection, calculations
  audio.js             original synthesized music and cues
  game.js              team setup, game state, timer, rules, scoring, storage
  settings.js          four-tab functional settings dialog
  editor.js            local bilingual question editor, import and export
  sw.js                network-first offline cache
  questions.json       36 categories; 444 questions; embedded media
  README.md            this guide
  TEST_REPORT.md       results and known limitations
  qa-results.json      browser assertion results
  tests/
    core.test.js       dependency-free Node tests
    browser_test.py    Chromium DOM regression checks with mocked I/O
  assets/              keep your existing folder; not required by bundled media
```

## Game rules and defaults

- Choose 2–8 teams, name the teams, optionally enter a short team symbol or emoji, then name players. Save and load a team preset from setup if desired. Shuffle one roster or shuffle all players into balanced teams.
- Select categories manually, choose one random unselected category, or choose six random unique categories. Search works in both languages. New valid categories are automatically loaded. A playable category must contain at least one question in each standard difficulty.
- Classic: two questions per available difficulty, 200/400/600 points. Quick Play: one per difficulty. Rapid Fire: 15 seconds per question. Chaos: enables abilities, streak and mystery bonuses. Custom: change per-tier count and three ascending point values; the game caps counts at the available questions per tier. A default timer of 30 seconds is used unless changed. Timers include 15, 30, 45, 60, 90 and unlimited.
- Team turns advance cyclically after a question is scored. The host verifies spoken answers and selects the team that earned the points. By default any team can earn the points. If no team gets it right, choose Nobody. By default there is no point deduction. With negative points on, a missed question deducts the original question value from the responding team, even if another team wins the points. All point changes are integers. The ± control permits manual score correction. Undo restores the preceding score/board state, including a revealed question when applicable; undo is limited to the current page session (up to 20 actions).
- The timer is green at 60% or above, yellow from 15% to below 60%, and red below 15%. Cracks begin below 60%, and shaking begins below 15% unless disabled. The timer does not automatically award or deduct points. At zero the host can still reveal the answer. Unlimited time never cracks the point value. Opening Settings does not pause a timed question.
- Mystery tiles (when enabled) add 100 points on a correct answer; a notice appears when the tile opens. Streaks add 100 every three correct answers by a team, with the streak reset when that team misses its responding turn. Neither changes the visible metal tier. No moving metallic sweep is used.
- The memory category shows an image for five seconds, then hides it and starts the normal question timer. The Closest Number and Guess the Price categories collect estimates from eligible teams before the host reveals the answer; the closest team is eligible for the score. Ties allow the host to choose among equally close teams. Prices are fictional arithmetic examples, not live market estimates.
- Final showdown: optional additional unused text question worth the configured hard-point value. After results, an optional tie-breaker is offered to tied leading teams. A correct tie-breaker awards one point, enough to separate the leaders; the host may keep the original tie by not starting the tie-breaker. Additional rounds use unused questions from the bank, preferring harder ones.
- Individual player scoring is optional. On the award screen, select the player to credit. Player rotation preselects the active player; random player selection also allows preselection. The result screen shows individual rankings and an MVP (ties remain shared). The local leaderboard in Settings aggregates individual points by normalized player name across the latest 100 completed games; identical names share an entry.

## Special abilities

Enable abilities under Settings → Gameplay before starting a game. Select each ability and its per-team use limit (1–5). Abilities are activated on the question screen **before** revealing the answer. Some cannot be combined. The host must enforce verbal play and make correct selections.

| Ability | Rule |
|---|---|
| Double points | Doubles the normal value if the selecting team earns the score. |
| Shield | Blocks a missed-question deduction for the selecting team, when negative points are enabled. |
| Extra time | Adds 15 seconds, including after the timer expires; unavailable with unlimited time. |
| Second chance | Lets the responding team attempt a second spoken answer; adds 10 seconds when timed. |
| Steal | The host nominates an eligible opponent after the selecting team misses. The nominated team spends its own Steal use and is the only eligible recipient of the score. |
| Replace question | Replaces the current question with an unused question of the same difficulty and restarts the timer; available only before other abilities are used, and only if a reserve exists. |
| Hint | Displays an authored hint or, for a suitable non-numerical answer, its first letter. Disabled when no useful hint is available. |
| Challenge | The selecting team nominates another team to respond; only that team may earn the points. |
| Team lock | Excludes a nominated opponent from scoring on this question. Cannot exclude a previously nominated challenge or steal target. |

Double, challenge and steal have mutually exclusive restrictions. Abilities are not available during memory observation, final showdown or tie-breaker. Usage is charged to the selecting team except Steal, which is charged to its nominated opponent. These are proposed rules chosen to keep scoring consistent with the original game; they may be adjusted later.

## Settings

The first navigation button opens four tabs: Appearance, Gameplay, Audio and Storage. Appearance and audio changes apply immediately. Rules such as negative points, mode, ability limits and player scoring are frozen when a new game starts; timer cracking, progress display, exit confirmation and turn indicator apply immediately. The default timer applies to the next setup.

Appearance: classic, colored, neon, alternating or separated; static glow strength; column width and gaps; number and question sizes; compact TV layout; focus mode; high contrast; reduced motion; emojis; roster visibility; team colors; three themes. Focus uses hover or keyboard focus; on touch screens the usual tap behavior remains. The number size slider controls board numbers; question-header values keep their separate responsive sizing. If many categories or large columns are selected, the board scrolls horizontally instead of squeezing the columns.

Audio: synthesized background loop, optional master effects switch and individual button, correct, incorrect, countdown, expiration and victory cues. Master volume applies to synthesized audio and attempts to set question audio/video volume. On iOS, system volume may control media instead. Audio requires a user interaction and is off by default. Background audio is suppressed while a media question is open.

Storage: local preferences, auto-save, resume, completed game results, question history, local leaderboard, history clearing, question history reset and unfinished game deletion. A saved game contains IDs and state, not a copy of large embedded media. If the question file removes or renames saved IDs, resume may fail. Finishing a game clears its unfinished save. Turning auto-save off deletes the saved game; turning it on saves the current game when playing. Clearing an unfinished save while a game is open and auto-save is still on can cause that game to be saved again. Private browsing, storage limits and clearing site data may remove saved information. Older versions' storage formats are not automatically migrated. The original language preference key is retained.

## Question editor and data format

From the home screen, use Question Editor. Import a compatible JSON file, edit categories or questions, preview and validate, or create new entries. The editor can apply the edited bank for the current session. To make edits permanent, export `questions.json` and upload it to GitHub. It cannot modify GitHub automatically. It warns about repeated question wording; repeated image prompts may be intentional when the picture is different. Validation checks shape, unique IDs, bilingual text, point tiers and media paths, not every factual claim or external link's availability.

A standard question:

```json
{
  "id": "example-001",
  "type": "image",
  "points": 400,
  "question": { "en": "Identify this landmark.", "ar": "ما اسم هذا المعلم؟" },
  "answer": { "en": "Eiffel Tower", "ar": "برج إيفل" },
  "hint": { "en": "It is in Paris.", "ar": "يقع في باريس." },
  "media": "assets/images/eiffel-tower.jpg"
}
```

Each category has `id`, `name: {en,ar}`, `icon`, and `questions`. Use unique IDs across the whole bank. Supported `type` values: `text`, `image`, `audio`, `video`. Base difficulty values are always 200, 400 or 600 even when custom scoring is used. Media can be an embedded base64 data URI of the matching type, a relative `assets/` path, or an HTTPS URL. Optional `mechanic: "imageReveal"` makes a picture initially hidden behind a reveal button. `mechanic: "closest"` adds a numerical estimate question; optional `numericAnswer` can define a precise numeric answer. The built-in editor does not expose every advanced JSON field; you can edit those fields directly. A category called `memory` gets the five-second reveal behavior; `closest` and `price` use numerical estimates automatically.

The included 444 questions contain 378 text, 54 SVG image and 12 WAV audio questions. All 228 uploaded questions are preserved exactly. New visuals and audio are original procedural diagrams/synthesized samples, not sourced photographs or recorded videos. No extra media uploads are necessary for the bundled questions. Use only media you are permitted to publish when adding files to a public repository.

## Offline use and testing

The service worker is designed to cache the app shell and question bank after a successful online load. It uses a network-first strategy to keep updates fresh. Remote fonts and external media may not be available offline. Offline cache behavior and Safari-specific browser behavior still need live testing; see TEST_REPORT.md. Service workers require a secure context (GitHub Pages HTTPS qualifies).

Run `node tests/core.test.js` for logic and bank checks. The browser script uses Python Playwright and Chromium; see the testing report for its test constraints. No tests or server are required for GitHub Pages deployment.
