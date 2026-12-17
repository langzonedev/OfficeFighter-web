# Office Fighter 1.1 playtest checks

## Automated gauntlet

Run with Node.js 22 or newer. The browser test starts its own loopback server and saves screenshots in `screenshots/`. Set `BROWSER_EXECUTABLE_PATH` for an existing Chromium-based browser, or install Chromium as below. To test a hosted build set `GAME_URL` to its root URL with a trailing slash.

```sh
node test.js
npm install --no-save --no-package-lock playwright@1.56.1
npx playwright install chromium
node browser-test.cjs
```

The local 1.1 run passed 854 seeded matches. Counts below are scripted wins and do not measure human difficulty.

- Free Play covered all 56 ordered non-mirror pairs across four strategies. Quick-only won 39, heavy plus signature won 34, mixed with blocking won 40 and intermittent attacks won 25. The old heavy strategy won 55 before the CPU timing changes.
- The original career suite ran 30 matches per chapter, 210 total. Jordan won 30, 30, 30, 27, 25, 10 and 6 respectively.
- The extra 420 career matches used the live 120 Hz simulation step. Against Christien, intermittent guard won 2 of 30. Timed guard won 24 of 30.
- Individual checks cover damage, range edges for all eight signatures, meter, dash, parry, guard break, chains, timeouts, progression and grades.

The local Edge run checked the embedded font, eight distinct portraits and eight backgrounds including the menu skyline. It audited 128 full-body cels for visible bounds and variation and checked all 80 pose families. Browser inputs cleared the full career, checked immediate saves and reloads, and exercised replay, rematch, sound switching, touch input, pause, rotation and focus loss. Game layouts were checked in desktop and mobile emulation from 320 × 568 to 1920 × 1080. GitHub Actions runs the same tests in Chromium and archives screenshots.

## Human playtest

1. Try Daniel against Angus, then switch to Adam and Greg. Check whether the different reach, attack timing and character designs are easy to recognise.
2. Play the first career match, reload, and try a later chapter. Report any attacks that feel unavoidable or loops that trivialise the fight.
3. On a physical phone, try moving and attacking together, rotate during a pause and check the sound. Include the phone, browser, matchup and steps with any issues.

Physical-device performance, perceived audio quality, resemblance and difficulty remain human review items.
