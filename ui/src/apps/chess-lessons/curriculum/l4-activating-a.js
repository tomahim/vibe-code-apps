// Level 4, topic 3 - "Activating Your Pieces", part one.
// Positions and moves taken from the course videos board frames.
export const activatingPiecesA = [
  {
    id: "isolated-and-hanging-pawns",
    title: "Isolated and Hanging Pawns",
    summary: "The pawn with no neighbour: a weakness in the endgame, a weapon in the middlegame.",
    steps: [
      { text: "White has an isolated pawn on d4: no pawn on c or e can ever defend it, so only pieces can. In an endgame that is a real weakness, and this is the position the video uses to show why. Black's pieces are more active, and the d4 pawn needs a guard at all times.", fen: "3r2k1/pp3pp1/1q2p2p/3r4/3P4/3R2P1/PP1Q1P1P/3R2K1 w - - 0 1" },
      { text: "So the queen has to drop back and defend. Every white piece ends up watching d4 while Black chooses where to attack, which is the whole problem with an isolated pawn once the position goes quiet.", fen: "3r2k1/pp3pp1/1q2p2p/3r4/3P4/3R2P1/PP1Q1P1P/3R2K1 w - - 0 1", moves: ["Qe2"] },
      { text: "The same pawn in the middlegame is a different animal. White has the isolated queen's pawn, and the video's advice is to keep the pieces on: the open c- and e-files belong to the rooks, and the pawn controls squares in Black's half.", fen: "r1bq1rk1/pp2bppp/2n1pn2/8/3P4/2N2N2/PPB2PPP/R1BQR1K1 w - - 0 1" },
      { text: "A useful little move first. It stops ...Nb4, which is exactly how Black would blockade the pawn from the front.", fen: "r1bq1rk1/pp2bppp/2n1pn2/8/3P4/2N2N2/PPB2PPP/R1BQR1K1 w - - 0 1", moves: ["a3"] },
      { text: "Black blockades anyway. The square in front of an isolated pawn is the square to occupy, because no pawn can attack a piece there and the pawn itself is stopped for good.", fen: "r1bq1rk1/pp2bppp/2n1pn2/8/3P4/P1N2N2/1PB2PPP/R1BQR1K1 b - - 0 1", moves: ["Nd5"] },
      { text: "White answers by aiming the queen at the kingside. That is the trade in these positions: Black blockades and trades pieces, White attacks with whatever is left.", fen: "r1bq1rk1/pp2bppp/2n1p3/3n4/3P4/P1N2N2/1PB2PPP/R1BQR1K1 w - - 1 2", moves: ["Qd3"] },
    ],
    question: {
      "prompt": "What is the best way to fight an isolated pawn?",
      "options": [
        "Block the square in front of it and trade pieces",
        "Attack it with pawns",
        "Ignore it and attack elsewhere"
      ],
      "answer_index": 0,
      "explain": "A piece on the square in front of the pawn stops it for good. Then every trade brings the endgame closer, and in the endgame the pawn is simply a weakness."
    },
  },
  {
    id: "outposts",
    title: "Outposts",
    summary: "A square no enemy pawn can attack, and the piece that lives there.",
    steps: [
      { text: "An outpost is a square that no enemy pawn can ever attack. White's knight on e3 is looking at f5 and d5, and the video asks which one it should take.", fen: "2r1r1k1/3qbppp/p2p4/1p2p3/4P3/2PQN3/PP3PPP/R4RK1 w - - 0 1" },
      { text: "The knight goes to f5. Black cannot play ...g6 to chase it, because the pawn on h7 and the bishop on e7 leave no pawn free to do the job, and from f5 the knight hits d6, e7 and g7.", fen: "2r1r1k1/3qbppp/p2p4/1p2p3/4P3/2PQN3/PP3PPP/R4RK1 w - - 0 1", moves: ["Nf5"] },
      { text: "Black pushes it away anyway, and that is part of the point: the pawn move weakens the dark squares around it, so even a challenged outpost has cost the defender something.", fen: "2r1r1k1/3qbppp/p2p4/1p2pN2/4P3/2PQ4/PP3PPP/R4RK1 b - - 1 1", moves: ["g6"] },
      { text: "The other square, d5, is the better outpost of the two: the knight can reach it in one jump, and from there it controls even more of the board. A piece that can choose between two good squares is worth more than the pawns trying to chase it.", fen: "2r1r1k1/3qbp1p/p2p2p1/1p2pN2/4P3/2PQ4/PP3PPP/R4RK1 w - - 0 2" },
    ],
    question: {
      "prompt": "What makes a square a good outpost?",
      "options": [
        "No enemy pawn can attack it",
        "It is in the centre",
        "It is near your own king"
      ],
      "answer_index": 0,
      "explain": "An outpost is a square no enemy pawn can attack. A knight there is safe from the one piece that can always chase a knight away."
    },
  },
  {
    id: "batteries",
    title: "Batteries",
    summary: "Two pieces on one line: where the battery goes, and which piece should lead it.",
    steps: [
      { text: "A battery is two or more pieces on the same line, aimed at the same point. White's bishop on c2 already stares at h7; the question is where the queen belongs on that diagonal.", fen: "2rq1rk1/pb1nbppp/1pn1p3/3p4/3P1B2/P1P2NN1/1PB2PPP/R2QR1K1 w - - 0 1" },
      { text: "Behind the bishop is the version that does not work. The threat is Bxh7+, and the answer is a knight to f6 and then h6. The queen on b1 does nothing on the long diagonal, and the rook on a1 is stuck behind her.", fen: "2rq1rk1/pb1nbppp/1pn1p3/3p4/3P1B2/P1P2NN1/1PB2PPP/R2QR1K1 w - - 0 1", moves: ["Qb1"] },
      { text: "Black develops and covers h7 at the same time. That is the move that takes the sting out of the battery.", fen: "2rq1rk1/pb1nbppp/1pn1p3/3p4/3P1B2/P1P2NN1/1PB2PPP/RQ2R1K1 b - - 1 1", moves: ["Nf6"] },
      { text: "White attacks the defender instead.", fen: "2rq1rk1/pb2bppp/1pn1pn2/3p4/3P1B2/P1P2NN1/1PB2PPP/RQ2R1K1 w - - 2 2", moves: ["Bg5"] },
      { text: "And Black just pushes the bishop back. A battery aimed at the king works when the leading piece can be given up to open the line; a queen leading it cannot be.", fen: "2rq1rk1/pb2bppp/1pn1pn2/3p2B1/3P4/P1P2NN1/1PB2PPP/RQ2R1K1 b - - 3 2", moves: ["h6"] },
      { text: "The same position with the other arrangement. Now the queen goes in front.", fen: "2rq1rk1/pb1nbppp/1pn1p3/3p4/3P1B2/P1P2NN1/1PB2PPP/R2QR1K1 w - - 0 1" },
      { text: "Qd3 puts the queen on the diagonal herself. She threatens mate on h7 at once, the rooks are connected, and the bishop behind her supports the attack instead of having to break through.", fen: "2rq1rk1/pb1nbppp/1pn1p3/3p4/3P1B2/P1P2NN1/1PB2PPP/R2QR1K1 w - - 0 1", moves: ["Qd3"] },
      { text: "Black has to defend the same way.", fen: "2rq1rk1/pb1nbppp/1pn1p3/3p4/3P1B2/P1PQ1NN1/1PB2PPP/R3R1K1 b - - 1 1", moves: ["Nf6"] },
      { text: "And now the pressure is real: the knight on f6 is pinned against the queen, and Black's best is the weakening ...g6. Same pieces, same squares, and the difference between the two batteries is the lesson.", fen: "2rq1rk1/pb2bppp/1pn1pn2/3p4/3P1B2/P1PQ1NN1/1PB2PPP/R3R1K1 w - - 2 2", moves: ["Bg5"] },
    ],
    question: {
      "prompt": "Which piece should lead a battery aimed at the enemy king?",
      "options": [
        "The cheaper one, so it can be sacrificed to open the line",
        "The queen, because she is the strongest",
        "Whichever one is already on the line"
      ],
      "answer_index": 0,
      "explain": "A battery usually has to break through by force, and that means giving up the leading piece. A rook or a bishop can be offered; a queen usually cannot."
    },
  },
  {
    id: "pigs-on-the-seventh",
    title: "Pigs on the Seventh",
    summary: "Two rooks on the seventh rank: the most uncomfortable pair of pieces in chess.",
    steps: [
      { text: "One rook on the seventh is strong. Two of them, called pigs on the seventh, eat everything in their path. The black pawns on b7 and g7 have nowhere to hide.", fen: "r1r3k1/1p4pp/pP6/P1p5/2P5/7P/6P1/3R1RK1 w - - 0 1" },
      { text: "The first rook invades and attacks b7.", fen: "r1r3k1/1p4pp/pP6/P1p5/2P5/7P/6P1/3R1RK1 w - - 0 1", moves: ["Rd7"] },
      { text: "Black defends the pawn with a rook.", fen: "r1r3k1/1p1R2pp/pP6/P1p5/2P5/7P/6P1/5RK1 b - - 1 1", moves: ["Rb8"] },
      { text: "The second rook joins it. Now b7 and g7 are both attacked, and Black has one defender for two targets.", fen: "1rr3k1/1p1R2pp/pP6/P1p5/2P5/7P/6P1/5RK1 w - - 2 2", moves: ["Rf7"] },
      { text: "Black tries to trade one of the intruders off.", fen: "1rr3k1/1p1R1Rpp/pP6/P1p5/2P5/7P/6P1/6K1 b - - 3 2", moves: ["Rf8"] },
      { text: "And the pigs start eating: the rook takes on g7 with check, and after the king moves the other rook takes on h7. Two pawns in two moves, and the king is left with nothing in front of it.", fen: "1r3rk1/1p1R1Rpp/pP6/P1p5/2P5/7P/6P1/6K1 w - - 4 3", moves: ["Rxg7+"] },
    ],
    question: {
      "prompt": "Why are two rooks on the seventh rank so strong?",
      "options": [
        "They attack the pawns from behind, where no pawn can defend them",
        "They threaten the king directly",
        "They cut the board in half"
      ],
      "answer_index": 0,
      "explain": "Pawns cannot defend each other backwards. Rooks on the seventh attack them from behind, where the pawns themselves get in the way of their own defence."
    },
  },
  {
    id: "windmill",
    title: "The Windmill",
    summary: "A discovered check that repeats: the rook turns, the bishop hits, and the material falls.",
    steps: [
      { text: "This is Torre's windmill against Lasker. White's bishop on g5 and rook on g3 both look at the black king, but the bishop is pinned to the queen on h5, so taking on f6 looks impossible.", fen: "r3rnk1/pb3pp1/3pp2p/1q4BQ/1P1P4/4N1R1/P4PPP/4R1K1 w - - 0 1" },
      { text: "White plays it anyway and gives the queen up. The bishop takes on f6, and if Black takes the queen, the bishop on f6 will hit the king every time the rook moves. That is the windmill: a discovered check that can be repeated.", fen: "r3rnk1/pb3pp1/3pp2p/1q4BQ/1P1P4/4N1R1/P4PPP/4R1K1 w - - 0 1", moves: ["Bf6"] },
      { text: "Black takes the queen, as expected.", fen: "r3rnk1/pb3pp1/3ppB1p/1q5Q/1P1P4/4N1R1/P4PPP/4R1K1 b - - 1 1", moves: ["Qxh5"] },
      { text: "The rook takes on g7 with check and the bishop on f6 is uncovered.", fen: "r3rnk1/pb3pp1/3ppB1p/7q/1P1P4/4N1R1/P4PPP/4R1K1 w - - 0 2", moves: ["Rxg7+"] },
      { text: "The king steps aside.", fen: "r3rnk1/pb3pR1/3ppB1p/7q/1P1P4/4N3/P4PPP/4R1K1 b - - 0 2", moves: ["Kh8"] },
      { text: "The rook swings to f7 and discovers the bishop again. Every turn of the windmill wins a pawn, and the rook comes back to g7 to do it again. Torre won his queen back and three pawns, and the game.", fen: "r3rn1k/pb3pR1/3ppB1p/7q/1P1P4/4N3/P4PPP/4R1K1 w - - 1 3", moves: ["Rxf7+"] },
    ],
    question: {
      "prompt": "What makes a windmill work?",
      "options": [
        "A discovered check the rook can repeat on different squares",
        "A queen sacrifice",
        "Two rooks on the seventh rank"
      ],
      "answer_index": 0,
      "explain": "The bishop gives the check, so the rook is free to take something on every turn of the wheel. Each move wins material and comes back with check again."
    },
  },
];
