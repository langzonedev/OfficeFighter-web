const OfficeStage = (() => {
  const names = [
    "Open Plan",
    "Break Room",
    "Race Lounge",
    "ICT Lab",
    "Systems Meeting Room",
    "Engineering Studio",
    "Executive Suite",
  ];
  const cfg = [
    ["#643b93", "#ff9459", "#334b66", "#8490a0", "#bec8c6", "#698c9c"],
    ["#a84e56", "#ffd482", "#62535c", "#92877d", "#d2bd9f", "#558779"],
    ["#423087", "#ff6279", "#3a3854", "#77788c", "#a9a7b9", "#ac5b59"],
    ["#2a4165", "#7ba8c4", "#253852", "#657889", "#a4bbc5", "#4a9fba"],
    ["#726b84", "#e3bc9a", "#514e68", "#8b858e", "#d4c8b4", "#8b9ea7"],
    ["#456a88", "#c5d5df", "#344f6c", "#7d909e", "#bacaca", "#6a98b7"],
    ["#141249", "#a14bb5", "#282c46", "#746577", "#b19a8e", "#bd9764"],
  ];
  const cache = [];
  function rect(c, x, y, w, h, col) {
    c.fillStyle = col;
    c.fillRect(x, y, w, h);
  }
  function shape(c, d, fill, stroke = null, width = 1.2) {
    let p = new Path2D(d);
    if (fill) {
      c.fillStyle = fill;
      c.fill(p);
    }
    if (stroke) {
      c.strokeStyle = stroke;
      c.lineWidth = width;
      c.stroke(p);
    }
  }
  function line(c, pts, col, w = 1) {
    c.beginPath();
    pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
    c.strokeStyle = col;
    c.lineWidth = w;
    c.stroke();
  }
  function oval(c, x, y, rx, ry, col) {
    c.beginPath();
    c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    c.fillStyle = col;
    c.fill();
  }
  function gr(c, x, y, X, Y, a, b) {
    let v = c.createLinearGradient(x, y, X, Y);
    v.addColorStop(0, a);
    v.addColorStop(1, b);
    return v;
  }
  function rand(seed) {
    return () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  }
  function sign(c, x, y, w, h, title, sub) {
    rect(c, x + 3, y + 4, w, h, "#18223c66");
    rect(c, x, y, w, h, "#28384c");
    line(
      c,
      [
        [x, y + h],
        [x, y],
        [x + w, y],
      ],
      "#b1bfcd",
      1.5,
    );
    c.textAlign = "center";
    c.font = "800 13px system-ui";
    c.fillStyle = "#f3d4a1";
    c.fillText(title, x + w / 2, y + 17, w - 8);
    c.font = "8px system-ui";
    c.fillStyle = "#c5d6dc";
    c.fillText(sub, x + w / 2, y + 30, w - 8);
  }
  function monitor(c, x, y, w = 63, h = 43, mode = 0) {
    shape(
      c,
      "M " + x + " " + y + " H " + (x + w) + " V " + (y + h) + " H " + x + " Z",
      "#1e314a",
      "#111f37",
      2,
    );
    rect(c, x + 4, y + 4, w - 8, h - 8, "#6a99a9");
    rect(c, x + 5, y + 5, w - 10, h - 10, gr(c, x, y, x + w, y + h, "#345f82", "#243b5a"));
    for (let k = 0; k < 5; k++)
      rect(
        c,
        x + 9,
        y + 10 + k * 5,
        12 + ((k * 13) % Math.max(13, w - 25)),
        2,
        k % 2 ? "#a7c5bf" : "#6cabc0",
      );
    if (mode === 2) {
      c.strokeStyle = "#a3d2d9";
      c.strokeRect(x + w * 0.56, y + 10, w * 0.28, h * 0.5);
    }
    rect(c, x + w * 0.45, y + h, 6, 8, "#26344a");
    rect(c, x + w * 0.29, y + h + 8, w * 0.4, 3, "#26344a");
  }
  function plant(c, x, y, size = 1) {
    c.save();
    c.translate(x, y);
    c.scale(size, size);
    shape(c, "M -18 0 L -12 43 H 13 L 18 0 Z", "#715c61", "#3d3a54", 1.8);
    rect(c, -18, 0, 36, 6, "#ae8c78");
    for (let j = 0; j < 8; j++) {
      let dx = (j - 3.5) * 7,
        top = -33 - (j % 3) * 8;
      line(
        c,
        [
          [0, 0],
          [dx * 0.55, -19],
          [dx, top],
        ],
        "#3a5f58",
        2.2,
      );
      shape(
        c,
        "M " +
          dx * 0.5 +
          " -17 Q " +
          (dx - 13) +
          " " +
          (top - 5) +
          " " +
          dx +
          " " +
          top +
          " Q " +
          (dx + 12) +
          " " +
          (top + 7) +
          " " +
          dx * 0.5 +
          " -17 Z",
        j % 2 ? "#709c86" : "#46796c",
        "#395c60",
        0.8,
      );
    }
    c.restore();
  }
  function chair(c, x, y) {
    oval(c, x, y + 32, 24, 5, "#26314c55");
    rect(c, x - 4, y + 2, 8, 26, "#344458");
    for (let j of [-1, 1])
      line(
        c,
        [
          [x, y + 24],
          [x + j * 22, y + 30],
        ],
        "#343d53",
        4,
      );
    shape(
      c,
      "M " +
        (x - 22) +
        " " +
        (y - 39) +
        " Q " +
        x +
        " " +
        (y - 46) +
        " " +
        (x + 23) +
        " " +
        (y - 40) +
        " L " +
        (x + 18) +
        " " +
        (y - 6) +
        " H " +
        (x - 17) +
        " Z",
      "#435b73",
      "#26354e",
      1.5,
    );
    shape(
      c,
      "M " +
        (x - 20) +
        " " +
        (y - 5) +
        " L " +
        (x + 22) +
        " " +
        (y - 5) +
        " L " +
        (x + 25) +
        " " +
        (y + 3) +
        " H " +
        (x - 23) +
        " Z",
      "#5b7184",
      "#283c52",
      1.5,
    );
  }
  function desk(c, x, y, w, mode = 0) {
    rect(c, x + 4, y + 6, w - 8, 49, "#354258");
    rect(c, x + 10, y + 9, w - 20, 43, "#6c7888");
    for (let j of [x + 8, x + w - 11]) rect(c, j, y + 5, 6, 62, "#293a52");
    shape(
      c,
      "M " +
        (x - 9) +
        " " +
        y +
        " H " +
        (x + w + 8) +
        " L " +
        (x + w + 19) +
        " " +
        (y + 10) +
        " H " +
        (x - 19) +
        " Z",
      "#d0b8a4",
      "#63566b",
      1.3,
    );
    rect(c, x - 18, y + 10, w + 36, 5, "#786b79");
    monitor(c, x + 15, y - 55, 64, 43, mode);
    rect(c, x + 25, y - 1, 46, 3, "#566176");
    rect(c, x + w - 28, y - 14, 12, 15, "#ddc7a5");
    oval(c, x + w - 22, y - 14, 6, 2, "#6c4d4a");
    rect(c, x + w - 55, y - 4, 20, 4, "#e4dfcd");
  }
  function meeting(c, x, y, w) {
    for (let j = 0; j < 4; j++) chair(c, x + w * (0.15 + j * 0.22), y - 9);
    shape(
      c,
      "M " +
        (x - 14) +
        " " +
        y +
        " H " +
        (x + w + 14) +
        " L " +
        (x + w + 36) +
        " " +
        (y + 16) +
        " H " +
        (x - 36) +
        " Z",
      "#c3a185",
      "#74616a",
      1.6,
    );
    rect(c, x - 35, y + 16, w + 70, 7, "#775866");
    for (let xx of [x + 16, x + w - 20]) rect(c, xx, y + 22, 10, 62, "#414657");
    for (let j = 0; j < 3; j++) {
      rect(c, x + 20 + j * w * 0.29, y + 5, 27, 5, "#e9e1cb");
      rect(c, x + 55 + j * w * 0.27, y - 4, 8, 10, "#ddd3bc");
    }
  }
  function board(c, x, y, w, h, label, mode) {
    rect(c, x + 3, y + 5, w, h, "#27344d77");
    rect(c, x, y, w, h, "#46576b");
    rect(c, x + 5, y + 5, w - 10, h - 10, "#d2d7cc");
    c.font = "800 12px system-ui";
    c.textAlign = "left";
    c.fillStyle = "#475d78";
    c.fillText(label, x + 14, y + 22);
    if (mode === 1) {
      shape(
        c,
        "M " +
          (x + 30) +
          " " +
          (y + 48) +
          " C " +
          (x + w * 0.2) +
          " " +
          (y + h * 0.91) +
          " " +
          (x + w * 0.6) +
          " " +
          (y + h * 0.28) +
          " " +
          (x + w * 0.77) +
          " " +
          (y + h * 0.55) +
          " S " +
          (x + w * 0.43) +
          " " +
          (y + h * 0.92) +
          " " +
          (x + 30) +
          " " +
          (y + 48) +
          " Z",
        null,
        "#536d8b",
        3,
      );
    } else {
      for (let j = 0; j < 3; j++) {
        c.strokeStyle = "#7794a3";
        c.lineWidth = 1.5;
        c.strokeRect(x + 18 + (j * (w - 22)) / 3, y + 37, (w - 45) / 3, 22);
        rect(c, x + 23 + (j * (w - 22)) / 3, y + 45, (w - 63) / 3, 2, "#8b959c");
        if (j < 2)
          line(
            c,
            [
              [x + 18 + (j * (w - 22)) / 3 + (w - 45) / 3, y + 47],
              [x + 18 + ((j + 1) * (w - 22)) / 3, y + 47],
            ],
            "#6f8394",
            1.5,
          );
      }
      for (let j = 0; j < 3; j++) rect(c, x + 19, y + 69 + j * 7, w * 0.38 + j * 11, 2, "#9b7d79");
    }
  }
  function paint(id) {
    if (cache[id]) return cache[id];
    let cv = document.createElement("canvas");
    cv.width = 1440;
    cv.height = 810;
    let c = cv.getContext("2d");
    c.scale(1.5, 1.5);
    let [sky, sunset, wall, floor, trim, accent] = cfg[id],
      r = rand(32 + id);
    // Cinematic perspective plate with intentional warm/cool color separation.
    rect(c, 0, 0, 960, 540, wall);
    rect(c, 0, 70, 960, 270, gr(c, 0, 70, 0, 340, sky, sunset));
    const sun = [700, 278, 535, 380, 192, 682, 348][id];
    const glow = c.createRadialGradient(sun, 178, 24, sun, 178, 195);
    glow.addColorStop(0, "#fff68f98");
    glow.addColorStop(1, "#ffad6400");
    rect(c, 0, 70, 960, 219, glow);
    oval(c, sun, 177, 47, 47, id === 6 ? "#fff2dd" : "#ffefa4");
    for (let i = 0; i < 18; i++) {
      const x = r() * 850,
        y = r() * 95 + 108,
        w = 28 + r() * 173;
      shape(c, `M${x} ${y}l${w} -5 -21 4 31 1 -60 3Z`, "#ffd5b746");
    }
    // distant buildings with individually shaded facades; glass stays behind action.
    for (let layer = 0; layer < 2; layer++)
      for (let j = 0; j < 29; j++) {
        let x = j * 35 - 14 + layer * 12,
          h = 32 + r() * 115 + layer * 12,
          y = 307 - h;
        rect(c, x, y, 31, h, layer ? "#2e3461" : "#706688");
        rect(c, x + 25, y, 6, h, layer ? "#171d43" : "#584979");
        if (layer)
          for (let q = 0; q < 3; q++)
            for (let n = 0; n < h / 12; n++)
              if (r() > 0.5) rect(c, x + 4 + q * 8, y + 5 + n * 12, 3, 4, r() > 0.3 ? "#d9be91" : "#9ab4c6");
      }
    for (let j = 0; j < 8; j++) {
      const bx = 102 + j * 107,
        by = 170 + r() * 72;
      rect(c, bx, by, 8, 304 - by, "#242443");
      rect(c, bx + 3, by - 22, 2, 23, "#242443");
      rect(c, bx + 3, by - 23, 2, 4, "#ff765b");
    }
    rect(c, 0, 303, 960, 37, wall);
    for (let x = 18; x < 960; x += 151) {
      rect(c, x, 70, 6, 237, "#283c57");
      rect(c, x + 6, 70, 2, 237, "#90a6b9");
      line(
        c,
        [
          [x + 12, 83],
          [x + 135, 207],
        ],
        "#d7e3ec26",
        3,
      );
      line(
        c,
        [
          [x + 12, 102],
          [x + 105, 196],
        ],
        "#d7e3ec20",
        1,
      );
    }
    rect(c, 0, 67, 960, 9, "#273b55");
    rect(c, 0, 301, 960, 8, "#26354d");
    rect(c, 0, 309, 960, 6, trim);
    // Ceiling and lights: inked edges, no 3D shaded primitive look.
    shape(c, "M 0 0 H 960 L 876 91 H 84 Z", "#3b4865");
    for (let x = -160; x < 1180; x += 142)
      line(
        c,
        [
          [x, 0],
          [480 + (x - 480) * 0.82, 91],
        ],
        "#24354f",
        1.6,
      );
    for (let y of [24, 51, 79])
      line(
        c,
        [
          [0, y],
          [960, y],
        ],
        "#78859866",
        1,
      );
    for (let x of [105, 405, 705]) {
      shape(
        c,
        "M " + x + " 18 H " + (x + 144) + " L " + (x + 131) + " 37 H " + (x + 12) + " Z",
        "#d8d6c3",
        "#1f2d48",
        2,
      );
      shape(
        c,
        "M " + (x + 13) + " 23 H " + (x + 132) + " L " + (x + 122) + " 33 H " + (x + 23) + " Z",
        "#fff0cc",
      );
    }
    shape(c, "M 0 73 L 83 91 L 83 316 L 0 369 Z", wall, "#27384f", 2);
    shape(c, "M 960 73 L 877 91 L 877 316 L 960 369 Z", wall, "#27384f", 2);
    // Open floor with horizontal perspective seams and long, subdued window shadows.
    rect(c, 0, 339, 960, 201, gr(c, 0, 339, 0, 540, floor, "#353455"));
    for (let x = -490; x < 1500; x += 104)
      line(
        c,
        [
          [480 + (x - 480) * 0.32, 339],
          [x, 540],
        ],
        "#29395355",
        1,
      );
    for (let y of [353, 374, 405, 450, 513])
      line(
        c,
        [
          [0, y],
          [960, y],
        ],
        "#24334f44",
        1.2,
      );
    for (let j = 0; j < 5; j++) {
      let x = 70 + j * 185;
      shape(
        c,
        "M " + x + " 339 H " + (x + 50) + " L " + (x + 185) + " 540 H " + (x + 40) + " Z",
        "#edf0d410",
      );
    }
    if (id === 0) {
      desk(c, 90, 295, 130);
      desk(c, 263, 299, 122);
      desk(c, 582, 299, 122);
      desk(c, 747, 295, 124);
      chair(c, 210, 332);
      chair(c, 670, 332);
      sign(c, 392, 121, 176, 40, "ENGINEERING", "OPEN PLAN · 02");
      plant(c, 61, 306, 0.9);
      plant(c, 907, 306, 0.9);
    }
    if (id === 1) {
      rect(c, 89, 251, 300, 75, "#8c867f");
      for (let j = 0; j < 5; j++) {
        rect(c, 94 + j * 59, 256, 53, 63, "#c6b7a4");
        rect(c, 115 + j * 59, 267, 18, 3, "#615964");
      }
      rect(c, 82, 244, 320, 8, "#ae8e77");
      rect(c, 110, 195, 72, 50, "#525864");
      rect(c, 119, 202, 53, 34, "#29394f");
      for (let j = 0; j < 4; j++) {
        rect(c, 225 + j * 25, 221, 15, 23, "#e0d6bd");
        oval(c, 232 + j * 25, 221, 7, 3, "#78604f");
      }
      rect(c, 754, 181, 86, 145, "#b4bcc0");
      rect(c, 759, 185, 74, 61, "#d6d3c9");
      rect(c, 759, 249, 74, 71, "#a5abb3");
      line(
        c,
        [
          [817, 205],
          [817, 232],
        ],
        "#536273",
        4,
      );
      line(
        c,
        [
          [817, 261],
          [817, 282],
        ],
        "#536273",
        4,
      );
      meeting(c, 474, 294, 186);
      sign(c, 395, 120, 170, 40, "BREAK ROOM", "PLEASE WASH YOUR MUG");
    }
    if (id === 2) {
      board(c, 330, 155, 300, 110, "RACE STRATEGY", 1);
      for (let x of [104, 691]) {
        shape(c, "M " + x + " 258 H " + (x + 155) + " V 319 H " + x + " Z", "#955d64", "#4a3b57", 2);
        shape(
          c,
          "M " + (x + 4) + " 287 H " + (x + 151) + " L " + (x + 162) + " 307 H " + (x - 5) + " Z",
          "#b57777",
          "#6c4b60",
          1.5,
        );
        rect(c, x + 3, 319, 8, 9, "#34334a");
        rect(c, x + 140, 319, 8, 9, "#34334a");
      }
      meeting(c, 386, 304, 182);
      sign(c, 110, 134, 170, 40, "RACE WEEKEND", "NO WORK DISCUSSION");
    }
    if (id === 3) {
      for (let j = 0; j < 8; j++) {
        let x = 102 + j * 96;
        rect(c, x, 153, 72, 178, "#26394e");
        rect(c, x + 4, 157, 64, 168, "#3d5264");
        for (let k = 0; k < 13; k++) {
          rect(c, x + 8, 161 + k * 12, 56, 9, "#243448");
          for (let p = 0; p < 5; p++) rect(c, x + 12 + p * 7, 164 + k * 12, 4, 3, "#52677b");
          rect(c, x + 57, 164 + k * 12, 3, 3, (k + j) % 5 ? "#83c6a6" : "#f0ca75");
        }
        rect(c, x + 3, 154, 3, 176, "#9aacb5");
      }
      desk(c, 96, 306, 155, 2);
      desk(c, 712, 306, 147, 2);
      sign(c, 386, 101, 188, 40, "ICT LAB / 04", "AUTHORISED PERSONNEL");
    }
    if (id === 4) {
      board(c, 337, 146, 285, 124, "AGENDA", 0);
      meeting(c, 236, 288, 488);
      sign(c, 118, 130, 159, 40, "SYSTEMS", "MEETING ROOM 02");
      plant(c, 105, 306, 1.0);
      plant(c, 855, 306, 1.0);
    }
    if (id === 5) {
      board(c, 316, 137, 328, 133, "SYSTEM ARCHITECTURE", 0);
      desk(c, 95, 296, 185, 2);
      desk(c, 680, 296, 185, 2);
      meeting(c, 405, 302, 153);
      sign(c, 675, 109, 174, 40, "DESIGN STUDIO", "ENGINEERING REVIEW");
    }
    if (id === 6) {
      for (let x of [101, 702]) {
        rect(c, x, 164, 158, 165, "#6e515e");
        rect(c, x + 5, 169, 148, 154, "#453c53");
        for (let j = 0; j < 4; j++) {
          rect(c, x + 4, 200 + j * 39, 150, 4, "#9b796b");
          for (let k = 0; k < 8; k++)
            rect(
              c,
              x + 9 + k * 17,
              176 + j * 39 + (k % 2) * 4,
              13,
              24 - (k % 2) * 4,
              ["#c4ac87", "#879bb2", "#8c6574", "#717e91"][k % 4],
            );
        }
      }
      desk(c, 364, 292, 232, 2);
      chair(c, 488, 286);
      sign(c, 377, 114, 205, 42, "DISCIPLINE MANAGER", "FINAL SIGN-OFF");
      plant(c, 302, 308, 1.1);
      plant(c, 658, 308, 1.1);
    }
    const lighting = c.createLinearGradient(0, 96, 0, 540);
    lighting.addColorStop(0, "#2110440a");
    lighting.addColorStop(0.47, "#1116365e");
    lighting.addColorStop(1, "#130f373d");
    rect(c, 0, 96, 960, 444, lighting);
    for (let j = 0; j < 6; j++) {
      const x = 35 + j * 151,
        dx = (x - sun) * 0.45;
      shape(
        c,
        `M ${x} 343 h92 L${x + 92 + dx} 540 h-92 Z`,
        gr(c, x, 343, x, 540, sunset + "44", sunset + "04"),
      );
    }
    for (let i = 0; i < 6; i++) {
      const x = 25 + i * 157;
      shape(c, `M${x} 100 h28 l-78 202 h-28 Z`, "#ffd9ae0e");
    }
    // Foreground texture, subtle stipple and framing, no props obstruct playable lane.
    for (let k = 0; k < 2300; k++) {
      let x = r() * 960,
        y = 340 + r() * 200;
      rect(c, x, y, 1 + r() * 2, 1, r() > 0.5 ? "#f1e1cb10" : "#26324c13");
    }
    let v = c.createRadialGradient(480, 255, 170, 480, 255, 560);
    v.addColorStop(0, "#19213c00");
    v.addColorStop(1, "#12162b66");
    rect(c, 0, 0, 960, 540, v);
    cache[id] = cv;
    return cv;
  }
  function idFor(s, chapter) {
    return chapter !== null
      ? chapter
      : ({
          PROCRASTINATION: 1,
          "F1 TEAM LOYALTY": 2,
          "RESTART OR REINSTALL": 3,
          "MEETING ETIQUETTE": 4,
          "ENGINEERING STANDARDS": 5,
          "MEETING PRIORITIES": 6,
        }[s.topic] ?? 0);
  }
  function draw(c, s, chapter, h = 540) {
    let id = idFor(s, chapter),
      plate = paint(id);
    if (h <= 540) {
      c.drawImage(plate, 0, 0, 960, 540);
      return id;
    }
    let base = Math.min(h, 625);
    c.drawImage(plate, 0, 0, 960, base);
    if (h > base) {
      rect(c, 0, base, 960, h - base, gr(c, 0, base, 0, h, "#4a526b", "#313c58"));
      for (let x = -500; x < 1500; x += 125)
        line(
          c,
          [
            [480 + (x - 480) * 0.65, base],
            [x, h],
          ],
          "#29395355",
          1,
        );
      for (let y = base + 30; y < h; y += 55)
        line(
          c,
          [
            [0, y],
            [960, y],
          ],
          "#26375255",
          1,
        );
    }
    return id;
  }
  return { names, idFor, draw, paint, source: "original-2d-stage" };
})();
