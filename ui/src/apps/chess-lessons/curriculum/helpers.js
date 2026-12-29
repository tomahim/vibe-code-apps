// Small authoring helpers so a lesson step can be written as a piece map
// instead of a raw FEN string.
import { parseFen, START_FEN, squareToIndex } from "../engine.js";

export { START_FEN };

// pieces: { e1: "K", d4: "q" } -> FEN placement
export function placement(pieces) {
  const board = new Array(64).fill("");
  for (const [square, piece] of Object.entries(pieces)) {
    board[squareToIndex(square)] = piece;
  }
  const rows = [];
  for (let rank = 0; rank < 8; rank += 1) {
    let row = "";
    let empty = 0;
    for (let file = 0; file < 8; file += 1) {
      const piece = board[rank * 8 + file];
      if (!piece) empty += 1;
      else {
        if (empty) row += empty;
        empty = 0;
        row += piece;
      }
    }
    if (empty) row += empty;
    rows.push(row);
  }
  return rows.join("/");
}

// A position from a piece map: pos({ e1: "K", e8: "k" }, "w")
export function pos(pieces, turn = "w", castling = "-", ep = "-") {
  return parseFen(`${placement(pieces)} ${turn} ${castling} ${ep} 0 1`);
}

// A board with only a few pieces, no kings required: handy for piece-movement lessons.
export function board(pieces, turn = "w") {
  return pos(pieces, turn);
}

export const start = () => parseFen(START_FEN);
