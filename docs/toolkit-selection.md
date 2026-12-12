# Production toolkit selection

Reviewed 13 December 2026 against Invincible's current `docs/agent-toolkit/README.md` and 47-entry `catalog.json`, the installed runner and the live plugin catalogue.

| Capability | Decision and evidence |
| --- | --- |
| Existing Invincible narration API | Authenticated profile and voice catalogue succeeded. Aoede and finalSpeed 1.1 are supported. Generated final-speed MP3s are retrieved by stable job ID, checksum verified, fully decoded, saved locally and played by the working lesson audio coordinator. Receipts record actual coverage. |
| Image generation | Created the same transparent bear in welcome/success poses and reusable strawberry/bowl artwork. Compact WebP assets are used in the app. DOM text and object identity remain outside images. The bowl is clipped to its physical oval silhouette in CSS. |
| SVG, SVGO, resvg | Existing pinned cloud shell runner reported its operations. SVGO prepared the actual star asset with gradient ID preserved; resvg rendered its PNG preview successfully. SVG/DOM objects remain separately interactive. No runner or preparation dependency is shipped to children. |
| VTracer | Available runner operation; not selected. The bear's painted texture is best retained as a compact cutout, and the editable geometric objects already have SVG source. Tracing would add paths without improving the interactions. |
| HyperFrames | Inspected existing Invincible integration and its pinned 0.10.22 native renderer boundary. Its saved Studio/LIC composition export does not accept this arbitrary interactive page, and those cloud controls are not exposed in this session. No export was requested. Narration uses the real media clock, and teaching transitions use state-driven CSS/WAAPI in the existing app. No second video/editor/runtime or HeyGen account was added. |
| Sculta / GLB tooling | Runner capabilities exist; not selected. These lessons use countable 2D objects, planar geometry and place-value models. Loading a 3D runtime would add cost without a teaching benefit here. |
| Existing Playwright | Used the host's installed Playwright and Chromium headless shell. Real clicks, keyboard interaction, screenshots, storage, audio playback and responsive layouts are checked. The test server runs in the same test process environment. |
| Other catalogue tools | CAD, map processing, OCR, GPU generation and alternative animation stacks do not serve this learning path. No duplicate dependency or persistent service was introduced. |

The new toolkit API bridge was absent from the actual plugin catalogue. The tested cloud shell runner was used instead. No API bridge was activated or deployed as part of this work.

## Audio limits

The existing service enforces one active recording and an hourly quota. A queued job is not a completed recording. Failed jobs and successful receipts are tracked separately; missing files remain visibly supported through text/device fallback until the release recording set is complete. Never submit a new paid request after an uncertain response: recover the same job/key first.

All final recordings use the versioned scripts in `narration-scripts.json`. No API key, access token, customer material or signed URL belongs in this public repository.
