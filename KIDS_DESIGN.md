# Kids Lab shared design

Continue the existing buildless JavaScript app. Use `kids-app-shell.css`, the shared state model and the existing progress key `aptitudelab-kids-v1`. Preserve Exam Prep and the original advanced playgrounds and questions.

## Visual and navigation rules

- Cream background, restrained pastel cards, purple controls, soft illustrated objects and one consistent bear in two poses.
- Four inviting topic cards per shelf. Cards introduce a topic; never preview its equations, objects or game controls.
- Open the activity directly. Do not reintroduce Play / Understand / Try tabs.
- Normal phone views fit the visible screen. Keep Back, Replay and the primary action clear. Respect dynamic browser height and safe areas. Let enlarged text and dense advanced controls scroll accessibly.
- Use app text for all words and numbers. Never bake text into generated artwork.
- Keep proper tablet and desktop compositions; do not enlarge a narrow phone screenshot to fill them.

## Teaching through objects

One state model drives object counts, equations and feedback. Count each physical object once. Addition moves existing objects; subtraction separates those removed; sharing conserves the pool and each allocation; multiplication builds equal groups. Make-ten, carrying and shortcuts must show their place-value reasoning. Zero digits and carrying are required in crossing-line multiplication.

Use individually addressable DOM/SVG targets and tapping alternatives. Keep hit areas generous. Explanations appear on request and after the relevant action. Keep gentle retries and all original practice questions. Store completed quiz progress in the existing browser storage format.

## Motion and sound

Use bounded CSS/WAAPI effects, not background loops or overlapping engines. Respect reduced motion. Reuse transparent assets. Narration is Hindi+English or Gujarati+English, Aoede at effective 1.1×. Final-speed MP3s play at rate 1. Keep one audio coordinator; navigation, replay, language changes and page hiding invalidate old callbacks. Cancel pending quick-peek timers. Pause the effects context when idle.

All controls need keyboard operation and visible focus. Preserve activity state when changing language. Keep Devanagari and Gujarati fonts local with their licenses. Use the available Invincible tools and toolkit runner after checking live capabilities; a documented bridge is not a deployed API.
