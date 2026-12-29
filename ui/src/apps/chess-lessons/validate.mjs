// Checks the lesson data: legal move sequences, sensible positions, answerable questions.
// Run with: node src/apps/chess-lessons/validate.mjs
import { LEVELS } from "./curriculum/index.js";
import { applyMove, inCheck, legalMoves, parseFen, parseSan, START_FEN, toFen } from "./engine.js";
import { pos } from "./curriculum/helpers.js";

const problems = [];
const ids = new Set();
let lessonCount = 0;
let stepCount = 0;

function base(step) {
  if (step.pieces) return pos(step.pieces, step.turn || "w", step.castling, step.ep);
  if (step.fen) return parseFen(step.fen);
  return null;
}

for (const level of LEVELS) {
  for (const topic of level.topics) {
    for (const lesson of topic.lessons) {
      lessonCount += 1;
      const where = `${level.id}/${topic.id}/${lesson.id}`;
      if (ids.has(lesson.id)) problems.push(`${where}: duplicate lesson id`);
      ids.add(lesson.id);
      if (!lesson.summary) problems.push(`${where}: missing summary`);
      if (!lesson.steps || lesson.steps.length < 2) problems.push(`${where}: fewer than two steps`);
      if (!lesson.question) problems.push(`${where}: missing question`);

      let previous = null;
      for (const [index, step] of lesson.steps.entries()) {
        stepCount += 1;
        let position = base(step) || previous || parseFen(START_FEN);
        if (step.show && !position.board[["a","b","c","d","e","f","g","h"].indexOf(step.show[0]) + (8 - Number(step.show[1])) * 8]) {
          problems.push(`${where} step ${index + 1}: show square ${step.show} is empty`);
        }
        for (const san of step.moves || []) {
          const move = parseSan(position, san);
          if (!move) {
            problems.push(`${where} step ${index + 1}: illegal move ${san} in ${toFen(position)}`);
            break;
          }
          position = applyMove(position, move);
          if (san.includes("#")) {
            const mate = inCheck(position, position.turn) && legalMoves(position).length === 0;
            if (!mate) problems.push(`${where} step ${index + 1}: ${san} is labelled mate but is not mate in ${toFen(position)}`);
          } else if (san.includes("+") && !inCheck(position, position.turn)) {
            problems.push(`${where} step ${index + 1}: ${san} is labelled check but gives no check`);
          }
        }
        const hasKings = position.board.includes("K") && position.board.includes("k");
        if (hasKings && inCheck(position, position.turn === "w" ? "b" : "w")) {
          problems.push(`${where} step ${index + 1}: side not to move is in check`);
        }
        previous = position;
      }

      const question = lesson.question;
      if (question?.answer) {
        const questionBase = base(question) || previous || parseFen(START_FEN);
        if (!parseSan(questionBase, question.answer)) {
          problems.push(`${where}: question answer ${question.answer} is illegal in ${toFen(questionBase)}`);
        }
      }
      if (question?.options && (question.answer_index === undefined || question.answer_index >= question.options.length)) {
        problems.push(`${where}: question answer_index out of range`);
      }
      if (question && !question.explain) problems.push(`${where}: question has no explanation`);
    }
  }
}

console.log(`${lessonCount} lessons, ${stepCount} steps checked`);
if (problems.length) {
  console.log(`\n${problems.length} problem(s):`);
  for (const problem of problems) console.log(`- ${problem}`);
  process.exitCode = 1;
} else {
  console.log("No problems found.");
}
