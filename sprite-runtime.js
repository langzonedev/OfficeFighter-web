// Painted portrait sheet, plus an independent full-body atlas per fighter.
// All 16 cels share a baseline 4 pixels above the bottom of their cell.
const SpriteArt = (() => {
  const width = 256,
    height = 224,
    foot = 220,
    unit = 288 / 188;
  const poses = {
    idle: [0, 1],
    walk: [2, 3, 2, 0],
    dash: [3, 7, 7, 3],
    guard: [10, 11],
    stun: [12, 13],
    victory: [0, 14],
    defeated: [13, 15],
    quick: [1, 4, 5, 5, 0],
    heavy: [0, 4, 4, 6, 6, 5, 1],
    special: [1, 8, 8, 9, 9, 9, 9, 1, 0],
  };
  // Offset the extended hand relative to the planted back foot, in atlas pixels.
  const offset = [0, 0, 0, 0, -5, 30, 41, 8, -6, 16, 0, 1, -9, 2, 0, 0];
  const portraits = [],
    sheets = [],
    boundsCache = new Map();
  function image(path) {
    const im = new Image();
    im.src = "art/" + path + ".webp?v=120";
    return im;
  }
  const faces = image("roster"),
    bonus = image("bonus"),
    testi = image("testi");
  for (let i = 0; i < E.roster.length; i++) sheets.push(image("fighter-" + i));
  function canvas(w, h) {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    return c;
  }
  const ready = Promise.all([faces, bonus, testi, ...sheets].map((im) => im.decode())).then(() => {
    for (let i = 0; i < E.roster.length; i++) {
      const c = canvas(384, 512);
      const extra = E.roster[i].bonus;
      const x = extra ? i - 9 : i % 3,
        y = extra ? 0 : Math.floor(i / 3);
      c.getContext("2d").drawImage(extra ? bonus : faces, x * 384, y * 512, 384, 512, 0, 0, 384, 512);
      portraits.push(c);
      if (E.roster[i].remote) project(i);
    }
  });
  // Bake fine scanlines into Drakey's projected image once, leaving the transparent edges intact.
  function project(id) {
    const img = sheets[id],
      sheet = canvas(img.naturalWidth, img.naturalHeight),
      ctx = sheet.getContext("2d");
    ctx.drawImage(img, 0, 0);
    ctx.globalCompositeOperation = "source-atop";
    ctx.fillStyle = "#53f8ff32";
    for (let y = 0; y < sheet.height; y += 4) ctx.fillRect(0, y, sheet.width, 1);
    sheets[id] = sheet;
  }
  function portrait(c, r, w, h, face = 1) {
    const im = portraits[E.roster.indexOf(r)];
    if (!im) return;
    c.save();
    if (face < 0) {
      c.translate(w, 0);
      c.scale(-1, 1);
    }
    c.drawImage(im, 0, 0, w, h);
    c.restore();
  }
  function selectFrame(f, t) {
    let kind = f.defeated
      ? "defeated"
      : f.victory
        ? "victory"
        : f.stun > 0
          ? "stun"
          : f.dash > 0
            ? "dash"
            : f.block
              ? "guard"
              : f.action?.move || (Math.abs(f.walk) > 0.12 ? "walk" : "idle");
    const seq = poses[kind];
    let q = 0;
    if (kind === "walk") q = ((f.stride || 0) / (Math.PI * 2)) % 1;
    else if (kind === "idle") q = (t * 1.48 + (f.id || 0) * 0.17) % 1;
    else if (kind === "victory" || kind === "defeated") q = (f.resultAge ?? 1) > 0.14 ? 1 : 0;
    else if (kind === "guard") q = f.guardTime > 0 ? 0 : 1;
    else if (kind === "dash") q = 1 - f.dash / 0.16;
    else if (kind === "stun") q = f.stun > 0.085 ? 0 : 1;
    else {
      // Melee extends on impact. Specials release one cel earlier for the flying memo.
      const { t: elapsed, m } = f.action,
        hit = Math.floor(seq.length / 2);
      q =
        (elapsed < m.wind
          ? (elapsed / m.wind) * hit
          : hit + ((elapsed - m.wind) / m.recover) * (seq.length - hit)) / seq.length;
    }
    const k = Math.max(0, Math.min(seq.length - 1, Math.floor(seq.length * q)));
    return { kind, k, index: seq[k] };
  }
  function draw(c, id, index, x, y, scale, face) {
    const u = scale * unit * E.roster[id].height;
    c.save();
    c.translate(x, y);
    c.scale(face * u, u);
    c.imageSmoothingEnabled = false;
    c.drawImage(
      sheets[id],
      (index % 4) * width,
      Math.floor(index / 4) * height,
      width,
      height,
      offset[index] - width / 2,
      -foot,
      width,
      height,
    );
    c.restore();
  }
  function person(c, r, x, y, scale, face, f, t) {
    draw(c, E.roster.indexOf(r), selectFrame(f, t).index, x, y, scale, face);
  }
  // Audit the actual alpha channel of each packed cel, only in the test harness.
  function inspect(id, index) {
    const key = id * 16 + index;
    if (boundsCache.has(key)) return boundsCache.get(key);
    const cv = canvas(width, height),
      c = cv.getContext("2d");
    c.drawImage(sheets[id], -(index % 4) * width, -Math.floor(index / 4) * height);
    const data = c.getImageData(0, 0, width, height).data;
    let l = width,
      r = 0,
      top = height,
      bottom = 0,
      pixels = 0,
      hash = 0;
    for (let y = 0; y < height; y++)
      for (let x = 0; x < width; x++) {
        const at = (y * width + x) * 4;
        if (data[at + 3] < 100) continue;
        hash = (Math.imul(31, hash) + at + data[at]) | 0;
        l = Math.min(x, l);
        r = Math.max(x, r);
        top = Math.min(y, top);
        bottom = Math.max(y, bottom);
        pixels++;
      }
    const fighter = E.roster[id],
      u = unit * fighter.height;
    if (pixels < 3000 || l < 1 || r >= width - 1 || top < 1 || Math.abs(bottom - foot) > 3)
      throw Error(fighter.name + " cel " + index + " bounds " + [l, r, top, bottom, pixels]);
    const result = {
      top: (top - foot) * u,
      bottom: (bottom - foot) * u,
      left: (l - width / 2 + offset[index]) * u,
      right: (r - width / 2 + offset[index]) * u,
      hash,
    };
    boundsCache.set(key, result);
    return result;
  }
  function bounds(r, f, t) {
    return inspect(E.roster.indexOf(r), selectFrame(f, t).index);
  }
  function verify() {
    return E.roster.flatMap((r, id) => {
      const hashes = new Set(Array.from({ length: 16 }, (_, k) => inspect(id, k).hash));
      if (hashes.size !== 16) throw Error(r.name + " duplicate sprite");
      return Object.entries(poses).map(([kind, frames]) => ({
        name: r.name,
        kind,
        frames: frames.length,
        unique: new Set(frames.map((i) => inspect(id, i).hash)).size,
      }));
    });
  }
  return {
    ready,
    testi,
    portrait,
    portraits,
    person,
    poses,
    selectFrame,
    bounds,
    verify,
    source: "arcade-cels",
  };
})();
