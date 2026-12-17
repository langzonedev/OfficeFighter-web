# Office Fighter

**0.9.2 — standalone human-playtest candidate**

[Play on GitHub Pages](https://langzonedev.github.io/OfficeFighter-web/) (requires Pages deployment to be active).

90s-inspired office argument fighter. Pick one of eight fictional colleagues and win a best-of-three composure battle. A/D or arrows move; J quick rebuttal; K counterpoint; L special; Space blocks. Touch controls included. Sound is opt-in. No personal data or backend.

Run locally: serve this directory (e.g. `python -m http.server 8000`) or open index.html directly. No dependencies or build. See [gauntlet](QA.md). Public code contains only the game; private project planning lives in OfficeFighter. No main Arcade listing until separately approved.

## 0.2 art pass
Daniel and Angus renamed; six original cel-shaded fighters, individual outfits, illustrated versus previews, sunset office stage, contextual dialogue, touch attack buffering, stronger HUD and hit effects. Browser screenshots are generated in the Actions workflow. No main Arcade integration.

Roster: Daniel, Angus, Greg, Jason, Adam, and Christien. Their appearances and argument roles are stylised fictional designs, not verified likenesses or claims about real coworkers.

## 0.3 boss roster
Christien joins as a shorter, selectable team boss in formal officewear, with the Executive Override special and a meeting-priorities argument. Fictional appearance and dialogue; no real likeness used. Existing combat rules preserved.

## 0.4 character art refinement
Refined the six team-inspired fighters with age-appropriate facial details, separate hair and beard treatments, heavy/athletic/lean/slim silhouettes and relative height. Adam and Greg have different ginger hairstyles and builds; Greg and Jason have distinct beard shapes. Exact personal ages are not displayed. Visual interpretation only; no real photos. Combat mechanics are unchanged.

## 0.5 roster cleanup
Six team-inspired fighters only. Jason has a runner-lean frame, neatly trimmed beard and light office knit; Christien has a compact fit build, softer grooming and a tailored navy open-collar jacket. No changes to combat balance. Roster-dependent topic routing and tests updated.

## 0.6 career campaign
Start as Jordan, a young intern. Seven sequential best-of-three debates: Angus, Daniel, Greg, Adam, Jason (Systems Manager), Matt (Principal Engineer), Christien (Discipline Manager). CPU defence, response speed and damage increase. Career progress saves locally after each win; losses retry the current chapter. Free play remains available for all eight fighters. Matt's appearance is provisional; Jordan is a stylised clean-cut young heavy-set character. No online accounts or Arcade integration.

## 0.7 Championship presentation and combat
Seven original 3D office sets, baked into WebP plates at build time. Original articulated character animation, camera tracking, 120Hz simulation, responsive acceleration, dash (Q/Shift), timed guard/parry (Space), guard break, confirmed-hit chains (J→K→L), knockback and hit-stop, signature cut-ins and layered synthesized audio. Build: `npm install --no-save --no-package-lock playwright@1.56.1 three@0.187.0`, `npx playwright install chromium`, `node bake-stages.mjs`, `node test.js`, `node browser-test.cjs`. Pages packages static files plus stage renders; browser does not require WebGL. Existing career saves preserved. Direct HTML/local server fallback uses the original art if stage images are absent. All characters and campaign order retained. No Arcade integration.

### Rendered fighters
Original parametric, rigged character meshes rendered to eight transparent WebP sprite atlases and close-up portraits. 34 animation frames per character cover idle, walk, quick, heavy, special, guard, dash, stun and victory. Run `node bake-actors.mjs` after installing the build dependencies. Canvas playback is dependency-free; vector fallbacks remain available without baked assets. Wide landscape arena, non-overlapping fighter spacing and separated speech captions.

### Replay and presentation refinements
Seven distinct campaign tactical profiles. Match grades and best scores save locally; cleared ladder steps can be replayed without losing progress. Rebalanced screen-space quote positioning for full-width landscape. Corrected outward-facing mesh winding, added joint blending and tuned lighting for smooth shaded fighters.

## 0.8 illustrated arcade presentation
Reuses cropped, approved painted concept portraits, with live labels and 1P/CPU selection states. Replaces 3D fighter assets with an original, articulated 2D ink-and-cel renderer using the painted faces. All four Technical Officers have the correct role; Christien is Discipline Manager with a shorter faded hairstyle, Adam has a shorter beard, Matt is heavy-set and bearded. No 3D fighter bake or actor assets are shipped. Seven existing environment plates, combat timing, career saves and ranks retained. Portrait crops are deliberately small retro-resolution assets; full-body poses are separately authored, not an image-generated animation set.

0.8.1: tightened selection layout to fit common desktop and landscape viewports, ordered tiles to match the concept, refined Christien's haircut using the original painted texture, added fabric line detail and a restrained cel-style colour grade to the existing seven stage plates.

## 0.9 cohesive 2D redraw
All eight fighters now share a single original ink/cel drawing pipeline: no cropped portraits, detached photographic faces, 3D models or baked 3D environments. Close-up portraits and full-body animation keyframes come from the same drawing and character definitions. Seven original 2D stages share the palette. Browser gate covers desktop and mobile portrait/landscape, every fighter pose family, asset independence, campaign and saved progress. No external art or runtime libraries. The artwork is authored vector/canvas illustration, not independently hand-painted animation cels. Main Arcade remains unchanged.

0.9.2: individual facial silhouettes, shorter beard profiles, natural stance variation and revised portrait framing. Actual alpha bounds of visible fighter frames checked against scoreboard and quote ribbon in browser, including portrait and landscape. Taller portrait fight viewport.
