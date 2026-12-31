// Level 3, topic 5 - "Reading the Board".
// Follows the course videos: same positions, same order.
export const readingTheBoard = [
  {
    id: "pawn-structures",
    title: "Pawn Structures",
    summary: "Connected, doubled, isolated, and the pawn islands.",
    steps: [
      {
        text: "Pawns are the soul of chess: the structure decides where the pieces can go. Connected pawns protect each other and are hard to attack.",
        fen: "8/3b4/8/6K1/a7/8/PPP5/8 w - - 0 1",
      },
      {
        text: "Doubled pawns cannot defend each other, and the front one is frozen behind its own brother. That makes them a target.",
        fen: "8/8/4b3/6K1/a7/P7/1PP5/8 w - - 0 1",
      },
      {
        text: "Isolated pawns have no pawn beside them, so nothing can protect them. They are the first thing an opponent attacks.",
        fen: "6k1/5pbp/2p3p1/2p5/4P3/2P2PP1/2BP2KP/8 w - - 0 1",
      },
      {
        text: "Count the pawn islands: the fewer you have, the easier they are to defend. Here White has one island and Black has three, so White can attack them one at a time.",
        fen: "8/7n/p1p2k2/P7/1K6/1BP5/1P6/8 w - - 0 1",
      },
    ],
    question: {
          "prompt": "Which pawns are hardest to defend?",
          "options": [
                "Isolated and doubled pawns",
                "Connected pawns",
                "Pawns on their starting squares"
          ],
          "answer_index": 0,
          "explain": "No pawn can protect them, so pieces have to do it, and that ties the pieces down."
    },
  },
  {
    id: "pawn-chains",
    title: "Pawn Chains",
    summary: "Pawns on a diagonal, and the base that holds them up.",
    steps: [
      {
        text: "A pawn chain is a line of pawns on one diagonal, each protecting the one in front. Together they take space and cannot be attacked from the front.",
        fen: "6k1/8/8/2P5/3P4/4P3/8/6K1 w - - 0 1",
      },
      {
        text: "The weakness of a chain is its base, the one pawn nothing protects. That is where the attack goes.",
        fen: "6k1/8/8/2P5/3P4/4P3/8/6K1 w - - 0 1",
        show: "e3",
      },
      {
        text: "A chain can also walk. Each pawn takes a turn protecting the next, and the whole wall moves up the board.",
        fen: "1k6/8/3P4/2P5/1P6/8/6K1/8 w - - 0 1",
        moves: ["b5"],
      },
      {
        text: "Two connected pawns can even beat a rook, because the rook cannot stop both of them at once.",
        fen: "1k6/8/1P6/1P6/8/8/6K1/8 w - - 0 1",
        moves: ["b7"],
      },
    ],
    question: {
          "prompt": "Where do you attack a pawn chain?",
          "options": [
                "At its base, the pawn nothing protects",
                "At the head of the chain",
                "From the front with pawns"
          ],
          "answer_index": 0,
          "explain": "The base holds the whole chain up. Take it away and the chain falls."
    },
  },
  {
    id: "space",
    title: "Space",
    summary: "More squares for you means fewer for the opponent.",
    steps: [
      {
        text: "Space is how many squares your pieces can use. More space means your pieces move freely and the opponent's pieces squeeze together.",
        fen: "r1bq1rk1/p1p1p1pp/np1pPp2/3P1P2/2P3PQ/1PN1N2P/P5R1/6RK w - - 0 1",
      },
      {
        text: "Look at the pawn wall: c4, d5, e6, f5 and g4 all stand in Black's half, and the pieces behind them have room to work.",
        fen: "r1bq1rk1/p1p1p1pp/np1pPp2/3P1P2/2P3PQ/1PN1N2P/P5R1/6RK w - - 0 1",
        show: "e6",
      },
      {
        text: "And White can take more: g5 pushes on and prepares to open the g-file for the doubled rooks.",
        fen: "r1bq1rk1/p1p1p1pp/np1pPp2/3P1P2/2P3PQ/1PN1N2P/P5R1/6RK w - - 0 1",
        moves: ["g5"],
      },
      {
        text: "When the opponent has the space, fight back with a pawn break. Here d5 challenges the center and opens the bishop's diagonal.",
        fen: "r1bqkb1r/2pp1pp1/1pn2n1p/p3P3/2BP4/2N2N2/PP3PPP/R1BQ1RK1 b kq - 0 1",
      },
    ],
    question: {
          "prompt": "What does a space advantage give you?",
          "options": [
                "More squares for your pieces and fewer for the opponent",
                "An extra pawn",
                "A safer king automatically"
          ],
          "answer_index": 0,
          "explain": "Space is room to manoeuvre. The cramped side has to fight for every square."
    },
  },
  {
    id: "open-closed-semi-open",
    title: "Open, Closed, Semi-open Games",
    summary: "The three kinds of position, and which pieces like each.",
    steps: [
      {
        text: "Open positions have few pawns in the center, so the files and diagonals are clear. Bishops are the stars there: they can cross the board in one move.",
        fen: "5rk1/pbq2ppp/1pnbrn2/8/8/1P1Q1NN1/PBBR1PPP/5RK1 w - - 0 1",
      },
      {
        text: "In open positions you attack down the open lines. Here the dark-squared bishop takes on f6: the diagonal is clear because there are no pawns to block it.",
        fen: "5rk1/pbq2ppp/1pnbrn2/8/8/1P1Q1NN1/PBBR1PPP/5RK1 w - - 0 1",
        moves: ["Bxf6"],
      },
      {
        text: "Closed positions have the pawns locked together: here the chains meet on both wings and in the centre, and nothing can cross. Knights become the strong pieces, because they can jump over the wall, and the game becomes slow manoeuvring.",
        fen: "r3qrk1/3n2b1/3p4/p1pPp1p1/P3Pp1p/2P2P1P/2QNB1P1/1R3RK1 w - - 0 1",
      },
      {
        text: "Semi-open is in between: one or two files are open and the rest is locked. You have to stay flexible, ready to open the position or keep it closed.",
        fen: "2r2rk1/pb1n1pbp/1p1q2p1/2pp4/3P4/P1PB1N2/1P1N1PPP/R2QR1K1 w - - 0 1",
      },
    ],
    question: {
          "prompt": "Which piece is usually better in a closed position?",
          "options": [
                "A knight, because it jumps over the pawns",
                "A bishop, because of the diagonals",
                "A rook, because of the files"
          ],
          "answer_index": 0,
          "explain": "Locked pawns block bishops and rooks. The knight is the piece that ignores walls."
    },
  },
  {
    id: "push-capture-or-ignore",
    title: "Push, Capture, or Ignore",
    summary: "Three answers to a threat, and how to choose.",
    steps: [
      {
        text: "When a pawn is attacked you have three choices: push it, capture the attacker, or ignore the threat because you have a better one.",
        fen: "rnbqkb1r/pppppppp/5n2/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 1",
      },
      {
        text: "After 1.e4 Nf6 the pawn is attacked. e5 both defends it and attacks the knight, which is the best kind of answer.",
        fen: "rnbqkb1r/pppppppp/5n2/4P3/8/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1",
      },
      {
        text: "In this endgame the rook attacks e4, and White ignores it: Rb1 is a bigger threat, because the black rook has left the back rank.",
        fen: "r5k1/p4ppp/2p5/2p5/4PP2/8/P2P2PP/R5K1 w - - 0 1",
      },
      {
        text: "The threat behind it: if the rook takes on e4, Rb8+ and Rxe8 is mate. Ignoring a threat is right when your own threat is bigger.",
        fen: "4r1k1/p4ppp/2p5/2p5/4pP2/8/P2P2PP/1R4K1 w - - 0 1",
      },
    ],
    question: {
          "prompt": "When should you ignore a threat to your pawn?",
          "options": [
                "When you have a stronger threat of your own",
                "Whenever the pawn is not important",
                "Never"
          ],
          "answer_index": 0,
          "explain": "Count the threats. If yours ends the game first, theirs does not matter."
    },
  },
  {
    id: "when-to-trade",
    title: "When to Trade Pieces",
    summary: "To take is a mistake, unless it makes your position better.",
    steps: [
      {
        text: "Trading equal pieces is not automatically good. Ask what the trade does for your position and for your opponent's.",
        fen: "r2r2k1/p4pp1/1p5p/8/8/1P4P1/P4P1P/R2R2K1 w - - 0 1",
      },
      {
        text: "Here Rxd8 looks natural, but after Rxd8 Black owns the only open file and White's last rook sits on a1 doing nothing.",
        fen: "r2r2k1/p4pp1/1p5p/8/8/1P4P1/P4P1P/R2R2K1 w - - 0 1",
        moves: ["Rxd8+"],
      },
      {
        text: "Better was to improve the worst piece first: Rc1, and only then think about the file.",
        fen: "3r2k1/p4pp1/1p5p/8/8/1P4P1/P4P1P/R5K1 w - - 0 1",
        moves: ["Rc1"],
      },
      {
        text: "When you are ahead in material the rule flips: trade pieces, keep pawns, and the endgame wins itself.",
        fen: "r3rnk1/pp1q1ppp/2p2nb1/3p4/1bPP4/1PNB1N2/P1QB1PPP/R3R1K1 w - - 0 1",
      },
    ],
    question: {
          "prompt": "When is an equal trade good for you?",
          "options": [
                "When it improves your position or makes your opponent's worse",
                "Always, to simplify",
                "Only when you are losing"
          ],
          "answer_index": 0,
          "explain": "To take is a mistake unless the trade makes your position better."
    },
  },
  {
    id: "advanced-notation",
    title: "Advanced Chess Notation",
    summary: "Checks, mates, castling, disambiguation and the annotation marks, written the way the video does it.",
    steps: [
      { text: "Notation is how a game is written down. Here White has given up a piece to drag the black king out, and the move is a pawn push to h5. We write the square the pawn lands on, h5, and add + because it is check: the pawn on h5 hits the king on g6.", fen: "r1bq1r2/pp2n1p1/4p1k1/3pPpN1/1b1n2QP/2N5/PP3PP1/R1B1K2R w - - 0 1", moves: ["h5+"] },
      { text: "Black has one move. We write the piece letter K and the square, Kh6.", fen: "r1bq1r2/pp2n1p1/4p1k1/3pPpNP/1b1n2Q1/2N5/PP3PP1/R1B1K2R b - - 0 1", moves: ["Kh6"] },
      { text: "Now the famous move. A capture is written with the piece letter, then x, then the square: Nxe6. The knight left g5, so the bishop on c1 now hits the king on h6 along the diagonal. That is a discovered check, so we add +: Nxe6+.", fen: "r1bq1r2/pp2n1p1/4p2k/3pPpNP/1b1n2Q1/2N5/PP3PP1/R1B1K2R w - - 1 2", moves: ["Nxe6+"] },
      { text: "Black blocks the bishop by pushing the g-pawn two squares, from g7 to g5. A pawn move needs no piece letter, just the destination: g5.", fen: "r1bq1r2/pp2n1p1/4N2k/3pPp1P/1b1n2Q1/2N5/PP3PP1/R1B1K2R b - - 0 2", moves: ["g5"] },
      { text: "The pawn on h5 can take it in passing, because the black pawn crossed the square the white pawn attacks. En passant is written like any pawn capture: the file of the capturing pawn, x, the square it lands on. hxg6. The h-file is now open for the rook on h1 and the bishop on c1 is uncovered as well, so it is a double check: hxg6+.", fen: "r1bq1r2/pp2n3/4N2k/3pPppP/1b1n2Q1/2N5/PP3PP1/R1B1K2R w - g6 0 3", moves: ["hxg6+"] },
      { text: "In the next game both sides castle on opposite wings. Castling is written 0-0 when the king goes to the g-file and the rook jumps to f1: two squares between them on the kingside.", fen: "r3kb1r/ppqb1p1p/2n1p3/2p1P3/2PpPB2/3B1N2/PP4PP/R2QK2R w KQkq - 0 1", moves: ["O-O"] },
      { text: "On the queenside the king travels three squares, so the notation takes three zeros: 0-0-0. Black's rook from a8 lands on d8.", fen: "r3kb1r/ppqb1p1p/2n1p3/2p1P3/2PpPB2/3B1N2/PP4PP/R2Q1RK1 b kq - 1 1", moves: ["O-O-O"] },
      { text: "White wants the knight on d2, but both knights, on b1 and f3, can reach that square. So the move names which one: the file the knight comes from, then the destination. Nbd2.", fen: "rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq - 0 1", moves: ["Nbd2"] },
      { text: "The same problem with rooks. Both rooks can go to c1, so the one on the a-file is named: Rac1.", fen: "r5k1/5ppp/2p1p3/8/r7/P5P1/1P3P1P/R2R2K1 w - - 0 1", moves: ["Rac1"] },
      { text: "Now Black has the same choice. The rook on a8 cannot leave, because Rd8 is mate, so the rook on the fourth rank has to do the job. When the two pieces share a file, the notation uses the rank: R4a6.", fen: "r5k1/5ppp/2p1p3/8/r7/P5P1/1P3P1P/2RR2K1 b - - 1 1", moves: ["R4a6"] },
      { text: "Annotated games add marks after the move to say how good it was. White starts a queenside push here with a4.", fen: "r2q1rk1/ppp2ppp/1bn2n2/1B1p2B1/1P1P4/2P2Q1P/P4PP1/RN3RK1 w - - 0 1", moves: ["a4"] },
      { text: "Black should answer a5 and block. Playing a6 instead is a serious mistake, and an annotator writes it 12...a6? The question mark means the move loses ground.", fen: "r2q1rk1/ppp2ppp/1bn2n2/1B1p2B1/PP1P4/2P2Q1P/5PP1/RN3RK1 b - a3 0 1", moves: ["a6"] },
      { text: "White closes the position on the queenside and shuts the black bishop on b6 out of the game for good. A move that strong gets an exclamation mark: 14.a5!", fen: "r2q1rk1/1pp2ppp/pbn2n2/1B1p2B1/PP1P4/2P2Q1P/5PP1/RN3RK1 w - - 0 2", moves: ["a5"] },
      { text: "The bishop has to go back, and it is now buried behind its own pawns. That is why the marks matter: they record the moment the game turned.", fen: "r2q1rk1/1pp2ppp/pbn2n2/PB1p2B1/1P1P4/2P2Q1P/5PP1/RN3RK1 b - - 0 2", moves: ["Ba7"] },
    ],
    question: {
      "prompt": "Two rooks on the a-file can both reach a6. How is the move written?",
      "options": [
        "R4a6, naming the rank of the rook that moves",
        "Ra6, the simplest form",
        "Raa6, naming the file twice"
      ],
      "answer_index": 0,
      "explain": "When the two pieces share a file, the rank tells them apart: R4a6. When they share a rank, the file does the job: Rac1."
    },
  },
];
