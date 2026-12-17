const E = require("./engine.js"),
  assert = require("node:assert/strict");
const gauntlet = function gauntlet(E, check) {
  let scores = [];
  for (let k = 0; k < 4; k++) {
    let wins = 0,
      losses = 0,
      draws = 0;
    for (let a = 0; a < E.roster.length; a++)
      for (let b = 0; b < E.roster.length; b++)
        if (a !== b) {
          let seed = 1 + a * 33 + b * 13 + k * 99;
          const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
          let s = E.create(a, b, null, "classic");
          for (let i = 0; i < 20000 && !s.over; i++) {
            let gap = s.e.x - s.p.x,
              r = rnd();
            let input = {
              dir: gap > 140 ? 1 : 0,
              block: k === 2 && s.e.action && r < 0.24,
              move:
                gap < 300
                  ? k !== 0 && s.p.meter >= 60
                    ? "special"
                    : gap < 185
                      ? k === 0
                        ? "quick"
                        : k === 1
                          ? "heavy"
                          : r > 0.5
                            ? "heavy"
                            : "quick"
                      : null
                  : null,
            };
            if (k === 3 && r < 0.5) input.move = null;
            E.tick(s, 0.033, input, rnd);
            check(
              Number.isFinite(s.p.hp + s.e.hp + s.p.x + s.e.x) &&
                s.p.hp >= 0 &&
                s.e.hp >= 0 &&
                s.p.x >= 74 &&
                s.e.x <= 886 &&
                s.e.x - s.p.x >= 125.99 &&
                s.p.meter <= 100 &&
                s.e.meter <= 100,
              "bounds",
            );
          }
          check(s.over, "termination");
          if (s.p.wins > s.e.wins) wins++;
          else if (s.p.wins < s.e.wins) losses++;
          else draws++;
        }
    scores.push({ k, wins, losses, draws });
  }
  let s = E.create(0, 1);
  check(!E.attempt(s.p, "special"), "meter gate");
  s.p.x = 400;
  s.e.x = 530;
  check(E.attempt(s.p, "quick"), "quick");
  for (let i = 0; i < 30; i++) E.tick(s, 0.02, {}, () => 0.5, false);
  check(s.e.hp === 93, "one hit");
  check(s.p.meter === 32, "meter gain");
  s = E.create(0, 1);
  s.p.x = 400;
  s.e.x = 530;
  E.attempt(s.p, "heavy");
  s.e.guard = 1;
  s.ai = 1;
  for (let i = 0; i < 18; i++) E.tick(s, 0.02, {}, () => 0.1, true);
  check(s.e.hp === 96, "guard chip");
  s = E.create(0, 1);
  E.attempt(s.p, "heavy");
  for (let i = 0; i < 40; i++) E.tick(s, 0.02, {}, () => 0.5, false);
  check(s.e.hp === 100, "range");
  s = E.create(0, 1);
  s.p.x = 400;
  s.e.x = 530;
  s.p.meter = 60;
  check(E.attempt(s.p, "special"), "special");
  for (let i = 0; i < 60; i++) E.tick(s, 0.02, {}, () => 0.5, false);
  check(s.e.hp === 73 && s.p.meter === 0, "cost and damage");
  s = E.create(0, 1);
  s.time = 0.01;
  s.e.hp = 90;
  E.tick(s, 0.02, {}, () => 0.5, false);
  check(s.p.wins === 1 && s.phase === "result", "timeout");
  for (let i = 0; i < 140; i++) E.tick(s, 0.02, {}, () => 0.5, false);
  check(s.round === 2 && s.p.wins === 1 && s.p.hp === 100, "reset");
  s.e.hp = 0;
  E.tick(s, 0.02, {}, () => 0.5, false);
  check(s.over && s.p.wins === 2, "match");
  check(E.create(0, 3).topic === "F1 TEAM LOYALTY" && E.create(3, 2).topic === "F1 TEAM LOYALTY", "F1");
  check(E.create(0, 2).topic === "CASUAL FRIDAY", "Greg hosts casual Friday");
  check(E.create(5, 6).topic === "THE MERCEDES", "boss topic with Jordan");
  check(E.create(0, 5).topic === "THE MERCEDES", "boss topic as opponent");
  for (const [a, b] of [
    [0, 1],
    [1, 0],
  ]) {
    const debate = E.create(a, b);
    check(debate.topic === "HOW MUCH MILK?", "rival debate");
    for (const f of [debate.p, debate.e]) {
      E.attempt(f, "quick", debate.topic);
      check(f.line.includes(E.roster[f === debate.p ? b : a].name), "rivals address each other");
    }
  }
  check(E.roster[5].height < 1, "boss height");
  let boss = E.create(5, 0);
  boss.p.meter = 60;
  check(E.attempt(boss.p, "special", boss.topic) && boss.p.line === "Executive Override!", "boss signature");
  let [dan, ang, greg, jason, adam, bossArt, jordan, matt] = E.roster;
  check(dan.style === "bald" && dan.beard === "full" && dan.build === "heavy", "Daniel art");
  check(ang.style === "scruff" && ang.beard === "scruffy" && ang.maturity === "young", "Angus art");
  check(
    adam.build === "athletic" && adam.height > greg.height && adam.body > greg.body,
    "relative athletic proportions",
  );
  check(greg.beard === "ginger" && greg.hair !== adam.hair, "ginger variants");
  check(jason.build === "runner" && jason.beard === "trimmed" && jason.body < greg.body, "Jason art");
  check(bossArt.height < jason.height && bossArt.build === "fit", "short fit boss");
  check(
    E.roster.length === 11 &&
      E.roster.map((r) => r.name).join(",") ===
        "Daniel,Angus,Greg,Jason,Adam,Christien,Jordan,Hayensie,Drakey,Tony,Cherwyn",
    "team roster",
  );
  return scores;
};
console.log(gauntlet(E, (x, m) => assert.ok(x, m)));

const stages = E.campaign;
assert.deepEqual(
  stages.map((c) => E.roster[c.opponent].name),
  ["Angus", "Daniel", "Greg", "Adam", "Drakey", "Jason", "Hayensie", "Christien"],
);
assert.ok(
  stages.every(
    (c, i) =>
      i === 0 ||
      (c.damage > stages[i - 1].damage && c.guard > stages[i - 1].guard && c.delay < stages[i - 1].delay),
  ),
);
assert.equal(E.validProgress(-1), 0);
assert.equal(E.validProgress("3"), 0);
assert.equal(E.validProgress(8), 8);
assert.throws(() => E.campaignMatch(8));
let results = [];
for (let stage = 0; stage < stages.length; stage++) {
  let wins = 0;
  for (let n = 0; n < 30; n++) {
    let seed = 123 + n * 91;
    const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
    let s = E.campaignMatch(stage, "classic");
    assert.equal(E.roster[s.p.id].name, "Jordan");
    assert.equal(E.advance(stage, s), stage);
    for (let i = 0; i < 20000 && !s.over; i++) {
      let gap = s.e.x - s.p.x,
        rr = rnd();
      E.tick(
        s,
        0.033,
        {
          dir: gap > 145 ? 1 : 0,
          block: s.e.action && rr < 0.2,
          move: gap < 310 ? (s.p.meter >= 60 ? "special" : gap < 195 ? "heavy" : null) : null,
        },
        rnd,
      );
      assert.ok(s.p.hp >= 0 && s.e.hp >= 0 && s.e.x - s.p.x >= 125.99);
    }
    assert.ok(s.over);
    const won = s.p.wins > s.e.wins;
    if (won) wins++;
    assert.equal(E.advance(stage, s), stage + (won ? 1 : 0));
  }
  results.push({ stage, wins, total: 30 });
}
assert.ok(results[0].wins > results.at(-1).wins);
assert.ok(results.every((r) => r.wins > 0));
console.log("Campaign matches:", results);
let dash = E.create(0, 1);
E.tick(dash, 0.02, { dir: 1, dash: true }, () => 0.5, false);
assert.ok(dash.p.dash > 0 && dash.stats.dashes === 1);
let startX = dash.p.x;
for (let i = 0; i < 5; i++) E.tick(dash, 0.02, { dir: 1 }, () => 0.5, false);
assert.ok(dash.p.x - startX > 35);
let parry = E.create(0, 1);
parry.p.x = 400;
parry.e.x = 530;
E.attempt(parry.e, "quick");
for (let i = 0; i < 5; i++) E.tick(parry, 0.02, {}, () => 0.5, false);
E.tick(parry, 0.02, { block: true }, () => 0.5, false);
for (let i = 0; i < 4; i++) E.tick(parry, 0.02, { block: true }, () => 0.5, false);
assert.equal(parry.p.hp, 100);
assert.equal(parry.stats.parries, 1);
assert.ok(parry.e.stun > 0);
let chain = E.create(0, 1);
chain.p.x = 400;
chain.e.x = 500;
E.attempt(chain.p, "quick");
for (let i = 0; i < 45; i++) E.tick(chain, 0.01, { move: "heavy" }, () => 0.5, false);
assert.equal(chain.p.action?.move, "heavy");
for (let i = 0; i < 45; i++) E.tick(chain, 0.01, {}, () => 0.5, false);
assert.ok(chain.stats.chains >= 1);
assert.ok(chain.e.hp < 93);
let focus = E.create(0, 1);
focus.p.x = 400;
focus.e.x = 520;
focus.p.focus = 10;
focus.p.parryCooldown = 2;
E.attempt(focus.e, "heavy");
for (let i = 0; i < 22; i++) E.tick(focus, 0.02, { block: true }, () => 0.5, false);
assert.ok(focus.p.guardBreak > 0 && focus.p.focus < 10);
console.log("Dash, timed parry, chain cancel and guard break passed");

const grading = E.campaignMatch(0);
assert.equal(E.grade(grading), null);
grading.over = true;
grading.p.wins = 2;
grading.e.wins = 0;
grading.p.hp = 100;
grading.time = 40;
grading.stats.parries = 2;
assert.equal(E.grade(grading).grade, "S");
assert.ok(E.grade(grading).score > 2500);
grading.p.wins = 0;
grading.e.wins = 2;
assert.equal(E.grade(grading), null);
assert.equal(new Set(E.campaign.map((c) => c.tactic)).size, 8);
console.log("Eight tactical profiles and career grades passed");
assert.equal(
  E.roster
    .filter((r) => ["Daniel", "Angus", "Greg", "Adam"].includes(r.name))
    .every((r) => r.role === "Technical Officer"),
  true,
);
assert.equal(E.roster[5].role, "Discipline Manager");
assert.equal(E.roster[5].style, "fade");
assert.equal(E.roster[7].build, "heavy");
assert.equal(E.roster[7].beard, "full");
assert.equal(E.roster[8].role, "Senior Technical Officer");
assert.equal(E.roster[7].role, "Principal Engineer");
assert.ok(E.roster[8].remote);
E.campaign.forEach((c, i) => {
  assert.equal(c.rank, E.roster[c.opponent].role);
  const s = E.campaignMatch(i);
  assert.equal(E.create(6, c.opponent).topic, s.topic);
  assert.equal(E.create(c.opponent, 6).topic, s.topic);
});
// Check each signature on both sides of its actual range boundary at game speed.
const variants = new Set();
for (let id = 0; id < E.roster.length; id++) {
  const spec = E.moveFor({ id }, "special");
  variants.add([spec.wind, spec.range, spec.damage].join("/"));
  for (const offset of [0, 1]) {
    const s = E.create(id, (id + 1) % E.roster.length);
    s.p.meter = 60;
    s.e.x = s.p.x + spec.range + offset;
    E.attempt(s.p, "special", s.topic);
    for (let n = 0; n < 160; n++) E.tick(s, 1 / 120, {}, () => 0.1, false);
    assert.equal(s.e.hp, offset ? 100 : 100 - spec.damage, E.roster[id].special);
    assert.equal(s.p.meter, 0);
  }
}
assert.equal(variants.size, E.roster.length);
assert.deepEqual(
  E.roster.filter((r) => r.bonus).map((r) => r.name),
  ["Tony", "Cherwyn"],
);
for (const id of [9, 10]) {
  const r = E.roster[id];
  for (const s of [E.create(id, 3), E.create(5, id)]) assert.equal(s.topic, r.topic);
  const s = E.create(id, 6);
  E.attempt(s.p, "quick", s.topic);
  assert.equal(s.p.line, r.lines[0]);
  E.attempt(s.e, "heavy", s.topic);
  assert.ok(s.e.line);
}
for (const move of ["quick", "heavy", "special"]) {
  const tony = E.moveFor({ id: 9 }, move);
  assert.ok(tony.wind < E.moves[move].wind && tony.damage > E.moves[move].damage);
}
for (const type of ["parry", "special", "quick", "heavy"]) {
  assert.ok(E.deservesCheer({ who: "p", type, chain: 3 }));
  assert.ok(!E.deservesCheer({ who: "e", type, chain: 3 }));
}
for (const type of ["block", "miss", "dash", "quick", "heavy", "round", "break"]) {
  assert.ok(!E.deservesCheer({ who: "p", type, chain: 2 }));
}

// Use the browser's fixed 120 Hz step, sampling controls every fourth tick.
// Compare repeated heavy attacks with a player who watches the wind-up.
function playAt120(stage, defend, n) {
  let seed = 123 + n * 91;
  const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
  const s = E.campaignMatch(stage, "classic");
  for (let frame = 0; !s.over && frame < 10000; frame++) {
    const gap = s.e.x - s.p.x,
      rr = rnd(),
      p = s.p,
      e = s.e;
    let block = e.action && (defend ? !e.action.hit && e.action.t >= 0.1 : rr < 0.2);
    const move = gap < 310 ? (p.meter >= 60 ? "special" : gap < 195 ? "heavy" : null) : null;
    for (let tick = 0; tick < 4; tick++) {
      E.tick(s, 1 / 120, { dir: gap > 145 ? 1 : 0, block, move }, rnd);
      assert.ok(e.x - p.x >= 125.99 && p.x >= 74 && e.x <= 886);
      for (let f of [p, e])
        assert.ok(
          f.hp >= 0 && f.hp <= 100 && f.focus >= 0 && f.focus <= 100 && f.meter >= 0 && f.meter <= 100,
        );
    }
  }
  assert.ok(s.over);
  return Number(s.p.wins > s.e.wins);
}
const runs = [false, true].map((defend) =>
  E.campaign.map((c, j) =>
    Array.from({ length: 30 }, (_, n) => playAt120(j, defend, n)).reduce((a, b) => a + b),
  ),
);
console.log("120 Hz campaign wins per 30, intermittent guard vs timed guard", runs);
assert.ok(runs[1].every((x) => x > 0));
assert.ok(runs[1].at(-1) > runs[0].at(-1));
assert.ok(runs[0][0] > runs[0].at(-1));

// Spaced taps simulate a player who needs time to alternate between buttons.
function tapMatch(level, stage, n) {
  let seed = 123 + n * 91;
  const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
  const s =
    stage < 0
      ? E.create(n % E.roster.length, (n + 1) % E.roster.length, null, level)
      : E.campaignMatch(stage, level);
  let next = 0.55;
  for (let i = 0; i < 40000 && !s.over; i++) {
    const gap = s.e.x - s.p.x;
    let move = null;
    if (s.elapsed >= next && gap < 215) {
      next = s.elapsed + 0.85 * (0.75 + 0.5 * rnd());
      move = s.p.meter >= 60 && rnd() < 0.55 ? "special" : rnd() < 0.5 ? "quick" : "heavy";
    }
    E.tick(s, 1 / 120, { dir: gap > 143 ? 1 : 0, move }, rnd);
  }
  assert.ok(s.over);
  return Number(s.p.wins > s.e.wins);
}
assert.equal(E.create(0, 1).level, "easy");
assert.equal(E.campaignMatch(0).level, "easy");
const scores = Object.keys(E.levels).map((level) =>
  [-1, 0, 3, 5, 7].map((stage) =>
    Array.from({ length: 24 }, (_, n) => tapMatch(level, stage, n)).reduce((a, b) => a + b),
  ),
);
console.log("Spaced tap wins per 24 (Free Play, Angus, Adam, Jason, Christien)", scores);
const totals = scores.map((r) => r.reduce((a, b) => a + b));
assert.ok(totals[0] > totals[1] && totals[1] > totals[2]);
assert.ok(scores[0][0] >= 15 && scores[0][4] > 0 && scores[0][4] < 24);
