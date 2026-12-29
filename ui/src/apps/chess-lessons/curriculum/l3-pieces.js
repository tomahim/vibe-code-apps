// Level 3, topic 1 - "Make the Most of Your Pieces".
// Follows the course videos: same positions, same order.
export const makeTheMostOfPieces = [
  {
    id: "using-your-knights",
    title: "Using Your Knights",
    summary: "Where a knight belongs, and what it can do from there.",
    steps: [
      {
        text: "The knight is the only piece that jumps, and the number of squares it can reach depends entirely on where it stands. In the corner it has two.",
        fen: "8/8/8/8/8/8/8/N7",
      },
      {
        text: "On the side of the board, four.",
        fen: "8/8/8/8/N7/8/8/8",
      },
      {
        text: "In the center, eight. That is why a knight belongs in the middle of the board, where it can leap into action anywhere.",
        fen: "8/8/8/3N4/8/8/8/8",
      },
      {
        text: "Even better is the sixth rank. From there the knight still covers the center, and it is already looking at the squares where the king and the other valuable pieces live.",
        fen: "r1bqk2r/3pnppp/p1p1p3/1pP1P3/1P2N3/PB4P1/1Q4PP/2R2R1K w - - 0 1",
        moves: ["Nd6"],
      },
      {
        text: "The knight and the queen make a famous pair: between them they cover every square the king might run to. Here the queen holds g7 and the knight finishes the job on f7.",
        fen: "7k/8/6Q1/4N3/8/8/8/6K1 w - - 0 1",
        moves: ["Nf7#"],
      },
      {
        text: "One more job for the knight: it is the best blockader of an advanced pawn. Rooks hate standing in front of a pawn, bishops are not much better, but a knight is happy there, and it still attacks the squares around it.",
        fen: "r5k1/5ppp/5n2/pBb1r3/P2p1N2/1P4R1/5PPP/5RK1 w - - 0 1",
        moves: ["Nd3"],
      },
    ],
    question: {
          "prompt": "Why does a knight belong in the center?",
          "options": [
                "It controls eight squares there instead of two or four",
                "It is safer from pawns there",
                "It moves faster in the center"
          ],
          "answer_index": 0,
          "explain": "Two squares from the corner, four from the side, eight from the center. That is the whole argument."
    },
  },
  {
    id: "using-your-bishops",
    title: "Using Your Bishops",
    summary: "Long diagonals, the bishop pair, and what happens when a bishop is trapped.",
    steps: [
      {
        text: "Bishops work from a distance. From the long diagonal a bishop can pressure a square in the enemy camp from several different squares, so it can stay safe and still do its job.",
        fen: "r5k1/pB3ppp/5b2/8/8/1P4P1/P4P1P/4R1K1 w - - 0 1",
        moves: ["Bc6"],
      },
      {
        text: "A bishop is also easy to push around with pawns, and a bishop that runs out of squares is simply lost.",
        fen: "rnbqr1k1/pppp1pp1/5n1p/b3p3/2P1P3/P2P1N2/1P2BPPP/RNBQ1RK1 w - - 0 1",
        moves: ["b4","Bb6","c5"],
      },
      {
        text: "The two bishops together are stronger than the sum of their parts: one covers the light squares, the other the dark ones, and between them they blanket a whole half of the board.",
        fen: "4nn1k/6p1/p6p/1p6/1P1BB3/P7/5PPP/6K1 w - - 0 1",
      },
      {
        text: "With the queen in front they become a mating machine. The queen checks the king on h8, the dark-squared bishop takes away its escape, and the light-squared bishop covers the flight squares on the long diagonal.",
        fen: "2r3k1/p1q2pp1/1pn4p/3p4/3P3B/2PQ3P/PPB2PP1/6K1 w - - 0 1",
        moves: ["Qh7+","Kf8","Qh8#"],
      },
    ],
    question: {
          "prompt": "Why do bishops work best on long diagonals?",
          "options": [
                "They control key squares from far away and stay out of trouble",
                "They move faster along the edge",
                "They cannot be captured there"
          ],
          "answer_index": 0,
          "explain": "Distance is the bishop's advantage: pressure on a square without standing next to it."
    },
  },
  {
    id: "using-your-rooks",
    title: "Using Your Rooks",
    summary: "Open files, the seventh rank, and two rooks that cannot be stopped.",
    steps: [
      {
        text: "Rooks start on the most useless squares on the board. They need files with no pawns on them, because that is where they can see all the way to the other side.",
        fen: "r4rk1/ppp2ppp/2p5/8/8/3PR1P1/PPP2P1P/R5K1 w - - 0 1",
      },
      {
        text: "Two rooks on the same open file are stronger still: Black cannot fight for that file at all.",
        fen: "r4rk1/ppp2ppp/2p5/8/8/3PR1P1/PPP2P1P/R5K1 w - - 0 1",
        moves: ["Re1"],
      },
      {
        text: "A semi-open file has pawns from one army only. That is enough: the rook attacks the enemy pawn, or protects its own as it advances.",
        fen: "4nrk1/5ppp/2p5/8/P7/5N1P/5PP1/2R3K1 w - - 0 1",
      },
      {
        text: "The best square of all is the seventh rank. From there a rook attacks the pawns where they stand and cuts the king off on its back rank.",
        fen: "r5k1/pp5p/6p1/PP4P1/5P2/8/8/3R2K1 w - - 0 1",
        moves: ["Rd7"],
      },
      {
        text: "Two rooks on the seventh are so strong that players call them pigs on the seventh. Nothing defends against them.",
        fen: "r4rk1/ppR1R2p/6p1/PP4P1/7P/8/5P2/6K1 w - - 0 1",
      },
    ],
    question: {
          "prompt": "What is the best rank for a rook?",
          "options": [
                "The seventh",
                "The fourth",
                "The second"
          ],
          "answer_index": 0,
          "explain": "On the seventh it eats pawns and traps the king on the back rank. Two of them there are \"pigs on the seventh\"."
    },
  },
  {
    id: "using-your-queen",
    title: "Using Your Queen",
    summary: "The strongest piece, the easiest one to lose, and the pieces she works best with.",
    steps: [
      {
        text: "The queen is the most powerful piece on the board, which also makes her the easiest to trap. Here she has wandered in, and there is no way out.",
        fen: "7r/p7/8/8/7P/6P1/3Q1PK1/r7 b - - 0 1",
      },
      {
        text: "She is at her best when other pieces support her. With the two bishops behind her, the queen leads an attack that the king cannot survive.",
        fen: "r3rbk1/pp3ppp/1q1ppnn1/8/Q1BP4/4RN2/PPPB1PPP/2R3K1 w - - 0 1",
      },
      {
        text: "The queen and a knight are another strong pair: the queen takes squares away and the knight covers the ones she cannot reach.",
        fen: "1rb1kb1r/1p1n1p1p/p2p2pn/q1p1p1N1/2B1P3/2NP4/PPP2PPP/R1BQ1RK1 w - - 0 1",
        moves: ["Qf3"],
      },
      {
        text: "And do not bring her out too early. Here Black has spent three moves with the queen while White developed, and every check just helps White bring another piece into the game.",
        fen: "rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq - 0 1",
        moves: ["Nc3","Qd4","Nf3","Qc5","d4","Qf5","Bd3"],
      },
      {
        text: "Her real target is the king. Queen and knight together finish the job here: the queen lands on h7 with the knight guarding the escape squares.",
        fen: "5r1k/1p3pp1/pbq4p/6N1/2P5/1P6/P1Q2PPP/4R1K1 w - - 0 1",
        moves: ["Qh7#"],
      },
    ],
    question: {
          "prompt": "When is the queen strongest?",
          "options": [
                "When other pieces support her and she attacks the king",
                "When she goes hunting for pawns on her own",
                "In the first three moves of the game"
          ],
          "answer_index": 0,
          "explain": "Supported, and aimed at the king. Alone and early, she gets chased and can even be trapped."
    },
  },
  {
    id: "using-your-king",
    title: "Using Your King",
    summary: "Hide him in the middlegame, activate him in the endgame.",
    steps: [
      {
        text: "In the opening the king needs a safe place, and castling is how he gets one. He sits behind the pawns while the pieces fight for the center.",
        fen: "r1bqk2r/1pp2ppp/p1np1n2/2b1p3/P1B1P3/2PP1N2/1P3PPP/RNBQK2R w KQkq - 0 1",
        moves: ["O-O"],
      },
      {
        text: "Once most of the pieces are gone the king changes job. He is slow, one square at a time, but he attacks in every direction, and in the endgame he is a fighting piece.",
        fen: "6k1/5ppp/8/2np1P2/8/3PK1B1/2P3PP/8 w - - 0 1",
        moves: ["Kd4"],
      },
      {
        text: "So both sides should walk their kings toward the center and use them to escort the pawns. Here White plays f3 to open a path, and the king sets off.",
        fen: "6k1/5ppp/8/1p6/1P6/8/5PPP/6K1 w - - 0 1",
        moves: ["f3"],
      },
      {
        text: "Black pushes pawns instead, and the difference is the whole game: the white king arrives next to the pawns and the black king never leaves home.",
        fen: "6k1/5pp1/8/1p5p/1P6/5P2/6PP/6K1 w - - 0 1",
        moves: ["Kf2"],
      },
    ],
    question: {
          "prompt": "What is the king's job in the endgame?",
          "options": [
                "To become an active piece and help the pawns",
                "To stay in the corner",
                "To defend the pawns from the back rank"
          ],
          "answer_index": 0,
          "explain": "Once the heavy pieces are gone the king is strong: centralise him and escort the pawns."
    },
  },
  {
    id: "using-your-pawns",
    title: "Using Your Pawns",
    summary: "Four jobs for the pawns: control, protection, breaking open, and promotion.",
    steps: [
      {
        text: "A pawn is worth one point, but the eight of them decide the shape of the whole game. Their first job is control: look at how many key central squares this pawn chain covers, while Black has pieces and nowhere to put them.",
        fen: "r2qnrk1/pbpn1ppp/1p1p1p2/3P4/1PP1PP2/2N2N2/P3B1PP/R2Q1RK1 w - - 0 1",
      },
      {
        text: "The second job is protection. These black pieces look powerful, but every one of them is guarded by a pawn.",
        fen: "2r3k1/5pp1/7p/6n1/2p1p3/1pPnPbB1/3R3P/5RK1 w - - 0 1",
      },
      {
        text: "The third is the battering ram. The pawn on h6 opens the position by taking on g7, and the h-file that appears is the road the queen and rook use to mate.",
        fen: "5rk1/ppq1nppp/2p4P/8/2B1N2Q/5P2/PPP3P1/1K5R w - - 0 1",
        moves: ["hxg7"],
      },
      {
        text: "The fourth is the whole point of the endgame: a pawn that reaches the other side becomes a queen.",
        fen: "8/P7/2k5/8/8/8/8/6K1 w - - 0 1",
        moves: ["a8=Q"],
      },
    ],
    question: {
          "prompt": "What are pawns for?",
          "options": [
                "Controlling squares, protecting pieces, breaking open the position, and promoting",
                "Only for defending the king",
                "Only for capturing other pawns"
          ],
          "answer_index": 0,
          "explain": "All four jobs show up in the video, and the last one wins the game."
    },
  },
  {
    id: "pieces-working-together",
    title: "Pieces Working Together",
    summary: "A coordinated team beats scattered pieces, even with equal material.",
    steps: [
      {
        text: "Chess is a team game. Look at White here: the pawns help each other and control the center, the queen and bishop share the b1-h7 diagonal, both knights are in the attack, and the rooks are connected behind them.",
        fen: "r2n1rk1/qp1b1ppp/p3p1n1/6N1/P2P4/2PQ1N2/1PB2RPP/5R1K w - - 0 1",
      },
      {
        text: "Black has the same kind of army on paper, and none of it works: passive rooks, uncoordinated knights, an unprotected bishop and a queen doing nothing on a7.",
        fen: "r2n1rk1/qp1b1ppp/p3p1n1/6N1/P2P4/2PQ1N2/1PB2RPP/5R1K w - - 0 1",
        show: "a7",
      },
      {
        text: "The knight goes to e5, where it attacks the loose bishop on d7 and opens the f-file for the rooks at the same time.",
        fen: "r2n1rk1/qp1b1ppp/p3p1n1/6N1/P2P4/2PQ1N2/1PB2RPP/5R1K w - - 0 1",
        moves: ["Ne5"],
      },
      {
        text: "Now four white pieces bear down on f7. Black has no good defence: the g6 knight is pinned because moving it opens the b1-h7 diagonal, and taking on g5 opens the f-file and allows mate on f8.",
        fen: "r2n1rk1/qp1b1ppp/p3p1n1/4N1N1/P2P4/2PQ4/1PB2RPP/5R1K w - - 0 1",
      },
      {
        text: "The finish is teamwork again: the knight takes on g6, the h-pawn is forced to recapture, the knight covers h7, and the queen lands there with mate.",
        fen: "r2n1rk1/qp1b1ppp/p3p3/4n1N1/P2P4/2PQ4/1PB2RPP/5R1K w - - 0 1",
        moves: ["Qh7#"],
      },
    ],
    question: {
          "prompt": "What makes a team of pieces strong?",
          "options": [
                "Every piece has a job and they attack the same target together",
                "Having more pieces than the opponent",
                "Keeping all the pieces at home"
          ],
          "answer_index": 0,
          "explain": "In the video White and Black have equal material. Only one side's pieces work together."
    },
  },
];

