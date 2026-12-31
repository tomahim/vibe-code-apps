// Level 3, topic 4 - "Forcing Moves".
// Follows the course videos: same positions, same order.
export const forcingMoves = [
  {
    id: "powerful-moves",
    title: "Powerful Moves",
    summary: "Checks and threats your opponent has to answer.",
    steps: [
      {
        text: "A powerful move is a forcing move: a check, a mate threat, or an attack on something that cannot be ignored. The point is not to win material immediately, but to make the opponent react to you.",
        fen: "r4r1k/p5p1/1p1b4/2pBR3/2P5/1P1q3P/P4PP1/2R1Q1K1 w - - 0 1",
      },
      {
        text: "Rh5 checks the king, and the bishop on d5 takes away its escape squares. Black has to block with the queen.",
        fen: "r4r1k/p5p1/1p1b4/2pBR3/2P5/1P1q3P/P4PP1/2R1Q1K1 w - - 0 1",
        moves: ["Rh5+"],
      },
      {
        text: "Qh7 is the only block, and then the rook simply takes the queen: Rxh7. One check won a queen for a rook.",
        fen: "r4r1k/p5pQ/1p1b4/2pB3R/2P5/1P6/P4PP1/2R1Q1K1 b - - 0 1",
      },
      {
        text: "A pawn can be a powerful move too. d4 hits the bishop on c5, and after it retreats to d6, e5 forks the bishop and the knight on f6.",
        fen: "r1b2rk1/p1ppqppp/1pn2n2/2b5/2B1P3/2P2N2/PP1P1PPP/RNBQR1K1 w - - 0 1",
        moves: ["d4"],
      },
      {
        text: "And a powerful move can simply gain time: develop with a threat, and the opponent spends a move answering instead of developing.",
        fen: "r1b2rk1/p1ppqppp/1pnb1n2/8/2BPP3/2P2N2/PP3PPP/RNBQR1K1 w - - 0 1",
      },
      {
        text: "The video's last example. Black has just retreated the queen to f6, which costs a move. White can develop and hit the queen in the same move, and the queen has to move again.",
        fen: "r1b1kb1r/ppp1nppp/2n2qp1/4p3/2B1P3/2NP1N1P/PPP2PP1/R1BQK2R w KQkq - 0 1",
      },
      {
        text: "Bg5 does both jobs: the dark-squared bishop comes out and the queen is under attack.",
        fen: "r1b1kb1r/ppp1nppp/2n2qp1/4p3/2B1P3/2NP1N1P/PPP2PP1/R1BQK2R w KQkq - 0 1",
        moves: ["Bg5"],
      },
      {
        text: "The queen has to move a second time, and Black falls further behind in development. That is what a powerful move buys: tempo, not material.",
        fen: "r1b1kb1r/ppp1nppp/2n2qp1/4p1B1/2B1P3/2NP1N1P/PPP2PP1/R2QK2R b KQkq - 1 1",
      },
    ],
    question: {
          "prompt": "White to move. Black's queen has just come to f6, costing a move. How does White gain another tempo and develop at the same time?",
          "fen": "r1b1kb1r/ppp1nppp/2n2qp1/4p3/2B1P3/2NP1N1P/PPP2PP1/R1BQK2R w KQkq - 0 1",
          "turn": "w",
          "options": ["Bg5", "Be3", "Qe2"],
          "answer_index": 0,
          "explain": "Bg5 brings the dark-squared bishop out and attacks the queen in the same move, so the queen has to move a second time and Black falls further behind in development."
    },
  },
  {
    id: "combinations",
    title: "Combinations",
    summary: "Forcing moves in a row that end in mate.",
    steps: [
      {
        text: "A combination is a short chain of forcing moves that you can see to the end. The Opera Game finish is the famous example.",
        fen: "4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4 w - - 0 1",
      },
      {
        text: "Qb8+ throws the queen at the knight that guards d8. Black has to take.",
        fen: "4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4 w - - 0 1",
        moves: ["Qb8+"],
      },
      {
        text: "Nxb8, and the knight has left the d-file. Rd8 is mate, with the bishop on g5 covering the escape square.",
        fen: "1n2kb1r/p4ppp/4q3/4p1B1/4P3/8/PPP2PPP/2KR4 w - - 0 1",
        moves: ["Rd8#"],
      },
      {
        text: "The same shape with a bishop at the end: Qxc6+ forces bxc6, and Ba6 is mate.",
        fen: "2krr3/pp1n1ppp/2p1pn2/8/5B2/2PB1Q1P/PPP2PP1/3RR1K1 w - - 0 1",
        moves: ["Qxc6+"],
      },
      {
        text: "The video's last combination. The d-file is wide open, so White's queen and the black queen are looking at each other, but the black king on e8 is guarding d8. Break the guard and the queen falls.",
        fen: "r1bqkb1r/1pp1nppp/p7/4p3/2B1P3/2N5/PPP2PPP/R1BQ1RK1 w - - 0 1",
      },
      {
        text: "Bxf7+ is the deflection. The bishop gives itself up to drag the king off d8.",
        fen: "r1bqkb1r/1pp1nppp/p7/4p3/2B1P3/2N5/PPP2PPP/R1BQ1RK1 w - - 0 1",
        moves: ["Bxf7+"],
      },
      {
        text: "The king has to take, and the guard on d8 is gone.",
        fen: "r1bqkb1r/1pp1nBpp/p7/4p3/4P3/2N5/PPP2PPP/R1BQ1RK1 b - - 0 1",
        moves: ["Kxf7"],
      },
      {
        text: "Qxd8, and Black has given a queen for a bishop. That is the whole combination: two forcing moves and the queen is won.",
        fen: "r1bq1b1r/1pp1nkpp/p7/4p3/4P3/2N5/PPP2PPP/R1BQ1RK1 w - - 0 2",
        moves: ["Qxd8"],
      },
    ],
    question: {
          "prompt": "White to move. The d-file is open but the black king is guarding d8. How does White win the queen?",
          "fen": "r1bqkb1r/1pp1nppp/p7/4p3/2B1P3/2N5/PPP2PPP/R1BQ1RK1 w - - 0 1",
          "turn": "w",
          "options": ["Bxf7+", "Bg5", "Re1"],
          "answer_index": 0,
          "explain": "Bxf7+ drags the king off d8: the king has to take the bishop, and then Qxd8 wins the queen. Two forcing moves, and the whole line is checked to the end, which is what makes it a combination."
    },
  },
  {
    id: "checkmate-in-3",
    title: "Checkmate in 3 Moves",
    summary: "Three of your moves and two of theirs.",
    steps: [
      {
        text: "Mate in three means three of your moves, with two replies from your opponent in between. Start with your most forcing moves.",
        fen: "r5k1/1bp3pp/rp6/3N4/4P3/P4R2/6PP/5RK1 w - - 0 1",
      },
      {
        text: "Ne7+ drives the king into the corner. Now f8 is defended only once.",
        fen: "r5k1/1bp3pp/rp6/3N4/4P3/P4R2/6PP/5RK1 w - - 0 1",
        moves: ["Ne7+"],
      },
      {
        text: "Kh8, and Rf8+ forces the rook to take.",
        fen: "r6k/1bp1N1pp/rp6/8/4P3/P4R2/6PP/5RK1 w - - 0 1",
        moves: ["Rf8+"],
      },
      {
        text: "Rxf8, and the second rook comes down: Rxf8 is mate.",
        fen: "5r1k/1bp1N1pp/rp6/8/4P3/P7/6PP/5RK1 w - - 0 1",
        moves: ["Rxf8#"],
      },
    ],
    question: {
      fen: "5r1k/1bp1N1pp/rp6/8/4P3/P7/6PP/5RK1 w - - 0 1",
      prompt: "This is the position the video ends on. Play the mate.",
      answer: "Rxf8#",
      hint: "The knight on e7 already takes squares away from the king. Which piece can finish the job on the back rank?",
      explain: "Rxf8 is mate: the rook takes the defender of the back rank, and the king has no square the knight does not cover.",
    },
  },
  {
    id: "queen-sacrifices",
    title: "Queen Sacrifices",
    summary: "Giving the strongest piece to finish the game.",
    steps: [
      {
        text: "Sacrificing the queen feels wrong, which is exactly why it works. If the queen goes and mate follows, the material never mattered.",
        fen: "5r2/1q3pkp/5Np1/2Q3P1/8/7b/5P1P/4R1K1 w - - 0 1",
      },
      {
        text: "Qxf8+ forces the king to take: the queen buys the back rank.",
        fen: "5r2/1q3pkp/5Np1/2Q3P1/8/7b/5P1P/4R1K1 w - - 0 1",
        moves: ["Qxf8+"],
      },
      {
        text: "Kxf8, and Re8 comes with check: the rook takes the eighth rank and the knight covers the escape squares. Black is lost.",
        fen: "5k2/1q3p1p/5Np1/6P1/8/7b/5P1P/4R1K1 w - - 0 1",
        moves: ["Re8+"],
      },
      {
        text: "A queen sacrifice does not have to end in mate. This is where one finished: White's h-pawns are doubled, the f-pawn is isolated, and after Nd2 White is a whole knight down with pawn weaknesses everywhere. A master like Marshall wins this without trouble.",
        fen: "5rk1/pp4pp/4p3/2R5/8/7P/P1Pn1P1P/6K1 w - - 0 1",
      },
    ],
    question: {
          "prompt": "When is a queen sacrifice a good move?",
          "options": [
                "When it forces mate or a draw that you could not get otherwise",
                "When you are losing anyway",
                "When the queen is attacked"
          ],
          "answer_index": 0,
          "explain": "The queen is a means. If giving her ends the game in your favour, give her."
    },
  },
  {
    id: "saving-draws",
    title: "Saving Draws",
    summary: "Perpetual check, stalemate, and the resources at the end.",
    steps: [
      {
        text: "When you are losing, look for the draw. A perpetual check is the most common rescue: the queen checks from squares the king cannot escape.",
        fen: "6k1/6p1/r1p5/8/1p6/qPp2Q2/P1P5/K6R w - - 0 1",
      },
      {
        text: "Rh8+ sacrifices the rook to drag the king out, and the queen starts checking.",
        fen: "6k1/6p1/r1p5/8/1p6/qPp2Q2/P1P5/K6R w - - 0 1",
        moves: ["Rh8+"],
      },
      {
        text: "Kxh8, Qh5+ and the king has no way to hide: Kg8, Qe8+, Kh7, Qh5+ and the game is drawn.",
        fen: "7k/6p1/r1p5/7Q/1p6/qPp5/P1P5/K7 b - - 0 1",
      },
      {
        text: "A skewer can also save the game: Bd5+ hits the king and the pawn that was about to promote, and the bishop takes it next move.",
        fen: "8/8/8/8/8/1kb5/p5B1/6K1 w - - 0 1",
        moves: ["Bd5+"],
      },
      {
        text: "The video's last rescue. Black is a whole queen down and White is ready to mate, but the black king in the corner is nearly smothered by its own pieces, and that is the resource.",
        fen: "6qk/3K4/8/8/5Q2/P2P4/5P2/8 b - - 0 1",
      },
      {
        text: "Qf7+ puts the queen where it attacks the white king and the white queen at the same time.",
        fen: "6qk/3K4/8/8/5Q2/P2P4/5P2/8 b - - 0 1",
        moves: ["Qf7+"],
      },
      {
        text: "If White takes her, Black has no legal move at all and it is stalemate, a draw. If White does not, the black queen takes the white one and Black is winning. Either way the loss is gone.",
        fen: "7k/3K1q2/8/8/5Q2/P2P4/5P2/8 w - - 1 2",
        moves: ["Qxf7"],
      },
    ],
    question: {
          "prompt": "Black to move. A queen down and about to be mated, how does Black save the game?",
          "fen": "6qk/3K4/8/8/5Q2/P2P4/5P2/8 b - - 0 1",
          "turn": "b",
          "options": ["Qf7+", "Qf8", "Qg7"],
          "answer_index": 0,
          "explain": "Qf7+ attacks the king and the queen together. Take her and Black is stalemated, with no legal move and no check; leave her and she takes the white queen."
    },
  },
];

// Level 3, topic 5 - "Reading the Board".
// Follows the course videos: same positions, same order.
