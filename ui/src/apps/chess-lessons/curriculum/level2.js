import { START_FEN } from "./helpers.js";
import { openingPrinciples } from "./l2-opening.js";
import { winningTheGame } from "./l2-winning.js";
import { capturingPieces } from "./l2-capturing.js";
import { findingCheckmate } from "./l2-mate.js";
import { bookOpenings } from "./l2-book.js";

const level2 = {
  id: "level-2",
  kicker: "Level 2",
  title: "Beginner",
  subtitle: "Fundamentals: openings, mates, captures",
  topics: [
    {
      id: "opening-principles",
      title: "Opening Principles",
      subtitle: "What to do in the first ten moves",
      lessons: openingPrinciples,
    },
    {
      id: "winning-the-game",
      title: "Winning the Game",
      subtitle: "Checkmates you will actually use",
      lessons: winningTheGame,
    },
    {
      id: "capturing-pieces",
      title: "Capturing Pieces",
      subtitle: "Values, counting, and the basic tactics",
      lessons: capturingPieces,
    },
    {
      id: "finding-checkmate",
      title: "Finding Checkmate",
      subtitle: "Pawn races, back ranks and weak squares",
      lessons: findingCheckmate,
    },
    {
      id: "intro-book-openings",
      title: "Intro to Book Openings",
      subtitle: "The first moves people actually play",
      lessons: bookOpenings,
    },
  ],
};

export default level2;

