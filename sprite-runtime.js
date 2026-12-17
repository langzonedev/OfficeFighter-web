/* Original, entirely drawn 2D fighter artwork. One character rig supplies every
   full-body animation, close-up portrait and signature cut-in. No image cutouts. */
const SpriteArt = (() => {
  const palettes = [
    ["#f5dfba", "#e4dece", "#a7a9bf", "#596177", "#30374e", "#4f5770", "#231c2e", "vest"],
    ["#f1ba93", "#856099", "#593b73", "#332344", "#36384d", "#5e526d", "#251c32", "hoodie"],
    ["#f2b58e", "#f16a4f", "#973649", "#432940", "#33445e", "#5d7790", "#252e45", "plaid"],
    ["#e7ba94", "#67c3b2", "#397d83", "#1b4257", "#263651", "#536687", "#1c2338", "suit"],
    ["#f4ba93", "#fff1cc", "#9cb9ca", "#395278", "#34455f", "#6d8399", "#202b40", "rolled"],
    ["#ebc0a0", "#4c5c7b", "#30405f", "#202d49", "#354057", "#53627d", "#20283a", "blazer"],
    ["#ffd3aa", "#a5c6e7", "#688ab8", "#395b85", "#3b475c", "#637b9a", "#273044", "intern"],
    ["#eac19c", "#b55758", "#693452", "#35223e", "#34364d", "#615b76", "#201e32", "knit"],
  ];

  const ink = "#130f28";
  const palettesSkin = [
    ["#f4c395", "#d3916d", "#a65e50", "#ffe4af"],
    ["#edbd95", "#cc8966", "#9c584a", "#ffdea9"],
    ["#f2bf98", "#ce8b66", "#aa6350", "#ffe1b2"],
    ["#eab994", "#c88767", "#965447", "#ffdbad"],
    ["#f7c9a5", "#d58e6b", "#aa614f", "#ffe4bc"],
    ["#efbb97", "#c88767", "#925347", "#ffdfad"],
    ["#f6ca9e", "#dc9874", "#ae6a52", "#ffe7ba"],
    ["#e9b78b", "#c1825d", "#925445", "#ffdaa0"],
  ];
  function canvas(w, h) {
    let a = document.createElement("canvas");
    a.width = w;
    a.height = h;
    return a;
  }
  function path(c, d, fill, stroke = ink, w = 1.8) {
    let p = new Path2D(d);
    if (fill) {
      c.fillStyle = fill;
      c.fill(p);
    }
    if (stroke) {
      c.strokeStyle = stroke;
      c.lineWidth = w;
      c.lineJoin = "round";
      c.lineCap = "round";
      c.stroke(p);
    }
  }
  function poly(c, pts, fill, stroke = ink, w = 1.8) {
    c.beginPath();
    pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
    c.closePath();
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    if (stroke) {
      c.strokeStyle = stroke;
      c.lineWidth = w;
      c.lineJoin = "round";
      c.stroke();
    }
  }
  function line(c, pts, col, w = 1.2) {
    c.beginPath();
    pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
    c.lineJoin = "round";
    c.lineCap = "round";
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
  function grad(c, x, y, X, Y, a, b) {
    let v = c.createLinearGradient(x, y, X, Y);
    v.addColorStop(0, a);
    v.addColorStop(1, b);
    return v;
  }
  function curve(c, d, col, w = 1) {
    path(c, d, null, col, w);
  }
  function limb(c, a, b, w1, w2, base, shade, highlight, trim = false) {
    let dx = b[0] - a[0],
      dy = b[1] - a[1],
      len = Math.max(0.01, Math.hypot(dx, dy));
    c.save();
    c.translate(a[0], a[1]);
    c.rotate(Math.atan2(dy, dx));
    let bulge = (w1 + w2) * 0.12;
    let outline =
      "M 0 " +
      -w1 * 0.83 +
      " Q " +
      len * 0.18 +
      " " +
      (-w1 - bulge) +
      " " +
      len * 0.42 +
      " " +
      -w1 * 0.91 +
      " Q " +
      len * 0.78 +
      " " +
      -w2 * 0.96 +
      " " +
      len +
      " " +
      -w2 +
      " Q " +
      (len + w2 * 0.28) +
      " 0 " +
      len +
      " " +
      w2 +
      " Q " +
      len * 0.59 +
      " " +
      w2 * 1.08 +
      " " +
      len * 0.3 +
      " " +
      w1 * 0.9 +
      " Q " +
      -w1 * 0.22 +
      " " +
      w1 +
      " " +
      -w1 * 0.15 +
      " 0 Q " +
      -w1 * 0.16 +
      " " +
      -w1 * 0.63 +
      " 0 " +
      -w1 * 0.83 +
      " Z";
    path(c, outline, base, ink, 1.9);
    path(
      c,
      "M 0 " +
        w1 * 0.25 +
        " Q " +
        len * 0.32 +
        " " +
        w1 * 0.45 +
        " " +
        len * 0.66 +
        " " +
        w2 * 0.12 +
        " L " +
        len +
        " " +
        w2 * 0.08 +
        " L " +
        len +
        " " +
        w2 +
        " Q " +
        len * 0.55 +
        " " +
        w2 * 1.08 +
        " " +
        len * 0.3 +
        " " +
        w1 * 0.9 +
        " Q " +
        -w1 * 0.15 +
        " " +
        w1 +
        " " +
        -w1 * 0.15 +
        " 0 Z",
      shade,
      null,
    );
    curve(
      c,
      "M " +
        len * 0.13 +
        " " +
        -w1 * 0.75 +
        " Q " +
        len * 0.39 +
        " " +
        -w1 * 0.77 +
        " " +
        len * 0.66 +
        " " +
        -w2 * 0.6,
      highlight,
      1.4,
    );
    if (len > 25) {
      curve(
        c,
        "M " +
          len * 0.68 +
          " " +
          -w2 * 0.53 +
          " L " +
          len * 0.82 +
          " " +
          -w2 * 0.12 +
          " L " +
          len * 0.72 +
          " " +
          w2 * 0.17,
        shade,
        1.1,
      );
      curve(c, "M " + len * 0.82 + " " + w2 * 0.65 + " L " + len * 0.91 + " " + w2 * 0.35, ink + "80", 0.85);
    }
    if (trim) {
      curve(
        c,
        "M " + len * 0.88 + " " + -w2 * 0.94 + " Q " + len * 0.95 + " 0 " + len * 0.88 + " " + w2 * 0.94,
        highlight,
        2.1,
      );
    }
    c.restore();
  }
  function hand(c, x, y, angle, skin, dark, open) {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    path(
      c,
      open
        ? "M -9 -8 Q -3 -12 3 -10 L 7 -19 Q 10 -24 13 -20 L 12 -9 L 20 -14 Q 25 -15 25 -11 L 17 -4 L 24 -7 Q 29 -6 25 -2 L 18 3 L 21 3 Q 24 5 19 8 L 10 13 Q 0 15 -9 8 Z"
        : "M -9 -8 Q -1 -13 6 -12 Q 15 -12 17 -5 L 15 5 Q 11 11 4 12 L -9 7 Z",
      skin,
      ink,
      1.7,
    );
    path(
      c,
      open ? "M -7 1 Q 4 6 10 1 L 18 3 L 10 12 Q 0 14 -8 8 Z" : "M -8 1 Q 4 4 15 -1 L 13 7 Q 7 12 -8 7 Z",
      dark,
      null,
    );
    curve(
      c,
      open
        ? "M 2 -5 Q 8 -2 8 5 M 13 -9 L 10 -4 M 18 -4 L 14 0"
        : "M 2 -9 Q 8 -8 12 -5 M 3 -4 L 13 -1 M 4 2 L 12 4",
      dark,
      1.05,
    );
    curve(c, "M -5 -7 Q 0 -10 5 -8", "#ffe4b0", 1.1);
    c.restore();
  }
  function shoe(c, x, y, col) {
    path(
      c,
      "M " +
        (x - 14) +
        " " +
        (y - 12) +
        " Q " +
        (x - 6) +
        " " +
        (y - 15) +
        " " +
        (x + 8) +
        " " +
        (y - 10) +
        " L " +
        (x + 21) +
        " " +
        (y - 6) +
        " Q " +
        (x + 30) +
        " " +
        (y - 4) +
        " " +
        (x + 29) +
        " " +
        y +
        " L " +
        (x - 16) +
        " " +
        (y + 1) +
        " Z",
      col,
      ink,
      1.9,
    );
    curve(
      c,
      "M " + (x - 13) + " " + (y - 2) + " Q " + (x + 10) + " " + (y - 1) + " " + (x + 25) + " " + (y - 2),
      "#98909b",
      1.3,
    );
    curve(
      c,
      "M " +
        (x + 1) +
        " " +
        (y - 8) +
        " L " +
        (x + 10) +
        " " +
        (y - 6) +
        " M " +
        (x + 4) +
        " " +
        (y - 10) +
        " L " +
        (x + 13) +
        " " +
        (y - 7),
      "#c0b1aa",
      1,
    );
  }
  function drawHead(c, r, i, unused, action = 0, guard = false, stun = false, victory = false) {
    const [skin, mid, dark, light] = palettesSkin[i],
      hair = r.hair,
      beard = r.beard;
    // Distinct head geometry, not one template with different hair colours.
    const spec = [
      {
        wide: 1.15,
        chin: 1,
        eye: -1,
        brow: 3,
        nose: 2,
        shape:
          "M -25 -35 Q -31 -47 -27 -64 Q -20 -81 -1 -83 Q 22 -82 28 -64 L 27 -48 Q 34 -38 33 -33 L 27 -30 Q 30 -22 25 -15 Q 24 -4 11 2 Q -9 7 -23 -7 Q -29 -16 -29 -27 Q -37 -29 -35 -38 Q -32 -43 -25 -35 Z",
      },
      {
        wide: 1.12,
        chin: 0,
        eye: 1,
        brow: 1,
        nose: 0,
        shape:
          "M -25 -35 Q -33 -52 -25 -68 Q -17 -81 1 -80 Q 22 -78 27 -61 L 26 -46 Q 34 -39 31 -33 L 26 -30 Q 27 -17 23 -10 Q 13 3 -4 2 Q -26 -3 -29 -27 Q -37 -30 -34 -39 Q -29 -44 -25 -35 Z",
      },
      {
        wide: 0.97,
        chin: -1,
        eye: -1,
        brow: 1,
        nose: 2,
        shape:
          "M -22 -36 Q -30 -51 -23 -66 Q -14 -81 3 -80 Q 20 -79 26 -63 L 24 -45 Q 33 -40 32 -34 L 24 -31 L 26 -20 Q 19 -6 9 0 Q -5 1 -20 -9 Q -27 -16 -27 -28 Q -34 -29 -33 -38 Q -28 -42 -22 -36 Z",
      },
      {
        wide: 0.91,
        chin: -1,
        eye: 0,
        brow: 0,
        nose: 1,
        shape:
          "M -21 -36 Q -27 -52 -21 -67 Q -13 -81 5 -81 Q 20 -78 25 -63 L 24 -45 Q 31 -38 29 -34 L 24 -31 Q 26 -20 20 -12 L 7 1 Q -5 3 -18 -10 Q -24 -16 -24 -28 Q -32 -31 -30 -38 Q -26 -42 -21 -36 Z",
      },
      {
        wide: 1.03,
        chin: 1,
        eye: -1,
        brow: 2,
        nose: 2,
        shape:
          "M -23 -37 Q -31 -54 -23 -68 Q -11 -82 5 -81 Q 22 -80 27 -64 L 25 -46 Q 34 -39 31 -34 L 26 -31 L 26 -18 Q 19 -7 10 1 L -6 1 Q -24 -7 -27 -28 Q -35 -31 -33 -39 Q -29 -43 -23 -37 Z",
      },
      {
        wide: 0.99,
        chin: 0,
        eye: 0,
        brow: 0,
        nose: 0,
        shape:
          "M -22 -36 Q -29 -51 -23 -65 Q -15 -80 1 -81 Q 20 -80 26 -64 L 25 -46 Q 32 -38 30 -34 L 24 -31 Q 28 -23 23 -15 Q 16 -5 5 1 Q -7 1 -20 -9 Q -26 -18 -25 -28 Q -33 -30 -32 -38 Q -27 -43 -22 -36 Z",
      },
      {
        wide: 1.13,
        chin: 0,
        eye: 1,
        brow: -1,
        nose: -1,
        shape:
          "M -24 -35 Q -31 -49 -24 -64 Q -15 -79 3 -79 Q 21 -78 26 -61 L 25 -46 Q 31 -39 30 -34 L 25 -30 Q 31 -20 24 -10 Q 15 4 -2 4 Q -23 1 -28 -27 Q -36 -30 -34 -38 Q -30 -43 -24 -35 Z",
      },
      {
        wide: 1.14,
        chin: 1,
        eye: -1,
        brow: 2,
        nose: 0,
        shape:
          "M -24 -35 Q -31 -51 -25 -65 Q -15 -80 2 -80 Q 21 -80 27 -63 L 26 -46 Q 32 -38 30 -34 L 25 -31 Q 30 -21 24 -12 Q 17 -2 7 2 Q -11 5 -23 -8 Q -29 -16 -28 -28 Q -36 -30 -34 -38 Q -29 -43 -24 -35 Z",
      },
    ][i];
    c.save();
    c.scale(spec.wide, 1);
    path(c, spec.shape, skin, ink, 1.65);
    path(
      c,
      "M -23 -66 Q -26 -51 -20 -40 L -13 -31 L -15 -19 Q -10 -8 8 2 Q -10 5 -22 -7 Q -28 -15 -28 -28 Q -34 -30 -33 -38 L -25 -39 Q -29 -55 -23 -66 Z",
      mid,
      null,
    );
    path(c, "M -22 -67 Q -10 -79 8 -76 Q 18 -73 21 -66 L 10 -62 Q -1 -67 -12 -62 Z", light, null);
    path(c, "M 20 -56 L 25 -47 L 26 -39 L 31 -33 L 25 -30 L 18 -31 L 14 -34 L 19 -41 Z", mid, null);
    path(c, "M -13 -43 Q -6 -49 9 -44 L 14 -39 L 5 -37 Q -6 -38 -13 -43 Z", mid, null);
    path(c, "M -16 -28 Q -10 -35 -2 -31 L 1 -26 L -8 -22 Z", light, null);
    path(c, "M 15 -28 L 24 -26 L 22 -20 L 16 -18 Z", light, null);
    curve(c, "M -27 -36 Q -33 -37 -31 -31 L -28 -28", dark, 0.95);
    curve(c, "M -28 -35 L -29 -31", ink, 0.75);
    // Eight individually shaped, curved silhouettes. Hair is drawn in grouped locks.
    const hairPath = [
      "",
      "M -25 -35 Q -36 -41 -31 -51 Q -38 -57 -28 -65 Q -35 -73 -21 -75 Q -19 -86 -7 -81 Q 1 -92 10 -84 Q 23 -91 26 -79 Q 39 -79 33 -68 Q 39 -58 27 -51 L 23 -57 Q 21 -67 12 -63 Q 7 -72 -1 -65 Q -10 -73 -16 -64 Q -23 -59 -23 -39 Z",
      "M -22 -37 Q -34 -43 -28 -54 Q -36 -62 -25 -70 Q -26 -81 -14 -79 Q -7 -90 4 -84 Q 16 -91 23 -81 Q 35 -83 34 -70 Q 39 -60 25 -51 L 22 -57 Q 19 -66 11 -63 Q 5 -75 -4 -68 Q -15 -72 -20 -57 Z",
      "M -22 -37 Q -29 -49 -27 -62 Q -24 -77 -9 -81 Q 4 -89 17 -81 Q 29 -77 29 -62 L 24 -53 Q 20 -66 11 -67 Q -1 -69 -11 -64 Q -20 -58 -22 -37 Z",
      "M -23 -36 Q -33 -48 -27 -60 Q -34 -68 -22 -75 Q -17 -85 -8 -80 Q 2 -90 13 -84 Q 24 -88 31 -78 Q 36 -69 28 -54 L 23 -50 Q 21 -61 14 -66 Q 4 -71 -6 -65 Q -18 -69 -22 -52 Z",
      "M -22 -37 Q -27 -48 -25 -62 Q -23 -75 -11 -79 Q 4 -84 17 -77 Q 27 -72 27 -62 L 24 -54 Q 20 -65 10 -66 Q -1 -67 -12 -63 Q -18 -57 -21 -39 Z",
      "M -24 -37 Q -33 -48 -28 -61 Q -31 -72 -17 -77 Q -12 -85 0 -81 Q 10 -88 22 -80 Q 33 -76 30 -64 L 25 -53 Q 21 -63 12 -63 Q 4 -72 -5 -65 Q -15 -70 -20 -57 Z",
      "M -25 -35 Q -34 -44 -29 -54 Q -37 -65 -25 -71 Q -27 -82 -13 -80 Q -5 -91 5 -83 Q 18 -92 25 -80 Q 38 -78 32 -66 Q 36 -57 26 -51 L 23 -57 Q 17 -68 10 -64 Q 4 -74 -6 -65 Q -14 -70 -20 -56 Z",
    ][i];
    if (i === 0) {
      curve(c, "M -23 -66 Q -14 -79 4 -80", light, 2.1);
      curve(c, "M -19 -65 Q -7 -71 12 -67 M -12 -60 Q 0 -64 16 -61", mid, 1);
    } else {
      path(c, hairPath, hair, ink, 1.45);
      path(
        c,
        "M -26 -59 Q -20 -74 -9 -76 L -14 -68 L -6 -70 L -12 -61 L -20 -53 L -22 -40 Z",
        i === 5 ? "#8c7768" : "#231f2d88",
        null,
      );
      let warm = i === 2 || i === 4 ? "#f4ae66" : i === 5 ? "#a38a72" : "#b38a61";
      if (i === 5) {
        path(
          c,
          "M -24 -56 Q -23 -65 -18 -65 L -19 -53 L -21 -39 L -25 -43 Z",
          grad(c, -25, -38, -17, -64, "#c29d7c", "#51413b"),
          null,
        );
        for (let k = 0; k < 7; k++)
          curve(c, "M -25 " + (-46 - k * 2) + " L -22 " + (-47 - k * 2), "#dac0a555", 0.6);
      }
      for (let k = 0; k < 7; k++) {
        let x = -22 + k * 6.3,
          yy = -70 - Math.sin(k * 0.52) * 5;
        const dx = i === 1 ? 4 : i === 4 ? -6 : 9;
        c.save();
        c.clip(new Path2D(hairPath));
        path(
          c,
          "M" + x + " " + (yy + 6) + " q" + dx + " -7 " + (dx + 1) + " -14 l-4 6 -4 -3Z",
          warm + "8a",
          null,
        );
        curve(c, "M" + x + " " + (yy + 6) + " q" + (dx + 1) + " -6 " + (dx + 2) + " -12", "#291628aa", 0.9);
        c.restore();
      }
      if (i === 1 || i === 6)
        path(
          c,
          i === 1
            ? "M-22 -63 Q-9 -82 7 -70 L17 -73 Q11 -59 -2 -57 L3 -66 L-10 -59 L-7 -66Z"
            : "M-22 -60 Q-11 -78 16 -72 L29 -78 Q29 -65 6 -59 L10 -65 L-6 -59 L-3 -65Z",
          hair,
          ink,
          1.3,
        );
      if (i === 4)
        path(
          c,
          "M-25 -55 L-29 -73 L-23 -70 L-20 -81 L-14 -78 L-9 -85 L-4 -79 L7 -86 L14 -80 L26 -83 L32 -72 L21 -65 L5 -70 L-12 -66Z",
          hair,
          ink,
          1.3,
        );
    }
    const y = spec.eye,
      b = spec.brow + (action > 0.25 ? 1 : 0) + (stun ? -2 : 0);
    // Carved eyebrows, eyelids and a hard cheek shadow in three-quarter view.
    c.save();
    c.clip(new Path2D(spec.shape));
    path(
      c,
      "M-31 -59 L-17 -64 L-13 -52 L-19 -43 L-15 -34 L-4 -27 L-3 -19 L8 -5 L23 -6 L12 6 L-32 3 Z",
      "#8f3c4855",
      null,
    );
    path(c, "M-18 -40 L-9 -38 L0 -39 L6 -34 L-4 -34 L-14 -29 Z", mid, null);
    path(c, "M-12 -32 L-3 -34 L3 -32 L-7 -28 Z", light, null);
    c.restore();
    c.save();
    c.translate(1, y + (guard ? 1 : 0));
    c.rotate(i === 6 || victory ? -0.03 : 0.035);
    const intense = action > 0.17 || guard;
    path(
      c,
      "M-18 -51 L-5 -53 L5 -47 L4 -43 L-5 -38 L-14 -41 Z M11 -47 L26 -54 L26 -42 L18 -39 L12 -41Z",
      dark,
      null,
    );
    const iris = i === 2 || i === 4 ? "#11778a" : "#824431";
    if (stun) {
      curve(c, "M-14 -46 L0 -41 L-12 -40 M23 -46 L14 -42 L23 -41", ink, 2);
    } else {
      for (const side of [-1, 1]) {
        c.save();
        if (side === 1) {
          c.translate(14, -0.5);
          c.scale(0.65, 1);
          c.translate(14, 0);
        }
        const eye =
          side < 0
            ? "M-15 -47 Q-9 -49 2 -44 L1 -40 Q-9 -37 -15 -47Z"
            : "M-15 -44 L-1 -48 Q5 -43 -5 -40 L-13 -40Z";
        path(c, eye, "#fff7df", ink, 1);
        c.save();
        c.clip(new Path2D(eye));
        oval(c, -4, -44, 4.1, 5, ink);
        oval(c, -4, -43, 3.2, 4, iris);
        oval(c, -3.5, -44, 2.3, 3.6, ink);
        oval(c, -5.7, -45, 1.3, 1.2, "#fff");
        c.restore();
        c.restore();
      }
    }
    c.translate(0, intense ? 1 : i === 6 ? -2 : 0);
    path(
      c,
      "M-18 -51 L-13 -55 Q-4 -54 4 -48 L3 -44 L-9 -50 Z M12 -48 L24 -55 L26 -51 L13 -44 Z",
      i === 2 || i === 4 ? "#974420" : hair,
      ink,
      1,
    );
    curve(c, "M-12 -53 L-5 -51 M17 -50 L23 -53", i === 2 || i === 4 ? "#e28a38" : "#cb907360", 0.9);
    c.restore();
    path(c, "M8 -46 L14 -44 L20 -35 L23 -33 L14 -29 L6 -31 L8 -36Z", mid, null);
    path(c, "M10 -44 L14 -42 L20 -34 L11 -34Z", light, null);
    curve(c, "M13 -44 L16 -38 L22 -34 L18 -31 M7 -33 L5 -31 L11 -30", ink, 1.1);
    oval(c, 14, -30.5, 1.9, 0.9, dark);
    if (i !== 6 && i !== 1) {
      curve(c, "M -13 -40 L -7 -38 M 17 -39 L 22 -38", mid, 0.9);
      if (i === 0 || i === 2 || i === 4) {
        curve(c, "M -11 -59 Q 0 -62 12 -58 M -6 -63 Q 4 -65 13 -62", mid, 0.8);
      }
    }
    // Beards follow the actual chin and cheek line; short stubble is not a full beard.
    if (beard) {
      const short = beard === "short" || beard === "trimmed",
        full = beard === "full";
      let d = short
        ? "M -23 -29 L -18 -22 Q -15 -17 -11 -15 L -6 -20 L 2 -22 Q 10 -25 20 -21 L 24 -27 L 25 -17 Q 22 -9 13 -3 Q 0 4 -12 -3 Q -23 -10 -24 -21 Z"
        : i === 7
          ? "M -24 -35 L -18 -28 Q -12 -24 -6 -25 L 1 -27 L 8 -24 L 17 -27 L 26 -33 L 28 -19 Q 32 -11 25 -6 Q 27 2 17 5 Q 13 16 2 13 Q -7 18 -14 9 Q -27 6 -27 -7 Q -31 -15 -24 -35 Z"
          : i === 1
            ? "M -24 -34 L -18 -28 L -13 -24 L -7 -25 L 1 -27 L 9 -25 L 20 -27 L 26 -33 L 28 -21 Q 32 -11 24 -7 L 22 0 L 14 5 Q 8 9 2 7 L -7 9 Q -20 4 -23 -6 Q -29 -17 -24 -34 Z"
            : "M -24 -35 L -17 -28 L -10 -24 L -1 -26 L 5 -24 L 13 -27 L 20 -25 L 26 -33 L 28 -19 Q 25 -8 17 -2 L 9 " +
              (full ? 10 : 4) +
              " Q 0 " +
              (full ? 13 : 8) +
              " -10 " +
              (full ? 8 : 2) +
              " Q -23 -7 -26 -17 Z";
      path(c, d, hair, ink, 1.4);
      let end = short ? -3 : i === 7 ? 12 : full ? 10 : 5;
      path(
        c,
        short
          ? "M -23 -27 L -18 -20 L -14 -9 L -7 -1 Q -19 -5 -23 -16 Z"
          : "M -24 -29 L -16 -21 Q -17 -9 -10 " + (end - 2) + " Q -22 -5 -26 -17 Z",
        "#281d2c77",
        null,
      );
      // broken, directional hair hatching rather than evenly spaced comb lines
      let hi = i === 2 || i === 4 ? "#eaa165" : "#b78a61";
      c.save();
      c.clip(new Path2D(d));
      for (let k = 0; k < (short ? 19 : 40); k++) {
        let xx = -24 + ((k * 13) % 49),
          yy = -22 + ((k * 7) % Math.max(7, end + 22));
        let l = short ? 2.5 : 4 + (k % 4);
        curve(
          c,
          "M " +
            xx +
            " " +
            yy +
            " Q " +
            (xx - 1.1) +
            " " +
            (yy + l * 0.6) +
            " " +
            (xx - 0.3) +
            " " +
            (yy + l),
          k % 3 === 0 ? hi + "99" : "#291d2e88",
          short ? 0.62 : 0.86,
        );
      }
      c.restore();
      path(c, "M -4 -23 Q 1 -27 7 -25 Q 14 -29 21 -24 L 17 -20 L 9 -21 L 2 -20 Z", hair, null);
    }
    let mouthY = beard ? -19 : -18;
    if (beard) path(c, "M-6 -19 Q-4 -29 9 -26 Q16 -29 23 -21 L20 -18 L9 -22Z", "#261626a6", null);
    if (stun) {
      path(c, "M-1 -21 Q9 -23 19 -19 L18 -15 L1 -17Z", "#fff4d3", ink, 1.4);
    } else if (action > 0.17 || victory) {
      path(
        c,
        "M -3 " +
          (mouthY - 2) +
          " Q 9 " +
          (mouthY - 5) +
          " 21 " +
          (mouthY - 1) +
          " L 18 " +
          (mouthY + 5 + action * 4) +
          " Q 9 " +
          (mouthY + 10 + action * 2) +
          " 1 " +
          (mouthY + 3) +
          " Z",
        "#50232d",
        ink,
        0.85,
      );
      path(
        c,
        "M 0 " +
          (mouthY - 1) +
          " Q 10 " +
          (mouthY - 3) +
          " 19 " +
          mouthY +
          " L 18 " +
          (mouthY + 2) +
          " L 2 " +
          (mouthY + 2) +
          " Z",
        "#fff0d2",
        null,
      );
    } else if (i === 6 || i === 1) {
      path(
        c,
        "M -2 " +
          (mouthY - 1) +
          " Q 10 " +
          (mouthY + 3) +
          " 21 " +
          (mouthY - 2) +
          " Q 15 " +
          (mouthY + 7) +
          " 5 " +
          (mouthY + 5) +
          " Z",
        "#fff0d4",
        ink,
        0.85,
      );
      curve(c, "M -2 " + (mouthY + 5) + " Q 4 " + (mouthY + 9) + " 11 " + (mouthY + 8), mid, 0.85);
    } else if (i === 2 || i === 5 || i === 3)
      path(c, "M-3 -20 Q9 -18 21 -23 Q14 -13 1 -17Z", "#fff4d3", ink, 1.25);
    else path(c, "M-2 -18 Q7 -25 20 -20 L19 -17 Q8 -20 -2 -16Z", "#ffeac6", ink, 1.25);
    if (!beard) {
      curve(c, "M 5 -10 Q 12 -7 18 -11", mid, 1.05);
      path(c, "M 9 -5 L 19 -8 L 13 -3 Z", light, null);
    }
    for (let k = 0; k < 4; k++)
      curve(
        c,
        "M " + (-18 + k * 2) + " " + (-27 + k * 1.2) + " L " + (-15 + k * 2) + " " + (-23 + k * 1.2),
        dark + "55",
        0.6,
      );
    curve(c, "M -22 -66 Q -27 -54 -24 -44", light + "90", 1.3);
    c.restore();
  }
  function drawFighter(c, r, x, y, scale, face, f, t, portrait = false) {
    let i = E.roster.indexOf(r);
    let [skin, shirt, sh, deep, pants, plight, shoeCol, fit] = palettes[i],
      heavy = r.build === "heavy",
      athletic = r.build === "athletic",
      slim = r.build === "runner",
      compact = r.build === "fit",
      b = r.body,
      arm = heavy ? 1.11 : athletic ? 1.24 : slim ? 0.87 : 1;
    let action = f?.action,
      move = action?.move,
      m = action ? action.m : null,
      p = action ? Math.max(0, Math.min(1, action.t / (m.wind + m.recover))) : 0;
    let charge = action ? Math.min(1, action.t / m.wind) : 0,
      stroke = action
        ? action.hit
          ? Math.max(0, 1 - (action.t - m.wind) / m.recover)
          : Math.max(0, charge * 2 - 1)
        : 0;
    let block = !!f?.block,
      dash = f?.dash > 0,
      stun = f?.stun > 0,
      walk = Math.min(1, Math.abs(f?.walk || 0)),
      phase = (f?.stride || 0) * 0.92,
      breath = Math.sin(t * 4) * 3;
    const defeated = !!f?.defeated,
      flinch = Math.min(1, (f?.stun || 0) * 6);
    let ready = f?.victory,
      wind = action && !action.hit ? Math.sin(charge * Math.PI) * 10 : 0;
    let lean = portrait
      ? 0.05
      : defeated
        ? 0.39
        : stun
          ? -0.26 * flinch
          : dash
            ? 0.32
            : block
              ? 0.11
              : ready
                ? -0.06
                : 0.07 + 0.14 * stroke - 0.018 * wind;
    let bob = defeated
      ? 33 + breath
      : block
        ? f.guardTime > 0
          ? 8
          : 13
        : dash
          ? 14
          : walk
            ? Math.abs(Math.sin(phase)) * 6
            : ready
              ? -4 + breath
              : breath + wind * 0.65;
    c.save();
    c.translate(x, y);
    c.scale(face * scale, scale * (r.height || 1));
    // Stable floor anchor and tapered, articulated legs. Each pose uses the same anatomy.
    let hipY = -123 + bob,
      shoulderY = -220 + bob,
      waist = heavy ? 33 * b : athletic ? 26 * b : slim ? 25 * b : 29 * b,
      shoulder = heavy ? 40 * b : athletic ? 43 * b : compact ? 44 * b : 43 * b;
    if (!portrait) {
      // Continuous trouser profiles with a common pelvis and planted heel.
      for (const side of [-1, 1]) {
        let q = phase + (side === 1 ? 0 : Math.PI),
          step = walk * Math.sin(q) * 25,
          lift = walk * Math.max(0, Math.cos(q)) * 15;
        const ankle = side * (38 + 6 * b) + step + (dash ? side * 10 : 0) + (side === 1 ? stroke * 8 : 0);
        const knee = side * (side === 1 ? 45 : 30) + step * 0.72 + 8 * stroke + (side === 1 ? bob * 0.52 : 0);
        const a = ankle * side,
          k = knee * side,
          h = hipY - 5,
          v = -61 - lift * 0.55 + bob * 0.22,
          w = waist,
          u = 14 * b,
          l = -9 - lift;
        c.save();
        c.scale(side, 1);
        const d = `M-3 ${h} H${w} Q${w + 4} ${h + 20} ${k + u} ${v - 6} L${k + u - 2} ${v + 5} L${a + 12} ${l - 11} L${a + 14} ${l} L${a - 14} ${l} L${a - 12} ${l - 8} L${k - u} ${v + 6} L${k - u + 3} ${v - 3} L-3 ${h + 21} Z`;
        path(c, d, pants, ink, 2.5);
        c.save();
        c.clip(new Path2D(d));
        poly(
          c,
          [
            [0, h],
            [w * 0.8, h],
            [k - 3, v - 10],
            [k + 8, v - 6],
            [k - 3, v + 1],
            [a + 3, l - 13],
            [a + 10, l - 9],
            [a - 2, l],
            [0, l],
          ],
          "#15142eaa",
          null,
        );
        line(
          c,
          [
            [w - 4, h + 5],
            [k + u - 4, v - 9],
            [k, v - 2],
            [k + 8, v],
            [a + 7, l - 12],
          ],
          plight,
          2,
        );
        line(
          c,
          [
            [k - u, v - 6],
            [k + 5, v + 2],
            [k - u, v + 4],
          ],
          ink,
          1.6,
        );
        c.restore();
        c.restore();
        shoe(c, ankle, l + 8, shoeCol);
      }
    }
    c.save();
    c.translate(0, hipY);
    c.rotate(lean);
    c.translate(0, -hipY);
    // Back shoulder, rear arm and elbow, then sculpted torso.
    let long = fit === "hoodie" || fit === "suit" || fit === "blazer" || fit === "knit",
      stance = [
        [-8, -3],
        [-14, 3],
        [1, -8],
        [-4, 7],
        [8, -10],
        [3, 5],
        [-8, -5],
        [-10, 1],
      ][i],
      rearS = [-shoulder * 0.72, shoulderY + 11],
      rearE = [-shoulder * 0.98 - (block ? 1 : 0), -166 + bob - (block ? 15 : stroke * 9)],
      rearH = [
        -shoulder * 0.32 + stance[0] + (block ? 13 : 0),
        -175 + bob + stance[1] - (block ? 42 : stroke * 18),
      ];
    if (!ready && !defeated) {
      rearE[0] -= 5;
      rearH[0] += 17;
      rearH[1] -= 13 - breath;
    }
    if (ready) {
      rearE = [-shoulder * 1.05, shoulderY + 12];
      rearH = [-shoulder * 0.7, shoulderY - 27];
    }
    limb(c, rearS, rearE, 13 * arm, 10 * arm, sh, deep, shirt);
    let y0 = shoulderY,
      y1 = hipY,
      neck = heavy ? 17 : 14;
    path(
      c,
      "M -14 " +
        (y0 - 26) +
        " Q -18 " +
        (y0 - 14) +
        " -19 " +
        (y0 + 4) +
        " L 1 " +
        (y0 + 16) +
        " L 18 " +
        (y0 + 1) +
        " L 14 " +
        (y0 - 28) +
        " Z",
      skin,
      ink,
      1.8,
    );
    path(
      c,
      "M -14 " + (y0 - 25) + " L 11 " + (y0 - 16) + " L 5 " + (y0 + 9) + " L -15 " + (y0 + 2) + " Z",
      "#ae6352",
      null,
    );
    path(
      c,
      "M " +
        -neck +
        " " +
        (y0 - 9) +
        " Q " +
        -shoulder * 0.7 +
        " " +
        (y0 - 2) +
        " " +
        -shoulder +
        " " +
        (y0 + 18) +
        " L " +
        -shoulder * 0.88 +
        " " +
        (y0 + 44) +
        " Q " +
        -waist * 1.12 +
        " " +
        (y1 - 28) +
        " " +
        -waist +
        " " +
        y1 +
        " Q 0 " +
        (y1 + 8) +
        " " +
        waist +
        " " +
        y1 +
        " Q " +
        waist * 1.14 +
        " " +
        (y1 - 28) +
        " " +
        shoulder * 0.95 +
        " " +
        (y0 + 46) +
        " L " +
        shoulder +
        " " +
        (y0 + 20) +
        " Q " +
        shoulder * 0.7 +
        " " +
        (y0 - 2) +
        " " +
        neck +
        " " +
        (y0 - 9) +
        " Z",
      shirt,
      ink,
      2.6,
    );
    path(
      c,
      "M " +
        -shoulder +
        " " +
        (y0 + 18) +
        " L " +
        -shoulder * 0.51 +
        " " +
        (y0 + 24) +
        " L " +
        -waist * 0.45 +
        " " +
        (y1 - 30) +
        " L " +
        -waist * 0.36 +
        " " +
        (y1 - 7) +
        " L " +
        -waist +
        " " +
        y1 +
        " Q " +
        -waist * 1.12 +
        " " +
        (y1 - 28) +
        " " +
        -shoulder * 0.88 +
        " " +
        (y0 + 44) +
        " Z",
      sh,
      null,
    );
    path(
      c,
      "M " +
        shoulder * 0.48 +
        " " +
        (y0 + 11) +
        " L " +
        shoulder * 0.86 +
        " " +
        (y0 + 22) +
        " L " +
        shoulder * 0.69 +
        " " +
        (y0 + 39) +
        " L " +
        waist * 0.58 +
        " " +
        (y1 - 23) +
        " L " +
        waist * 0.72 +
        " " +
        (y1 - 7) +
        " L " +
        waist +
        " " +
        y1 +
        " Q " +
        waist * 1.1 +
        " " +
        (y1 - 31) +
        " " +
        shoulder * 0.95 +
        " " +
        (y0 + 45) +
        " Z",
      sh,
      null,
    );
    path(
      c,
      "M " +
        -shoulder * 0.65 +
        " " +
        (y0 + 9) +
        " Q 0 " +
        (y0 - 5) +
        " " +
        shoulder * 0.61 +
        " " +
        (y0 + 9) +
        " L " +
        shoulder * 0.49 +
        " " +
        (y0 + 22) +
        " Q 0 " +
        (y0 + 13) +
        " " +
        -shoulder * 0.51 +
        " " +
        (y0 + 24) +
        " Z",
      "#fff4d733",
      null,
    );
    line(
      c,
      [
        [-waist * 0.7, y1 - 12],
        [-waist * 0.3, y1 - 20],
        [-waist * 0.5, y1 - 23],
      ],
      deep,
      2,
    );
    line(
      c,
      [
        [waist * 0.7, y1 - 13],
        [waist * 0.3, y1 - 25],
        [waist * 0.52, y1 - 29],
      ],
      deep,
      2,
    );
    line(
      c,
      [
        [-shoulder * 0.45, y0 + 41],
        [-waist * 0.6, y1 - 39],
        [-waist * 0.31, y1 - 31],
      ],
      sh,
      1.6,
    );
    if (fit === "vest" || fit === "blazer") {
      let inside = fit === "vest" ? "#303149" : "#eee4dc",
        outer = fit === "vest" ? "#303149" : shirt;
      poly(
        c,
        [
          [-neck, y0 - 7],
          [0, y0 + 15],
          [neck, y0 - 7],
          [waist * 0.55, y1 - 3],
          [-waist * 0.55, y1 - 3],
        ],
        inside,
        ink,
        1.6,
      );
      if (fit === "vest") {
        poly(
          c,
          [
            [-shoulder * 0.65, y0 + 5],
            [-10, y0 + 19],
            [-2, y1 + 2],
            [-waist, y1],
          ],
          "#343247",
        );
        poly(
          c,
          [
            [shoulder * 0.65, y0 + 5],
            [10, y0 + 19],
            [2, y1 + 2],
            [waist, y1],
          ],
          "#45425b",
        );
      } else {
        poly(
          c,
          [
            [-neck, y0 - 7],
            [-shoulder * 0.65, y0 + 14],
            [-18, y0 + 33],
            [-24, y0 + 44],
            [-7, y1 - 21],
          ],
          sh,
        );
        poly(
          c,
          [
            [neck, y0 - 7],
            [shoulder * 0.65, y0 + 14],
            [18, y0 + 33],
            [24, y0 + 44],
            [7, y1 - 21],
          ],
          outer,
        );
        line(
          c,
          [
            [shoulder * 0.55, y0 + 43],
            [shoulder * 0.22, y0 + 43],
          ],
          "#d4d2df",
          1.7,
        );
      }
      if (fit === "vest" || fit === "suit") {
        poly(
          c,
          [
            [-5, y0 + 15],
            [5, y0 + 15],
            [8, y0 + 24],
            [3, y0 + 67],
            [0, y0 + 77],
            [-6, y0 + 68],
            [-4, y0 + 24],
          ],
          fit === "vest" ? "#a13e39" : "#576b9f",
          ink,
          1.3,
        );
      }
    } else if (fit === "hoodie") {
      path(
        c,
        "M " +
          -neck +
          " " +
          (y0 - 8) +
          " Q -35 " +
          (y0 + 1) +
          " -29 " +
          (y0 + 25) +
          " L -8 " +
          (y0 + 43) +
          " L -4 " +
          (y0 + 12) +
          " L 5 " +
          (y0 + 12) +
          " L 12 " +
          (y0 + 43) +
          " L 29 " +
          (y0 + 25) +
          " Q 35 " +
          (y0 + 1) +
          " " +
          neck +
          " " +
          (y0 - 8) +
          " Z",
        deep,
        ink,
        1.5,
      );
      line(
        c,
        [
          [-9, y0 + 30],
          [-12, y0 + 62],
        ],
        "#e4d1c9",
        2,
      );
      line(
        c,
        [
          [10, y0 + 30],
          [15, y0 + 64],
        ],
        "#e4d1c9",
        2,
      );
      line(
        c,
        [
          [0, y0 + 14],
          [0, y1],
        ],
        "#aca1bb",
        1.7,
      );
      path(c, "M -23 " + (y1 - 29) + " H -3 V " + (y1 - 7) + " H -28 Z", sh, ink, 1.1);
      path(c, "M 3 " + (y1 - 29) + " H 23 L 28 " + (y1 - 7) + " H 3 Z", sh, ink, 1.1);
    } else if (fit === "knit" || fit === "suit") {
      poly(
        c,
        [
          [-neck, y0 - 7],
          [0, y0 + 24],
          [neck, y0 - 7],
          [22, y0 + 2],
          [0, y0 + 33],
          [-22, y0 + 2],
        ],
        "#ddd6d3",
        ink,
        1.3,
      );
      for (let j = -3; j < 4; j++)
        line(
          c,
          [
            [j * waist * 0.22, y0 + 44],
            [j * waist * 0.22 - 3, y1 - 10],
          ],
          "#9a88aa66",
          1.8,
        );
    } else {
      poly(
        c,
        [
          [-neck, y0 - 7],
          [0, y0 + 16],
          [-12, y0 + 27],
          [-24, y0 + 4],
        ],
        "#dce3ef",
        ink,
        1.3,
      );
      poly(
        c,
        [
          [neck, y0 - 7],
          [0, y0 + 16],
          [12, y0 + 27],
          [24, y0 + 4],
        ],
        "#a7b5d3",
        ink,
        1.3,
      );
      line(
        c,
        [
          [0, y0 + 16],
          [0, y1 - 5],
        ],
        deep,
        1.6,
      );
      for (let n = 0; n < 4; n++) oval(c, 2, y0 + 36 + n * 18, 1.5, 1.5, deep);
      if (fit === "plaid") {
        c.save();
        c.beginPath();
        c.moveTo(-shoulder * 0.64, y0 + 17);
        c.lineTo(shoulder * 0.64, y0 + 17);
        c.lineTo(waist, y1 - 2);
        c.lineTo(-waist, y1 - 2);
        c.closePath();
        c.clip();
        for (let j = -45; j <= 45; j += 11)
          line(
            c,
            [
              [j, y0 + 12],
              [j - 4, y1],
            ],
            "#344f7966",
            3,
          );
        for (let j = y0 + 30; j < y1; j += 12)
          line(
            c,
            [
              [-shoulder, j],
              [shoulder, j + 4],
            ],
            "#edf0d966",
            2.5,
          );
        c.restore();
      }
      if (fit === "intern") {
        line(
          c,
          [
            [-12, y0 - 3],
            [3, y0 + 54],
            [16, y0 - 3],
          ],
          "#294875",
          3,
        );
        poly(
          c,
          [
            [-4, y0 + 54],
            [12, y0 + 53],
            [12, y0 + 74],
            [-4, y0 + 75],
          ],
          "#e0e1dc",
          ink,
          1.2,
        );
        line(
          c,
          [
            [-1, y0 + 59],
            [9, y0 + 59],
          ],
          "#446c9a",
          2,
        );
        line(
          c,
          [
            [-1, y0 + 65],
            [9, y0 + 65],
          ],
          "#7f8995",
          1,
        );
      }
    }
    line(
      c,
      [
        [-waist, y1],
        [0, y1 + 5],
        [waist, y1],
      ],
      deep,
      4,
    );
    if (fit !== "hoodie" && fit !== "knit") {
      poly(
        c,
        [
          [-6, y1 - 3],
          [5, y1 - 2],
          [5, y1 + 4],
          [-6, y1 + 3],
        ],
        "#b39b76",
        ink,
        1,
      );
    }
    // The nearer portion of the far forearm overlaps the chest naturally.
    limb(
      c,
      rearE,
      rearH,
      9.5 * arm,
      6.5 * arm,
      long ? sh : skin,
      long ? deep : "#a35e4c",
      long ? shirt : "#ffd7a3",
      long,
    );
    hand(
      c,
      ...rearH,
      Math.atan2(rearH[1] - rearE[1], rearH[0] - rearE[0]),
      skin,
      "#a35e4c",
      block || i === 6 || i === 1,
    );
    // Front arm has separate elbow, forearm, wrist and hand shapes. Heavy/special extend visibly.
    const reach = move === "quick" ? 43 : 54;
    let frontS = [shoulder * 0.77, y0 + 13],
      frontE = [shoulder * 0.94 + (dash ? 11 : stroke * 23) - wind, y0 + 54 - (block ? 24 : stroke * 32)],
      frontH = [
        shoulder * 0.99 + stance[0] * 0.35 + (block ? 5 : stroke * reach) - wind * 1.7,
        y0 + 11 + stance[1] + breath - (block ? 39 : stroke * 10),
      ];
    if (defeated) {
      frontE = [shoulder, y0 + 55];
      frontH = [shoulder + 2, y0 + 92];
    }
    if (stun) {
      frontE[0] += 15;
      frontH[0] -= 16;
      frontH[1] += 20;
    }
    if (ready) {
      frontE = [shoulder * 0.97, y0 + 8];
      frontH = [shoulder * 0.55, y0 - 39];
    }
    limb(c, frontS, frontE, 15 * arm, 11 * arm, shirt, sh, "#eee2d866");
    limb(
      c,
      frontE,
      frontH,
      10.5 * arm,
      7 * arm,
      long ? shirt : skin,
      long ? sh : "#b36851",
      long ? "#b8a9b8" : "#ffe1ad",
      true,
    );
    if (fit === "rolled") {
      line(
        c,
        [
          [frontE[0] - 7, frontE[1] - 3],
          [frontE[0] + 5, frontE[1] + 4],
        ],
        "#f3e6d7",
        3,
      );
    }
    hand(
      c,
      ...frontH,
      Math.atan2(frontH[1] - frontE[1], frontH[0] - frontE[0]),
      skin,
      "#a65d4d",
      block || stroke > 0.25 || i === 6 || i === 5,
    );
    // Face, hair and clothing share the same ink, palette and drawing space.
    c.save();
    c.translate(5, y0 - 18);
    c.scale(0.9, 0.84);
    c.rotate(stun ? -0.15 : move === "special" ? -0.08 * stroke : stroke * 0.045);
    drawHead(c, r, i, skin, stroke, block, stun || defeated, ready);
    c.restore();
    // Thin rim light and small folds, kept deliberately flat and inked.
    line(
      c,
      [
        [-shoulder * 0.93, y0 + 16],
        [-shoulder * 0.65, y0 + 5],
        [-neck, y0 - 7],
      ],
      "#f8cd9b99",
      1.7,
    );
    line(
      c,
      [
        [shoulder * 0.87, y0 + 18],
        [shoulder * 0.78, y0 + 32],
      ],
      "#ffe0b177",
      1.5,
    );
    c.restore();
    c.restore();
    return true;
  }

  // Discrete arcade keyframes are generated from the very same drawing, not pasted parts.
  // Cache only the two recently active character banks to stay within mobile memory budgets.
  const poses = {
      idle: 6,
      walk: 8,
      quick: 7,
      heavy: 9,
      special: 11,
      guard: 2,
      dash: 4,
      stun: 4,
      victory: 5,
      defeated: 4,
    },
    banks = new Map(),
    portraits = [];
  const LWIDTH = 340,
    LHEIGHT = 384,
    RASTER = 1.25,
    ANCHORX = 134,
    ANCHORY = 354,
    boundsCache = new WeakMap();
  function state(kind, k, n, id) {
    let q = k / Math.max(1, n - 1),
      f = { walk: 0, stride: 0, stun: 0, block: false, dash: 0 };
    if (kind === "walk") {
      f.walk = 1;
      f.stride = ((k / n) * Math.PI * 2) / 0.92;
    }
    if (kind === "guard") {
      f.block = true;
      f.guardTime = k === 0 ? 0.1 : 0;
    }
    if (kind === "dash") {
      f.dash = 0.16 * (1 - q) + 0.001;
      f.walk = 1;
      f.stride = q * 5;
    }
    if (kind === "stun") {
      f.stun = 0.35 * (1 - q) + 0.001;
    }
    if (kind === "victory" || kind === "defeated") f[kind] = true;
    if (["quick", "heavy", "special"].includes(kind)) {
      let m = E.moveFor({ id }, kind);
      let times = Array.from({ length: n }, (_, j) =>
        j === 0
          ? 0
          : j === Math.floor(n / 2)
            ? m.wind
            : j < Math.floor(n / 2)
              ? (m.wind * j) / Math.floor(n / 2)
              : m.wind + (m.recover * (j - Math.floor(n / 2))) / (n - 1 - Math.floor(n / 2)),
      );
      let tt = times[k];
      f.action = { move: kind, m, t: tt, hit: tt >= m.wind };
    }
    return f;
  }
  function frame(r, kind, k) {
    let id = E.roster.indexOf(r);
    let bank = banks.get(id);
    if (!bank) {
      bank = new Map();
      banks.set(id, bank);
      if (banks.size > 2) banks.delete(banks.keys().next().value);
    } else {
      banks.delete(id);
      banks.set(id, bank);
    }
    let key = kind + ":" + k;
    if (bank.has(key)) {
      let im = bank.get(key);
      bank.delete(key);
      bank.set(key, im);
      return im;
    }
    let im = canvas(LWIDTH * RASTER, LHEIGHT * RASTER),
      c = im.getContext("2d");
    c.scale(RASTER, RASTER);
    drawFighter(
      c,
      r,
      ANCHORX,
      ANCHORY,
      1,
      1,
      state(kind, k, poses[kind], id),
      (k * Math.PI) / (2 * poses[kind]),
      false,
    );
    if (bank.size >= 32) bank.delete(bank.keys().next().value);
    bank.set(key, im);
    return im;
  }
  function selectFrame(f, t) {
    let kind = f?.defeated
      ? "defeated"
      : f?.victory
        ? "victory"
        : f?.stun > 0
          ? "stun"
          : f?.dash > 0
            ? "dash"
            : f?.block
              ? "guard"
              : f?.action
                ? f.action.move
                : Math.abs(f?.walk || 0) > 0.12
                  ? "walk"
                  : "idle";
    let n = poses[kind],
      q = 0;
    if (kind === "walk") q = (((f.stride || 0) * 0.92) / (Math.PI * 2)) % 1;
    else if (kind === "idle" || kind === "victory" || kind === "defeated")
      q = (t * (kind === "victory" ? 1.6 : 1.05)) % 1;
    else if (kind === "guard") q = f.guardTime > 0 ? 0 : 0.75;
    else if (kind === "dash") q = 1 - (f.dash || 0) / 0.16;
    else if (kind === "stun") q = 1 - (f.stun || 0) / 0.35;
    else {
      let a = f.action,
        m = a.m,
        half = Math.floor(n / 2);
      let k =
        a.t < m.wind
          ? Math.floor((a.t / m.wind) * half)
          : half + Math.floor(((a.t - m.wind) / m.recover) * (n - half));
      return { kind, k: Math.max(0, Math.min(n - 1, k)) };
    }
    return { kind, k: Math.max(0, Math.min(n - 1, Math.floor(q * n))) };
  }
  function bounds(r, f, t) {
    let { kind, k } = selectFrame(f, t),
      im = frame(r, kind, k);
    if (boundsCache.has(im)) return boundsCache.get(im);
    let d = im.getContext("2d").getImageData(0, 0, im.width, im.height).data,
      minX = im.width,
      minY = im.height,
      maxX = 0,
      maxY = 0;
    for (let y = 0; y < im.height; y++)
      for (let x = 0; x < im.width; x++) {
        if (d[(y * im.width + x) * 4 + 3] > 32) {
          minX = Math.min(minX, x);
          minY = Math.min(minY, y);
          maxX = Math.max(maxX, x);
          maxY = Math.max(maxY, y);
        }
      }
    let b = {
      left: minX / RASTER - ANCHORX,
      right: maxX / RASTER - ANCHORX,
      top: minY / RASTER - ANCHORY,
      bottom: maxY / RASTER - ANCHORY,
    };
    boundsCache.set(im, b);
    return b;
  }
  function person(c, r, x, y, scale, face, f, t) {
    const { kind, k } = selectFrame(f, t),
      im = frame(r, kind, k);
    c.save();
    c.translate(x, y);
    c.scale(scale * face, scale);
    c.drawImage(im, -ANCHORX, -ANCHORY, LWIDTH, LHEIGHT);
    c.restore();
    return true;
  }
  function portrait(c, r, w, h, face = 1) {
    let id = E.roster.indexOf(r);
    c.clearRect(0, 0, w, h);
    const accent = ["#ea7042", "#9951ed", "#1b93b9", "#23b396", "#f59620", "#385cda", "#2a92ea", "#cb3868"][
      id
    ];
    let bg = grad(c, 0, h, w * 0.6, -h * 0.1, accent, "#17183b");
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    c.save();
    c.globalAlpha = 0.28;
    for (let j = 0; j < 22; j++) {
      const a = (j * Math.PI) / 11;
      poly(
        c,
        [
          [w * 0.5, h * 0.5],
          [w * 0.5 + w * Math.sin(a), h * 0.5 + h * Math.cos(a)],
          [w * 0.5 + w * Math.sin(a + 0.12), h * 0.5 + h * Math.cos(a + 0.12)],
        ],
        accent,
        null,
      );
    }
    for (let y = 0; y < h; y += 12)
      for (let x = 0; x < w; x += 12)
        oval(c, x + (y % 24 ? 6 : 0), y, 1 + (3 * y) / h, 1 + (3 * y) / h, "#171531");
    c.globalAlpha = 0.2;
    poly(
      c,
      [
        [0, h * 0.56],
        [w * 0.75, 0],
        [w, 0],
        [w * 0.25, h],
        [0, h],
      ],
      "#79a6e8",
      null,
    );
    c.restore();
    for (let j = -h; j < w; j += 12)
      line(
        c,
        [
          [j, h],
          [j + h, 0],
        ],
        "#8ebcf317",
        0.7,
      );
    c.save();
    c.translate(face === 1 ? w * 0.39 : w * 0.61, 0);
    let rh = r.height || 1,
      sc = h / (121 * rh);
    c.scale(face * sc, sc);
    drawFighter(c, r, 0, 316 * rh, 1, 1, { walk: 0, stride: 0, block: false }, 0.3, true);
    c.restore();
    let shade = grad(c, 0, h * 0.78, 0, h, "#111a4000", "#111a4088");
    c.fillStyle = shade;
    c.fillRect(0, h * 0.78, w, h * 0.22);
    return true;
  }
  for (let i = 0; i < E.roster.length; i++) {
    let p = canvas(480, 460);
    portrait(p.getContext("2d"), E.roster[i], p.width, p.height);
    portraits.push(p);
  }
  function verify() {
    let result = [];
    for (let r of E.roster) {
      for (let [kind, n] of Object.entries(poses)) {
        let seen = new Set();
        for (let k = 0; k < n; k++) {
          let im = frame(r, kind, k);
          let data = im.getContext("2d").getImageData(0, 0, im.width, im.height).data,
            count = 0,
            minX = im.width,
            minY = im.height,
            maxX = 0,
            maxY = 0;
          for (let y = 0; y < im.height; y++)
            for (let x = 0; x < im.width; x++) {
              let a = data[(y * im.width + x) * 4 + 3];
              if (a > 32) {
                count++;
                minX = Math.min(minX, x);
                minY = Math.min(minY, y);
                maxX = Math.max(maxX, x);
                maxY = Math.max(maxY, y);
              }
            }
          if (count < 2000 || minX < 1 || minY < 1 || maxX >= im.width - 1 || maxY >= im.height - 1)
            throw Error(r.name + " " + kind + " frame " + k + " bounds " + [minX, minY, maxX, maxY]);
          seen.add(im.toDataURL());
        }
        result.push({ name: r.name, kind, frames: n, unique: seen.size });
      }
    }
    return result;
  }
  return {
    person,
    portrait,
    portraits,
    poses,
    frame,
    selectFrame,
    verify,
    bounds,
    accents: ["#efbf80", "#bd96df", "#eb936c", "#88add9", "#f8ae68", "#e5c475", "#83c8f4", "#bda4e3"],
    ready: Promise.resolve(),
    source: "unified-vector-2d",
  };
})();
