const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const http = require("node:http");
(async () => {
  fs.mkdirSync("screenshots", { recursive: true });
  const server = http.createServer((req, res) => {
    const name = new URL(req.url, "http://localhost").pathname.slice(1) || "index.html";
    if (!/^([a-z-]+\.(html|css|js)|art\/[a-z0-9-]+\.(webp|woff2))$/.test(name) || !fs.existsSync(name)) {
      res.writeHead(404).end();
      return;
    }
    res.setHeader(
      "Content-Type",
      { html: "text/html", css: "text/css", js: "text/javascript", webp: "image/webp", woff2: "font/woff2" }[
        name.split(".").pop()
      ] + "; charset=utf-8",
    );
    res.end(fs.readFileSync(name));
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const url = (process.env.GAME_URL || "http://127.0.0.1:" + server.address().port + "/") + "?qa=1";
  let browser;
  try {
    browser = await chromium.launch({ headless: true, executablePath: process.env.BROWSER_EXECUTABLE_PATH });
    let errors = [];
    let p = await browser.newPage({ viewport: { width: 1280, height: 800 } });
    p.on("pageerror", (e) => errors.push(String(e)));
    await p.goto(url);
    await p.waitForFunction(
      () =>
        OfficeStage.source === "pixel-office" &&
        SpriteArt.source === "arcade-cels" &&
        SpriteArt.portraits.length === 11 &&
        !document.querySelector("#app").hidden,
      {},
      { timeout: 30000 },
    );
    await p.waitForSelector("#careerStart");
    const assets = await p.evaluate(async () => {
      const sample = document.createElement("canvas");
      sample.width = sample.height = 32;
      const distinct = (images) =>
        new Set(
          images.map((im) => {
            sample.getContext("2d").drawImage(im, 0, 0, 32, 32);
            return sample.toDataURL();
          }),
        ).size;
      return {
        font: (await document.fonts.load("12px Arcade")).length,
        faces: distinct(SpriteArt.portraits),
        scenes: distinct(Array.from({ length: 11 }, (_, i) => OfficeStage.paint(i))),
      };
    });
    assert.deepEqual(assets, { font: 1, faces: 11, scenes: 11 });
    const artAudit = await p.evaluate(() => SpriteArt.verify());
    assert.equal(artAudit.length, 110);
    assert.ok(
      artAudit.every((x) => x.unique >= 2),
      "each pose family includes distinct artwork",
    );
    console.log("ART_AUDIT", artAudit.length, 11 * 16, "frames");
    await p.screenshot({ path: "screenshots/desktop-career.png" });
    assert.equal(await p.locator("header .difficulty").inputValue(), "easy");
    assert.equal(await p.locator(".card").count(), 9);
    assert.equal(await p.locator("#opponent option").count(), 8);
    assert.equal(await p.locator(".bonus").count(), 0);
    await p.locator("header .difficulty").selectOption("classic");
    await p.locator("#sound").click();
    assert.equal(await p.locator("#sound").innerText(), "SOUND ON");
    await p.locator("#sound").click();
    assert.equal(await p.locator("#sound").innerText(), "SOUND OFF");
    assert.equal(
      await p.evaluate(() =>
        E.roster
          .filter((r) => ["Daniel", "Angus", "Greg", "Adam"].includes(r.name))
          .every((r) => r.role === "Technical Officer"),
      ),
      true,
    );
    assert.equal(await p.evaluate(() => E.roster.find((r) => r.name === "Christien").style), "fade");
    assert.equal(await p.locator(".careerStep").count(), 8);
    assert.match(await p.locator("#careerOpponent").innerText(), /Angus/i);
    await p.locator("#careerStart").click();
    assert.match(await p.locator("#pn").innerText(), /Jordan/i);
    assert.match(await p.locator("#en").innerText(), /Angus/i);
    await p.locator("#pause").click();
    assert.equal(await p.evaluate(() => officeQA().level), "classic");
    await p.locator("#matchOptions .difficulty").selectOption("normal");
    await p.locator("#rematch").click();
    assert.equal(await p.evaluate(() => officeQA().level), "normal");
    assert.equal(await p.evaluate(() => officeQA().matchStage), 0);
    await p.locator("#back").click();
    await p.evaluate(() => {
      localStorage.setItem("office-fighter-career-v1", "4");
      localStorage.setItem(
        "office-fighter-records-v1",
        JSON.stringify([null, null, null, null, { score: 2600, grade: "S" }, null, null]),
      );
    });
    await p.reload();
    await p.waitForSelector("#careerStart");
    assert.match(await p.locator("#careerOpponent").innerText(), /Drakey/i);
    assert.equal(await p.locator("header .difficulty").inputValue(), "normal");
    await p.locator("#careerStart").click();
    const moved = await p.evaluate(() => officeQA().careerRecords);
    assert.equal(moved[4], null);
    assert.equal(moved[5].score, 2600);
    await p.locator("#back").click();
    await p.evaluate(() => localStorage.setItem("office-fighter-career-v1", "5"));
    await p.reload();
    await p.waitForSelector("#careerStart");
    assert.match(await p.locator("#careerOpponent").innerText(), /Matt/i);
    await p.locator("#careerStart").click();
    assert.equal(await p.evaluate(() => officeQA().enemy), "Hayensie");
    await p.locator("#back").click();
    await p.evaluate(() => localStorage.setItem("office-fighter-career-v1", "7"));
    await p.reload();
    await p.waitForSelector("#careerStart");
    assert.match(await p.locator("#careerHeading").innerText(), /CAREER COMPLETE/);
    await p.locator("#careerStart").click();
    assert.equal(await p.evaluate(() => officeQA().matchStage), 0);
    await p.locator("#back").click();
    await p.locator("#freeMode").click();
    await p.evaluate(() => window.scrollTo(0, 0));
    await p.screenshot({ path: "screenshots/desktop-select.png" });
    assert.equal(await p.locator(".card").count(), 11);
    const portraits = await p.locator(".card canvas").evaluateAll((cs) => cs.map((c) => c.toDataURL()));
    assert.equal(new Set(portraits).size, 11, "unique roster portraits");
    const previews = [];
    for (let i = 0; i < 11; i++) {
      await p.locator(".card").nth(i).click();
      assert.equal(await p.locator(".card").nth(i).getAttribute("aria-pressed"), "true");
      assert.equal(await p.locator("#opponent option").count(), 10);
      previews.push(await p.locator("#leftPortrait").evaluate((c) => c.toDataURL()));
    }
    assert.equal(new Set(previews).size, 11, "distinct selected previews");
    assert.match(await p.locator(".card").nth(0).innerText(), /Daniel/i);
    assert.match(await p.locator(".card").nth(1).innerText(), /Angus/i);
    assert.match(await p.locator(".card").nth(2).innerText(), /Greg/i);
    assert.match(await p.locator(".card").nth(3).innerText(), /Jason/i);
    assert.match(await p.locator(".card").nth(4).innerText(), /Adam/i);
    assert.match(await p.locator(".card").nth(5).innerText(), /Christien/i);
    await p.locator(".card").nth(5).click();
    assert.match(await p.locator("#signature").innerText(), /Executive Override/i);
    await p.locator("#opponent").selectOption("0");
    await p.locator("#start").click();
    assert.equal(await p.locator("#stage").innerText(), "TOPIC: THE MERCEDES");
    assert.match(await p.locator("#pn").innerText(), /Christien/i);
    await p.locator("#back").click();
    assert(await p.locator("#leftPortrait").isVisible());
    await p.evaluate(() => window.scrollTo(0, 0));
    const layout = await p.evaluate(() => ({
      start: document.getElementById("start").getBoundingClientRect().bottom,
      height: innerHeight,
      logo: document.querySelector(".arcadeLogo").getBoundingClientRect().top,
    }));
    assert.ok(layout.start <= layout.height + 3 && layout.logo >= 0, "desktop select fits viewport");
    await p.locator('[data-fighter="Greg"]').click();
    await p.locator("#opponent").selectOption("8");
    await p.screenshot({ path: "screenshots/desktop-select.png" });
    for (const [character, stage] of [
      ["Angus", 0],
      ["Daniel", 1],
      ["Greg", 2],
      ["Adam", 3],
      ["Drakey", 4],
      ["Jason", 5],
      ["Hayensie", 6],
      ["Christien", 7],
      ["Tony", 8],
      ["Cherwyn", 9],
    ]) {
      await p.locator('[data-fighter="' + character + '"]').click();
      await p.locator("#opponent").selectOption("6");
      await p.locator("#start").click();
      assert.equal(await p.evaluate(() => officeQA().stage), stage, character + " home stage");
      await p.waitForTimeout(1000);
      await p.screenshot({ path: "screenshots/" + character + ".png" });
      await p.locator("#back").click();
    }
    await p.locator('[data-fighter="Jason"]').click();
    assert.match(await p.locator("#chosen").innerText(), /Jason/i);
    await p.locator("#opponent").selectOption("0");
    await p.locator("#start").click();
    assert.equal(await p.locator("#stage").innerText(), "TOPIC: F1 TEAM LOYALTY");
    await p.keyboard.press("q");
    await p.waitForTimeout(170);
    assert.ok((await p.evaluate(() => officeQA())).stats.dashes >= 1);
    await p.keyboard.down("d");
    await p.waitForTimeout(800);
    await p.keyboard.up("d");
    await p.keyboard.down("j");
    await p.waitForTimeout(1200);
    await p.keyboard.up("j");
    let state = await p.evaluate(() => officeQA());
    assert(state.p.x > 235);
    assert(state.p.hp < 100 || state.e.hp < 100, "actual combat damage");
    let dv = await p.evaluate(() => officeQA().visual);
    assert.ok(
      dv.actors.every((a) => a.top >= dv.hudBottom + 2 && a.bottom <= dv.quoteY + 1),
      "desktop fighter visibility " + JSON.stringify(dv),
    );
    await p.screenshot({ path: "screenshots/desktop-fight.png" });
    await p.locator("#pause").click();
    assert.equal(await p.locator("#result").innerText(), "COFFEE BREAK");
    let t = await p.locator("#clock").innerText();
    await p.waitForTimeout(1200);
    assert.equal(await p.locator("#clock").innerText(), t);
    await p.locator("#resume").click();
    await p.locator("#pause").click();
    await p.locator("#rematch").click();
    assert.equal(await p.locator("#round").innerText(), "ROUND 1");
    await p.locator("#back").click();
    assert.equal(await p.locator("#select").isVisible(), true);
    await p.reload();
    await p.waitForSelector("#careerStart");
    await p.locator("#freeMode").click();
    assert.equal(await p.locator(".card").count(), 11);
    let m = await browser.newPage({
      viewport: { width: 844, height: 390 },
      isMobile: true,
      hasTouch: true,
      deviceScaleFactor: 2,
    });
    m.on("pageerror", (e) => errors.push(String(e)));
    await m.goto(url);
    await m.waitForSelector("#careerStart");
    await m.screenshot({ path: "screenshots/mobile-career.png" });
    await m.locator("#careerStart").tap();
    assert.equal(await m.evaluate(() => officeQA().player), "Jordan");
    await m.locator("#back").tap();
    await m.locator("#freeMode").tap();
    await m.screenshot({ path: "screenshots/mobile-select.png" });
    await m.locator(".card").nth(5).tap();
    await m.locator("#start").tap();
    assert.match(await m.locator("#pn").innerText(), /Christien/i);
    let screen = await m.locator("#screen").boundingBox(),
      controls = await m.locator(".controls").boundingBox();
    assert(screen.width > 800 && controls.y + controls.height <= 391);
    await m.locator("[data-key=dash]").tap();
    await m.waitForFunction(() => officeQA().stats.dashes >= 1, {}, { timeout: 1000 });
    await m.waitForTimeout(700);
    await m.locator("[data-key=quick]").tap();
    await m.waitForFunction(() => officeQA().p.action === "quick", {}, { timeout: 1000 });
    await m.waitForTimeout(650);
    let landscapeVisual = await m.evaluate(() => officeQA().visual);
    assert.ok(
      landscapeVisual.actors.every(
        (a) => a.top >= landscapeVisual.hudBottom + 2 && a.bottom <= landscapeVisual.quoteY + 1,
      ),
      "landscape fighter visibility " + JSON.stringify(landscapeVisual),
    );
    assert.ok(landscapeVisual.actorScale>=0.85,"landscape close range camera");
    await m.screenshot({ path: "screenshots/mobile-fight.png" });
    await m.locator("#pause").tap();
    assert.equal(await m.locator("#overlay").isVisible(), true);
    await m.screenshot({path:"screenshots/mobile-pause.png"});
    await m.locator("#resume").tap();
    assert.equal(await m.locator("#overlay").isVisible(), false);
    await m.locator("#back").tap();
    assert.equal(await m.locator("#select").isVisible(), true);
    let cp = await browser.newPage({ viewport: { width: 1100, height: 720 } });
    cp.on("pageerror", (e) => errors.push(String(e)));
    await cp.addInitScript(() => {
      let pending = null,
        stamp = 0,
        seed = 123;
      window.requestAnimationFrame = (fn) => {
        pending = fn;
        return 1;
      };
      window.cancelAnimationFrame = () => {
        pending = null;
      };
      window.stepOfficeFrame = () => {
        let fn = pending;
        pending = null;
        if (fn) fn((stamp += 33));
      };
      window.seedOffice = (n) => {
        seed = n;
      };
      Math.random = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
    });
    await cp.goto(url);
    await cp.locator("header .difficulty").selectOption("classic");
    async function playCareer(seed) {
      return cp.evaluate((n) => {
        seedOffice(n);
        let held = new Set();
        function inputs(next) {
          for (let k of held) if (!next.has(k)) window.dispatchEvent(new KeyboardEvent("keyup", { key: k }));
          for (let k of next)
            if (!held.has(k)) window.dispatchEvent(new KeyboardEvent("keydown", { key: k, repeat: true }));
          held = next;
        }
        for (let i = 0; i < 20000; i++) {
          let s = officeQA();
          if (s.over) {
            inputs(new Set());
            return { won: s.p.wins > s.e.wins, s, stored: localStorage.getItem("office-fighter-career-v2") };
          }
          let gap = s.e.x - s.p.x,
            next = new Set();
          if (gap > 145) next.add("d");
          if (s.e.action && s.e.windup >= 0.1) next.add(" ");
          if (gap < 310) {
            if (s.p.meter >= 60) next.add("l");
            else if (gap < 154 && s.p.action !== "quick") next.add("j");
            else if (gap < 195) next.add("k");
          }
          inputs(next);
          stepOfficeFrame();
        }
        throw Error("Career match did not terminate");
      }, seed);
    }
    await cp.locator("#careerStart").click();
    let victory = await playCareer(123);
    assert.equal(victory.won, true, "Jordan wins first debate through gameplay");
    assert.equal(victory.stored, "1", "victory saved before animation finishes");
    assert.ok(
      (await cp.evaluate(() => JSON.parse(localStorage.getItem("office-fighter-records-v2"))))[0].score > 0,
    );
    await cp.locator("#back").click();
    await cp.reload();
    await cp.waitForSelector("#careerStart");
    assert.match(await cp.locator("#careerOpponent").innerText(), /Daniel/i);
    assert.match(await cp.locator("#careerProgress").innerText(), /1 \/ 8/);
    await cp.locator("#careerStart").click();
    assert.equal(await cp.evaluate(() => officeQA().enemy), "Daniel");
    let v2 = await playCareer(123);
    assert.equal(v2.won, true, "second debate won");
    await cp.evaluate(() => {
      for (let i = 0; i < 90; i++) stepOfficeFrame();
    });
    assert.equal(await cp.locator("#nextCareer").isVisible(), true);
    await cp.locator("#nextCareer").click();
    assert.equal(await cp.evaluate(() => officeQA().enemy), "Greg");
    await cp.locator("#back").click();
    assert.match(await cp.locator("#careerProgress").innerText(), /2 \/ 8/);
    let final;
    for (let stage = 2; stage < 8; stage++) {
      await cp.locator("#careerStart").click();
      assert.equal(await cp.evaluate(() => officeQA().matchStage), stage);
      for (let n = 0; n < 8; n++) {
        final = await playCareer(123 + n * 91);
        if (final.won) break;
        assert.equal(final.stored, String(stage));
        await cp.evaluate(() => {
          for (let i = 0; i < 90; i++) stepOfficeFrame();
        });
        await cp.locator("#rematch").click();
      }
      assert.ok(final.won, "career stage " + stage + " beatable");
      assert.equal(final.stored, String(stage + 1));
      console.log("Cleared", final.s.enemy, final.s.stats);
      if (stage < 7) await cp.locator("#back").click();
    }
    assert.equal(final.stored, "8");
    assert.equal(await cp.locator(".bonus").count(), 2);
    assert.equal(await cp.locator("#opponent option").count(), 10);
    await cp.evaluate(() => {
      for (let i = 0; i < 90; i++) stepOfficeFrame();
    });
    assert.match(await cp.locator("#result").innerText(), /CAREER COMPLETE/);
    assert.equal(await cp.locator("#nextCareer").isVisible(), false);
    await cp.screenshot({ path: "screenshots/career-complete.png" });
    await cp.locator("#selectAgain").click();
    assert.match(await cp.locator("#careerHeading").innerText(), /CAREER COMPLETE/);
    await cp.reload();
    await cp.waitForSelector("#careerStart");
    assert.match(await cp.locator("#careerHeading").innerText(), /CAREER COMPLETE/);
    await cp.locator(".careerStep").nth(0).click();
    assert.equal(await cp.evaluate(() => officeQA().replayMatch), true);
    assert.equal(await cp.evaluate(() => officeQA().enemy), "Angus");
    await cp.locator("#back").click();
    assert.match(await cp.locator("#careerHeading").innerText(), /CAREER COMPLETE/);
    console.log(
      "Browser campaign: real simulated input wins, immediate save, next challenge and final completion passed",
    );

    let phone = await browser.newPage({
      viewport: { width: 393, height: 780 },
      isMobile: true,
      hasTouch: true,
      deviceScaleFactor: 2,
    });
    phone.on("pageerror", (e) => errors.push(String(e)));
    await phone.goto(url);
    await phone.waitForSelector("#careerStart");
    await phone.screenshot({ path: "screenshots/portrait-career.png", fullPage: true });
    await phone.locator("#careerStart").tap();
    await phone.locator("[data-key=quick]").tap();
    await phone.waitForTimeout(850);
    let phoneLayout = await phone.evaluate(() => {
      const a = document.querySelector(".arena").getBoundingClientRect(),
        b = document.querySelector(".controls").getBoundingClientRect();
      return {
        arena: a.width,
        controlWidth: document.querySelector(".controls").getBoundingClientRect().width,
        top: a.top,
        bottom: b.bottom,
        width: innerWidth,
        height: innerHeight,
        scroll: document.documentElement.scrollWidth,
        buttons: [...document.querySelectorAll(".controls button")].map(
          (n) => n.getBoundingClientRect().height,
        ),
      };
    });
    assert.ok(
      phoneLayout.arena >= phoneLayout.width - 18 &&
        phoneLayout.bottom <= phoneLayout.height &&
        phoneLayout.scroll <= phoneLayout.width + 1 &&
        phoneLayout.buttons.every((h) => h >= 44) &&
        phoneLayout.controlWidth >= phoneLayout.width - 18,
      "portrait phone layout " + JSON.stringify(phoneLayout),
    );
    let pv = await phone.evaluate(() => officeQA().visual);
    assert.ok(
      pv.actors.every((a) => a.top >= pv.hudBottom + 2 && a.bottom <= pv.quoteY + 1),
      "portrait fighter visibility " + JSON.stringify(pv),
    );
    await phone.screenshot({ path: "screenshots/portrait-fight.png" });
    const firstLine = await phone.locator("#playerLine").innerText();
    const touches = await phone.context().newCDPSession(phone);
    const point = async (key, id) => {
      const box = await phone.locator("[data-key=" + key + "]").boundingBox();
      return { x: box.x + box.width / 2, y: box.y + box.height / 2, id };
    };
    const [right, left, jab] = await Promise.all([point("right", 1), point("left", 1), point("quick", 2)]);
    const multi = (type, ...touchPoints) => touches.send("Input.dispatchTouchEvent", { type, touchPoints });
    await multi("touchStart", right);
    await multi("touchStart", right, jab);
    await phone.waitForTimeout(150);
    assert.equal(await phone.locator(".held").count(), 2);
    await multi("touchMove", left, jab);
    await phone.waitForSelector("[data-key=left].held", { timeout: 1500 });
    await phone.waitForTimeout(1100);
    await multi("touchEnd");
    assert.ok(firstLine.length > 0);
    assert.equal(
      await phone.locator("#playerLine").innerText(),
      firstLine,
      "a combo cannot overwrite a fresh caption",
    );
    assert.equal(await phone.locator(".held").count(), 0);
    await phone.screenshot({ path: "screenshots/portrait-combo.png" });
    await phone.locator("#pause").tap();
    assert.equal(await phone.locator("#overlay").isVisible(), true);
    await phone.locator("#showLog").tap();
    assert.ok((await phone.locator("#transcript p").count()) >= 2);
    await phone.screenshot({ path: "screenshots/portrait-log.png" });
    await phone.locator("#closeLog").tap();
    await phone.locator("#resume").tap();
    await phone.locator("#back").tap();
    await phone.locator("#freeMode").tap();
    await phone.screenshot({ path: "screenshots/portrait-select.png", fullPage: true });
    await phone.evaluate(() => localStorage.setItem("office-fighter-career-v2", "8"));
    await phone.reload();
    await phone.locator("#freeMode").tap();
    await phone.locator("[data-fighter=Cherwyn]").tap();
    await phone.locator("#opponent").selectOption("9");
    await phone.screenshot({path:"screenshots/bonus-portrait.png",fullPage:true});
    await phone.locator("#start").tap();
    assert.equal(await phone.evaluate(() => officeQA().enemy), "Tony");
    await phone.locator("#back").tap();
    await phone.setViewportSize({width:844,height:390});
    await phone.screenshot({path:"screenshots/bonus-landscape.png",fullPage:true});
    // Resize the same match to cover rotation and smaller browser heights.
    for (const [width, height] of [
      [320, 568],
      [360, 640],
      [412, 915],
      [568, 320],
      [667, 375],
      [932, 430],
      [1024, 600],
      [768, 1024],
      [820, 1180],
      [1024, 768],
      [1180, 820],
      [1280, 720],
      [1366, 768],
      [1920, 1080],
    ]) {
      await phone.setViewportSize({ width, height });
      await phone.locator("#freeMode").tap();
      await phone.locator("[data-fighter=Adam]").tap();
      await phone.locator("#opponent").selectOption("5");
      await phone.locator("#start").tap();
      await phone.waitForTimeout(120);
      if ([320, 568, 667, 932, 1024, 768, 1366, 1180].includes(width))
        await phone.screenshot({ path: "screenshots/v" + width + ".png" });
      const layout = await phone.evaluate(() => {
        const buttons = [...document.querySelectorAll(".controls button")].map((b) =>
          b.getBoundingClientRect(),
        );
        const { visual } = officeQA();
        return {
          w: innerWidth,
          h: innerHeight,
          buttons: buttons.every(
            (b) =>
              b.width >= 44 &&
              b.height >= 44 &&
              b.bottom <= innerHeight + 1 &&
              b.x >= 0 &&
              b.right <= innerWidth + 1,
          ),
          split: buttons[1].right <= innerWidth / 2 + 1 && buttons[4].left >= innerWidth / 2 - 1,
          scroll: document.documentElement.scrollWidth,
          visual,
        };
      });
      const { visual: v } = layout;
      console.log("Viewport", width, height, layout.buttons, v.actorScale.toFixed(2));
      assert.ok(
        layout.buttons &&
          layout.split &&
          layout.scroll <= width + 1 &&
          v.actors.every(
            (a) => a.top >= v.hudBottom + 2 && a.bottom <= v.quoteY + 1 && a.left >= 0 && a.right <= 960,
          ),
        JSON.stringify(layout),
      );
      await phone.locator("#back").tap();
    }
    await phone.setViewportSize({ width: 390, height: 844 });
    await phone.locator("#start").tap();
    await phone.locator("#pause").tap();
    await phone.setViewportSize({ width: 844, height: 390 });
    await phone.locator("#resume").tap();
    await phone.waitForFunction(() => officeQA().visual.viewH < 440);
    await phone.evaluate(() => window.dispatchEvent(new Event("blur")));
    assert.ok(await phone.locator("#overlay").isVisible());
    await phone.locator("#back").tap();
    // Capture the actual signature release in an unmodified free-play match.
    await cp.locator("#freeMode").click();
    for (let id = 0; id < 11; id++) {
      await cp.locator(".card").nth(id).click();
      await cp.locator("#opponent").selectOption(id === 0 ? "1" : id === 6 ? "8" : "6");
      await cp.locator("#start").click();
      if (id === 0) assert.equal(await cp.locator("#stage").innerText(), "TOPIC: HOW MUCH MILK?");
      const sequence = await cp.evaluate((id) => {
        seedOffice(123);
        const release = E.moveFor({ id }, "special").wind * 0.88;
        const key = (k, on) =>
          window.dispatchEvent(new KeyboardEvent(on ? "keydown" : "keyup", { key: k, repeat: true }));
        key("d", true);
        key("k", true);
        for (let i = 0; i < 1600; i++) {
          let s = officeQA();
          if (s.over) break;
          if (s.p.meter >= 60) {
            key("k", false);
            key("l", true);
          }
          if (s.p.action === "special" && s.p.windup > release) return true;
          if (!s.p.action && s.p.meter < 60) {
            key("l", false);
            key("k", true);
          }
          stepOfficeFrame();
        }
        return false;
      }, id);
      assert.ok(sequence, "signature attack released for fighter " + id);
      await cp.screenshot({
        path: id === 0 ? "screenshots/dictionary.png" : "screenshots/signature-" + id + ".png",
      });
      await cp.evaluate(() => {
        for (let n = 0; n < 5; n++) stepOfficeFrame();
      });
      if (id === 0) await cp.screenshot({ path: "screenshots/impact.png" });
      await cp.locator("#back").click();
    }
    await cp.locator('[data-fighter="Tony"]').click();
    await cp.locator("#opponent").selectOption("10");
    await cp.locator("#start").click();
    const visit = await cp.evaluate(() => {
      const key = k => window.dispatchEvent(new KeyboardEvent("keydown", {key:k, repeat:true}));
      // This seeded match lands a qualifying hit and wins the 4% roll.
      seedOffice(34);
      key("d");
      key("k");
      for (let n = 0; n < 240; n++) {
        if (officeQA().p.meter >= 60) key("l");
        stepOfficeFrame();
        if (officeQA().cameoAge !== null) {
          for (let j = 0; j < 9; j++) stepOfficeFrame();
          break;
        }
      }
      return officeQA();
    });
    assert.equal(visit.player,"Tony");
    assert.equal(visit.enemy,"Cherwyn");
    assert.ok(visit.cameoAge > 0 && visit.cameoAge < 1.35);
    await cp.screenshot({path:"screenshots/testi.png"});
    await cp.evaluate(() => {for(let i=0;i<60;i++)stepOfficeFrame()});
    assert.ok(await cp.evaluate(() => officeQA().cameoAge > 1.35));
    await cp.locator("#back").click();
    await cp.locator("#start").click();
    assert.equal(await cp.evaluate(() => officeQA().cameoAge),null);
    await p.locator("#careerMode").click();
    p.once("dialog", dialog => dialog.accept());
    await p.locator("#careerReset").click();
    await p.reload();
    await p.waitForSelector("#careerStart");
    assert.match(await p.locator("#careerProgress").innerText(), /0 \/ 8/);
    assert.equal(await p.locator(".bonus").count(),2);
    const sheet = await p.evaluate(() => {
      let c = document.createElement("canvas");
      c.width = 720;
      c.height = 1280;
      let g = c.getContext("2d");
      for (let i = 0; i < 11; i++) {
        let x = (i % 3) * 240,
          y = Math.floor(i / 3) * 320;
        g.fillStyle = "#243757";
        g.fillRect(x, y, 240, 320);
        g.save();
        g.translate(x, y);
        SpriteArt.person(g, E.roster[i], 120, 302, 0.82, 1, { walk: 0, stride: 0 }, 0.17);
        g.fillStyle = "#f7e7ca";
        g.font = "bold 14px system-ui";
        g.fillText(E.roster[i].name, 8, 17);
        g.restore();
      }
      return c.toDataURL("image/png").split(",")[1];
    });
    require("node:fs").writeFileSync("screenshots/fighter-contact.png", Buffer.from(sheet, "base64"));

    assert.deepEqual(errors, []);
    console.log("Desktop, portrait and landscape mobile browser smoke tests passed");
  } finally {
    if (browser) await browser.close();
    server.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
