// A small chess rules engine: enough to drive the lesson boards.
// Board indices run 0..63 from a8 to h1; pieces are FEN letters.

export const FILES = "abcdefgh";

export function squareToIndex(square) {
  const file = square.charCodeAt(0) - 97;
  const rank = Number(square[1]);
  return (8 - rank) * 8 + file;
}

export function indexToSquare(index) {
  return FILES[index % 8] + String(8 - Math.floor(index / 8));
}

export const isWhitePiece = (piece) => Boolean(piece) && piece === piece.toUpperCase();
export const colorOf = (piece) => (isWhitePiece(piece) ? "w" : "b");
export const opposite = (color) => (color === "w" ? "b" : "w");

export const START_FEN = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";

export function parseFen(fen = START_FEN) {
  const [placement, turn = "w", castling = "-", ep = "-", half = "0", full = "1"] = fen.trim().split(/\s+/);
  const board = new Array(64).fill("");
  let index = 0;
  for (const ch of placement) {
    if (ch === "/") continue;
    if (/\d/.test(ch)) index += Number(ch);
    else board[index++] = ch;
  }
  return {
    board,
    turn,
    castling: {
      K: castling.includes("K"),
      Q: castling.includes("Q"),
      k: castling.includes("k"),
      q: castling.includes("q"),
    },
    ep: ep === "-" ? null : squareToIndex(ep),
    half: Number(half),
    full: Number(full),
  };
}

export function toFen(pos) {
  const rows = [];
  for (let rank = 0; rank < 8; rank += 1) {
    let row = "";
    let empty = 0;
    for (let file = 0; file < 8; file += 1) {
      const piece = pos.board[rank * 8 + file];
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
  const castling = `${pos.castling.K ? "K" : ""}${pos.castling.Q ? "Q" : ""}${pos.castling.k ? "k" : ""}${pos.castling.q ? "q" : ""}`;
  const ep = pos.ep === null || pos.ep === undefined ? "-" : indexToSquare(pos.ep);
  return `${rows.join("/")} ${pos.turn} ${castling || "-"} ${ep} ${pos.half} ${pos.full}`;
}

export function clonePosition(pos) {
  return { ...pos, board: [...pos.board], castling: { ...pos.castling } };
}

const KNIGHT_STEPS = [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]];
const DIAGONALS = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
const ORTHOGONALS = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const ALL_STEPS = [...DIAGONALS, ...ORTHOGONALS];

const rankOf = (index) => 8 - Math.floor(index / 8);
const fileOf = (index) => index % 8;
const at = (rank, file) => (rank >= 1 && rank <= 8 && file >= 0 && file <= 7 ? (8 - rank) * 8 + file : -1);

export function findKing(pos, color) {
  return pos.board.indexOf(color === "w" ? "K" : "k");
}

export function isAttacked(pos, square, byColor) {
  if (square < 0) return false;
  const rank = rankOf(square);
  const file = fileOf(square);
  const enemy = (piece) => piece && colorOf(piece) === byColor;

  const pawnRank = byColor === "w" ? rank - 1 : rank + 1;
  for (const df of [-1, 1]) {
    const target = at(pawnRank, file + df);
    if (target >= 0 && pos.board[target] === (byColor === "w" ? "P" : "p")) return true;
  }
  for (const [dr, df] of KNIGHT_STEPS) {
    const target = at(rank + dr, file + df);
    if (target >= 0 && enemy(pos.board[target]) && pos.board[target].toLowerCase() === "n") return true;
  }
  for (const [dr, df] of ALL_STEPS) {
    const target = at(rank + dr, file + df);
    if (target >= 0 && enemy(pos.board[target]) && pos.board[target].toLowerCase() === "k") return true;
  }
  for (const [dr, df] of DIAGONALS) {
    for (let step = 1; step < 8; step += 1) {
      const target = at(rank + dr * step, file + df * step);
      if (target < 0) break;
      const piece = pos.board[target];
      if (!piece) continue;
      if (enemy(piece) && (piece.toLowerCase() === "b" || piece.toLowerCase() === "q")) return true;
      break;
    }
  }
  for (const [dr, df] of ORTHOGONALS) {
    for (let step = 1; step < 8; step += 1) {
      const target = at(rank + dr * step, file + df * step);
      if (target < 0) break;
      const piece = pos.board[target];
      if (!piece) continue;
      if (enemy(piece) && (piece.toLowerCase() === "r" || piece.toLowerCase() === "q")) return true;
      break;
    }
  }
  return false;
}

export function inCheck(pos, color = pos.turn) {
  const king = findKing(pos, color);
  if (king < 0) return false;
  return isAttacked(pos, king, opposite(color));
}

function pushPawnMoves(pos, from, moves) {
  const color = colorOf(pos.board[from]);
  const dir = color === "w" ? 1 : -1;
  const rank = rankOf(from);
  const file = fileOf(from);
  const startRank = color === "w" ? 2 : 7;
  const promoRank = color === "w" ? 8 : 1;

  const one = at(rank + dir, file);
  if (one >= 0 && !pos.board[one]) {
    if (rank + dir === promoRank) for (const promo of ["q", "r", "b", "n"]) moves.push({ from, to: one, promo });
    else moves.push({ from, to: one });
    const two = at(rank + dir * 2, file);
    if (rank === startRank && two >= 0 && !pos.board[two]) moves.push({ from, to: two, double: true });
  }
  for (const df of [-1, 1]) {
    const target = at(rank + dir, file + df);
    if (target < 0) continue;
    const victim = pos.board[target];
    if (victim && colorOf(victim) !== color) {
      if (rank + dir === promoRank) for (const promo of ["q", "r", "b", "n"]) moves.push({ from, to: target, promo });
      else moves.push({ from, to: target });
    } else if (!victim && pos.ep === target) {
      moves.push({ from, to: target, enPassant: true });
    }
  }
}

function pushStepMoves(pos, from, steps, moves, single) {
  const color = colorOf(pos.board[from]);
  const rank = rankOf(from);
  const file = fileOf(from);
  for (const [dr, df] of steps) {
    for (let step = 1; step <= (single ? 1 : 7); step += 1) {
      const target = at(rank + dr * step, file + df * step);
      if (target < 0) break;
      const victim = pos.board[target];
      if (!victim) moves.push({ from, to: target });
      else {
        if (colorOf(victim) !== color) moves.push({ from, to: target });
        break;
      }
      if (single) break;
    }
  }
}

function pushCastling(pos, color, moves) {
  const homeRank = color === "w" ? 1 : 8;
  const kingSquare = at(homeRank, 4);
  if (pos.board[kingSquare] !== (color === "w" ? "K" : "k")) return;
  if (isAttacked(pos, kingSquare, opposite(color))) return;
  const rights = color === "w" ? { king: pos.castling.K, queen: pos.castling.Q } : { king: pos.castling.k, queen: pos.castling.q };
  const rook = color === "w" ? "R" : "r";
  if (rights.king && pos.board[at(homeRank, 7)] === rook
    && !pos.board[at(homeRank, 5)] && !pos.board[at(homeRank, 6)]
    && !isAttacked(pos, at(homeRank, 5), opposite(color))
    && !isAttacked(pos, at(homeRank, 6), opposite(color))) {
    moves.push({ from: kingSquare, to: at(homeRank, 6), castle: "king" });
  }
  if (rights.queen && pos.board[at(homeRank, 0)] === rook
    && !pos.board[at(homeRank, 1)] && !pos.board[at(homeRank, 2)] && !pos.board[at(homeRank, 3)]
    && !isAttacked(pos, at(homeRank, 3), opposite(color))
    && !isAttacked(pos, at(homeRank, 2), opposite(color))) {
    moves.push({ from: kingSquare, to: at(homeRank, 2), castle: "queen" });
  }
}

export function pseudoMoves(pos, color = pos.turn) {
  const moves = [];
  for (let from = 0; from < 64; from += 1) {
    const piece = pos.board[from];
    if (!piece || colorOf(piece) !== color) continue;
    const kind = piece.toLowerCase();
    if (kind === "p") pushPawnMoves(pos, from, moves);
    else if (kind === "n") pushStepMoves(pos, from, KNIGHT_STEPS, moves, true);
    else if (kind === "b") pushStepMoves(pos, from, DIAGONALS, moves, false);
    else if (kind === "r") pushStepMoves(pos, from, ORTHOGONALS, moves, false);
    else if (kind === "q") pushStepMoves(pos, from, ALL_STEPS, moves, false);
    else if (kind === "k") pushStepMoves(pos, from, ALL_STEPS, moves, true);
  }
  pushCastling(pos, color, moves);
  return moves;
}

export function applyMove(pos, move) {
  const next = clonePosition(pos);
  const piece = next.board[move.from];
  const color = colorOf(piece);
  const kind = piece.toLowerCase();

  next.board[move.from] = "";
  if (move.enPassant) {
    // The captured pawn stands on the square the capturing pawn passed over,
    // one rank behind the destination for White and one rank ahead for Black.
    next.board[at(rankOf(move.to) + (color === "w" ? -1 : 1), fileOf(move.to))] = "";
  }
  next.board[move.to] = move.promo && kind === "p"
    ? (color === "w" ? move.promo.toUpperCase() : move.promo)
    : piece;

  if (kind === "k" && move.castle) {
    const homeRank = color === "w" ? 1 : 8;
    const rook = color === "w" ? "R" : "r";
    if (move.castle === "king") {
      next.board[at(homeRank, 5)] = rook;
      next.board[at(homeRank, 7)] = "";
    } else {
      next.board[at(homeRank, 3)] = rook;
      next.board[at(homeRank, 0)] = "";
    }
  }

  if (kind === "k") {
    if (color === "w") { next.castling.K = false; next.castling.Q = false; }
    else { next.castling.k = false; next.castling.q = false; }
  }
  const touched = [move.from, move.to];
  if (touched.includes(squareToIndex("a1"))) next.castling.Q = false;
  if (touched.includes(squareToIndex("h1"))) next.castling.K = false;
  if (touched.includes(squareToIndex("a8"))) next.castling.q = false;
  if (touched.includes(squareToIndex("h8"))) next.castling.k = false;

  next.ep = move.double ? at(rankOf(move.from) + (color === "w" ? 1 : -1), fileOf(move.from)) : null;
  next.half = kind === "p" || pos.board[move.to] ? 0 : pos.half + 1;
  if (color === "b") next.full = pos.full + 1;
  next.turn = opposite(color);
  return next;
}

export function legalMoves(pos, color = pos.turn) {
  const result = [];
  for (const move of pseudoMoves(pos, color)) {
    const next = applyMove(pos, move);
    if (!inCheck({ ...next, turn: color }, color)) result.push(move);
  }
  return result;
}

export function movesFrom(pos, square) {
  const from = typeof square === "string" ? squareToIndex(square) : square;
  const piece = pos.board[from];
  if (!piece) return [];
  return legalMoves(pos, colorOf(piece)).filter((move) => move.from === from);
}

const PIECE_LETTERS = { n: "n", b: "b", r: "r", q: "q", k: "k" };

export function parseSan(pos, san) {
  if (!san) return null;
  const clean = san.replace(/[+#!?]/g, "").replace(/e\.p\./i, "");
  const legal = legalMoves(pos);
  if (clean === "O-O" || clean === "0-0") return legal.find((move) => move.castle === "king") || null;
  if (clean === "O-O-O" || clean === "0-0-0") return legal.find((move) => move.castle === "queen") || null;

  const promotion = clean.includes("=") ? clean.split("=")[1].toLowerCase() : null;
  const body = clean.split("=")[0];
  const isPawn = /^[a-h]/.test(body);
  const pieceLetter = isPawn ? "p" : PIECE_LETTERS[body[0].toLowerCase()];
  if (!pieceLetter) return null;
  const targetIndex = squareToIndex(body.slice(-2));
  const middle = body.slice(isPawn ? 0 : 1, -2).replace("x", "");

  const candidates = legal.filter((move) => {
    if (pos.board[move.from].toLowerCase() !== pieceLetter) return false;
    if (move.to !== targetIndex) return false;
    if (promotion && (move.promo || "q") !== promotion) return false;
    if (middle) {
      if (middle.length === 1) {
        if (/[a-h]/.test(middle) && fileOf(move.from) !== middle.charCodeAt(0) - 97) return false;
        if (/\d/.test(middle) && rankOf(move.from) !== Number(middle)) return false;
      } else if (indexToSquare(move.from) !== middle) return false;
    }
    return true;
  });
  return candidates[0] || null;
}

export function playSan(pos, sanList) {
  let current = pos;
  for (const san of sanList) {
    const move = parseSan(current, san);
    if (!move) throw new Error(`Illegal move ${san} in ${toFen(current)}`);
    current = applyMove(current, move);
  }
  return current;
}

export function checkSquare(pos) {
  if (!inCheck(pos, pos.turn)) return null;
  return indexToSquare(findKing(pos, pos.turn));
}
