# Kids Lab implementation review

Reviewed on 13 December 2026. The existing buildless app, Exam Prep source, original 65 questions and `aptitudelab-kids-v1` progress store are preserved. The learning collection now contains 30 interactive activities and 150 questions.

## Release checks

| Check | Result |
| --- | --- |
| Full lesson sweep | 540 completed runs: 30 activities × three interface languages × six viewports. Initial and completed views fit without horizontal overflow or normal-text scrolling. |
| Core reference screens | 120 views: home, counting, addition, subtraction and equal groups × three languages × eight viewports. |
| Practice and storage | All 150 questions completed; 30 results saved and retained on reload. First-answer scoring, hints, corrections, JSON export and confirmed reset passed. |
| Direct object interaction | Out-of-order counting, repeated taps, physical ball transfers, selected balloon removal, equal bowls, round-robin sharing with a remainder and individual line intersections passed. |
| Touch | Mobile touch emulation at 360×740, scale 2: repeated taps, Replay, Back and language changes passed. |
| Accessibility | Keyboard operation, modal focus trap/Escape, focus restoration, browser Back/Forward, reduced motion and 200% text passed. Enlarged text may scroll to preserve reading and touch targets. Local Devanagari and Gujarati fonts loaded. |
| Resilience | Aborted audio, a delayed recording response after navigation, viewport resizing, full storage, progress export and progress reset passed. |
| Firefox | 90 core-screen views and 27 final targeted lesson runs passed, including arithmetic, abacus, crossing lines and mental methods. Keyboard/enlarged-text checks also passed. |
| Release cache | Old cached audio code was reproduced causing a blank screen. Matching version queries now cover the entry point, styles and module graph; the stale-module regression check and 90 additional lesson runs passed. |
| Arithmetic | Every two-digit crossing-line product, including zero digits and carrying, checked against multiplication. Original carry/borrow and percentage checks retained. Clock rollover and Replay checked. |
| Media release gate | All 60 clips passed byte/checksum, final-speed metadata, full decoding and actual browser playback. PlaybackRate is 1; Replay, mute, language cancellation and explanation replay passed. |
| Unit/release suite | All 42 Node tests passed, including the exact 60-file media acceptance gate. |

Viewport sizes for the full sweep: 320×568, 360×640, 360×740, 390×844, 768×1024 and 1366×900. Core checks also cover 1024×768 and 1366×768. The abacus keeps 48-pixel beads on the shortest phone by compacting repeated headings and helper controls. The four home cards open activities directly.

Tests used existing Chromium and Firefox installations. The host has Playwright 1.62.1; the installed Firefox was exercised with the already available compatible Playwright 1.56.1. No browser or animation dependency was added to the website. Browser scripts accept `BROWSER_ENGINE`, `BROWSER_EXECUTABLE` and the existing `CHROMIUM_EXECUTABLE` setting. They start the existing test server and close it in `finally`.

## Media and toolkit review

The 60 clips total 24.16 MB and approximately 20 minutes. Mean signal levels ranged from −24.7 to −18.9 dB, and the longest detected pause was 1.28 seconds. These objective checks do not establish pronunciation quality.

The transparent bear poses and object artwork are reused. Interactive objects and every visible word/number remain DOM or SVG content. The star shipped by the app matches the output of the existing SVGO runner; resvg rendered its preview successfully. See [toolkit selection](toolkit-selection.md) for the HyperFrames, VTracer, 3D and API activation decisions.

Aoede/calm clips use finalSpeed 1.1 applied once by Creator Studio, then browser playbackRate 1. Original recordings remain saved. Six Gujarati lesson clips were extracted with MP3 stream copy at validated, well-separated silent boundaries; source jobs, checksums and offsets are retained. Ambiguous batches were rejected. The remaining recordings use individual jobs. No signed media URL or credential is included in the repository.

The app has one narration coordinator. Replay, navigation, language changes, mute and visibility changes invalidate old media callbacks. Effects are brief and bounded; the audio context suspends when idle. Lesson media loads when requested. The toolkit API bridge was not assumed active or deployed.

## Limits requiring human/device review

- Chromium/Firefox and touch emulation were tested; physical Android, physical iOS and Safari were not available for this review. Phone measurements use portrait orientation; phone landscape was not included.
- Automated checks establish the audio files, speed, decoding, signal levels and playback lifecycle. Human listening, pronunciation and accent quality were not verified. Gujarati remains a Preview voice in the existing service catalogue.
- Device-spoken counting words depend on installed system voices. The recorded lesson explanation and visual counting remain available.
- This is a foundation collection with stretch activities, not a complete school-grade syllabus. Line multiplication is not presented as having a verified Japanese origin or as always being faster.

![Actual app screens](kids-review.png)
