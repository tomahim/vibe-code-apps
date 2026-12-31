// Level 2, topic 1 - "Opening Principles".
// Follows the course videos: same positions, same moves, same order.
export const openingPrinciples = [
  {
    id: "control-the-center",
    title: "Control the Center",
    summary: "The four central squares decide who gets to attack.",
    steps: [
      {
        text: "Control the center and you control the game. The center is d4, e4, d5 and e5. From there a piece can reach both wings, and a pawn there keeps the enemy's pawns out of your half.",
        pieces: {},
        highlight: ["d4", "e4", "d5", "e5"],
      },
      {
        text: "e4 is the most popular first move: a pawn in the center, and lines open for the bishop on f1 and the queen.",
        fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        moves: ["e4"],
      },
      {
        text: "Black answers in the center too, with e5. Now both sides have a stake there.",
        fen: "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1",
        moves: ["e5"],
      },
      {
        text: "If White throws a second pawn in with d4, Black should break the pair up straight away with exd4. Leave White's two pawns standing and they take over the board.",
        fen: "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 1",
        moves: ["d4"],
      },
      {
        text: "exd4, and White's dream of a big pawn center is gone.",
        fen: "rnbqkbnr/pppp1ppp/8/4p3/3PP3/8/PPP2PPP/RNBQKBNR b KQkq - 0 1",
        moves: ["exd4"],
      },
      {
        text: "Compare that with a pawn move on the edge. a6 controls nothing that matters and frees only the rook, to a7.",
        fen: "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1",
        moves: ["a6"],
        note: "A pawn move is worth making when it controls a key square or opens a line for a piece.",
      },
      {
        text: "So take the center instead: d4, and the two white pawns control c5, d5, e5 and f5 in Black's half.",
        fen: "rnbqkbnr/1ppppppp/p7/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 1",
        moves: ["d4"],
      },
      {
        text: "Black plays h6, another pawn move on the edge. Count Black's movable pieces: the knights, which could move from the start, and each rook on one square. White's queen and both bishops already have open lines.",
        fen: "rnbqkbnr/1ppppppp/p6p/8/3PP3/8/PPP2PPP/RNBQKBNR w KQkq - 0 1",
      },
      {
        text: "White develops with Nf3, towards the center. Black answers Nc6, also towards the center.",
        fen: "rnbqkbnr/1pppppp1/p6p/8/3PP3/8/PPP2PPP/RNBQKBNR w KQkq - 0 1",
        moves: ["Nf3"],
      },
      {
        text: "Pieces need pawns in the center or they get chased. Black has no pawn on d5, so d5 simply pushes the knight away.",
        fen: "rnbqkbnr/1pppppp1/p1n4p/8/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq - 0 1",
        moves: ["d5"],
      },
      {
        text: "The knight goes to the edge, Na5, where it controls four squares instead of eight.",
        fen: "r1bqkbnr/1pppppp1/p1n4p/3P4/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq - 0 4",
        moves: ["Na5"],
      },
      {
        text: "b4 attacks the knight, and it has no safe square left.",
        fen: "rnbqkbnr/1pppppp1/p6p/n2P4/4P3/5N2/PPP2PPP/RNBQKB1R w KQkq - 0 1",
        moves: ["b4"],
      },
      {
        text: "Nc4, and the knight has moved three times for nothing. Bxc4 wins it.",
        fen: "rnbqkbnr/1pppppp1/p6p/n2P4/1P2P3/5N2/P1P2PPP/RNBQKB1R b KQkq - 0 1",
        moves: ["Nc4"],
      },
      {
        text: "The same story repeats with the other knight: Nf6, then e5 pushes it, Ng4, and h3 wins material. White is simply two pieces up because every pawn move and every piece move pointed at the center.",
        fen: "r1bqkbnr/1pppppp1/p6p/3P4/1PB1P3/5N2/P1P2PPP/RNBQK2R b KQkq - 0 6",
        moves: ["Nf6"],
      },
    ],
    question: {
      prompt: "Why is the center so important?",
      options: ["Pieces there reach the whole board, and pawns there keep the enemy out", "Because the king starts near it", "Because it is where the queens trade"],
      answer_index: 0,
      explain: "From the center a piece can attack anywhere; a pawn there cramps the other side.",
    },
  },
  {
    id: "develop-your-pieces",
    title: "Develop Your Pieces",
    summary: "Pawns in the middle, pieces out, king castled.",
    steps: [
      {
        text: "Picture the board without pieces. Not all 64 squares are equal: d4, e4, d5 and e5 are the mountain, and the ring around them is the hill. Development means putting your pieces where they help control those squares.",
        pieces: {},
        highlight: ["d4", "e4", "d5", "e5", "c3", "d3", "e3", "f3", "c4", "d4", "e4", "f4", "c5", "d5", "e5", "f5", "c6", "d6", "e6", "f6"],
      },
      {
        text: "Suppose you may move two pawns and every other piece once. The pawns go to e4 and d4, straight onto the mountain.",
        fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        moves: ["e4"],
      },
      {
        text: "d4, and the two pawns hold the center together.",
        fen: "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq e3 0 1",
        moves: ["d4"],
      },
      {
        text: "The knights jump to the hill: Nf3 and Nc3, where each controls eight squares including the center.",
        fen: "rnbqkbnr/pppppppp/8/8/3PP3/8/PPP2PPP/RNBQKBNR w KQkq - 0 1",
        moves: ["Nf3"],
      },
      {
        text: "Bishops love open diagonals: Bc4 and Bf4 look straight into the enemy half.",
        fen: "rnbqkbnr/pppppppp/8/8/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq - 0 2",
        moves: ["Nc3"],
      },
      {
        text: "Castle: the king leaves the center, and the rook comes towards it.",
        fen: "rnbqkbnr/pppppppp/8/8/3PP3/2N2N2/PPP2PPP/R1BQKB1R w KQkq - 0 1",
        moves: ["Bc4"],
      },
      {
        text: "Re1 puts the rook on the open file, and Qd2 backs up the dark-squared bishop on its diagonal.",
        fen: "rnbqkbnr/pppppppp/8/8/2BPP3/2N2N2/PPP2PPP/R1BQK2R w KQkq - 0 3",
        moves: ["Bf4"],
      },
      {
        text: "Rd1 finishes the job. Two pawns, four minor pieces and both rooks are all working towards the center.",
        fen: "rnbqkbnr/pppppppp/8/8/2BPPB2/2N2N2/PPP2PPP/R2QK2R w KQkq - 0 1",
        moves: ["O-O"],
      },
      {
        text: "That is the dream. A real game looks like this: both sides with pawns in the center, both kings castled, every minor piece doing something.",
        fen: "r1bq1rk1/ppp2ppp/2npbn2/2b1p1B1/2B1P3/2NP1N2/PPP2PPP/R2Q1RK1 w - - 0 1",
      },
      {
        text: "Now watch one side ignore all of it. e4 e5 Nf3, and Black plays d6 instead of Nc6. Not terrible, but the dark-squared bishop is shut in behind its own pawn.",
        fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        moves: ["e4"],
      },
      {
        text: "Nf3 develops with a threat at the same time.",
        fen: "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 1",
        moves: ["Nf3"],
      },
      {
        text: "Bc4 aims at f7, the weakest square in Black's camp.",
        fen: "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 0 1",
        moves: ["d6"],
      },
      {
        text: "Na6 puts a knight on the rim, where it controls four squares and none of them central. Nc6 would have controlled eight, including d4 and e5.",
        fen: "rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 1",
        moves: ["Bc4"],
      },
      {
        text: "That is the rim. Black's knight on a6 controls four squares and not one of them is in the center.",
        fen: "rnbqkbnr/ppp2ppp/3p4/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 0 1",
        moves: ["Na6"],
      },
      {
        text: "Black tries a third square, Nd7. Nc3, Ne7: now the knights stand in each other's way and neither bishop can move. Ng5 joins the bishop on the f7 pawn, and f6 turns a bad position into a lost one.",
        fen: "rnbqkbnr/ppp2ppp/3p4/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 0 1",
        moves: ["Nd7", "Nc3", "Ne7", "Ng5", "f6"],
      },
      {
        text: "Bxf7 is checkmate: the king cannot take the bishop because the knight on g5 protects it, and Black's own pieces block every escape.",
        fen: "r1bqkb1r/pppnn1pp/3p1p2/4p1N1/2B1P3/2N5/PPPP1PPP/R1BQK2R w KQkq - 0 1",
        moves: ["Bxf7#"],
      },
    ],
    question: {
      fen: "r1bqkb1r/pppnn1pp/3p1p2/4p1N1/2B1P3/2N5/PPPP1PPP/R1BQK2R w KQkq - 0 1",
      prompt: "This is the position the video ends on. Play the move that finishes it.",
      answer: "Bxf7#",
      hint: "The knight on g5 and the bishop on c4 both point at the same weak square.",
      explain: "Bxf7 is mate. The bishop takes the pawn next to the king, the knight covers the escape squares, and nothing can take the bishop.",
    },
  },
  {
    id: "protect-your-king",
    title: "Protect Your King",
    summary: "Castle early, and the rook joins the game too.",
    steps: [
      {
        text: "Castle early and castle often. After a few developing moves it is already time: the king goes two squares towards the rook and the rook hops over. Think of it as building a house for the king, with three pawns for walls.",
        fen: "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1",
        moves: ["O-O"],
        note: "Castling also answers the question of how to bring a rook into the game.",
      },
      {
        text: "Black prepares the same thing: Nf6 develops and hits e4. After White defends with d3, Black castles too.",
        fen: "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQ1RK1 b kq - 1 4",
        moves: ["Nf6"],
      },
      {
        text: "Both kings are now behind their pawns, and both rooks are ready to join the fight.",
        fen: "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQ1RK1 w kq - 6 5",
        moves: ["d3"],
      },
      {
        text: "This is why. Here White has castled and Black's king is still in the middle on an open file. Re1+ and the rook enters the game with tempo.",
        fen: "r2qk2r/2pp1ppp/1pb4n/8/p2P4/B1P2N2/P1P2PPP/R2Q1RK1 w kq - 0 1",
        moves: ["Re1"],
      },
      {
        text: "The king cannot step off the file because the bishop covers the escape square. Blocking with the bishop only loses it, and Qe7 runs into Rxe7+.",
        fen: "r2qk2r/2pp1ppp/1pb4n/8/p2P4/B1P2N2/P1P2PPP/R2QR1K1 b kq - 1 12",
        moves: ["Qe7"],
      },
      {
        text: "Rxe7+ wins the queen: two attackers, one defender. Black cannot recapture and cannot castle out of check.",
        fen: "r3k2r/2ppqppp/1pb4n/8/p2P4/B1P2N2/P1P2PPP/R2QR1K1 w kq - 0 12",
        moves: ["Rxe7+"],
      },
      {
        text: "There was something even stronger. Qe2+ first, and after Qe7 comes Qxe7 checkmate: the queen takes the queen, gives check, and the bishop protects her.",
        fen: "r2qk2r/2pp1ppp/1pb4n/8/p2P4/B1P2N2/P1P2PPP/R2Q1RK1 w kq - 0 1",
        moves: ["Qe2+"],
      },
      {
        text: "And when castling kingside is not available, castle the other way. Here White castles queenside, which also connects the rooks and saves the rook on h1.",
        fen: "r3r1k1/pp3ppp/2pb1n2/3p4/3P4/1B2B2P/PPPQ1Pq1/R3K2R w KQ - 0 1",
        moves: ["O-O-O"],
      },
    ],
    question: {
      prompt: "White to move. The queen on g2 is hitting h3. How does White get the king to safety and cover the rook on h1 in one move?",
      fen: "r3r1k1/pp3ppp/2pb1n2/3p4/3P4/1B2B2P/PPPQ1Pq1/R3K2R w KQ - 0 1",
      turn: "w",
      options: ["O-O-O", "Kd1", "Rf1"],
      answer_index: 0,
      explain: "Castling queenside does both jobs at once: the king goes behind the pawns on c1 and the rook on h1 is no longer hanging, because the king is not on e1 any more.",
    },
  },
  {
    id: "active-pieces",
    title: "Active Pieces",
    summary: "A piece that attacks and defends is worth two that sit still.",
    steps: [
      {
        text: "Winning comes from making your position better, move after move, and the way to do that is active pieces: pieces with options, aimed at the center. At the start none of your pieces are active.",
        fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        moves: ["e4"],
      },
      {
        text: "Black answers h6, which controls g5 and nothing else. White develops Nf3, controlling d4 and e5.",
        fen: "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1",
        moves: ["h6"],
      },
      {
        text: "Na6 is a developing move, but the knight controls four squares and none of them in the center. The knight on f3 controls eight.",
        fen: "rnbqkbnr/ppppppp1/7p/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 1",
        moves: ["Nf3"],
      },
      {
        text: "Bc4 aims at f7 and White is ready to castle at once. Black plays h5, moving the same pawn again.",
        fen: "r1bqkbnr/ppppppp1/n6p/8/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 1",
        moves: ["Bc4"],
      },
      {
        text: "White castles and brings the rook towards the center with Re1. Black's second knight goes to the edge as well. The difference is not subtle: one side is playing, the other is watching.",
        fen: "r1bqkbnr/ppppppp1/n7/7p/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 4",
        moves: ["O-O"],
      },
      {
        text: "Now a position where the gap is huge. White has three pieces deep in Black's half: the bishop on f6 covers the a1-h8 diagonal in front of the king, and the knight on d6 and rook on c7 both hit f7, b7 and the bishop on c8.",
        fen: "r1b2rk1/ppR2p1p/3NpBpn/8/1P2P3/P6P/5PP1/3R2K1 w - - 0 1",
      },
      {
        text: "Black, by contrast, has three pieces still on the eighth rank and a knight stuck in the corner. The bishop on c8 has one square, and it is already covered. Black is paralysed.",
        fen: "r1b2rk1/ppR2p1p/3NpBpn/8/1P2P3/P6P/5PP1/3R2K1 w - - 0 1",
      },
      {
        text: "And here both sides are active: pawns facing each other in the center, bishops on strong diagonals, queens behind them, rooks on the c-file. The one small difference is the rook on e1 against the rook on f8, and Black fixes it with Rfe8. A balanced position.",
        fen: "2r2rk1/1p1q1ppp/p2b1n2/3p4/3P4/3B1N1P/PP1Q1PP1/2R1R1K1 b - - 0 1",
        moves: ["Rfe8"],
      },
    ],
    question: {
      prompt: "What makes a piece active?",
      options: ["It has good squares, attacks, and helps control the center", "It has not moved yet", "It is worth more than the piece facing it"],
      answer_index: 0,
      explain: "Activity is options: squares, targets and influence on the center.",
    },
  },
  {
    id: "your-opponents-move",
    title: "Your Opponent's Move",
    summary: "Ask what the move does before you answer it.",
    steps: [
      {
        text: "Before deciding your move, work out what your opponent's move is doing. Here Qb1+ checks the king, and it is easy to react at once with Kh2.",
        fen: "6k1/5pp1/1p2p1qp/1B2P3/8/P5QP/5PP1/6K1 b - - 0 1",
        moves: ["Qb1+"],
      },
      {
        text: "But the queen was doing two things: checking, and attacking the unprotected bishop on b5. After Kh2 comes Qxb5, and Black is no longer a piece down.",
        fen: "6k1/5pp1/1p2p2p/1B2P3/8/P5QP/5PP1/1q4K1 w - - 0 1",
        moves: ["Kh2"],
      },
      {
        text: "There was a move that answered both: Bf1 blocks the check and defends the bishop. White stays a piece up.",
        fen: "6k1/5pp1/1p2p2p/1B2P3/8/P5QP/5PP1/1q4K1 w - - 0 1",
        moves: ["Bf1"],
      },
      {
        text: "Here Black plays Nb4. What does it attack? Not a2, which the rook covers. It attacks c2, and the bishop on f5 attacks c2 as well: two attackers, one defender.",
        fen: "r2qkbnr/ppp1pppp/8/3p1b2/1n1P1B2/5NP1/PPP1PP1P/RN1QKB1R w KQkq - 0 1",
      },
      {
        text: "c3 looks natural, hitting the knight and saving the pawn, but it loses to Nc2+, forking the king and the rook on a1.",
        fen: "r2qkbnr/ppp1pppp/8/3p1b2/1n1P1B2/2P2NP1/PP2PP1P/RN1QKB1R b KQkq - 0 1",
        moves: ["Nc2+"],
      },
      {
        text: "The move that holds everything is Na3, ugly as it looks: it defends c2. After c3 and the trades on c2, White comes out a bishop up.",
        fen: "r2qkbnr/ppp1pppp/8/3p1b2/1n1P1B2/5NP1/PPP1PP1P/RN1QKB1R w KQkq - 0 1",
        moves: ["Na3"],
      },
      {
        text: "One more. White plays Qf6, and the rook on d8 is attacked. But the queen also eyes g7: Qg7 is mate. Black has to deal with both, and Ne6 does it, blocking the mate and defending the rook.",
        fen: "1K1R4/PPP3Pq/2Q5/3P4/5n2/Bp4p1/p1p4p/1k2r3 w - - 0 1",
        note: "Always ask what else the move does before you answer it.",
      },
    ],
    question: {
      prompt: "Before you answer your opponent's move, what should you ask?",
      options: ["What else does that move do?", "Which piece did they touch?", "How much time do they have left?"],
      answer_index: 0,
      explain: "A move often does two things: the check and the attack behind it.",
    },
  },
  {
    id: "phases-of-the-game",
    title: "Phases of the Game",
    summary: "Opening, middlegame, endgame, and what each one is for.",
    steps: [
      {
        text: "Your first move starts the opening: pieces out to good squares where they attack, defend and control the center.",
        fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        moves: ["e4"],
      },
      {
        text: "Once most pieces are developed, the middlegame begins: plans, weaknesses, and attacks on the king.",
        fen: "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1",
        moves: ["e5"],
      },
      {
        text: "Many games finish there. Here Qe4 builds a battery with the bishop on b1 along the b1-h7 diagonal, threatening mate on h7. The queen also hits the loose rook on a8.",
        fen: "r1b2rk1/p1p1qppp/1p2p3/8/3PQ3/2PB4/PP3PPP/R3R1K1 b - - 0 1",
        note: "Black only sees the rook, saves it, and misses the mate.",
      },
      {
        text: "Qxh7 is checkmate. The game ended in the middlegame.",
        fen: "1rb2rk1/p1p1qppp/1p2p3/8/3PQ3/2PB4/PP3PPP/R3R1K1 w - - 0 1",
        moves: ["Qxh7#"],
      },
      {
        text: "Not every game ends so soon. When most pieces are traded, the endgame begins, and the usual aim is to promote a pawn.",
        fen: "3kr3/PR6/8/8/6p1/6P1/1P3PKP/8 w - - 0 1",
      },
      {
        text: "There, a pawn that reaches the last rank becomes a queen, and the queen mates.",
        fen: "3kr3/PR6/8/8/6p1/6P1/1P3PKP/8 w - - 0 1",
        moves: ["a8=Q"],
      },
      {
        text: "So the three goals of the opening: control the center, develop your pieces towards it, and get the king safe by castling. Every opening move should serve one of them.",
        fen: "r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2N2N2/PPPP1PPP/R1BQ1RK1 w - - 0 1",
      },
    ],
    question: {
      prompt: "What are the three goals of the opening?",
      options: ["Control the center, develop pieces, castle the king", "Win a pawn, trade queens, promote", "Attack at once, then defend"],
      answer_index: 0,
      explain: "Center, development, king safety. Everything else in the opening follows from those.",
    },
  },
];
