import { LEVELS } from "./curriculum/index.js";
import { parseFen, applyMove, parseSan, toFen } from "./engine.js";
import { pos } from "./curriculum/helpers.js";
const want = process.argv[2];
for (const lv of LEVELS) for (const t of lv.topics) for (const l of t.lessons) {
  if (l.id !== want) continue;
  console.log(`${l.id} steps=${l.steps.length}`);
  l.steps.forEach((s, i) => {
    let p = s.pieces ? pos(s.pieces, s.turn || "w", s.castling, s.ep) : (s.fen ? parseFen(s.fen) : null);
    const start = p ? toFen(p) : "-";
    if (p && s.moves) for (const m of s.moves) { const mv = parseSan(p, m); if (mv) p = applyMove(p, mv); }
    console.log(` ${i+1}. start=${start} moves=${s.moves ? JSON.stringify(s.moves) : "[]"} end=${p ? toFen(p) : "-"}`);
  });
}
