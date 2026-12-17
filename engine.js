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
      stamp: "A–Z",
      topic: "ICED LATTE RATIOS",
      lines: [
        "I ordered coffee, not milk!",
        "Two shots. Just a dash of milk.",
        "Ice goes in first.",
        "Check the definition of latte.",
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
      special: "Fourth Down",
      stamp: "4TH",
      topic: "FOURTH AND GOAL",
      lines: [
        "Go for it on fourth!",
        "Wardogs starts in five.",
        "My PC can run both screens.",
        "One more game. Then kickoff.",
      ],
    },
    {
      name: "Greg",
      role: "Technical Officer",
      body: 0.99,
      height: 1.02,
      build: "lean",
      maturity: "adult",
      skin: "#e2b29c",
      hair: "#5b3422",
      beard: "ginger",
      shirt: "#a4b7df",
      style: "short",
      special: "Dress Code",
      stamp: "TIE",
      topic: "CASUAL FRIDAY",
      lines: [
        "It's casual Friday, mate.",
        "That shirt has a crease.",
        "I brought a spare tie.",
        "Even my sleeves line up.",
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
      special: "Team Radio Rant",
      stamp: "BOX",
      topic: "F1 TEAM LOYALTY",
      lines: [
        "Box, box, box!",
        "Check the lap times!",
        "That was a racing incident!",
        "We should've gone with softs.",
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
      special: "Nut Cup Encore",
      stamp: "CUP",
      topic: "THE COFFEE RUN",
      lines: [
        "♪ On the road again… ♪",
        "Who's got my nut cup?",
        "One flat white for the road.",
        "I'll sing the next verse!",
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
      stamp: "SOS",
      topic: "THE MERCEDES",
      lines: [
        "The Merc's done it again.",
        "Who moved the jump leads?",
        "I just got it serviced!",
        "I'll approve the tow truck.",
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
      stamp: "NEW",
      topic: "FIRST DAY",
      lines: [
        "I've only just started!",
        "Can someone explain that?",
        "I thought we were doing actual work.",
        "I've got a better idea.",
      ],
    },
    {
      name: "Hayensie",
      fullName: "Matt (Hayensie)",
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
      special: "Kernel Panic",
      stamp: "RAM",
      topic: "PC DIAGNOSTICS",
      lines: [
        "Gold Coast support, Hayensie here.",
        "I can hear that fan from here.",
        "Your RAM's in the wrong slots.",
        "I wrote the driver.",
      ],
    },
    {
      name: "Drakey",
      fullName: "Matt (Drakey)",
      role: "Senior Technical Officer",
      body: 1,
      height: 1.01,
      build: "athletic",
      maturity: "adult",
      style: "short",
      beard: "trimmed",
      remote: true,
      special: "Remote Override",
      stamp: "SSH",
      topic: "REMOTE ACCESS",
      lines: [
        "Drakey here. Share your screen.",
        "You won't find me in the office.",
        "I'm already logged in.",
        "Fixed it while you were on mute.",
      ],
    },
    {
      name: "Tony",
      linux: true,
      role: "Linux Specialist",
      body: 0.97,
      height: 1.01,
      bonus: true,
      special: "Root Access",
      stamp: "sudo",
      topic: "LINUX UPTIME",
      lines: ["Fixed.", "Check the logs.", "No reboot.", "Permissions."],
    },
    {
      name: "Cherwyn",
      role: "Agile Lead",
      body: 0.92,
      height: 0.95,
      bonus: true,
      special: "Scope Creep",
      stamp: "KANBAN",
      topic: "SPRINT PLANNING",
      lines: [
        "Stand-up time. Any blockers?",
        "Move it on the Kanban board.",
        "That’s next sprint!",
        "Let’s take it to the retro.",
      ],
    },
  ];
  const campaign = [
    {
      opponent: 1,
      rank: "Technical Officer",
      title: "Fourth and Goal",
      brief: "Angus has American football on one screen and Wardogs on the other. Try getting his attention.",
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
      title: "Too Much Milk",
      brief: "Angus made Daniel an iced latte. Now they need you to settle how much milk is too much.",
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
      title: "Casual Friday",
      brief: "Greg turned up sharper than the boss. Defend your choice of Friday footwear.",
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
      title: "The Coffee Run",
      brief:
        "Adam’s singing “On the Road Again” for the third time. Get his nut cup filled before the encore.",
      guard: 0.5,
      delay: 0.19,
      jitter: 0.22,
      hesitate: 0.21,
      special: 0.74,
      damage: 0.94,
    },
    {
      opponent: 8,
      rank: "Senior Technical Officer",
      title: "Remote Access",
      brief: "Nobody’s met Matt in the office. His remote session is already on your screen.",
      guard: 0.54,
      delay: 0.17,
      jitter: 0.21,
      hesitate: 0.195,
      special: 0.71,
      damage: 0.97,
    },
    {
      opponent: 3,
      rank: "Systems Manager",
      title: "The Pit Wall",
      brief: "Jason’s watching F1 replays. Tell him the pit crew got it right and see how far you get.",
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
      title: "Gold Coast Support",
      brief: "Matt can diagnose a PC from the Gold Coast just by listening to the fan. Try to stump him.",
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
      title: "Roadside Assistance",
      brief:
        "Christien’s Mercedes has broken down again. Get the final sign-off before the tow truck arrives.",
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
      (c.tactic = [
        "impatient",
        "literalist",
        "mobile",
        "counter",
        "remote",
        "range",
        "reviewer",
        "executive",
      ][i]),
  );
  // Keep the original rules available for returning players and seeded comparisons.
  const levels = {
    easy: { read: 0.4, repeat: 0.03, recovery: 0.59, damage: 0.61, reaction: 0.09, speed: 0.8, parry: 0.22 },
    normal: {
      read: 0.56,
      repeat: 0.06,
      recovery: 0.37,
      damage: 0.76,
      reaction: 0.07,
      speed: 0.92,
      parry: 0.17,
    },
    classic: { read: 1, repeat: 0.125, recovery: 0, damage: 1, reaction: 0, speed: 1, parry: 0.14 },
  };
  function setLevel(s, level) {
    s.level = Object.hasOwn(levels, level) ? level : "easy";
  }
  function campaignMatch(stage, level) {
    if (!Number.isInteger(stage) || stage < 0 || stage >= campaign.length)
      throw Error("Invalid campaign stage");
    const c = campaign[stage],
      s = create(6, c.opponent, c, level);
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
    [355, 0.5, 25],
    [380, 0.34, 36],
    [340, 0.41, 29],
  ];
  const tonyMoves = {
    quick: { ...moves.quick, wind: 0.125, damage: 8 },
    heavy: { ...moves.heavy, wind: 0.27, damage: 17 },
  };
  function moveFor(f, move) {
    if (roster[f.id].linux && move !== "special") return tonyMoves[move];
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
      speechId: 0,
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
  function create(a, b, difficulty = null, level = "easy") {
    // Jordan visits each opponent's room. Daniel and Angus have their own ongoing debate.
    const host = roster[a].bonus
      ? a
      : roster[b].bonus
        ? b
        : ([3, 5].find((id) => a === id || b === id) ?? (b === 6 ? a : b));
    const topic = (a === 0 && b === 1) || (a === 1 && b === 0) ? "HOW MUCH MILK?" : roster[host].topic;
    return {
      difficulty,
      level: Object.hasOwn(levels, level) ? level : "easy",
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
  const latteDebate = [
    [
      "Angus, this is a glass of milk!",
      "I asked for an iced latte.",
      "A dash. Look it up!",
      "We're still debating this?",
    ],
    [
      "Daniel, you said a splash!",
      "Latte literally means milk.",
      "Define a dash.",
      "Same argument tomorrow?",
    ],
  ];
  const replies = {
    "LINUX UPTIME": [
      "Did you just fix production?",
      "You typed one command!",
      "How long has that been running?",
      "Teach me that shortcut.",
    ],
    "SPRINT PLANNING": [
      "My blocker is this meeting.",
      "I moved it to Done!",
      "It was only three points.",
      "Can we retro the retro?",
    ],
    "ICED LATTE RATIOS": [
      "That's barely a splash!",
      "The ice takes up half the cup!",
      "Ask Angus.",
      "Try a long black.",
    ],
    "FOURTH AND GOAL": [
      "Take the field goal!",
      "Is that Wardogs on your PC?",
      "You're still in the lobby!",
      "Call a timeout!",
    ],
    "CASUAL FRIDAY": [
      "They're my good sneakers!",
      "Nobody sees us on mute.",
      "It's Friday!",
      "You're wearing a tie?",
    ],
    "F1 TEAM LOYALTY": [
      "Your team had the faster car!",
      "That pit stop was a disaster!",
      "One race proves nothing.",
      "Stay out another lap!",
    ],
    "THE COFFEE RUN": [
      "I'll drive if you stop singing.",
      "What's a nut cup?",
      "Make mine a double.",
      "Same song again?",
    ],
    "THE MERCEDES": [
      "Again, Christien?",
      "I booked the tow truck.",
      "Try turning the key.",
      "The bus leaves in five!",
    ],
    "PC DIAGNOSTICS": [
      "You're on the Gold Coast!",
      "How did you know?",
      "It passed the memory test!",
      "I updated that yesterday.",
    ],
    "REMOTE ACCESS": [
      "Have we actually met?",
      "Are you ever in the office?",
      "That's my other monitor!",
      "How did you fix that?",
    ],
  };
  function attempt(f, move, topic) {
    let m = moveFor(f, move);
    if (!m || f.action || f.stun > 0 || f.block || f.dash > 0 || f.meter < m.cost || f.hp <= 0) return false;
    f.repeats = f.lastMove === move ? Math.min(4, f.repeats + 1) : 0;
    f.lastMove = move;
    f.meter -= m.cost;
    f.action = { move, m, t: 0, hit: false, landed: false };
    const r = roster[f.id];
    if (move === "special") f.line = r.special + "!";
    else {
      const n = f.spoken++;
      const debate = topic === "HOW MUCH MILK?" && latteDebate[f.id];
      const reply = topic !== r.topic && replies[topic];
      if (r.linux) f.line = r.lines[n % r.lines.length];
      else if (debate) f.line = debate[n % debate.length];
      else if (!reply) f.line = r.lines[n % r.lines.length];
      else if (f.id === 6) f.line = reply[n % reply.length];
      else {
        const lines = n % 2 ? reply : r.lines;
        f.line = lines[Math.floor(n / 2) % lines.length];
      }
    }
    f.speechId++;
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
    const d = s.difficulty,
      tuning = levels[s.level];
    if (ai) {
      s.ai -= dt;
      // Wait after committing to a move. A decision timer alone expires during the animation.
      if (e.action) s.ai = Math.max(s.ai, tuning.recovery);
      let gap = Math.abs(p.x - e.x);
      let tactic = d?.tactic,
        preferred =
          tactic === "remote"
            ? 184
            : tactic === "impatient"
              ? 136
              : tactic === "range"
                ? 170
                : tactic === "reviewer"
                  ? 156
                  : 145;
      e.retreat = Math.max(0, e.retreat - dt);
      enemy.dir = e.retreat > 0 ? 1 : gap > preferred ? Math.sign(p.x - e.x) : 0; // React after a visible wind-up. Predict repeated attacks and punish unsafe blocks.
      if (p.action && p.action !== e.observed) {
        e.observed = p.action;
        const m = p.action.m;
        const read = Math.min(
          0.96,
          (d?.guard ?? 0.6) * tuning.read + Math.min(0.35, tuning.repeat * p.repeats),
        );
        e.react =
          gap <= m.range + 22 && random() < read * (e.action || e.stun ? 0.48 : 1)
            ? tuning.reaction +
              Math.max(0.045, 0.055 + (d?.delay ?? 0.15) * 0.38 + 0.055 * random() - 0.018 * p.repeats)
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
        } else if (tactic === "remote" && gap < 150 && r < 0.14 && e.dashCooldown === 0) {
          enemy.dir = 1;
          enemy.dash = true;
          e.retreat = 0.12;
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
        f.guardTime = tuning.parry;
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
        let target = dir * 245 * (f === e ? tuning.speed : 1);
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
      let raw = m.damage * (f === e ? (d?.damage ?? 1) * tuning.damage : 1),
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
        if (o === e && random() < ((d?.guard ?? 0.64) + p.repeats * 0.14) * tuning.read) o.punish = true;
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
  function deservesCheer(event) {
    return (
      event.who === "p" &&
      (event.type === "parry" ||
        event.type === "special" ||
        (event.chain >= 3 && (event.type === "heavy" || event.type === "quick")))
    );
  }
  return {
    deservesCheer,
    roster,
    moves,
    moveFor,
    create,
    tick,
    attempt,
    reset,
    campaign,
    campaignMatch,
    setLevel,
    levels,
    advance,
    validProgress,
    grade,
  };
})();
if (typeof module !== "undefined") module.exports = E;
