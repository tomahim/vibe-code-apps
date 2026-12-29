// Level 4, topic 3 - "Activating Your Pieces", part two.
// Positions and moves taken from the course videos board frames.
export const activatingPiecesB = [
  {
    id: "breakthrough",
    title: "Breakthrough",
    summary: "A pawn sacrifice that opens the road for another pawn.",
    steps: [
      { text: "The breakthrough is the purest pawn idea in chess: when your pawns face a solid wall, you give one up to make a hole for the others. White has pawns on a5, b6 and c4 against the black pawns on a6, b7 and d6. Nothing can move.", fen: "6k1/1p4b1/pP1p1p2/P4Pp1/2P1P2p/8/6P1/5B1K w - - 0 1" },
      { text: "So White offers the c-pawn. If Black takes it, the d6 pawn leaves the sixth rank, and White's b-pawn has a path. If Black does not take, the pawn goes to c6 and breaks the wall from the side. That is the whole idea: a breakthrough works because the defender cannot answer both.", fen: "6k1/1p4b1/pP1p1p2/P4Pp1/2P1P2p/8/6P1/5B1K w - - 0 1", moves: ["c5"] },
      { text: "Once the wall is open, the pawns that are left are worth more than the pieces trying to stop them. The video plays it out to a winning endgame where White's extra pawns decide the game.", fen: "6k1/1p4b1/pP1p1p2/P1P2Pp1/4P2p/8/6P1/5B1K b - - 0 1" },
    ],
    question: {
      "prompt": "What does a breakthrough sacrifice buy?",
      "options": [
        "A path for another pawn through a blocked wall",
        "A piece",
        "An open file for the rooks"
      ],
      "answer_index": 0,
      "explain": "You give one pawn so another can get through. The defender cannot stop both, which is why the wall breaks."
    },
  },
  {
    id: "blockading-pawns",
    title: "Blockading Pawns",
    summary: "A piece in front of a pawn stops it for good.",
    steps: [
      { text: "A passed pawn on the sixth rank looks terrifying, and this is the position the video uses to show what to do about it. Black has a knight on g6 and a rook on e8; the pawn on d6 is two squares from promoting.", fen: "4r1k1/p5p1/3P1pnp/B1p1p3/2P1P3/5P2/6PP/3R2K1 w - - 0 1" },
      { text: "The pawn advances, and now it is one square away. This is the moment the blockade matters: a piece placed directly in front of the pawn stops it for the rest of the game, and no pawn can ever chase that piece away.", fen: "4r1k1/p5p1/3P1pnp/B1p1p3/2P1P3/5P2/6PP/3R2K1 w - - 0 1", moves: ["d7"] },
      { text: "So the knight belongs on d6 or the rook on d8, in front of the pawn, not on the side of it. A blockader is not just defending; it is a piece that has taken the pawn out of the game entirely. That is why blockading is worth a whole piece's activity.", fen: "4r1k1/p2P2p1/5pnp/B1p1p3/2P1P3/5P2/6PP/3R2K1 b - - 0 1" },
    ],
    question: {
      "prompt": "Where should a piece go to stop a passed pawn?",
      "options": [
        "On the square directly in front of it",
        "On the file beside it",
        "Behind it"
      ],
      "answer_index": 0,
      "explain": "On the square in front. A pawn cannot attack that square, so the blockading piece is safe there and the pawn never moves again."
    },
  },
  {
    id: "using-the-bishop-pair",
    title: "Using the Bishop Pair",
    summary: "Two bishops cover both colours, and the pawns push to open the diagonals.",
    steps: [
      { text: "White has both bishops and Black has a bishop and a knight. The two bishops cover every square on the board between them, and the video shows how to make that count: open the position and push the pawns that the bishops are aiming past.", fen: "3r1rk1/1b4qp/pp1p1np1/2pP4/P1P2P2/6PB/1B1Q3P/2R1R1K1 w - - 0 1" },
      { text: "The light-squared bishop comes to e6, where it hits f7 and d7 and cannot be challenged by a pawn. From here the pair is working on both colours at once.", fen: "3r1rk1/1b4qp/pp1p1np1/2pP4/P1P2P2/6PB/1B1Q3P/2R1R1K1 w - - 0 1", moves: ["Be6"] },
      { text: "Black steps out of the way.", fen: "3r1rk1/1b4qp/pp1pBnp1/2pP4/P1P2P2/6P1/1B1Q3P/2R1R1K1 b - - 1 1", moves: ["Kh8"] },
      { text: "Now the pawns start. White wants to open lines for the bishops, and the kingside pawns are the way to do it.", fen: "3r1r1k/1b4qp/pp1pBnp1/2pP4/P1P2P2/6P1/1B1Q3P/2R1R1K1 w - - 2 2", moves: ["g4"] },
      { text: "Black tries to stop g5.", fen: "3r1r1k/1b4qp/pp1pBnp1/2pP4/P1P2PP1/8/1B1Q3P/2R1R1K1 b - - 0 2", moves: ["h6"] },
      { text: "White plays it anyway.", fen: "3r1r1k/1b4q1/pp1pBnpp/2pP4/P1P2PP1/8/1B1Q3P/2R1R1K1 w - - 0 3", moves: ["g5"] },
      { text: "Black has to take.", fen: "3r1r1k/1b4q1/pp1pBnpp/2pP2P1/P1P2P2/8/1B1Q3P/2R1R1K1 b - - 0 3", moves: ["hxg5"] },
      { text: "And White recaptures with the f-pawn, opening the f-file for the rook and giving the bishops even more room. That is the bishop pair in practice: the pawns do the work of opening the diagonals.", fen: "3r1r1k/1b4q1/pp1pBnp1/2pP2p1/P1P2P2/8/1B1Q3P/2R1R1K1 w - - 0 4", moves: ["fxg5"] },
    ],
    question: {
      "prompt": "What do the two bishops need to be strong?",
      "options": [
        "Open diagonals, opened by the pawns",
        "A closed position",
        "The queen traded off"
      ],
      "answer_index": 0,
      "explain": "Bishops are long-range pieces, so they need lines. The pawns push to open diagonals, and then the pair covers every square on the board."
    },
  },
  {
    id: "bishops-vs-knights",
    title: "Bishops vs Knights",
    summary: "Open positions favour the bishop, closed ones favour the knight.",
    steps: [
      { text: "This is the oldest argument in chess: bishop or knight. The rule the video gives is simple. Bishops love open positions, where they cross the board in one move. Knights love closed positions, where they can hop to a square no pawn can reach.", fen: "2b4k/1p5p/1Pp1p1p1/P3Pp2/2P2P2/6P1/3N2K1/8 w - - 0 1" },
      { text: "This position is closed, so White plays for the knight. The pawns go forward and take squares away from the bishop.", fen: "2b4k/1p5p/1Pp1p1p1/P3Pp2/2P2P2/6P1/3N2K1/8 w - - 0 1", moves: ["c5"] },
      { text: "Black waits.", fen: "2b4k/1p5p/1Pp1p1p1/P1P1Pp2/5P2/6P1/3N2K1/8 b - - 0 1", moves: ["h6"] },
      { text: "The knight heads for d6, a square no black pawn can ever attack.", fen: "2b4k/1p6/1Pp1p1pp/P1P1Pp2/5P2/6P1/3N2K1/8 w - - 0 2", moves: ["Nc4"] },
      { text: "Black tries to open the kingside.", fen: "2b4k/1p6/1Pp1p1pp/P1P1Pp2/2N2P2/6P1/6K1/8 b - - 1 2", moves: ["g5"] },
      { text: "The knight arrives, and it dominates: it attacks b7, c8, e8 and f5 at once.", fen: "2b4k/1p6/1Pp1p2p/P1P1Ppp1/2N2P2/6P1/6K1/8 w - - 0 3", moves: ["Nd6"] },
      { text: "Black has to defend.", fen: "2b4k/1p6/1PpNp2p/P1P1Ppp1/5P2/6P1/6K1/8 b - - 1 3", moves: ["Bd7"] },
      { text: "And the knight simply takes the pawn. In a closed position the knight is the better piece, and the video's point is that the pawn structure decides which piece you want, not the piece itself.", fen: "7k/1p1b4/1PpNp2p/P1P1Ppp1/5P2/6P1/6K1/8 w - - 2 4", moves: ["Nxb7"] },
    ],
    question: {
      "prompt": "When is the knight usually better than the bishop?",
      "options": [
        "In a closed position with pawns on one side",
        "In an open position",
        "When you are a pawn down"
      ],
      "answer_index": 0,
      "explain": "A closed position with pawns on one side gives the knight squares no pawn can attack. Open positions are for bishops, which need long diagonals."
    },
  },
];
