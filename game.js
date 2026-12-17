(async () => {
  "use strict";
  const $ = (id) => document.getElementById(id),
    cv = $("screen"),
    g = cv.getContext("2d"),
    R = E.roster;
  await Promise.all([
    SpriteArt.ready,
    OfficeStage.ready,
    document.fonts.load('12px "Arcade"'),
    document.querySelector("h1 img").decode(),
  ]);
  let pick = 0,
    s = null,
    paused = false,
    active = false,
    last = 0,
    keys = new Set(),
    pointers = new Map(),
    fx = [],
    shake = 0,
    ac = null,
    sound = false,
    queued = new Map(),
    mode = "career",
    careerIndex = 0,
    matchStage = null,
    careerCommitted = false,
    replayMatch = false,
    careerRecords = Array(E.campaign.length).fill(null),
    accum = 0,
    dashUntil = 0,
    guardUntil = 0,
    camX = 480,
    camZoom = 1,
    cutIn = null,
    cameoAge = null,
    slowFlash = 0;
  const SAVE = "office-fighter-career-v2",
    RECORDS = "office-fighter-records-v2";
  try {
    // Drakey joins before Jason. Keep later chapters unlocked and ranks on the original opponents.
    const saved = localStorage.getItem(SAVE);
    if (saved === null) {
      const old = E.validProgress(JSON.parse(localStorage.getItem("office-fighter-career-v1")));
      careerIndex = old > 7 ? 0 : old > 4 ? old + 1 : old;
    } else careerIndex = E.validProgress(JSON.parse(saved));
    const records = localStorage.getItem(RECORDS);
    const rec = JSON.parse(records ?? localStorage.getItem("office-fighter-records-v1"));
    if (records === null && Array.isArray(rec)) rec.splice(4, 0, null);
    if (Array.isArray(rec))
      careerRecords = careerRecords.map((_, i) =>
        rec[i] && Number.isFinite(rec[i].score) && ["S", "A", "B"].includes(rec[i].grade)
          ? { score: rec[i].score, grade: rec[i].grade }
          : null,
      );
  } catch {}
  // The last rank survives career resets. Older completed saves can lack ranks.
  const UNLOCK = "office-fighter-bonus";
  let unlocked = careerIndex === E.campaign.length || !!careerRecords.at(-1);
  try {
    unlocked ||= localStorage.getItem(UNLOCK) === "1";
    if (unlocked) localStorage.setItem(UNLOCK, "1");
  } catch {}
  const color = (c, a, b, x, y, w, h) => {
    let q = c.createLinearGradient(x, y, x + w, y + h);
    q.addColorStop(0, a);
    q.addColorStop(1, b);
    return q;
  };
  function ellipse(c, x, y, rx, ry, fill) {
    c.beginPath();
    c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    c.fillStyle = fill;
    c.fill();
  }
  function poly(c, pts, fill, stroke) {
    c.beginPath();
    pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
    c.closePath();
    c.fillStyle = fill;
    c.fill();
    if (stroke) {
      c.strokeStyle = stroke;
      c.lineWidth = 1.1;
      c.stroke();
    }
  }
  function line(c, pts, col, w = 2) {
    c.beginPath();
    pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
    c.strokeStyle = col;
    c.lineWidth = w;
    c.lineCap = "round";
    c.lineJoin = "round";
    c.stroke();
  }
  const qa = new URLSearchParams(location.search).has("qa");
  const { person } = SpriteArt;
  let pixel = 1.5,
    viewH = 540,
    cropTop = 0;
  cv.width = 1440;
  cv.height = 810;
  g.setTransform(pixel, 0, 0, pixel, 0, 0);
  function fitCanvas() {
    let w = cv.clientWidth,
      h = cv.clientHeight;
    if (!w || !h) return;
    let ph = Math.round((h / w) * 960),
      px = Math.min(2, Math.max(1.5, devicePixelRatio || 1));
    let targetW = Math.round(960 * px),
      targetH = Math.round(ph * px);
    if (cv.width !== targetW || cv.height !== targetH) {
      cv.width = targetW;
      cv.height = targetH;
    }
    pixel = targetW / 960;
    viewH = ph;
    cropTop = Math.max(0, (540 - viewH) * 0.78);
  }
  const artPortraits = SpriteArt.portraits;
  const levelKey = "office-fighter-cpu";
  let level = "easy";
  try {
    const saved = localStorage.getItem(levelKey);
    if (Object.hasOwn(E.levels, saved)) level = saved;
  } catch {}
  $("matchOptions").append(document.querySelector(".settings label").cloneNode(true));
  const selectors = document.querySelectorAll(".difficulty");
  for (const select of selectors) {
    select.value = level;
    select.onchange = () => {
      level = select.value;
      for (const other of selectors) other.value = level;
      if (active && s) E.setLevel(s, level);
      try {
        localStorage.setItem(levelKey, level);
      } catch {}
    };
  }
  // Keep one recent follow-up per speaker on screen. The log retains every attack.
  const speech = { p: { el: $("playerLine") }, e: { el: $("enemyLine") } };
  let history = [];
  function updateSpeech(dt) {
    for (const key of ["p", "e"]) {
      const f = s[key],
        channel = speech[key];
      if (channel.fighter !== f) {
        Object.assign(channel, { fighter: f, id: 0, remaining: 0, pending: "" });
        channel.el.textContent = "";
      }
      if (f.speechId !== channel.id) {
        channel.id = f.speechId;
        channel.pending = f.line;
        history.push({ round: s.round, name: R[f.id].name, key, text: f.line });
      }
      channel.remaining -= dt;
      if (channel.remaining <= 0 && channel.pending) {
        channel.el.textContent = channel.pending;
        channel.remaining = 3.2;
        channel.pending = "";
      } else if (channel.remaining <= -1 && channel.el.textContent) channel.el.textContent = "";
    }
  }
  $("showLog").onclick = () => {
    const transcript = $("transcript");
    transcript.replaceChildren();
    if (!history.length) transcript.textContent = "Throw a rebuttal to start the debate.";
    for (const entry of history) {
      const row = document.createElement("p"),
        speaker = document.createElement("strong");
      speaker.textContent = "R" + entry.round + " · " + entry.name + "  ";
      speaker.className = entry.key;
      row.append(speaker, entry.text);
      transcript.append(row);
    }
    $("debateLog").hidden = false;
    transcript.scrollTop = transcript.scrollHeight;
    $("closeLog").focus({ preventScroll: true });
  };
  $("closeLog").onclick = () => {
    $("debateLog").hidden = true;
    $("showLog").focus({ preventScroll: true });
  };
  function beep(type) {
    if (!sound || !ac) return;
    try {
      const now = ac.currentTime;
      let freqs =
        type === "testi"
          ? [659, 988, 1319]
          : type === "round"
            ? [262, 330, 392, 523]
            : type === "parry"
              ? [880, 1320, 1760]
              : type === "special"
                ? [110, 165, 220]
                : type === "break"
                  ? [90, 130]
                  : type === "dash"
                    ? [480, 220]
                    : type === "block"
                      ? [610, 300]
                      : type === "heavy"
                        ? [190, 95]
                        : [330, 165];
      freqs.forEach((freq, i) => {
        let o = ac.createOscillator(),
          v = ac.createGain();
        o.type = type === "special" ? "sawtooth" : i ? "sine" : "triangle";
        let st = now + i * (type === "round" || type === "testi" ? 0.11 : 0.025);
        o.frequency.setValueAtTime(freq, st);
        o.frequency.exponentialRampToValueAtTime(
          Math.max(40, freq * (type === "parry" || type === "testi" ? 1.5 : 0.48)),
          st + 0.12 + i * 0.025,
        );
        v.gain.setValueAtTime(0.001, st);
        v.gain.linearRampToValueAtTime(0.055 / (1 + i * 0.4), st + 0.012);
        v.gain.exponentialRampToValueAtTime(0.001, st + 0.19 + i * 0.025);
        o.connect(v).connect(ac.destination);
        o.start(st);
        o.stop(st + 0.24 + i * 0.025);
      });
    } catch {}
  }
  function captionFx(c, txt, x, y, size, fill) {
    c.textAlign = "center";
    c.font = Math.floor(size * 0.66) + "px Arcade, monospace";
    c.lineJoin = "round";
    c.lineWidth = 5;
    c.strokeStyle = "#101322";
    c.strokeText(txt, x, y, 800);
    c.fillStyle = fill;
    c.fillText(txt, x, y, 800);
  }
  function shadow(f, floor = 475) {
    let yy = floor + 2,
      w = 121 * R[f.id].body;
    let v = g.createRadialGradient(f.x, yy, 2, f.x, yy, w);
    v.addColorStop(0, "#11121db0");
    v.addColorStop(1, "#11121d00");
    g.save();
    g.translate(f.x, yy);
    g.scale(1, 0.2);
    g.translate(-f.x, -yy);
    g.fillStyle = v;
    g.fillRect(f.x - w, yy - w, w * 2, w * 2);
    g.restore();
  }
  function signatureProp(stamp, hue) {
    const ink = "#171431",
      white = "#fff9de";
    if (stamp === "4TH") {
      g.rotate(-0.28);
      poly(
        g,
        [
          [-36, 0],
          [-22, -13],
          [-8, -18],
          [8, -18],
          [22, -13],
          [36, 0],
          [22, 13],
          [8, 18],
          [-8, 18],
          [-22, 13],
        ],
        "#9f351e",
        ink,
      );
      poly(
        g,
        [
          [-33, -1],
          [-21, -12],
          [-8, -16],
          [8, -16],
          [21, -12],
          [33, -1],
          [12, -5],
          [-12, -5],
        ],
        "#e67936",
      );
      for (const x of [-21, 21])
        line(
          g,
          [
            [x, -11],
            [x, 11],
          ],
          white,
          5,
        );
      line(
        g,
        [
          [-11, -4],
          [11, -4],
        ],
        white,
        3,
      );
      for (let x = -9; x <= 9; x += 6)
        line(
          g,
          [
            [x, -8],
            [x, 0],
          ],
          white,
          2,
        );
      return;
    }
    if (stamp === "CUP") {
      poly(
        g,
        [
          [-21, -22],
          [21, -22],
          [16, 25],
          [-16, 25],
        ],
        white,
        ink,
      );
      poly(
        g,
        [
          [-25, -19],
          [-21, -28],
          [21, -28],
          [25, -19],
        ],
        "#552234",
        ink,
      );
      g.fillStyle = "#ad3826";
      g.fillRect(-20, -9, 40, 24);
      g.fillStyle = white;
      g.font = "1000 16px system-ui";
      g.textAlign = "center";
      g.fillText("NUT", 0, 9, 36);
      g.fillStyle = "#ffe062";
      g.font = "bold 30px system-ui";
      g.fillText("♫", -34, -9);
      return;
    }
    if (stamp === "BOX") {
      line(
        g,
        [
          [-26, 28],
          [-26, -24],
        ],
        white,
        4,
      );
      for (let i = 0; i < 6; i++)
        for (let j = 0; j < 4; j++) {
          g.fillStyle = (i + j) % 2 ? ink : white;
          g.fillRect(-25 + i * 10, -24 + j * 10 + Math.round(4 * Math.sin(i)), 10, 10);
        }
      return;
    }
    if (stamp === "KANBAN") {
      // A stack of extra tickets for the sprint.
      for (const [x, y, paper] of [
        [-36, -28, hue],
        [-27, -20, "#ffe66b"],
        [-18, -12, "#8affed"],
      ]) {
        g.fillStyle = ink;
        g.fillRect(x - 2, y - 2, 53, 41);
        g.fillStyle = paper;
        g.fillRect(x, y, 49, 37);
        g.fillStyle = ink;
        g.fillRect(x + 7, y + 10, 34, 3);
        g.fillRect(x + 7, y + 18, 23, 3);
      }
      return;
    }
    if (stamp === "RAM" || stamp === "SSH" || stamp === "sudo") {
      if (stamp === "RAM")
        for (let i = -24; i <= 24; i += 8) {
          g.fillStyle = white;
          g.fillRect(i, -25, 4, 50);
        }
      g.fillStyle = ink;
      g.fillRect(-32, -19, 64, 38);
      g.strokeStyle = hue;
      g.lineWidth = 3;
      g.strokeRect(-32, -19, 64, 38);
      g.textAlign = "center";
      g.fillStyle = "#80ffed";
      g.font = "bold 20px monospace";
      g.fillText(stamp === "SSH" ? ">SSH" : stamp, 0, 7);
      return;
    }
    poly(
      g,
      [
        [-28, -20],
        [22, -20],
        [29, -12],
        [29, 20],
        [-28, 20],
      ],
      "#fff4c6",
      ink,
    );
    g.fillStyle = hue;
    g.fillRect(-28, -20, 50, 7);
    g.fillStyle = ink;
    g.textAlign = "center";
    g.font = "1000 18px system-ui";
    g.fillText(stamp, 0, 10, 50);
  }
  // The argument travels from the speaker to the exact distance checked by the engine.
  function argument(f, other, face, floor, scale) {
    const a = f.action;
    if (!a || s.phase !== "fight") return;
    const { range, wind } = a.m,
      charge = Math.min(1, a.t / wind),
      tail = Math.max(0, a.t - wind);
    if (tail > 0.13) return;
    const big = a.move === "special",
      heavy = a.move === "heavy";
    const hue = big
      ? [
          "#ff7330",
          "#b586ff",
          "#ff4058",
          "#48ffe4",
          "#ffb900",
          "#9894ff",
          "#2fd6ff",
          "#ff6a91",
          "#52ecff",
          "#a4ff32",
          "#ff54aa",
        ][f.id]
      : face === 1
        ? "#ffbe29"
        : "#34fff1";
    const reach = Math.min(range * 0.64 + 143 * scale, Math.abs(other.x - f.x)),
      start = Math.min(reach * 0.54, 105 * scale);
    const release = big ? 0.75 : 0.8;
    const u = Math.max(0, (charge - release) / (1 - release));
    const end = start + (reach - start - 43 * scale) * u;
    const y = floor - (big ? 190 : 212) * scale * R[f.id].height;
    const target = floor - (big ? 190 : 212) * scale * R[other.id].height;
    g.save();
    g.translate(f.x, y);
    g.scale(face, 1);
    g.globalAlpha = 1 - tail / 0.13;
    if (big) {
      const glowX = charge < release ? -50 * scale : start,
        glowY = charge < release ? 65 * scale : 0;
      const glow = g.createRadialGradient(glowX, glowY, 1, glowX, glowY, 75);
      glow.addColorStop(0, "#fffde0");
      glow.addColorStop(0.34, hue + "ac");
      glow.addColorStop(1, hue + "00");
      g.fillStyle = glow;
      g.fillRect(glowX - 75, glowY - 75, 150, 150);
    }
    if (u > 0) {
      let dy = (target - y) * u;
      const size = big ? 25 : heavy ? 14 : 8;
      for (let j = -2; j <= 2; j++) {
        let off = j * size * 0.48;
        poly(
          g,
          [
            [start - 22 - j * j * 4, off * 1.7],
            [end, dy + off - size * 0.19],
            [end + 8, dy + off + size * 0.12],
          ],
          j % 2 ? hue : "#fffbc4",
          null,
        );
      }
      if (big) {
        g.translate(end, dy);
        g.scale(face, 1);
        g.rotate(Math.sin(u * 7) * 0.2);
        signatureProp(R[f.id].stamp, hue);
      }
    }
    g.restore();
  }
  function impact(e, floor, scale) {
    const age = e.age,
      p = Math.min(1, age / 0.25),
      big = e.type === "special";
    const sign = e.who === "p" ? 1 : -1,
      def = e.type === "parry" ? s[e.who] : sign === 1 ? s.e : s.p;
    const x = e.x - (e.type === "parry" ? -sign : sign) * 43 * scale,
      y = floor - (big ? 190 : 212) * scale * R[def.id].height;
    const blue = e.type === "block" || e.type === "parry",
      col = blue ? "#7dfaff" : big ? "#ffdf37" : "#ff9541";
    g.save();
    g.globalAlpha = Math.min(1, e.life * 5);
    if (e.type === "dash") {
      for (let i = 0; i < 4; i++)
        line(
          g,
          [
            [x - 35 - i * 12, floor - 29 + i * 4],
            [x + 28 + i * 4, floor - 29 + i * 4],
          ],
          "#c5f1ff99",
          3,
        );
    } else {
      if (p < 1) {
        g.save();
        g.translate(x, y);
        g.globalAlpha = 1 - p * p;
        const r = (big ? 95 : blue ? 50 : 62) * (0.65 + p * 0.7);
        for (let j = 0; j < 13; j++) {
          g.rotate((2 * Math.PI) / 13);
          const d = r * (0.5 + ((j * 7) % 11) * 0.065);
          poly(
            g,
            [
              [p * d, -4],
              [d + 20 * p, 0],
              [p * d, 4],
            ],
            j % 2 ? col : "#fff9d3",
            null,
          );
        }
        ellipse(g, 0, 0, r * 0.4 * (1 - p), r * 0.4 * (1 - p), "#fffad9");
        g.restore();
      }
      const msg =
        e.type === "parry"
          ? "PARRY!"
          : e.type === "break"
            ? "GUARD BREAK"
            : blue
              ? "BLOCK"
              : e.counter
                ? "COUNTER!"
                : e.chain > 1
                  ? e.chain + " HIT!"
                  : "−" + e.damage;
      const side = e.x > camX ? 1 : -1;
      const pos = Math.min(camX + 480 / camZoom - 85, Math.max(camX - 480 / camZoom + 85, e.x + side * 93));
      captionFx(g, msg, pos, floor - (100 + age * 56) * scale, big ? 31 : 23, col);
    }
    g.restore();
  }
  function draw(dt = 0) {
    fitCanvas();
    g.setTransform(pixel, 0, 0, pixel, 0, 0);
    g.clearRect(0, 0, 960, viewH);
    g.translate(0, -cropTop);
    let id = OfficeStage.idFor(s, matchStage);
    // Project the same simulation onto wider sprite stances and protect both screen edges.
    const portraitMode = innerWidth <= innerHeight;
    const widePhone = matchMedia("(orientation: landscape) and (max-height: 540px)").matches;
    const cr = cv.getBoundingClientRect(),
      hr = $("hud").getBoundingClientRect();
    const hudBottom = cr.height ? Math.max(0, ((hr.bottom - cr.top) * viewH) / cr.height) : 88;
    const sub = document.querySelector(".subtitles").getBoundingClientRect();
    const quoteY = (viewH * (sub.top - cr.top)) / cr.height;
    const floorY = cropTop + quoteY - (widePhone ? 4 : 10);
    const room = quoteY - hudBottom - (widePhone ? 9 : 16);
    const gap = s.e.x - s.p.x;
    const inset = widePhone
      ? (document.querySelector(".controls > div").getBoundingClientRect().right * 960) / cr.width
      : 0;
    // Pull back gradually at long range so approaching an opponent always shows movement.
    const widthScale = widePhone ? Math.max(0.56, (960 - 2 * inset - 0.51 * gap) / 425) : 1.35;
    const size = Math.max(0.2, Math.min(portraitMode ? 1.29 : widthScale, room / (widePhone ? 326 : 348)));
    const limit = Math.max(175, 960 - 2 * inset - 282 * size);
    const distance = Math.min(limit, gap * (widePhone ? 0.51 : 0.64) + 143 * size);
    const margin = distance / 2 + 141 * size + inset;
    const mid = widePhone ? 480 : Math.min(960 - margin, Math.max(margin, (s.p.x + s.e.x) / 2));
    const targetZoom = portraitMode ? Math.min(1.91, 960 / (distance + 282 * size)) : 1;
    camZoom = dt ? Math.min(targetZoom, camZoom + (targetZoom - camZoom) * Math.min(1, dt * 7)) : targetZoom;
    const edge = 480 / camZoom;
    camX = Math.max(edge, Math.min(960 - edge, mid));
    const recoil = shake > 0 ? Math.sin(s.elapsed * 92) * shake : 0;
    const actorScale = Math.min(size, room / ((widePhone ? 326 : 348) * camZoom));
    const player = { ...s.p, x: mid - distance / 2 },
      cpu = { ...s.e, x: mid + distance / 2 };
    g.imageSmoothingEnabled = false;
    g.save();
    g.translate(480 + recoil, floorY);
    g.scale(camZoom, camZoom);
    g.translate(-camX, -floorY);
    if (portraitMode) {
      const h = Math.max(540, viewH / camZoom + 75);
      g.drawImage(OfficeStage.paint(id), 0, floorY - h + 55, 960, h);
    } else if (widePhone) {
      const h = Math.max(540, viewH * 1.35);
      g.drawImage(OfficeStage.paint(id), -96, floorY - h * 0.78, 1152, h);
    } else OfficeStage.draw(g, s, matchStage, Math.max(540, viewH));
    g.fillStyle = "#09072938";
    g.fillRect(0, 0, 960, Math.max(viewH, 540));
    shadow(player, floorY);
    shadow(cpu, floorY);
    const visual = [];
    // Draw the attacking arm in front of the opponent.
    const actors = [
      [player, 1],
      [cpu, -1],
    ];
    if (player.action) actors.reverse();
    for (const [f, face] of actors) {
      const won = s[s.winner]?.id === f.id;
      const pose =
        s.phase === "result"
          ? { victory: won, defeated: s.winner !== "draw" && !won, resultAge: 2.6 - s.wait }
          : f;
      if (qa) {
        const bounds = SpriteArt.bounds(R[f.id], pose, s.elapsed);
        const x = 480 + (f.x - camX) * camZoom;
        visual.push({
          name: R[f.id].name,
          top: floorY - cropTop + bounds.top * actorScale * camZoom,
          bottom: floorY - cropTop + bounds.bottom * actorScale * camZoom,
          left: x + (face > 0 ? bounds.left : -bounds.right) * actorScale * camZoom,
          right: x + (face > 0 ? bounds.right : -bounds.left) * actorScale * camZoom,
        });
      }
      if (f.dash > 0) {
        for (let j = 3; j >= 1; j--) {
          g.globalAlpha = 0.065 * (4 - j);
          person(g, R[f.id], f.x - f.dashDir * j * 18, floorY, actorScale, face, f, s.elapsed);
        }
      }
      g.globalAlpha = 1;
      // Drakey joins via a projected remote session, even in Free Play.
      if (R[f.id].remote) {
        g.save();
        g.translate(f.x, floorY);
        g.scale(actorScale, actorScale);
        g.strokeStyle = "#61faff";
        for (let i = 0; i < 3; i++) {
          g.lineWidth = 2;
          g.globalAlpha = 0.78 - i * 0.2;
          g.beginPath();
          g.ellipse(0, 0, 105 + i * 8, 14 + i * 3, 0, 0, Math.PI * 2);
          g.stroke();
        }
        g.restore();
      }
      person(g, R[f.id], f.x, floorY, actorScale, face, pose, s.elapsed);
      if (f.block && s.phase === "fight") {
        g.strokeStyle = f.guardTime > 0 ? "#e9faffc0" : "#9acbea70";
        g.lineWidth = f.guardTime > 0 ? 4 : 2;
        g.beginPath();
        g.ellipse(
          f.x + face * 78 * actorScale,
          floorY - 190 * actorScale,
          29 * actorScale,
          57 * actorScale,
          (face === 1 ? 0 : Math.PI) + face * 0.16,
          -Math.PI * 0.65,
          Math.PI * 0.65,
        );
        g.stroke();
      }
    }
    argument(player, cpu, 1, floorY, actorScale);
    argument(cpu, player, -1, floorY, actorScale);
    for (const e of fx) {
      const near = e.type === "parry" || e.type === "dash" ? e.who === "p" : e.who === "e";
      const delta = near ? player.x - s.p.x : cpu.x - s.e.x;
      impact({ ...e, x: e.x + delta }, floorY, actorScale);
    }
    g.restore();
    s.visual = { hudBottom, viewH, actors: visual, actorScale, quoteY };
    if (slowFlash > 0) {
      g.fillStyle = "rgba(255,228,175," + Math.min(0.12, slowFlash) + ")";
      g.fillRect(0, cropTop, 960, viewH);
    }
    // Keep notices and cut-ins relative to the visible playfield across aspect ratios.
    g.save();
    g.translate(0, cropTop);
    const centerY = (hudBottom + viewH - 40) / 2;
    if (cutIn && s.phase === "fight") {
      const left = cutIn.who === "p";
      g.save();
      g.globalAlpha = Math.min(1, cutIn.life * 5);
      g.translate(left ? 0 : 960, quoteY - 70);
      g.scale(left ? 1 : -1, 1);
      poly(
        g,
        [
          [0, 0],
          [485, 0],
          [440, 61],
          [0, 61],
        ],
        "#100e2ef0",
        "#ffcf54",
      );
      g.drawImage(artPortraits[cutIn.id], 0, 35, 384, 345, 0, 0, 70, 61);
      g.scale(left ? 1 : -1, 1);
      g.font = "italic 1000 26px system-ui";
      g.textAlign = left ? "left" : "right";
      g.fillStyle = "#ffde67";
      g.fillText(R[cutIn.id].special.toUpperCase(), left ? 84 : -84, 40, 356);
      g.restore();
    }
    if (cameoAge !== null && cameoAge < 1.35) {
      // Slide in above the captions, independent of the arena camera.
      const progress = Math.min(1, cameoAge / 0.17, (1.35 - cameoAge) / 0.23);
      const size = Math.min(228, room * 0.59);
      g.save();
      g.translate(960 - size * (1 - (1 - progress) ** 3), quoteY);
      g.drawImage(SpriteArt.testi, 0, -size, size, size);
      g.translate(size * 0.51, -size * 0.94);
      g.rotate(-0.1);
      captionFx(g, "TESTI!", 0, 0, size * 0.21, "#ffed52");
      g.restore();
    }
    const opening = s.time > 59.2;
    if (s.phase === "result" || opening) {
      const round = s.phase === "result";
      const text = round
        ? s.winner === "draw"
          ? "MEETING ADJOURNED"
          : R[s[s.winner].id].name.toUpperCase() + " WINS THE ROUND"
        : s.time > 59.55
          ? "ROUND " + s.round
          : "DEBATE!";
      const y = round ? quoteY - 56 : centerY;
      g.globalAlpha = round ? 1 : Math.min(1, (s.time - 59.2) * 6);
      const banner = color(g, "#12102900", "#12102900", 0, y, 960, 0);
      banner.addColorStop(0.29, "#121029ee");
      banner.addColorStop(0.71, "#121029ee");
      g.fillStyle = banner;
      g.fillRect(0, y - 45, 960, 90);
      captionFx(g, text, 480, y + 9, round ? 39 : 49, "#ffda60");
      g.font = "900 15px system-ui";
      g.fillStyle = "#fff";
      g.textAlign = "center";
      g.fillText(round ? s.p.wins + "  –  " + s.e.wins : OfficeStage.names[id].toUpperCase(), 480, y + 33);
    }
    g.restore();
  }
  function hud() {
    for (let [prefix, f] of [
      ["p", s.p],
      ["e", s.e],
    ]) {
      $(prefix + "n").textContent = R[f.id].name;
      $(prefix + "h").style.width = f.hp + "%";
      $(prefix + "m").style.width = f.meter + "%";
      $(prefix + "w").textContent =
        "●".repeat(f.wins) + "○".repeat(2 - f.wins) + "  /  " + Math.round(f.meter) + "%";
    }
    $("clock").textContent = Math.ceil(s.time);
    $("round").textContent = "ROUND " + s.round;
    $("special").classList.toggle("ready", s.p.meter >= 60);
    $("pg").style.width = s.p.focus + "%";
    $("eg").style.width = s.e.focus + "%";
    $("dash").classList.toggle("ready", s.p.dashCooldown === 0);
  }
  function held(k) {
    return keys.has(k) || Array.from(pointers.values()).includes(k);
  }
  function clear() {
    keys.clear();
    pointers.clear();
    queued.clear();
    dashUntil = guardUntil = 0;
    accum = 0;
    document.querySelectorAll(".held").forEach((b) => b.classList.remove("held"));
  }
  function overlay(kind) {
    paused = true;
    clear();
    $("overlay").hidden = false;
    $("debateLog").hidden = true;
    $("matchOptions").hidden = kind !== "pause";
    const isPause = kind === "pause",
      career = matchStage !== null;
    $("resume").hidden = !isPause;
    $("nextCareer").hidden = true;
    $("rematch").hidden = false;
    $("rematch").textContent = career ? "RETRY DEBATE" : "REMATCH";
    $("selectAgain").textContent = career ? "CAREER LADDER" : "CHANGE FIGHTER";
    $("resultGrade").hidden = true;
    if (isPause) {
      $("result").textContent = "COFFEE BREAK";
      $("resultSub").textContent = "Hold to repeat attacks. Tap Guard just before impact to parry.";
      return;
    }
    if (career) {
      commitCareerVictory();
      let won = s.p.wins > s.e.wins,
        complete = won && !replayMatch && matchStage === E.campaign.length - 1;
      const grade = E.grade(s);
      if (grade) {
        $("resultGrade").hidden = false;
        $("resultGrade").textContent = grade.grade + " RANK  ·  " + grade.score.toLocaleString() + " POINTS";
      }
      $("result").textContent = complete
        ? "CAREER COMPLETE"
        : won
          ? replayMatch
            ? "REPLAY CLEARED"
            : "CHALLENGE CLEARED"
          : s.p.wins === s.e.wins
            ? "DEBATE DRAWN"
            : "OUT-ARGUED";
      $("resultSub").textContent = complete
        ? "Tony and Cherwyn unlocked! Pick either fighter in Free Play."
        : won
          ? replayMatch
            ? "Best grade recorded. Return to the ladder."
            : "Next: " + R[E.campaign[matchStage + 1].opponent].name + " — " + E.campaign[matchStage + 1].rank
          : "Retry the same challenge. Your progress is safe.";
      $("nextCareer").hidden = !won || complete || replayMatch;
      $("rematch").hidden = won;
      $("selectAgain").textContent = complete ? "VIEW COMPLETED CAREER" : "CAREER LADDER";
    } else {
      $("result").textContent =
        s.p.wins > s.e.wins
          ? "YOU WIN THE ARGUMENT"
          : s.p.wins < s.e.wins
            ? "OUT-ARGUED"
            : "AGREE TO DISAGREE";
      $("resultSub").textContent =
        s.p.wins +
        " – " +
        s.e.wins +
        " rounds · " +
        (s.p.wins > s.e.wins ? "Absolutely no work was done." : "There's always another meeting.");
    }
  }
  function commitCareerVictory() {
    if (matchStage === null || careerCommitted || !s?.over) return;
    careerCommitted = true;
    const result = E.grade(s);
    if (result && (!careerRecords[matchStage] || result.score > careerRecords[matchStage].score)) {
      careerRecords[matchStage] = result;
      try {
        localStorage.setItem(RECORDS, JSON.stringify(careerRecords));
      } catch {}
    }
    const next = E.advance(matchStage, s);
    if (next > careerIndex) {
      careerIndex = next;
      if (next === E.campaign.length && !unlocked) {
        unlocked = true;
        try {
          localStorage.setItem(UNLOCK, "1");
        } catch {}
        buildRoster();
      }
      saveCareer();
    }
  }
  window.addEventListener("resize", () => {
    if (active && paused) draw();
  });
  function inputMove() {
    for (let k of ["special", "heavy", "quick"]) {
      if (k === "special" && s.p.meter < 60) continue;
      if (held(k) || queued.has(k)) return k;
    }
    return null;
  }
  function frame(now) {
    let dt = Math.min(0.05, Math.max(0, (now - last) / 1000 || 0));
    last = now;
    if (active && s && !paused) {
      accum += dt;
      let events = [];
      const step = 1 / 120;
      while (accum >= step) {
        for (let [k, expiry] of queued) if (now > expiry) queued.delete(k);
        let dash = dashUntil > now,
          dir = Number(held("right")) - Number(held("left"));
        E.tick(s, step, {
          dir: dir || (dash ? 1 : 0),
          dash,
          block: held("block") || guardUntil > now,
          move: inputMove(),
        });
        accum -= step;
        for (let ev of s.events) {
          events.push(ev);
          if (ev.type === "dash" && ev.who === "p") dashUntil = 0;
        }
        for (let [k, expiry] of queued) if (s.p.action?.move === k) queued.delete(k);
        if (s.over) commitCareerVictory();
      }
      // Roll only for a landed highlight, once per event, at most one visit per match.
      if (cameoAge !== null) cameoAge += dt;
      for (let e of events) {
        if (cameoAge === null && E.deservesCheer(e) && Math.random() < 0.04) {
          cameoAge = 0;
          beep("testi");
        }
        if (e.type === "round") beep("round");
        if (
          e.type === "counter" ||
          (e.type === "block" && events.some((b) => b.type === "break" && b.who === e.who))
        )
          continue;
        e.counter = events.some((b) => b.type === "counter" && b.who === e.who);
        if (["quick", "heavy", "special", "block", "parry", "counter", "break", "dash"].includes(e.type)) {
          let total = e.type === "dash" ? 0.2 : e.type === "special" ? 0.75 : 0.48;
          fx.push({ ...e, life: total, total, age: 0 });
          shake = Math.max(
            shake,
            e.type === "special" ? 6 : e.type === "parry" ? 3 : e.type === "heavy" ? 3 : 0,
          );
          if (e.type === "special") {
            cutIn = { who: e.who, id: e.who === "p" ? s.p.id : s.e.id, life: 0.65, total: 0.65 };
            slowFlash = 0.12;
          }
          if (e.type === "parry") slowFlash = 0.085;
          beep(e.type);
        }
      }
      for (let f of fx) {
        f.life -= dt;
        f.age += dt;
      }
      fx = fx.filter((f) => f.life > 0).slice(-24);
      shake = Math.max(0, shake - dt * 25);
      slowFlash = Math.max(0, slowFlash - dt * 0.5);
      if (cutIn) {
        cutIn.life -= dt;
        if (cutIn.life <= 0) cutIn = null;
      }
      updateSpeech(dt);
      hud();
      draw(dt);
      if (s.over && s.wait < 0.9) overlay("end");
    }
    requestAnimationFrame(frame);
  }
  function options() {
    let old = $("opponent").value;
    $("opponent").replaceChildren();
    R.forEach((r, i) => {
      if (i !== pick && (!r.bonus || unlocked)) {
        let o = document.createElement("option");
        o.value = i;
        o.textContent = r.fullName || r.name;
        $("opponent").append(o);
      }
    });
    $("opponent").value = old !== "" && Number(old) !== pick ? old : String(pick === 0 ? 1 : 0);
    $("chosen").textContent = (R[pick].fullName || R[pick].name) + " / " + R[pick].role;
    document.querySelectorAll(".card").forEach((b, i) => {
      b.setAttribute("aria-pressed", String(i === pick));
      b.classList.toggle("cpu-selected", i === Number($("opponent").value));
    });
    preview();
  }
  function preview() {
    let a = $("leftPortrait"),
      b = $("rightPortrait"),
      op = Number($("opponent").value);
    document.querySelectorAll(".card").forEach((b, i) => b.classList.toggle("cpu-selected", i === op));
    SpriteArt.portrait(a.getContext("2d"), R[pick], a.width, a.height);
    SpriteArt.portrait(b.getContext("2d"), R[op], b.width, b.height, -1);
    $("signature").textContent = "SPECIAL / " + R[pick].special;
  }
  $("opponent").addEventListener("change", preview);
  function buildRoster() {
    $("roster").replaceChildren();
    $("roster").classList.toggle("expanded", unlocked);
    R.forEach((r, i) => {
      if (r.bonus && !unlocked) return;
      let b = document.createElement("button");
      b.className = "card";
      b.dataset.fighter = r.name;
      b.style.order = String(r.bonus ? i : [6, ...E.campaign.map((c) => c.opponent)].indexOf(i));
      if (r.bonus) b.classList.add("bonus");
      if (r.name === "Christien") b.classList.add("boss");
      b.setAttribute("aria-pressed", "false");
      let c = document.createElement("canvas");
      c.width = 384;
      c.height = 512;
      SpriteArt.portrait(c.getContext("2d"), r, 384, 512);

      let n = document.createElement("strong"),
        d = document.createElement("small");
      n.textContent = r.name;
      d.textContent = r.role;
      b.append(c, n, d);
      b.onclick = () => {
        pick = i;
        options();
      };
      $("roster").append(b);
    });
    options();
  }
  buildRoster();
  function saveCareer() {
    try {
      localStorage.setItem(SAVE, JSON.stringify(careerIndex));
    } catch {}
  }
  function setMode(next) {
    mode = next;
    $("career").hidden = next !== "career";
    $("free").hidden = next !== "free";
    $("careerMode").setAttribute("aria-pressed", String(next === "career"));
    $("freeMode").setAttribute("aria-pressed", String(next === "free"));
    if (next === "career") renderCareer();
  }
  function renderCareer() {
    const total = E.campaign.length,
      done = careerIndex === total,
      step = E.campaign[Math.min(careerIndex, total - 1)],
      op = R[step.opponent];
    $("cpuName").textContent = op.name;
    $("careerRank").textContent =
      "JORDAN / " +
      (done
        ? "OFFICE LEGEND"
        : careerIndex < 4
          ? "INTERN"
          : careerIndex === 4
            ? "TECHNICAL OFFICER"
            : careerIndex <= 6
              ? "SYSTEMS CHALLENGER"
              : "ENGINEERING CHALLENGER");
    $("careerHeading").textContent = done ? "CAREER COMPLETE" : "CLIMB THE OFFICE LADDER";
    $("careerProgress").textContent = careerIndex + " / " + total + " DEBATES WON";
    $("careerTrack").replaceChildren();
    E.campaign.forEach((c, i) => {
      const el = document.createElement("button");
      el.type = "button";
      el.disabled = i > careerIndex;
      el.className = "careerStep " + (i < careerIndex ? "cleared" : i === careerIndex ? "current" : "locked");
      const name = document.createElement("strong"),
        meta = document.createElement("small");
      name.textContent = R[c.opponent].name;
      meta.textContent =
        i < careerIndex
          ? careerRecords[i]
            ? careerRecords[i].grade + " RANK"
            : "CLEARED"
          : i === careerIndex
            ? "NEXT"
            : "0" + (i + 1);
      if (i <= careerIndex) {
        el.onclick = () => startCareer(i);
        el.title = i < careerIndex ? "Replay " + R[c.opponent].name : "Start " + R[c.opponent].name;
      }
      const mug = document.createElement("canvas");
      mug.width = 120;
      mug.height = 160;
      SpriteArt.portrait(mug.getContext("2d"), R[c.opponent], 120, 160, -1);
      el.append(mug, meta, name);
      el.setAttribute(
        "aria-label",
        R[c.opponent].name + " " + (i < careerIndex ? "cleared" : i === careerIndex ? "next" : "locked"),
      );
      $("careerTrack").append(el);
    });
    $("careerChapter").textContent = done
      ? "ALL CHALLENGES CLEARED"
      : "CHAPTER 0" + (careerIndex + 1) + " / " + step.rank;
    $("careerOpponent").textContent = done ? "OFFICE LEGEND" : (op.fullName || op.name) + " — " + step.title;
    $("careerBrief").textContent = done
      ? "Tony and Cherwyn are ready for Free Play. Your best ranks are saved."
      : step.brief;
    $("careerStart").textContent = done
      ? "REPLAY CHAPTER 1"
      : careerIndex === 0
        ? "START CAREER"
        : "CONTINUE CAREER";
    $("careerReset").hidden = careerIndex === 0;
    for (const [id, r, face] of [
      ["careerJordan", R[6], 1],
      ["careerEnemy", op, -1],
    ]) {
      const cv = $(id);
      SpriteArt.portrait(cv.getContext("2d"), r, cv.width, cv.height, face);
    }
  }
  $("careerMode").onclick = () => setMode("career");
  $("freeMode").onclick = () => setMode("free");
  $("careerStart").onclick = () => {
    startCareer(careerIndex === E.campaign.length ? 0 : careerIndex);
  };
  $("careerReset").onclick = () => {
    if (
      confirm(
        "Restart Jordan's career? Completed challenges will reset. Best ranks and unlocked fighters will be retained.",
      )
    ) {
      careerIndex = 0;
      saveCareer();
      renderCareer();
    }
  };
  $("nextCareer").onclick = () => {
    if (careerIndex < E.campaign.length) startCareer(careerIndex);
  };
  function startCareer(i) {
    replayMatch = i < careerIndex;
    matchStage = i;
    careerCommitted = false;
    startMatch(E.campaignMatch(i));
  }
  function start() {
    matchStage = null;
    replayMatch = false;
    careerCommitted = false;
    startMatch(E.create(pick, Number($("opponent").value)));
  }
  function startMatch(state) {
    clear();
    s = state;
    E.setLevel(s, level);
    history = [];
    updateSpeech(0);
    active = true;
    paused = false;
    fx = [];
    shake = 0;
    camX = 480;
    camZoom = 1;
    cutIn = null;
    cameoAge = null;
    slowFlash = 0;
    $("select").hidden = true;
    $("fight").hidden = false;
    $("overlay").hidden = true;
    $("careerFight").hidden = matchStage === null;
    $("careerFight").textContent =
      matchStage === null ? "" : "CAREER " + (matchStage + 1) + "/" + E.campaign.length;
    $("back").textContent = matchStage === null ? "← ROSTER" : "← CAREER";
    $("stage").textContent = "TOPIC: " + s.topic;
    for (const [id, f, face] of [
      ["faceP", s.p, 1],
      ["faceE", s.e, -1],
    ]) {
      const c = $(id);
      SpriteArt.portrait(c.getContext("2d"), R[f.id], c.width, c.height, face);
    }
    hud();
    draw();
    window.scrollTo(0, 0);
  }
  function roster() {
    active = false;
    paused = false;
    clear();
    $("fight").hidden = true;
    $("select").hidden = false;
    $("overlay").hidden = true;
    setMode(mode);
    (mode === "career" ? $("careerStart") : $("start")).focus();
  }
  $("start").onclick = start;
  $("back").onclick = roster;
  $("selectAgain").onclick = roster;
  $("rematch").onclick = () => (matchStage === null ? start() : startCareer(matchStage));
  $("pause").onclick = () => {
    if (!s.over) paused ? resume() : overlay("pause");
  };
  function resume() {
    paused = false;
    clear();
    $("overlay").hidden = true;
  }
  $("resume").onclick = resume;
  $("sound").onclick = async () => {
    sound = !sound;
    $("sound").textContent = sound ? "SOUND ON" : "SOUND OFF";
    if (sound) {
      try {
        ac ||= new (window.AudioContext || window.webkitAudioContext)();
        await ac.resume();
        beep("quick");
      } catch {
        sound = false;
        $("sound").textContent = "SOUND OFF";
      }
    }
  };
  let map = {
    a: "left",
    arrowleft: "left",
    d: "right",
    arrowright: "right",
    j: "quick",
    k: "heavy",
    l: "special",
    " ": "block",
    shift: "dash",
    q: "dash",
  };
  window.addEventListener("keydown", (e) => {
    if (e.target.tagName === "SELECT" && paused) return;
    if (!active || e.metaKey || e.altKey || e.ctrlKey) return;
    if (e.key === "Escape" && !e.repeat && !s.over) {
      if (!$("debateLog").hidden) $("closeLog").click();
      else paused ? resume() : overlay("pause");
      return;
    }
    if (paused) return;
    let k = map[e.key.toLowerCase()];
    if (k) {
      e.preventDefault();
      if (!paused) {
        keys.add(k);
        if (!e.repeat && k === "dash") dashUntil = performance.now() + 180;
        if (!e.repeat && k === "block") guardUntil = performance.now() + 100;
        if (!e.repeat && ["quick", "heavy", "special"].includes(k)) queued.set(k, performance.now() + 220);
      }
    }
  });
  window.addEventListener("keyup", (e) => {
    let k = map[e.key.toLowerCase()];
    if (k) keys.delete(k);
  });
  document.querySelectorAll("[data-key]").forEach((b) => {
    b.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      if (!active || paused) return;
      b.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId, b.dataset.key);
      if (b.dataset.key === "dash") dashUntil = performance.now() + 180;
      if (b.dataset.key === "block") guardUntil = performance.now() + 100;
      if (["quick", "heavy", "special"].includes(b.dataset.key))
        queued.set(b.dataset.key, performance.now() + 220);
      b.classList.add("held");
    });
    // Pointer capture keeps each thumb independent, including a slide between arrows.
    if (["left", "right"].includes(b.dataset.key))
      b.addEventListener("pointermove", (e) => {
        if (!pointers.has(e.pointerId)) return;
        const next = document.elementFromPoint(e.clientX, e.clientY)?.closest("[data-key]")?.dataset.key;
        if (next !== "left" && next !== "right") return;
        pointers.set(e.pointerId, next);
        for (const arrow of b.parentElement.querySelectorAll("[aria-label]"))
          arrow.classList.toggle("held", held(arrow.dataset.key));
      });
    let end = (e) => {
      pointers.delete(e.pointerId);
      for (const button of b.parentElement.querySelectorAll(".held"))
        if (!held(button.dataset.key)) button.classList.remove("held");
    };
    for (let evt of ["pointerup", "pointercancel", "lostpointercapture"]) b.addEventListener(evt, end);
  });
  window.addEventListener("blur", () => {
    if (active && !paused && !s.over) overlay("pause");
    else clear();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && active && !paused && !s.over) overlay("pause");
  });
  if (qa)
    Object.defineProperty(window, "officeQA", {
      value: () =>
        s
          ? {
              p: {
                hp: s.p.hp,
                meter: s.p.meter,
                x: s.p.x,
                windup: s.p.action?.t || 0,
                action: s.p.action?.move,
                wins: s.p.wins,
                focus: s.p.focus,
                dash: s.p.dash,
                chain: s.p.chain,
              },
              e: {
                hp: s.e.hp,
                x: s.e.x,
                wins: s.e.wins,
                windup: s.e.action && !s.e.action.hit ? s.e.action.t : 0,
                action: s.e.action?.move,
              },
              phase: s.phase,
              round: s.round,
              over: s.over,
              time: s.time,
              careerIndex,
              matchStage,
              replayMatch,
              careerRecords: careerRecords.slice(),
              level: s.level,
              cameoAge,
              logLength: history.length,
              difficulty: s.difficulty,
              stats: { ...s.stats },
              stage: OfficeStage.idFor(s, matchStage),
              visual: s.visual,
              player: R[s.p.id].name,
              enemy: R[s.e.id].name,
            }
          : null,
    });
  const sky = $("skyline");
  sky.width = 960;
  sky.height = 540;
  sky.getContext("2d").drawImage(OfficeStage.paint(OfficeStage.names.length), 0, 0, 960, 540);
  setMode("career");
  $("loading").hidden = true;
  $("app").hidden = false;
  requestAnimationFrame(frame);
})().catch((error) => {
  console.error(error);
  document.getElementById("loading").textContent = "Artwork could not load. Refresh to retry.";
});
