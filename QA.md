# Office Fighter 1.3 playtest checks

## Automated gauntlet

Run with Node.js 22 or newer. The browser test starts its own loopback server and saves screenshots in `screenshots/`. Set `BROWSER_EXECUTABLE_PATH` for an existing Chromium-based browser, or install Chromium as below. To test a hosted build set `GAME_URL` to its root URL with a trailing slash.

```sh
node test.js
npm install --no-save --no-package-lock playwright@1.56.1
npx playwright install chromium
node browser-test.cjs
```

The local 1.3 run passed 1,368 seeded matches. The first 1,008 exercise Classic. Another 360 use spaced taps to compare the three CPU settings. Counts below are scripted wins and do not measure human difficulty.

- Free Play covered all 72 ordered non-mirror pairs across four strategies. Quick-only won 48, heavy plus signature won 40, mixed with blocking won 53 and intermittent attacks won 31.
- The original career suite ran 30 matches per chapter, 240 total. Jordan won 30, 30, 30, 27, 21, 25, 10 and 6 respectively.
- The extra 480 career matches used the live 120 Hz simulation step. Against Christien, intermittent guard won 2 of 30. Timed guard won 24 of 30.
- Individual checks cover damage, range edges for all nine signatures, meter, dash, parry, guard break, chains, timeouts, progression and grades.

The spaced-tap check attempts an attack roughly every 0.85 seconds in range, with no guarding. Each level played 24 matches each in Free Play and against Angus, Adam, Jason and Christien. Easy won 108 of 120, Normal won 38 and Classic won 20. Against Christien, Easy won 13 of 24.

The local Edge run checked the embedded font, nine distinct portraits and nine backgrounds including the menu skyline. It audited 144 full-body cels for visible bounds and variation and checked all 90 pose families. Browser inputs triggered every signature, cleared all eight chapters, checked 1.1 save migration, immediate saves and reloads, and exercised replay, rematch, sound switching, touch input, pause, rotation and focus loss. Game layouts were checked in desktop and mobile emulation from 320 × 568 to 1920 × 1080. Two simultaneous touches held an attack while sliding between directions. Tests also checked caption stability during a combo, transcript entries, difficulty changes and persistence, minimum 44-pixel controls, left and right thumb separation and close-range landscape framing. GitHub Actions runs the same tests in Chromium and archives screenshots.

## Human playtest

1. Try Daniel against Angus, then try Greg against Drakey and Jason against Hayensie. Check whether the different reach, attack timing and character designs are easy to recognise.
2. Play the first career match, reload, and try a later chapter. Report any attacks that feel unavoidable or loops that trivialise the fight.
3. On a physical phone, try moving and attacking together, rotate during a pause and check the sound. Include the phone, browser, matchup and steps with any issues.

Physical-device performance, perceived audio quality, resemblance and difficulty remain human review items.
