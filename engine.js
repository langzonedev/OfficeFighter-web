const E = (function officeEngine() {
  const roster = [
    {
      name: "Daniel",
      role: "Technical Officer",
      body: 1.28,
      height: 1,
      build: "heavy",
      maturity: "adult",
      skin: "#e7b49b",
      hair: "#5b3827",
      beard: "full",
      shirt: "#7e9cb0",
      style: "bald",
      special: "Dictionary Drop",
      topic: "PROCRASTINATION",
      lines: [
        "That's not the definition!",
        "Technically, you're wrong.",
        "I looked it up!",
        "Let me quote the dictionary.",
      ],
    },
    {
      name: "Angus",
      role: "Technical Officer",
      body: 1.24,
      height: 1,
      build: "heavy",
      maturity: "young",
      skin: "#dfb29a",
      hair: "#63452f",
      beard: "scruffy",
      shirt: "#66766b",
      style: "scruff",
      special: "Semantic Spiral",
      topic: "PROCRASTINATION",
      lines: [
        "That's literally what I said!",
        "You're missing the point.",
        "Define 'definition'.",
        "We'll discuss it tomorrow.",
      ],
    },
    {
      name: "Greg",
      role: "Technical Officer",
      body: 0.99,
      height: 1.02,
      build: "lean",
      maturity: "mature",
      skin: "#e2b29c",
      hair: "#b45b2d",
      beard: "ginger",
      shirt: "#aa5650",
      style: "short",
      special: "Team Radio Rant",
      topic: "F1 TEAM LOYALTY",
      lines: [
        "It's all about the strategy!",
        "Check the lap times!",
        "That was a racing incident!",
        "Don't talk to me about tyres.",
      ],
    },
    {
      name: "Jason",
      role: "Systems Manager",
      body: 0.84,
      height: 0.99,
      build: "runner",
      maturity: "adult",
      skin: "#e4b297",
      hair: "#352c29",
      beard: "trimmed",
      shirt: "#786b9b",
      style: "short",
      special: "Calendar Avalanche",
      topic: "MEETING ETIQUETTE",
      lines: [
        "Let's circle back.",
        "Could've been an email.",
        "Is there an agenda?",
        "I'll book a follow-up.",
      ],
    },
    {
      name: "Adam",
      role: "Technical Officer",
      body: 1.09,
      height: 1.08,
      build: "athletic",
      maturity: "mature",
      skin: "#e7b99c",
      hair: "#c16a32",
      beard: "short",
      shirt: "#c9c4cf",
      style: "short",
      special: "Ticket Rejected",
      topic: "RESTART OR REINSTALL",
      lines: [
        "Have you restarted it?",
        "That's not a priority one.",
        "Raise a ticket.",
        "Works on my machine.",
      ],
    },
    {
      name: "Christien",
      role: "Discipline Manager",
      body: 1.0,
      height: 0.83,
      build: "fit",
      maturity: "adult",
      skin: "#d8a583",
      hair: "#302925",
      shirt: "#39443f",
      style: "fade",
      special: "Executive Override",
      topic: "MEETING PRIORITIES",
      lines: [
        "What is the actual deliverable?",
        "Can we get back to work?",
        "Who signed off on this?",
        "Right. Decision made.",
      ],
    },
    {
      name: "Jordan",
      role: "Intern",
      body: 1.24,
      height: 1,
      build: "heavy",
      maturity: "young",
      skin: "#e7b99d",
      hair: "#68492f",
      shirt: "#7da6ba",
      style: "short",
      special: "Fresh Perspective",
      topic: "FIRST DAY",
      lines: [
        "I've only just started!",
        "Can someone explain that?",
        "I thought we were doing actual work.",
        "I've got a better idea.",
      ],
    },
    {
      name: "Matt",
      role: "Principal Engineer",
      body: 1.24,
      height: 1.03,
      build: "heavy",
      maturity: "adult",
      skin: "#dbab91",
      hair: "#594a3e",
      beard: "full",
      shirt: "#584c70",
      style: "short",
      special: "Design Review",
      topic: "ENGINEERING STANDARDS",
      lines: [
        "Where is the evidence?",
        "Show me the design baseline.",
        "That is not a requirement.",
        "Back to the drawing board.",
      ],
    },
  ];
  const campaign = [
    {
      opponent: 1,
      rank: "Technical Officer",
      title: "The Induction",
      brief: "First day, first disagreement. Learn to time your rebuttals.",
      guard: 0.17,
      delay: 0.4,
      jitter: 0.32,
      hesitate: 0.42,
      special: 0.92,
      damage: 0.68,
    },
    {
      opponent: 0,
      rank: "Technical Officer",
      title: "The Definition Debate",
      brief: "A simple definition somehow becomes a full-blown debate.",
      guard: 0.3,
      delay: 0.32,
      jitter: 0.29,
      hesitate: 0.32,
      special: 0.86,
      damage: 0.76,
    },
    {
      opponent: 2,
      rank: "Technical Officer",
      title: "The Racing Argument",
      brief: "One innocent F1 opinion. One very long afternoon.",
      guard: 0.4,
      delay: 0.25,
      jitter: 0.25,
      hesitate: 0.26,
      special: 0.8,
      damage: 0.85,
    },
    {
      opponent: 4,
      rank: "Technical Officer",
      title: "The Ticket Queue",
      brief: "Apparently restarting it is not the same as fixing it.",
      guard: 0.5,
      delay: 0.19,
      jitter: 0.22,
      hesitate: 0.21,
      special: 0.74,
      damage: 0.94,
    },
    {
      opponent: 3,
      rank: "Systems Manager",
      title: "The Meeting",
      brief: "Survive the meeting that could have been an email.",
      guard: 0.59,
      delay: 0.14,
      jitter: 0.2,
      hesitate: 0.18,
      special: 0.68,
      damage: 1,
    },
    {
      opponent: 7,
      rank: "Principal Engineer",
      title: "The Design Review",
      brief: "Defend your decisions. Expect evidence, requirements and more evidence.",
      guard: 0.68,
      delay: 0.11,
      jitter: 0.18,
      hesitate: 0.14,
      special: 0.61,
      damage: 1.08,
    },
    {
      opponent: 5,
      rank: "Discipline Manager",
      title: "The Final Sign-off",
      brief: "The boss has entered the discussion. Make your last argument count.",
      guard: 0.82,
      delay: 0.07,
      jitter: 0.14,
      hesitate: 0.07,
      special: 0.5,
      damage: 1.24,
    },
  ];
  campaign.forEach(
    (c, i) =>
      (c.tactic = ["impatient", "literalist", "mobile", "counter", "range", "reviewer", "executive"][i]),
  );
  function campaignMatch(stage) {
    if (!Number.isInteger(stage) || stage < 0 || stage >= campaign.length)
      throw Error("Invalid campaign stage");
    const c = campaign[stage],
      s = create(6, c.opponent, c);
    s.topic = roster[c.opponent].topic;
    return s;
  }
  function advance(stage, s) {
    return Number.isInteger(stage) &&
      stage >= 0 &&
      stage < campaign.length &&
      s.over &&
      s.p.id === 6 &&
      s.e.id === campaign[stage].opponent &&
      s.p.wins > s.e.wins
      ? stage + 1
      : stage;
  }
  function grade(s) {
    if (!s.over || s.p.wins <= s.e.wins) return null;
    const stats = s.stats || {},
      score = Math.round(
        1000 +
          400 * s.p.wins -
          300 * s.e.wins +
          6 * s.p.hp +
          5 * s.time +
          80 * (stats.parries || 0) +
          35 * (stats.chains || 0) +
          60 * (stats.specials || 0),
      );
    return { score, grade: score >= 2550 ? "S" : score >= 2200 ? "A" : "B" };
  }
  function validProgress(v) {
    return Number.isInteger(v) && v >= 0 && v <= campaign.length ? v : 0;
  }
  const moves = {
    quick: { wind: 0.15, recover: 0.36, range: 154, damage: 7, cost: 0, gain: 12 },
    heavy: { wind: 0.33, recover: 0.43, range: 200, damage: 15, cost: 0, gain: 20 },
    special: { wind: 0.48, recover: 0.65, range: 320, damage: 27, cost: 60, gain: 0 },
  };
  // Reach, start-up and damage are traded off for each signature.
  const signatures = [
    [320, 0.48, 27],
    [275, 0.37, 25],
    [365, 0.49, 23],
    [345, 0.43, 23],
    [285, 0.46, 30],
    [305, 0.4, 26],
    [320, 0.44, 26],
    [310, 0.54, 32],
  ];
  function moveFor(f, move) {
    if (move !== "special") return moves[move];
    const [range, wind, damage] = signatures[f.id];
    return { ...moves.special, range, wind, damage };
  }
  const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
  function fighter(id, x) {
    return {
      id,
      x,
      hp: 100,
      meter: 20,
      action: null,
      stun: 0,
      block: false,
      walk: 0,
      wins: 0,
      line: "",
      lineTime: 0,
      spoken: 0,
      retreat: 0,
      vx: 0,
      stride: 0,
      dash: 0,
      dashDir: 0,
      dashCooldown: 0,
      lastMove: null,
      repeats: 0,
      react: 0,
      guard: 0,
      guardHeld: false,
      guardTime: 0,
      parryCooldown: 0,
      focus: 100,
      guardBreak: 0,
      chain: 0,
      chainTime: 0,
      landed: false,
    };
  }
  function create(a, b, difficulty = null) {
    const topics = [roster[a].topic, roster[b].topic];
    const topic = topics.includes("MEETING PRIORITIES")
      ? "MEETING PRIORITIES"
      : topics.includes("ENGINEERING STANDARDS")
        ? "ENGINEERING STANDARDS"
        : topics.includes("F1 TEAM LOYALTY")
          ? "F1 TEAM LOYALTY"
          : topics.every((t) => t === "PROCRASTINATION")
            ? "PROCRASTINATION"
            : roster[topics[1] === "PROCRASTINATION" ? a : b].topic;
    return {
      difficulty,
      topic,
      p: fighter(a, 235),
      e: fighter(b, 725),
      time: 60,
      round: 1,
      phase: "fight",
      wait: 0,
      ai: 0,
      events: [],
      winner: null,
      over: false,
      elapsed: 0,
      freeze: 0,
      stats: { hits: 0, parries: 0, chains: 0, dashes: 0, specials: 0 },
    };
  }
  function attempt(f, move, topic) {
    let m = moveFor(f, move);
    if (!m || f.action || f.stun > 0 || f.block || f.dash > 0 || f.meter < m.cost || f.hp <= 0) return false;
    f.repeats = f.lastMove === move ? Math.min(4, f.repeats + 1) : 0;
    f.lastMove = move;
    f.meter -= m.cost;
    f.action = { move, m, t: 0, hit: false, landed: false };
    const replies = {
      "ENGINEERING STANDARDS": [
        "That is already in the documentation!",
        "It passed the test!",
        "We can simplify the design!",
        "That is scope creep!",
      ],
      "FIRST DAY": [
        "Welcome to the team!",
        "That is how we do it here.",
        "Have you read the onboarding guide?",
        "You will learn eventually.",
      ],
      "MEETING PRIORITIES": [
        "We need another five minutes!",
        "That was not in the scope!",
        "Can we take this offline?",
        "But we haven't finished arguing!",
      ],
      "F1 TEAM LOYALTY": [
        "Your team had the faster car!",
        "The constructors matter more!",
        "That pit stop was a disaster!",
        "One race proves nothing.",
      ],
      PROCRASTINATION: [
        "That's not procrastination!",
        "You are arguing semantics!",
        "Look it up, then!",
        "We could have finished by now!",
      ],
      "MEETING ETIQUETTE": [
        "This could be an email!",
        "We need an actual agenda!",
        "Please stop saying circle back!",
        "Who invited Finance?",
      ],
      "RESTART OR REINSTALL": [
        "I already restarted it!",
        "Did you read the error?",
        "It's not a network issue!",
        "That's not a fix!",
      ],
    };
    let lines = topic === roster[f.id].topic ? roster[f.id].lines : replies[topic] || roster[f.id].lines;
    f.line = move === "special" ? roster[f.id].special + "!" : lines[f.spoken++ % lines.length];
    f.lineTime = 1.5;
    return true;
  }
  function reset(s) {
    let p = s.p,
      e = s.e;
    s.p = fighter(p.id, 235);
    s.e = fighter(e.id, 725);
    s.p.wins = p.wins;
    s.e.wins = e.wins;
    s.round++;
    s.time = 60;
    s.phase = "fight";
    s.wait = 0;
    s.ai = 0;
    s.winner = null;
    s.events = [];
    s.freeze = 0;
  }
  function tick(s, dt, input = {}, random = Math.random, ai = true) {
    dt = clamp(dt, 0, 0.05);
    s.events = [];
    s.elapsed += dt;
    if (s.phase !== "fight") {
      s.wait = Math.max(0, s.wait - dt);
      if (s.wait === 0 && !s.over) reset(s);
      return s;
    }
    if (s.freeze > 0) {
      s.freeze = Math.max(0, s.freeze - dt);
      return s;
    }
    s.time = Math.max(0, s.time - dt);
    const p = s.p,
      e = s.e;
    let enemy = {};
    const d = s.difficulty;
    if (ai) {
      s.ai -= dt;
      let gap = Math.abs(p.x - e.x);
      let tactic = d?.tactic,
        preferred =
          tactic === "impatient" ? 136 : tactic === "range" ? 170 : tactic === "reviewer" ? 156 : 145;
      e.retreat = Math.max(0, e.retreat - dt);
      enemy.dir = e.retreat > 0 ? 1 : gap > preferred ? Math.sign(p.x - e.x) : 0; // React after a visible wind-up. Predict repeated attacks and punish unsafe blocks.
      if (p.action && p.action !== e.observed) {
        e.observed = p.action;
        const m = p.action.m;
        const read = Math.min(0.96, (d?.guard ?? 0.6) + Math.min(0.35, 0.125 * p.repeats));
        e.react =
          gap <= m.range + 22 && random() < read * (e.action || e.stun ? 0.48 : 1)
            ? Math.max(0.045, 0.055 + (d?.delay ?? 0.15) * 0.38 + 0.055 * random() - 0.018 * p.repeats)
            : 0;
      }
      if (e.react > 0) {
        e.react = Math.max(0, e.react - dt);
        if (!e.react && p.action && !p.action.hit) e.guard = Math.max(0, p.action.m.wind - p.action.t) + 0.05;
      }
      e.guard = Math.max(0, e.guard - dt);
      enemy.block = e.guard > 0;
      if (e.punish && !enemy.block && !e.stun && !e.action) {
        e.punish = false;
        if (gap <= 200 && p.action) enemy.move = gap <= 154 && p.action.move === "quick" ? "quick" : "heavy";
      }
      if (!enemy.move && !e.react && s.ai <= 0 && !enemy.block && !e.action && !e.stun) {
        s.ai = (d?.delay ?? 0.12) + random() * (d?.jitter ?? 0.2);
        let r = random();
        if (
          (tactic === "mobile" || tactic === "counter" || tactic === "executive") &&
          gap > 230 &&
          r > 0.88 &&
          e.dashCooldown === 0
        ) {
          enemy.dir = -1;
          enemy.dash = true;
        } else if (tactic === "range" && gap < 145 && r < 0.13) {
          e.retreat = 0.15;
          enemy.dir = 1;
        } else if (gap <= signatures[e.id][0] && e.meter >= 60 && r > (d?.special ?? 0.68))
          enemy.move = "special";
        else if (gap < 200 && r > (d?.hesitate ?? 0.17))
          enemy.move =
            tactic === "impatient" && gap <= 154 && r < 0.82
              ? "quick"
              : gap > 145 || r > 0.65
                ? "heavy"
                : "quick";
      }
    }
    const pairs = [
      [p, e, input],
      [e, p, enemy],
    ];
    for (const [f, o, k] of pairs) {
      f.stun = Math.max(0, f.stun - dt);
      f.lineTime = Math.max(0, f.lineTime - dt);
      f.dashCooldown = Math.max(0, f.dashCooldown - dt);
      f.parryCooldown = Math.max(0, f.parryCooldown - dt);
      f.guardBreak = Math.max(0, f.guardBreak - dt);
      f.chainTime = Math.max(0, f.chainTime - dt);
      if (f.chainTime === 0) f.chain = 0;
      const wantsGuard = !!k.block;
      if (
        wantsGuard &&
        !f.guardHeld &&
        !f.action &&
        f.stun === 0 &&
        f.guardBreak === 0 &&
        f.parryCooldown === 0 &&
        f === p
      ) {
        f.guardTime = 0.14;
        f.parryCooldown = 1.1;
      }
      f.guardHeld = wantsGuard;
      f.guardTime = Math.max(0, f.guardTime - dt);
      f.block = wantsGuard && !f.action && f.stun === 0 && f.dash === 0 && f.guardBreak === 0 && f.focus > 0;
      if (!f.block) f.focus = clamp(f.focus + dt * 25, 0, 100);
      if (
        f.action &&
        f.action.landed &&
        f.action.t >= f.action.m.wind + 0.08 &&
        ((f.action.move === "quick" && k.move === "heavy") ||
          (f.action.move === "heavy" && k.move === "special" && f.meter >= 60))
      ) {
        f.action = null;
        attempt(f, k.move, s.topic);
      }
      let dir = clamp(k.dir || 0, -1, 1);
      if (k.dash && dir && f.dashCooldown === 0 && !f.action && !f.block && f.stun === 0) {
        f.dash = 0.16;
        f.dashDir = dir;
        f.dashCooldown = 0.65;
        if (f === p) s.stats.dashes++;
        s.events.push({ type: "dash", x: f.x, who: f === p ? "p" : "e" });
      }
      if (f.dash > 0) {
        f.dash = Math.max(0, f.dash - dt);
        f.vx = f.dashDir * 540;
      } else if (!f.action && f.stun === 0 && !f.block) {
        let target = dir * 245;
        f.vx += (target - f.vx) * Math.min(1, dt * 22);
        if (k.move) attempt(f, k.move, s.topic);
      } else f.vx *= Math.max(0, 1 - dt * (f.stun > 0 ? 13 : 25));
      f.x = clamp(f.x + f.vx * dt, 74, 886);
      f.walk = clamp(f.vx / 245, -1, 1);
      f.stride += Math.abs(f.vx) * dt * 0.06;
    } // Prevent crossing and separate both fighters without pushing either through a wall.
    if (e.x - p.x < 126) {
      const mid = clamp((p.x + e.x) / 2, 137, 823);
      p.x = mid - 63;
      e.x = mid + 63;
    }
    const hits = [];
    for (const [f, o] of pairs) {
      if (!f.action) continue;
      let a = f.action,
        m = a.m;
      a.t += dt;
      if (!a.hit && a.t >= m.wind) {
        a.hit = true;
        if (Math.abs(o.x - f.x) <= m.range) hits.push([f, o, a.move, m]);
        else s.events.push({ type: "miss", x: f.x, who: f === p ? "p" : "e" });
      }
      if (a.t >= m.wind + m.recover) f.action = null;
    }
    for (const [f, o, move, m] of hits) {
      let blocked = o.block,
        parried = blocked && o.guardTime > 0;
      let raw = m.damage * (f === e ? (d?.damage ?? 1) : 1),
        damage = blocked ? Math.ceil(raw * 0.22) : Math.round(raw);
      if (parried) {
        o.guardTime = 0;
        damage = 0;
        f.stun = Math.max(f.stun, 0.31);
        f.action = null;
        f.vx = 0;
        o.meter = clamp(o.meter + 16, 0, 100);
        if (o === p) s.stats.parries++;
        s.freeze = Math.max(s.freeze, 0.06);
        s.events.push({ type: "parry", x: o.x, who: o === p ? "p" : "e", damage: 0 });
        continue;
      }
      if (blocked) {
        if (o === e && random() < (d?.guard ?? 0.64) + p.repeats * 0.14) o.punish = true;
        o.focus = clamp(o.focus - (move === "quick" ? 12 : move === "heavy" ? 27 : 44), 0, 100);
        if (o.focus === 0) {
          o.punish = false;
          o.guardBreak = 0.75;
          o.block = false;
          o.stun = 0.45;
          s.events.push({ type: "break", x: o.x, who: f === p ? "p" : "e", damage });
        }
      } else {
        const counter = !!o.action && !o.action.hit;
        if (counter) damage += 2;
        f.chain = f.chainTime > 0 ? f.chain + 1 : 1;
        f.chainTime = 0.95;
        if (f.action) f.action.landed = true;
        if (f === p) {
          s.stats.hits++;
          if (f.chain > 1) s.stats.chains++;
          if (move === "special") s.stats.specials++;
        }
        o.stun = Math.max(o.stun, move === "special" ? 0.35 : move === "heavy" ? 0.24 : 0.16);
        o.action = null;
        o.punish = false;
        o.dash = 0;
        o.vx = (o === p ? -1 : 1) * (move === "special" ? 630 : move === "heavy" ? 205 : 75);
        o.chain = 0;
        o.chainTime = 0;
        s.freeze = Math.max(s.freeze, move === "special" ? 0.075 : move === "heavy" ? 0.045 : 0.025);
        if (counter) s.events.push({ type: "counter", x: o.x, who: f === p ? "p" : "e", damage });
      }
      o.hp = clamp(o.hp - damage, 0, 100);
      f.meter = clamp(f.meter + m.gain, 0, 100);
      o.meter = clamp(o.meter + (blocked ? 12 : 5), 0, 100);
      s.events.push({
        type: blocked ? "block" : move,
        x: o.x,
        who: f === p ? "p" : "e",
        damage,
        chain: f.chain,
        move,
      });
    }
    if (p.hp === 0 || e.hp === 0 || s.time === 0) {
      s.phase = "result";
      s.wait = 2.6;
      s.winner = p.hp === e.hp ? "draw" : p.hp > e.hp ? "p" : "e";
      if (s.winner !== "draw") s[s.winner].wins++;
      s.over = p.wins === 2 || e.wins === 2 || s.round === 5;
      if (s.over && s.winner === "draw" && p.wins !== e.wins) s.winner = p.wins > e.wins ? "p" : "e";
      s.events.push({ type: "round", x: 480 });
    }
    return s;
  }
  return {
    roster,
    moves,
    moveFor,
    create,
    tick,
    attempt,
    reset,
    campaign,
    campaignMatch,
    advance,
    validProgress,
    grade,
  };
})();
if (typeof module !== "undefined") module.exports = E;
