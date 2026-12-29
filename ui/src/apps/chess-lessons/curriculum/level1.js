import { START_FEN, pos } from "./helpers.js";
import { howToMove } from "./l1-moving.js";
import { playingTheGame } from "./l1-rules.js";

const level1 = {
  id: "level-1",
  kicker: "Level 1",
  title: "New to Chess",
  subtitle: "The pieces, the rules, and your first game",
  topics: [
    {
      id: "how-to-move",
      title: "How to Move the Pieces",
      subtitle: "One piece at a time, on an empty board",
      lessons: howToMove,
    },
    {
      id: "playing-the-game",
      title: "Playing the Game",
      subtitle: "Captures, check, mate, and the special moves",
      lessons: playingTheGame,
    },
  ],
};

export default level1;
