# Office Fighter 1.4 playtest checks

## Automated gauntlet

Run with Node.js 22 or newer. The browser test starts its own loopback server and saves screenshots in `screenshots/`. Set `BROWSER_EXECUTABLE_PATH` for an existing Chromium-based browser, or install Chromium as below. To test a hosted build set `GAME_URL` to its root URL with a trailing slash.

```sh
node test.js
npm install --no-save --no-package-lock playwright@1.56.1
npx playwright install chromium
node browser-test.cjs
```

The local 1.4 run passed 1,520 seeded matches. The first 1,160 exercise Classic. Another 360 use spaced taps to compare the three CPU settings. Counts below are scripted wins and do not measure human difficulty.

- Free Play covered all 110 ordered non-mirror pairs across four strategies. Quick-only won 68, heavy plus signature won 67, mixed with blocking won 81 and intermittent attacks won 51.
- The original career suite ran 30 matches per chapter, 240 total. Jordan won 30, 30, 30, 27, 21, 25, 10 and 6 respectively.
- The extra 480 career matches used the live 120 Hz simulation step. Against Christien, intermittent guard won 2 of 30. Timed guard won 24 of 30.
- Individual checks cover damage, range edges for all eleven signatures, meter, dash, parry, guard break, chains, timeouts, progression and grades.

The spaced-tap check attempts an attack roughly every 0.85 seconds in range, with no guarding. Each level played 24 matches each in Free Play and against Angus, Adam, Jason and Christien. Easy won 108 of 120, Normal won 41 and Classic won 20. Against Christien, Easy won 13 of 24.

The local Chromium run checked the embedded font, eleven distinct portraits and eleven backgrounds including the menu skyline. It audited 176 full-body cels for visible bounds and variation and checked all 110 pose families. Browser inputs triggered every signature, cleared all eight chapters, checked 1.1 save migration, immediate saves and reloads, and exercised replay, rematch, sound switching, touch input, pause, rotation and focus loss. Game layouts were checked in desktop and mobile emulation from 320 × 568 to 1920 × 1080. Two simultaneous touches held an attack while sliding between directions. Tests also checked caption stability during a combo, transcript entries, difficulty changes and persistence, minimum 44-pixel controls, left and right thumb separation and close-range landscape framing. GitHub Actions runs the same tests in Chromium and archives screenshots.

## Campaign rewards and cameo

Fresh saves start with nine choices. The final career victory unlocks two extra fighters on both sides of Free Play. The tests cover old completed saves, new victories, persistence through a career reset, touch selection and each fighter’s stage and signature.

Testi has a 4% chance per player parry, landed special or third and later hit of a chain. A seeded Tony vs Cherwyn match checks his entrance, disappearance and reset for a new match. Misses, blocked attacks and CPU hits are ineligible.

## Human playtest

1. Try Daniel against Angus, then try Greg against Drakey and Jason against Hayensie. Check whether the different reach, attack timing and character designs are easy to recognise.
2. Play the first career match, reload, and try a later chapter. Report any attacks that feel unavoidable or loops that trivialise the fight.
3. On a physical phone, try moving and attacking together, rotate during a pause and check the sound. Include the phone, browser, matchup and steps with any issues.

Physical-device performance, perceived audio quality, resemblance and difficulty remain human review items.
