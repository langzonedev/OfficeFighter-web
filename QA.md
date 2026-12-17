# 0.1 playtest candidate — 2026-12-17

Pass 1: 90/90 full matches terminated, all scripted wins; balance defect identified.

Pass 2: more responsive CPU guarding, shorter CPU decision interval, longer quick-move recovery and contextual F1 dialogue. Exact updated engine evaluated in JavaScript: 120/120 full matches, all ordered non-mirror pairings across four input policies. Results (wins/losses/draws): quick only: 9/21/0; heavy/special: 29/1/0; mixed with blocking: 25/5/0; mixed intermittent: 28/2/0. Checked bounds each simulation step, meter, chip damage, range, one-hit behavior, round reset, timeout and match termination. These are synthetic policies, not human difficulty evidence.

Browser smoke test is a required Pages workflow gate: desktop and emulated landscape mobile, roster, selection, pause timer, rematch, reload, touch buttons and no page errors. See Actions for actual result. Physical phone, audio/Bluetooth and independent reviewer not verified. Original shaded vector art is semi-realistic illustration, not photography. No face import or Arcade integration.

## 0.2 — visual and input refinement
120 complete seeded matches executed against the modified engine in the authoring isolate. Browser gate expanded to check actual damage, buffered touch attacks, fighter names, previews and desktop/mobile screenshot capture. See latest Actions result for browser and deployment evidence. No physical-device or independent visual review claimed.

Roster follow-up: Greg, Jason and Adam names applied to existing gameplay archetypes; Jason's hair and body silhouette updated. Browser gate checks all five requested names. No changes to combat rules.

## 0.3 boss roster
Expanded gauntlet to all 42 ordered distinct matchups across four input policies (168 matches); added boss topic, height, special and desktop/mobile selection assertions. See Actions for deployment evidence.

## 0.4 character art
Visual-only roster metadata and renderer refinement. Expanded automated roster checks for relative height/build and facial hair, plus browser portrait uniqueness and all-seven selection. Existing 168-match engine gauntlet remains required. See workflow for runtime verification.

## 0.5 roster cleanup
Six fighters, 30 ordered distinct pairings across four policies (120 matches). Roster, portraits, preview selection, boss matchup and desktop/mobile browser checks updated. See current Actions run for deployment evidence.

## 0.6 career
Engine gauntlet covers 224 ordered free-play matches (eight fighters, four policies), plus campaign-specific completion, difficulty, win/loss/draw advance and persistence validation. Browser gate covers campaign navigation, first match, retry, saved progress recovery and existing free-play smoke tests. See workflow for actual deployment.

0.6.1 improvement loop: save a completed victory immediately, including if the player leaves before the result overlay. Added deterministic browser-driven combat inputs for first win, second win/next stage and final boss completion; verify real save/reload and victory overlay. Browser virtual frame clock accelerates testing without modifying the game engine. See Actions for result.

## 0.7 benchmark pass
Portfolio inventory reviewed (87 repository names); relevant arcade README and Prova garage/track/physics/source/browser guidance inspected. New authored 3D stage pipeline, articulated movement, 120 Hz runtime, timing mechanics and feedback. Engine gauntlet retained, explicit mechanic tests added, browser checks for stage availability and dash. Browser-driven career regression remains. See current Actions result and screenshots. Subjective resemblance and Ferrari parity require human visual/gameplay review.

## 0.7.2 visual review iteration
0.7 browser screenshots revealed crowding, speech covering faces and wasted landscape screen width. Addressed with wider separation, screen-space quote ribbons, responsive cropped viewport and a physically shaded articulated character sprite-baking pipeline. Browser gate now requires all seven stage plates, eight sprite atlases and eight portraits to load. Actual appearance remains a human review item. See Actions screenshots.

## 0.7.3
Further refinement: correct mesh surface normals, joint blending and lighting; responsive floor anchor and quote positioning; unique campaign tactics, grades, persisted best records and cleared-chapter replay. New tests cover scoring and replay in addition to prior gates.

## 0.8 illustrated direction
User-approved existing art reused, no additional image-generation mockups. Removed 3D character runtime/bake from Pages; tested portrait loading, six existing controls, all eight selections, role and grooming metadata, campaign completion and rendering in Chromium. Latest run records the actual outcome. Actual likeness and art quality remain subject to human review.

0.8.1: visual screenshot review after 0.8 deployment identified the desktop selector scrolling; tightened desktop layout and added viewport acceptance check. Refined short hair and layered ink shading. No combat changes.

## 0.9 cohesive art gate
Removed the composited portrait-head runtime and generated asset dependencies. The new renderer uses one drawing for each character and builds all pose frames and portraits. Browser validates frame bounds and distinct frames, screenshots actual desktop and both phone orientations, and retains engine/campaign tests. See latest workflow evidence. Subjective art approval remains human-owned.

0.9.1: corrected native drawing frame bounds, portrait crop anchor for relative character heights, timed-guard pose differentiation, and removed the last reference to the legacy art object.

0.9.2 visual review: 0.9.1 screenshots exposed scoreboard overlap on taller characters, similar beard shapes and small portrait arena. Introduced actual sprite alpha bound checks and dynamic actor placement below HUD, revised faces, distinct stances and taller portrait viewport. Rerun all existing gates.
