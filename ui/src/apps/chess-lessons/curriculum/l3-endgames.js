// Level 3, topic 2 - "Understanding Endgames".
// Follows the course videos: same positions, same order.
export const understandingEndgames = [
  {
    id: "passed-pawns",
    title: "Passed Pawns",
    summary: "A pawn with a clear road, and why connected ones are stronger.",
    steps: [
      {
        text: "Getting an extra queen is one of the quickest ways to win, and to get one a pawn has to travel the whole board. A pawn that can do it, with no enemy pawn in front of it and none able to catch it from the side, is a passed pawn.",
        fen: "7k/P7/4pq1p/8/6Q1/4P3/5PP1/6K1 w - - 0 1",
        show: "a7",
      },
      {
        text: "Here it runs: a8=Q, and the new queen gives check on the eighth rank.",
        fen: "7k/P7/4pq1p/8/6Q1/4P3/5PP1/6K1 w - - 0 1",
        moves: ["a8=Q+"],
      },
      {
        text: "Not every advanced pawn is passed. The pawn on f5 has an enemy pawn right in front of it on f6, so it is going nowhere. The pawn on b5 has nothing in front of it and no enemy pawn can catch it: that one is passed.",
        fen: "7k/8/5p2/1P3P2/8/8/8/7K w - - 0 1",
        show: "b5",
      },
      {
        text: "A passed pawn on its own can still be caught by the king. Push it and the king simply steps across.",
        fen: "8/8/3k4/1P6/8/8/6K1/8 w - - 0 1",
        moves: ["b6","Kc6"],
      },
      {
        text: "The answer is to make a second one. White adds a pawn with c4: now there are two connected passed pawns, and the king cannot stop both. If it takes one, the other runs.",
        fen: "8/8/1Pk5/8/2P5/6K1/8/8 w - - 0 1",
      },
      {
        text: "Two connected passed pawns against one are a winning majority, and this is what it looks like when the defender has to choose.",
        fen: "8/p3K1k1/8/PP6/8/8/8/8 w - - 0 1",
      },
    ],
    question: {
          "prompt": "Which of White's pawns is passed?",
          "fen": "7k/8/5p2/1P3P2/8/8/8/7K w - - 0 1",
          "options": ["The pawn on b5", "The pawn on f5", "Neither of them"],
          "answer_index": 0,
          "explain": "The pawn on f5 is blocked by the pawn on f6, so it is going nowhere. The pawn on b5 has nothing in front of it and no enemy pawn can catch it from the side, so b5 is the passed pawn."
    },
  },
  {
    id: "escort-the-pawn",
    title: "Escort the Pawn",
    summary: "A pawn usually needs its king to walk it home.",
    steps: [
      {
        text: "A pawn that can run to the other side by itself is a rare luxury. Usually the opponent throws everything at it, and the only reliable escort is your own king.",
        fen: "3K4/8/1p6/8/2k5/8/8/8 b - - 0 1",
        show: "b6",
      },
      {
        text: "The king steps in front of the enemy king and makes a shield. Now the enemy king cannot come any closer, and the pawn walks.",
        fen: "8/1k2K3/8/1p6/8/8/8/8 w - - 0 1",
      },
      {
        text: "The white king tries the other way round, and it makes no difference: the black king keeps the road closed while the pawn walks down the board behind it.",
        fen: "8/2k1K3/8/1p6/8/8/8/8 w - - 0 1",
        moves: ["Ke6","b4"],
      },
      {
        text: "So the king walks up the board next to its pawn, and there is nothing the defender can do about it.",
        fen: "k7/8/2K5/1P6/8/8/8/8 w - - 0 1",
        moves: ["Kc7"],
      },
      {
        text: "One classic exception: a rook pawn. If the defending king reaches the corner first, the pawn can never promote, and the game is drawn. Blocking the road to the corner comes before pushing the pawn.",
        fen: "8/4k3/8/3K4/8/P7/8/8 w - - 0 1",
      },
    ],
    question: {
          "prompt": "Why does the king usually have to escort the pawn?",
          "options": [
                "The opponent can stop a pawn on its own, but not the king and the pawn together",
                "Because pawns cannot move without the king nearby",
                "Because the king must protect the promotion square"
          ],
          "answer_index": 0,
          "explain": "The king shields the pawn and clears the road; alone, the pawn gets caught."
    },
  },
  {
    id: "sacrificing-to-promote",
    title: "Sacrificing to Promote",
    summary: "Give material to open the road to a new queen.",
    steps: [
      {
        text: "Sometimes the only way through is to give something up. Here a black pawn on g7 stands between White and a queen, and f6 clears it out of the way.",
        fen: "8/k5p1/6P1/p4P2/Pp6/1K6/8/8 w - - 0 1",
        moves: ["f6"],
      },
      {
        text: "Black has to take, and the g-pawn is through: g7 next, and the new queen wins the game long before Black can make one.",
        fen: "8/k7/5pP1/p7/Pp6/1K6/8/8 w - - 0 1",
        moves: ["g7"],
      },
      {
        text: "The same idea with a bishop: Bxa6 removes the pawn that guards the road, and if Black recaptures, the b-pawn is passed.",
        fen: "8/1p2b1k1/pPp2p2/P1Pp1Pp1/3P2Pp/3B3P/6K1/8 w - - 0 1",
        moves: ["Bxa6"],
      },
      {
        text: "Black takes, and b7 puts the pawn one square from queening. A bishop is a small price for a queen.",
        fen: "8/4b1k1/pPp2p2/P1Pp1Pp1/3P2Pp/7P/6K1/8 w - - 0 1",
        moves: ["b7"],
      },
      {
        text: "And when one sacrifice is not enough, give two: Black gives a knight for the b3 pawn, then a bishop for the same square, and the a-pawn walks in behind them.",
        fen: "8/KB3P1P/N1P3Pp/1Pp3p1/1p3n2/p2b1p2/8/3k4 b - - 0 1",
      },
    ],
    question: {
          "prompt": "When is it worth giving up a piece for a pawn?",
          "options": [
                "When the pawn becomes a queen that wins the game",
                "Whenever the pawn is passed",
                "Never: material is material"
          ],
          "answer_index": 0,
          "explain": "A queen beats a bishop. If the sacrifice makes a passer that cannot be stopped, it is a good trade."
    },
  },
  {
    id: "pawn-breakthrough",
    title: "3 v 3 Pawn Breakthrough",
    summary: "Three pawns against three, and one move that decides it.",
    steps: [
      {
        text: "Three pawns against three on the same side looks completely blocked. It is not: there is a breakthrough that forces a passed pawn.",
        fen: "8/k4ppp/8/5PPP/8/8/K7/8 w - - 0 1",
      },
      {
        text: "g6 is the move. White offers a pawn to open the file.",
        fen: "8/k4ppp/8/5PPP/8/8/K7/8 w - - 0 1",
        moves: ["g6"],
      },
      {
        text: "If Black takes with the h-pawn, the f-pawn goes to f6 and the pawns roll through.",
        fen: "8/k4pp1/6p1/5P1P/8/8/K7/8 w - - 0 1",
        moves: ["f6"],
      },
      {
        text: "Black takes again, and h6 finishes the job: one of the two pawns will queen.",
        fen: "8/k4p2/5pp1/7P/8/8/K7/8 w - - 0 1",
        moves: ["h6"],
      },
      {
        text: "The kings are far away, so the new queen settles it on her own.",
        fen: "8/k4pP1/8/7p/8/8/K7/8 w - - 0 1",
        moves: ["g8=Q"],
      },
    ],
    question: {
          "prompt": "White to move. How does White force the breakthrough on the kingside?",
          "fen": "8/k4p2/5pp1/7P/8/8/K7/8 w - - 0 1",
          "turn": "w",
          "options": ["h6", "hxg6", "Kb3"],
          "answer_index": 0,
          "explain": "h6 attacks the g6 pawn, and if Black takes it with gxh6 the f6 pawn is left without a partner, so f6 goes next and the white pawns run. Taking on g6 first gets nowhere.",
    },
  },
  {
    id: "exchanging-down-to-a-win",
    title: "Exchanging Down to a Win",
    summary: "When you are ahead, trade pieces, not pawns.",
    steps: [
      {
        text: "If you have five apples and your opponent has three, and you each throw one away, you are closer to winning, not further. Even trades favour the side that is ahead.",
        fen: "5kq1/8/8/8/4Q3/8/PP3K2/8 w - - 0 1",
      },
      {
        text: "Here White is two pawns up but the queen checks are annoying. Trading queens turns it into a pawn ending that wins by itself.",
        fen: "5kq1/8/8/8/4Q3/8/PP3K2/8 w - - 0 1",
        moves: ["Qa8+","Kf7","Qxg8+","Kxg8"],
      },
      {
        text: "And now the pawn does the work: a4, and the black king cannot get across in time.",
        fen: "6k1/8/8/8/8/8/PP3K2/8 w - - 0 1",
        moves: ["a4"],
      },
      {
        text: "The same logic with a queen for a rook: Black gives the queen for the rook that is holding the pawns, because the pawns then run.",
        fen: "1K6/PP4P1/2R5/6pp/3P4/8/pp4q1/1k6 b - - 0 1",
        moves: ["Qxf3"],
      },
      {
        text: "And when you are a rook up, trading queens is exactly what you want, even at the cost of a bishop: the queens come off on f1 and the endgame is won without any counterplay.",
        fen: "1K6/2P3P1/QP3P2/5q2/6b1/1P2P1p1/1p5p/1kr5 b - - 0 1",
        moves: ["Qf1"],
      },
    ],
    question: {
          "prompt": "When you are ahead in material, what should you trade?",
          "options": [
                "Pieces, keeping enough pawns to win",
                "Pawns, to open lines",
                "Nothing: keep every piece"
          ],
          "answer_index": 0,
          "explain": "Even trades help the side that is ahead. Trade the pieces, keep the pawns."
    },
  },
  {
    id: "rule-of-the-square",
    title: "Rule of the Square",
    summary: "One glance tells you whether the king catches the pawn.",
    steps: [
      {
        text: "A king chasing a passed pawn can be judged without counting a single move. Draw a square from the pawn to its promotion square: if the king can step inside that square, it catches the pawn.",
        fen: "8/8/8/8/P7/5k2/8/6K1 w - - 0 1",
        show: "a4",
      },
      {
        text: "Here the square is a4-a8-e8-e4, and the black king on f3 is one move from stepping into it. Ke4, and the pawn is caught.",
        fen: "8/8/8/8/P7/5k2/8/6K1 b - - 0 1",
        moves: ["Ke4"],
      },
      {
        text: "Watch it work: a5, Kd5, a6, Kc6, a7, Kb7. The king arrives on the promotion square just in time, and the game is drawn.",
        fen: "8/8/8/8/P7/4k3/8/6K1 w - - 0 1",
        moves: ["a5"],
      },
      {
        text: "The chase ends like this: the black king stands on b7 and the white pawn on a7. There is no way to make progress, so the position is a draw.",
        fen: "8/1k6/P7/8/8/8/8/6K1 b - - 0 1",
      },
      {
        text: "The same position with White to move is different: the pawn moves first, the square shrinks to a5-d8-d5-a8, and the king on f3 is outside it. The pawn promotes.",
        fen: "8/8/8/8/P7/5k2/8/6K1 w - - 0 1",
        moves: ["a5"],
      },
      {
        text: "One exception: a pawn still on its starting square can move two squares, so the square is drawn from the square it lands on. A pawn on a2 with the king far away is safe.",
        fen: "7K/8/8/8/8/8/P7/7k w - - 0 1",
        moves: ["a4"],
      },
    ],
    question: {
          "prompt": "Black to move. Can the king catch the pawn, and with which move?",
          "fen": "8/8/8/8/P7/5k2/8/6K1 b - - 0 1",
          "turn": "b",
          "options": ["Ke4", "Kf4", "Kg3"],
          "answer_index": 0,
          "explain": "Ke4 steps inside the square of the pawn - a4, a8, e8, e4 - so the king catches it: a5 Kd5, a6 Kc6, a7 Kb7. Any other king move stays outside the square and the pawn promotes."
    },
  },
  {
    id: "creating-a-passed-pawn",
    title: "Creating a Passed Pawn",
    summary: "Turning a blocked pawn into a passed one, by force.",
    steps: [
      {
        text: "A passed pawn is a criminal that has to be kept under lock and key, as Nimzowitsch said. Most endgames are won by making one.",
        fen: "1K6/1P1k4/1p6/7p/8/8/8/8 w - - 0 1",
        show: "b7",
      },
      {
        text: "Here the a-pawn is on a6 and the b-pawn on b5. b6 forces the issue: the black a7 pawn has to take, and then the a-file is clear.",
        fen: "8/p7/P7/1P6/8/7k/8/7K w - - 0 1",
        moves: ["b6"],
      },
      {
        text: "Black takes, and a7 makes the new passed pawn. Nothing can stop it now.",
        fen: "8/8/Pp6/8/8/7k/8/7K w - - 0 1",
        moves: ["a7"],
      },
      {
        text: "The same trick with pieces on the board: Rxe6 gives up the exchange to turn the d-pawn into a passed pawn.",
        fen: "8/3p4/3Pb3/8/8/7k/8/2K1R3 w - - 0 1",
        moves: ["Rxe6"],
      },
      {
        text: "Black takes, and d7 decides the game: the pawn promotes next move whatever Black does.",
        fen: "8/8/3Pp3/8/8/7k/8/2K5 w - - 0 1",
        moves: ["d7"],
      },
      {
        text: "And a pawn majority does it quietly: b4 pulls the a-pawn across, and the a-pawn becomes the passer.",
        fen: "8/8/8/p7/P3k3/1P6/8/1K6 w - - 0 1",
        moves: ["b4"],
      },
      {
        text: "Black takes, and a5 makes the new passed pawn on the side where White has the extra pawn.",
        fen: "8/8/8/8/Pp2k3/8/8/1K6 w - - 0 1",
        moves: ["a5"],
      },
    ],
    question: {
          "prompt": "How do you create a passed pawn from a blocked one?",
          "options": [
                "Force a pawn trade on the side that clears the file",
                "Push it forward until something happens",
                "Trade pieces first"
          ],
          "answer_index": 0,
          "explain": "A sacrifice or a pawn offer that removes the block makes the passer. The video shows three ways to do it."
    },
  },
];

