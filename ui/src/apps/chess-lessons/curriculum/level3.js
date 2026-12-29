import { START_FEN } from "./helpers.js";
import { makeTheMostOfPieces } from "./l3-pieces.js";
import { understandingEndgames } from "./l3-endgames.js";
import { winningWithTactics } from "./l3-tactics.js";
import { forcingMoves } from "./l3-forcing.js";
import { readingTheBoard } from "./l3-reading.js";

const level3 = {
  id: "level-3",
  kicker: "Level 3",
  title: "Intermediate",
  subtitle: "Key concepts: pieces, endgames, tactics",
  topics: [
    {
      id: "make-the-most-of-pieces",
      title: "Make the Most of Your Pieces",
      subtitle: "Where each piece belongs",
      lessons: makeTheMostOfPieces,
    },
    {
      id: "understanding-endgames",
      title: "Understanding Endgames",
      subtitle: "Passed pawns, the square of the pawn, and escorting",
      lessons: understandingEndgames,
    },
    {
      id: "winning-with-tactics",
      title: "Winning with Tactics",
      subtitle: "Sacrifices, traps and the tactics that win material",
      lessons: winningWithTactics,
    },
    {
      id: "forcing-moves",
      title: "Forcing Moves",
      subtitle: "Checks, threats and combinations",
      lessons: forcingMoves,
    },
    {
      id: "reading-the-board",
      title: "Reading the Board",
      subtitle: "Pawns, space and the kind of position you have",
      lessons: readingTheBoard,
    },
  ],
};

export default level3;
