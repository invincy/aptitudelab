# AptitudeLab

A bilingual, responsive competitive-exam learning MVP. Buildless ES modules: no package dependencies or API keys.

Kids Lab is available at `/kids.html`, linked from the front page. It includes 30 illustrated interactive playgrounds and 150 original gentle practice questions, separate from the exam question bank and progress. Counting, comparing, addition, subtraction, tens and ones, visible carrying and borrowing, equal groups, fair sharing, fractions, patterns, shapes, money/time/measurement and Vedic/mental methods are all implemented. Hindi+English and Gujarati+English Aoede narration uses an effective 1.1× speed. Recording coverage is tracked in docs/narration-receipts.json; missing clips use clearly labelled device speech or visible instructions. The interface supports English, Hindi and Gujarati. No microphone or child account is used.

The children's sequence is informed by NCERT foundational-stage guidance and official indexed teacher/textbook materials. Full textbook/handbook PDFs could not be retrieved during research; the source page records this limitation. Activities and questions are original. This is an introductory collection, not a complete school-grade curriculum.

## Run

Requires Node.js 20+ (tested with Node 24).

```sh
npm start
# http://127.0.0.1:4173
npm test
```

Serve `dist/` with any static web host. The local server binds only to loopback. The private hosted Site is declared in `.openai/hosting.json`.

## Features

- Six interactive topic labs: percentages, ratios, time and work, speed and distance, number series, and syllogisms.
- Sliders, visual grids, rate animations, an animated journey, sequence prediction and selectable set relationships.
- Four-step guided examples and lesson-completion tracking.
- Thirty original bilingual questions, immediate feedback, worked solutions and standalone topic quizzes.
- Configurable shuffled timed drills, question navigation, optional penalties, automatic submission on expiry and result review.
- Browser-local progress, recent-ten-answer topic mastery, history and JSON export.
- Exam filters for SSC, banking, railways and insurance, subject filters and bilingual search.
- English/Hindi interface and structured bilingual lesson/question content.
- Mobile navigation, responsive layouts, keyboard controls and reduced-motion styling.

## Structure

- `dist/content.js`: bilingual lessons, original question bank and source references.
- `dist/engine.js`: pure scoring, filtering, mastery, persistence parsing and time calculations.
- `dist/app.js`: application views and interaction handlers.
- `dist/style.css`: responsive design system.
- `tests/engine.test.mjs`: content integrity, scoring, filtering, timing and persistence tests.

## Content scope

This is a **foundation MVP**, not complete exam preparation or an official full-length mock. Filters select broad relevant topics; they do not set official timing, section weights or marking schemes. English, general awareness, advanced maths, data interpretation and other reasoning topics remain future content work. Railway mapping is provisional because the current RRB notice could not be retrieved during research.

Official sources reviewed on 23 November 2026 are linked inside the Syllabus & sources page: SSC CGL 2026, IBPS PO/MT XVI and LIC AAO Generalist 2025, plus the RRB official portal. Questions are original, not previous-year papers. Insurance topic mapping is a foundation path, not a comprehensive AAO syllabus.

## Data and limitations

No accounts, server database, analytics or cloud sync. Progress is stored under `aptitudelab-v1` in localStorage. Repeated answers count in practice mastery; it is not a score prediction. Active quizzes do not survive reloads. The timer uses absolute deadlines, so background tabs cannot pause it. Fonts load from Google Fonts with system fallbacks; all learning functionality is dependency-free.

## Validation

Eight Node test cases cover bilingual content integrity, valid answer keys, scoring and penalties, exam/topic filtering, mastery windows, timer expiry arithmetic, storage recovery and shuffling. Browser QA covered lesson completion, a manipulated percentage slider, quiz feedback, submission and skipped results, timed setup and navigation, saved progress across reload, Hindi switching and a 390px mobile layout. Browser QA notes are in `QA.md`.

The expanded suite has 39 passing tests, including percentage changes and Kids Lab content integrity, all permitted near-100 products, tens exchanges, sharing remainders, clock hands and guided regrouping. Kids Lab browser QA covered all 13 playgrounds, a full corrected-answer practice round, progress persistence, read-aloud dispatch, stage filters, and English/Hindi phone layouts.

## Teaching view

Open `/kids.html?lab=regroup` for carrying and borrowing. Four steps show the original blocks, exchange, removal or regrouping, and the answer. Number sliders restart the explanation. The Teaching view button hides navigation and enlarges the demonstration for screen recording; `/kids.html?lab=regroup&teach=1` opens it directly. This is a recording layout, not an exported video.

## Next development

Expand the reviewed question bank and syllabus coverage; add account-based sync and question-level spaced repetition; build notification-specific full mocks with independently verified pattern metadata. Keep official-source review dates explicit and all questions original.


Kids Lab uses one cream storybook app shell with four topic-only cards per shelf. Selecting a card opens the interactive activity directly; no Play / Understand / Try tabs. Countable practice objects must be touched before answer choices unlock. See KIDS_DESIGN.md for the shared rules.


## Independent student hosting

Primary student URL: https://invincy.github.io/aptitudelab/

The root opens a bilingual Kids Lab / Exam Prep choice. Exam Prep is at exams.html. GitHub Pages publishes dist/ automatically after passing tests on main. The repository is public with the owner's authorization. The old private ChatGPT Site is a previous backup, not the student entry point. Students need no ChatGPT login.

Star taps speak the counting sequence through device speech synthesis in English or Hindi. Sound can be muted and the choice persists locally. Voices depend on the browser/device; visual counting always works. Rapid taps replace pending speech rather than build a delayed queue. Existing progress on the old host does not automatically transfer to the new domain; the old host's export remains available.

## Illustrated learning app

![Actual Kids Lab screens](docs/kids-review.png)

The cream, pastel and purple interface uses the same generated bear in two poses. Individually interactive objects are DOM/SVG elements with reusable illustrated artwork; every displayed word and number is app text. The app remains buildless with no added runtime dependencies. Original advanced playground controls and all original practice questions remain accessible.

- `dist/kids-catalog.js`: 30 topic definitions, 150 questions and research references.
- `dist/kids-state.js`: pure activity state and arithmetic.
- `dist/kids-activity.js`: interactive DOM/SVG rendering.
- `dist/kids-app.js`: navigation, focus, practice and existing browser-local storage.
- `dist/kids-sound.js` / `kids-narration.js`: one audio coordinator, cancellation and final-speed playback.
- `dist/assets/`: compact transparent artwork and locally hosted OFL fonts.

Recordings are generated through the existing authenticated Invincible voiceover tools. Aoede/calm/finalSpeed 1.1 clips play at rate 1; no second acceleration. Originals are preserved. Public lesson audio is loaded only when requested. Private signed download URLs must never be committed. `docs/narration-scripts.json` and the receipts retain the versioned copy and production evidence. The old optional count-word generator remains available, but is not needed to use the recorded lesson narration.

See `docs/toolkit-selection.md` for checked capabilities and tool choices, and `docs/illustrated-learning-plan.md` for the 30-activity path and release acceptance. Browser checks use the host’s existing Playwright; they add no website dependency.

The Kids entry point, styles and relative module imports share one release version query. Keep these versions aligned when shipping: this prevents a cached older audio module from breaking the new app, and keeps narration/counting on the same audio coordinator. `tests/kids-cache-browser.cjs` checks that contract.
