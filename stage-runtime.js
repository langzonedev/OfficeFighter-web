const OfficeStage = (() => {
  // Sheet positions ordered by career chapter. The final plate is the menu skyline.
  const names = [
    "Wardogs Den",
    "Break Room",
    "Boardroom",
    "Highway Café",
    "Remote Terminal",
    "Race Lounge",
    "Gold Coast Lab",
    "Executive Parking",
    "Server Room",
    "Sprint Room",
  ];
  const cells = [8, 1, 4, 9, 3, 2, 10, 11, 12, 13, 7];
  const plates = [];
  const ready = Promise.all(
    [0, 1, 2, 3].map(async (page) => {
      const sheet = new Image();
      sheet.src = "art/stages-" + page + ".webp";
      await sheet.decode();
      const w = Math.floor(sheet.naturalWidth / 2),
        h = Math.floor(sheet.naturalHeight / (page === 3 ? 1 : 2));
      for (let i = 0; i < 4; i++) {
        const index = cells.indexOf(page * 4 + i);
        if (index < 0) continue;
        const plate = document.createElement("canvas");
        plate.width = w - 4;
        plate.height = h - 4;
        plate.getContext("2d").drawImage(sheet, -(i % 2) * w - 2, -Math.floor(i / 2) * h - 2);
        plates[index] = plate;
      }
    }),
  );
  function paint(id) {
    return plates[id];
  }
  function idFor(s, chapter) {
    if (chapter != null) return chapter;
    if (s.topic === "HOW MUCH MILK?") return 1;
    if (s.topic === "LINUX UPTIME") return 8;
    if (s.topic === "SPRINT PLANNING") return 9;
    const index = E.campaign.findIndex((c) => E.roster[c.opponent].topic === s.topic);
    return index >= 0 ? index : 0;
  }
  function draw(c, s, chapter, h = 540) {
    const id = idFor(s, chapter);
    c.drawImage(paint(id), 0, 0, 960, h);
  }
  return { ready, names, idFor, draw, paint, source: "pixel-office" };
})();
