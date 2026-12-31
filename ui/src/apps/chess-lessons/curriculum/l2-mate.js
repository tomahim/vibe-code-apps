// Level 2, topic 4 - "Finding Checkmate".
// Follows the course videos: same positions, same moves, same order.
export const findingCheckmate = [
  {
    id: "pawn-race",
    title: "Pawn Race",
    summary: "Two kings and one pawn each: the faster pawn wins.",
    steps: [
      {
        text: "Deep in the endgame you often get two kings and one pawn each. Then it is a race: whoever promotes first gets a queen, and a queen usually wins.",
        pieces: { b8: "k", b6: "K", h5: "P", b4: "p" },
      },
      {
        text: "White's pawn is three moves from promoting and Black's is three away as well. White moves first, so the extra tempo matters.",
        pieces: { b8: "k", b6: "K", h5: "P", b4: "p" },
        moves: ["h6"],
      },
      {
        text: "b3 and the race is on: h7, b2, and White promotes first.",
        fen: "1k6/8/1K5P/8/1p6/8/8/8 b - - 0 1",
        moves: ["b3"],
      },
      {
        text: "h8=Q, and the new queen mates the lone king on b8 straight away. One move was the whole difference.",
        pieces: { b8: "k", b6: "K", h7: "P", b2: "p" },
        moves: ["h8=Q"],
      },
      {
        text: "The same position with Black to move goes the other way: b3 first, and Black promotes with check and then takes the pawn on h7.",
        pieces: { b8: "k", b6: "K", h5: "P", b4: "p" },
        turn: "b",
        moves: ["b3"],
      },
      {
        text: "And a pawn on its second rank can gain a whole move by going two squares: h4 makes White's pawn faster than Black's, and White promotes first again.",
        pieces: { b8: "k", b6: "K", h2: "P", b5: "p" },
        moves: ["h4"],
      },
    ],
    question: {
      prompt: "What decides a pawn race?",
      options: ["Who promotes first, and whether the new queen can be taken", "Who has the king closer", "Who has more moves left on the clock"],
      answer_index: 0,
      explain: "The faster pawn usually wins, but a queen that lands on the same line as the enemy king can be lost straight away.",
    },
  },
  {
    id: "back-rank-checkmates",
    title: "Back Rank Checkmates",
    summary: "A castled king can be trapped behind his own pawns.",
    steps: [
      {
        text: "Castling puts three pawns in front of the king. They are a wall, and a wall can trap him: if a rook or queen reaches the back rank, the king has nowhere to go.",
        fen: "r3k2r/1p3ppp/1pqpp3/8/4P3/2P5/P1QP1PPP/R3K2R w KQkq - 0 1",
        moves: ["O-O"],
      },
      {
        text: "Here every black piece has left the back rank and the king is alone. Re8 is mate: his own pawns block the escape squares.",
        fen: "6k1/5ppp/8/8/8/6R1/Pr1r1PPP/4R1K1 w - - 0 1",
        moves: ["Re8#"],
      },
      {
        text: "One pawn move can change everything. Black's pawn on h7 has gone to h6, so the king has a window on h7 and the same check is not mate: he simply steps out.",
        fen: "6k1/5pp1/7p/8/8/6R1/Pr1r1PPP/4R1K1 w - - 0 1",
        note: "h7 is a flight square now, so Re8 only wins material, not the game.",
      },
      {
        text: "And now it is White who has to be careful, because his own back rank is bare. Saving a pawn with a4 loses on the spot: black's rook comes to d1, White can only block with Re1, and the rook crashes through.",
        fen: "4R3/5ppk/7p/8/8/6R1/Pr1r1PPP/6K1 w - - 0 1",
        moves: ["a4", "Rd1+", "Re1", "Rxe1+"],
        note: "The pawn is saved and the game is lost.",
      },
      {
        text: "So the way out is a window of your own. In this position White would like to take the pawn on b6, but ask what the rook leaves behind: the back rank. Instead the king needs air, and the choice of pawn matters.",
        fen: "3r2k1/5pp1/1p2b2p/8/8/P4N2/5PPP/1R4K1 w - - 0 1",
        moves: ["g3", "Bh3"],
        note: "g3 opens a window but weakens the light squares, and ...Bh3 closes it again.",
      },
      {
        text: "So it is the h-pawn that moves: h3 gives the king h2 to run to, and a check on the back rank is no longer mate. The rook can take on b6 next move instead.",
        fen: "3r2k1/5pp1/1p2b2p/8/8/P4N2/5PPP/1R4K1 w - - 0 1",
        moves: ["h3"],
        note: "h3, not g3: the king gets a square without weakening the light squares.",
      },
    ],
    question: {
      prompt: "White would like to take the pawn on b6. What should he play instead?",
      fen: "3r2k1/5pp1/1p2b2p/8/8/P4N2/5PPP/1R4K1 w - - 0 1",
      turn: "w",
      options: ["h3", "Rxb6", "g3"],
      answer_index: 0,
      explain: "h3 gives the king a flight square on h2 without weakening anything. Taking on b6 leaves the back rank bare and loses to ...Rd1+, and g3 opens a window but weakens the light squares, so ...Bh3 shuts it again.",
    },
  },
  {
    id: "weak-targets-f2-and-f7",
    title: "Weak Targets: f2 and f7",
    summary: "At the start only the king defends them.",
    steps: [
      {
        text: "From the first move, f2 and f7 are the weakest squares on the board: only the king defends each of them, and a king is not a strong defender.",
        fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        highlight: ["f2", "f7"],
      },
      {
        text: "This is the classic quick attack on f7. e4 e5 Nf3 d6 Bc4 puts the bishop on the diagonal that ends there.",
        fen: "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 0 1",
        moves: ["d6"],
      },
      {
        text: "Bc4, and Black plays a6, planning b5. Too slow: Black has only moved pawns while White brings another piece out with Nc3.",
        fen: "rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 1",
        moves: ["Bc4"],
      },
      {
        text: "Bg4 pins the knight to the queen, but it is only a relative pin, so White simply takes on e5. Qxd1 loses to Bxf7+ Ke7 Nd5 mate.",
        fen: "rnbqkbnr/1pp2ppp/p2p4/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq - 0 1",
        moves: ["Bg4"],
      },
      {
        text: "Nxe5, and Black grabs the queen.",
        fen: "rn1qkbnr/1pp2ppp/p2p4/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 1",
        moves: ["Nxe5"],
      },
      {
        text: "Bxf7+ is the point: the bishop is protected by the knight, and the knight on e5 covers d7, so the king has only one square. Nd5 is mate.",
        fen: "rn1qkbnr/1pp2ppp/p2p4/4N3/2B1P1b1/2N5/PPPP1PPP/R1BbK2R w KQkq - 0 1",
        moves: ["Bxf7+"],
      },
    ],
    question: {
      prompt: "Why are f2 and f7 weak at the start?",
      options: ["Only the king defends them", "They are on the edge of the board", "They are defended by a knight"],
      answer_index: 0,
      explain: "A king alone is a poor defender, which is why early attacks on those squares work so often.",
    },
  },
  {
    id: "king-safety",
    title: "King Safety",
    summary: "Castling is not the end of it: watch the squares around him.",
    steps: [
      {
        text: "The whole game is about the king: you can be winning everywhere else and still lose to a mate. Castling gets him out of the center, but you have to keep watching the squares around him.",
        fen: "2r3k1/1pq2p1p/p3pPpQ/2b1P3/8/1P6/PB4PP/5R1K w - - 0 1",
        note: "The dark squares around the black king are weak: Qg7 would be mate.",
      },
      {
        text: "Bf8 is the defensive move: the bishop covers g7 and attacks the queen at the same time.",
        fen: "2r3k1/1pq2p1p/p3pPpQ/2b1P3/8/1P6/PB4PP/5R1K b - - 0 1",
        moves: ["Bf8"],
      },
      {
        text: "Here White has just taken on g6. Black has two ways to recapture, and one of them loses on the spot: hxg6 opens the h-file for the queen and rook.",
        fen: "5rk1/1p1q1ppp/p1p1bnB1/3p4/3P3Q/2P1BN2/PP3PP1/1K5R b - - 0 1",
        show: "h7",
      },
      {
        text: "hxg6 and Qh8 is mate: the file is open and nothing can come between.",
        fen: "5rk1/1p1q1ppp/p1p1bnB1/3p4/3P3Q/2P1BN2/PP3PP1/1K5R b - - 0 1",
        moves: ["hxg6"],
      },
      {
        text: "The other capture, fxg6, opens nothing, and the knight on g6 guards h7 so the queen cannot take there. That is the move.",
        fen: "5rk1/1p1q1ppp/p1p1bnB1/3p4/3P3Q/2P1BN2/PP3PP1/1K5R b - - 0 1",
        moves: ["fxg6"],
      },
      {
        text: "And sometimes you must move a pawn in front of the king to keep him safe: here ...Qxh2 is threatened, and h3 blocks the queen and the knight, and attacks the knight.",
        fen: "4r1k1/5ppp/1p6/1P2p3/P3P1nq/3B4/4QPPP/5RK1 w - - 0 1",
        moves: ["h3"],
      },
    ],
    question: {
      prompt: "White to move. Black's queen and knight are aimed at h2. How does White stop the mate?",
      fen: "4r1k1/5ppp/1p6/1P2p3/P3P1nq/3B4/4QPPP/5RK1 w - - 0 1",
      turn: "w",
      options: ["h3", "Qxg4", "Rd1"],
      answer_index: 0,
      explain: "h3 takes the h2 square away from the queen and the knight and attacks the knight at the same time. Grabbing the knight with Qxg4 walks into the mate.",
    },
  },
  {
    id: "dont-just-check",
    title: "Don't Just Check",
    summary: "Check because it helps, not because you can.",
    steps: [
      {
        text: "Check because you should, check because you must, but never check because you can. Here Black's king is castled and White is one move from castling. Re8+ is the check worth playing: the rook takes the open e-file and points straight at the white king.",
        fen: "r1bq1rk1/1pp2ppp/2n2n2/p1b5/2Pp4/PP1P1NPP/2N2PB1/R1BQK2R b KQ - 0 1",
        moves: ["Re8+"],
        show: "f8",
      },
      {
        text: "Kf1 is forced, and White has lost the right to castle for the rest of the game. The king is badly placed now, and the rook on h1 will struggle to get into the game. The check improved Black's position and made White's worse.",
        fen: "r1bq1rk1/1pp2ppp/2n2n2/p1b5/2Pp4/PP1P1NPP/2N2PB1/R1BQK2R b KQ - 0 1",
        moves: ["Re8+", "Kf1"],
      },
      {
        text: "Now the other side of it. The opening is about the centre, developing your pieces quickly and getting the king safe. With Black to move, is Qa5+ a good check here?",
        fen: "rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq - 0 1",
        moves: ["Qa5+"],
        show: "d8",
      },
      {
        text: "Qa5+ attacks the white king with the queen, but White answers Bd2: the bishop blocks the check, develops, and attacks the queen. Black has to retreat the queen and has only helped White bring pieces out.",
        fen: "rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq - 0 1",
        moves: ["Qa5+", "Bd2"],
      },
      {
        text: "Here a check is worse than that. White has just played e5, attacking the knight on f6. Black should move the knight, but being attacked makes it tempting to counterattack with Bb4+. It looks reasonable: if White blocks with a piece, Black trades the bishop for it and is no worse off.",
        fen: "rnbqkb1r/ppp2ppp/4pn2/3pP3/3P4/3B4/PPP2PPP/RNBQK1NR b KQkq - 0 1",
        moves: ["Bb4+"],
        show: "f6",
      },
      {
        text: "But White has c3. The pawn blocks the check and attacks the bishop at the same time, and the knight on f6 is still attacked by the pawn on e5. Two black pieces are attacked by pawns, so one of them is lost. A check with no plan can turn a difficult position into a lost one.",
        fen: "rnbqkb1r/ppp2ppp/4pn2/3pP3/3P4/3B4/PPP2PPP/RNBQK1NR b KQkq - 0 1",
        moves: ["Bb4+", "c3"],
      },
      {
        text: "One last one. White's bishop on d3 and queen on c2 are lined up on h7, so Bh7+ is available. Is it a good check?",
        fen: "r1bq1rk1/pp2bpp1/2n1p2p/3p4/3P4/2PB4/PPQN1PPP/R1B2RK1 w - - 0 1",
        moves: ["Bh7+"],
        show: "d3",
      },
      {
        text: "Kh8 is forced, but look at what White has to follow up with: nothing. The king was pushed to the corner, yet no white piece can add pressure, and the bishop on h7 has a single escape square. A later g6 traps it and cuts it off from the queen.",
        fen: "r1bq1rk1/pp2bpp1/2n1p2p/3p4/3P4/2PB4/PPQN1PPP/R1B2RK1 w - - 0 1",
        moves: ["Bh7+", "Kh8"],
      },
      {
        text: "Nf3 was the move: it develops, brings the knight towards the centre and opens the diagonal for the bishop on c1. Check because you should, check because you must, never because you can.",
        fen: "r1bq1rk1/pp2bpp1/2n1p2p/3p4/3P4/2PB4/PPQN1PPP/R1B2RK1 w - - 0 1",
        moves: ["Nf3"],
      },
    ],
    question: {
      prompt: "When is a check a good move?",
      options: ["When it improves your position or worsens your opponent's", "Whenever you have a piece that can give it", "Only with the queen"],
      answer_index: 0,
      explain: "A check that achieves nothing only wastes time, and sometimes loses a piece.",
    },
  },
  {
    id: "checkmate-in-2-moves",
    title: "Checkmate in 2 Moves",
    summary: "The first check forces, the second one mates.",
    steps: [
      {
        text: "Mates are often two moves away, not one. Look at every check first. Here White has one: Ne7+, and it drives the king to the h-file.",
        fen: "5rk1/5pp1/2N5/8/8/3P4/8/3Q2K1 w - - 0 1",
        moves: ["Ne7+"],
      },
      {
        text: "The knight covers g8 and g6, so the king must go to h7. Then Qh5 is mate.",
        fen: "5r2/4Nppk/8/8/8/3P4/8/3Q2K1 w - - 0 1",
        moves: ["Qh5#"],
      },
      {
        text: "Here Black threatens Qxg2 mate. Before defending, look for your own checks: White has two attackers on f7 and only the king defends it.",
        fen: "6k1/5ppp/8/7Q/2B5/7P/1r1q2P1/7K w - - 0 1",
        show: "h5",
      },
      {
        text: "Qxf7+ forces the king into the corner, and then Qg8 is mate, protected by the bishop on c4.",
        fen: "6k1/5ppp/8/7Q/2B5/7P/1r1q2P1/7K w - - 0 1",
        moves: ["Qxf7+"],
      },
      {
        text: "Qg8 mate: the bishop protects the queen, so the king cannot take.",
        fen: "7k/5Qpp/8/8/2B5/7P/1r1q2P1/7K w - - 0 1",
        moves: ["Qg8#"],
      },
      {
        text: "One more, with two checks to choose from. Qf7+ fails: two attackers against two defenders, and Bxf7 simply wins the queen. Qxh7+ works, because only the king defends h7.",
        fen: "1r1qr1k1/p1p1bppp/2ppb3/4p1NQ/4P3/2NPB3/PPP2PPP/R4RK1 w - - 0 1",
        moves: ["Qxh7+"],
      },
      {
        text: "The king must go to f8, and Qh8 is mate.",
        fen: "1r1qrk2/p1p1bppQ/2ppb3/4p1N1/4P3/2NPB3/PPP2PPP/R4RK1 w - - 0 1",
        moves: ["Qh8#"],
      },
    ],
    question: {
      fen: "1r1qrk2/p1p1bppQ/2ppb3/4p1N1/4P3/2NPB3/PPP2PPP/R4RK1 w - - 0 1",
      prompt: "This is the position the video ends on: the queen has landed on h7 with check. Play the mate.",
      answer: "Qh8#",
      hint: "The king is boxed in by its own pawns. The queen only needs the last square on the file.",
      explain: "Qh8 is mate. The queen drops to the back rank, the king has no square left on g8 or h7, and nothing can take her.",
    },
  },
];
