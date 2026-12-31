import { LEVELS } from "./curriculum/index.js";
import { parseFen, parseSan, legalMoves, applyMove, toFen } from "./engine.js";
const want = [["forks","Qd1"],["piling-up","Nd4"],["king-safety","h3"],["protect-your-king","O-O-O"],["sacrificing-to-promote","h6"],["sacrificing-to-win","Rh3"],["skewers","Rg7"],["fastest-checkmate","Qh5"],["checkmate-with-the-queen","Qb7"],["checkmate-in-2-moves","Qh8"],["underpromotion","Kb3"],["saving-draws","Qf7+"],["clearance-sacrifices","Rxh5"],["combinations","Bxf7+"],["bishop-pair","e5"],["two-bishop-checkmate","Be5"],["checkmate-in-3","Qh7"],["assisted-checkmates","Qg8"],["queen-vs-pawn","Qe3"],["creating-a-passed-pawn","b6"]];
function* all(){ for(const l of LEVELS) for(const t of l.topics) for(const les of t.lessons) yield les; }
for (const les of all()) {
  for (const [id,mv] of want) {
    if (les.id !== id) continue;
    console.log("==", les.id, "| quiz:", JSON.stringify(les.question && les.question.prompt));
    les.steps.forEach((s,i)=>{
      const m = s.moves && s.moves[0];
      if (m && m.replace(/[+#!]/g,"") === mv.replace(/[+#!]/g,"")) {
        const p = parseFen(s.fen);
        const sans = legalMoves(p).map(x => x.san || x.sanString || JSON.stringify(x)).filter(x=>typeof x==='string'&&x.length<8);
        console.log("  step", i+1, "fen", s.fen, "move", m, "| legal:", sans.slice(0,40).join(" "));
      }
    });
  }
}
