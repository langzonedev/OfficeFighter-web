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
  const plates = [];
  const ready = Promise.all(
    [0, 1].map(async (page) => {
      const sheet = new Image();
      sheet.src = "art/stages-" + page + ".webp";
      await sheet.decode();
      const w = Math.floor(sheet.naturalWidth / 2),
        h = Math.floor(sheet.naturalHeight / 2);
      for (let i = 0; i < 4; i++) {
        const plate = document.createElement("canvas");
        plate.width = w - 4;
        plate.height = h - 4;
        plate.getContext("2d").drawImage(sheet, -(i % 2) * w - 2, -Math.floor(i / 2) * h - 2);
        plates[page * 4 + i] = plate;
      }
    }),
  );
  function paint(id) {
    return plates[id];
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
    const id = idFor(s, chapter);
    c.drawImage(paint(id), 0, 0, 960, h);
  }
  return { ready, names, idFor, draw, paint, source: "pixel-office" };
})();
