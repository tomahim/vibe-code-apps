// Level 2, topic 2 - "Winning the Game".
// Follows the course videos: same positions, same moves, same order.
export const winningTheGame = [
  {
    id: "the-four-move-checkmate",
    title: "The 4-Move Checkmate",
    summary: "Two attackers on f7, and a defence that stops it.",
    steps: [
      {
        text: "The four-move checkmate sounds scary and is only dangerous if you do not know it. It is a fast attack on f7, the square that only the king defends at the start.",
        fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        moves: ["e4"],
      },
      {
        text: "Black answers in the center, and the bishop comes out to c4, pointing straight at f7.",
        fen: "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1",
        moves: ["e5"],
      },
      {
        text: "Bc4, and the bishop is on the diagonal that ends at f7.",
        fen: "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq e6 0 2",
        moves: ["Bc4"],
      },
      {
        text: "Nc6 is the normal developing move. White now brings the queen out early: Qh5, and two pieces look at f7.",
        fen: "rnbqkbnr/pppp1ppp/8/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq - 3 3",
        moves: ["Nc6"],
      },
      {
        text: "Qh5, threatening Qxf7 mate.",
        fen: "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq - 4 4",
        moves: ["Qh5"],
      },
      {
        text: "Nf6 looks natural: it develops and attacks the queen. It loses on the spot, because it forces the queen exactly where she wanted to go.",
        fen: "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 5 4",
        moves: ["Nf6"],
      },
      {
        text: "Qxf7 is checkmate. The king cannot take the queen because the bishop on c4 protects her, and nothing else can capture or block.",
        fen: "r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 6 5",
        moves: ["Qxf7#"],
      },
      {
        text: "So how do you defend? After Qh5 the answer is g6: it attacks the queen and closes the diagonal to f7 at the same time.",
        fen: "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 5 4",
        moves: ["g6"],
      },
      {
        text: "The queen steps back to f3 and looks at f7 again, so Black blocks once more with Nf6, developing at the same time. If White takes the knight, Black recaptures and wins the queen.",
        fen: "r1bqkbnr/pppp1p1p/2n3p1/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 0 5",
        moves: ["Qf3"],
      },
      {
        text: "Nf6, and Black is safe while White has spent four moves moving the same piece around.",
        fen: "r1bqkbnr/pppp1p1p/2n3p1/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR b KQkq - 1 5",
        moves: ["Nf6"],
      },
      {
        text: "There is a second version to know: White plays Qh5 on move two, before the bishop. Then g6 again, Qf3, and after Bc4 comes Nf6. Same idea, same defence: block f7 and develop.",
        fen: "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq e6 0 2",
        moves: ["Qh5"],
      },
    ],
    question: {
      fen: "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq e6 0 2",
      prompt: "This is the position the video ends on. Play the move that starts the four-move mate.",
      answer: "Qh5",
      hint: "The queen comes out early and aims at the weakest square in front of the black king.",
      explain: "Qh5 threatens Qxf7 mate at once. It is a cheap trick, and the way to meet it is ...Nc6 and ...g6, which the lesson covers.",
    },
  },
  {
    id: "assisted-checkmates",
    title: "Assisted Checkmates",
    summary: "One piece checks, another protects it.",
    steps: [
      {
        text: "You already saw a queen checkmate that only worked because the bishop on c4 protected her. A king can never capture a protected piece, even to escape check. Most mates are one piece checking and another one helping.",
        fen: "r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 6 5",
        show: "h5",
        note: "Qxf7 is mate because the bishop protects the queen.",
      },
      {
        text: "Here the queen and the pawn work together. Can you see the mate in one?",
        pieces: { g8: "k", f7: "p", g7: "p", h7: "p", f6: "P", g5: "Q", g1: "K" },
        show: "g5",
      },
      {
        text: "Qg7: the queen checks, covers every escape square, and the pawn on f6 protects her, so the king cannot take.",
        pieces: { g8: "k", f7: "p", g7: "p", h7: "p", f6: "P", g5: "Q", g1: "K" },
        moves: ["Qg7#"],
      },
      {
        text: "Same idea with a knight. The black king has no legal square, and the knight and queen both aim at g8.",
        pieces: { h8: "k", b7: "r", d7: "r", g7: "p", h7: "p", e7: "N", d5: "Q", g1: "K" },
        show: "d5",
      },
      {
        text: "Qg8 is checkmate: the knight on e7 protects the queen, so the king cannot capture her.",
        pieces: { h8: "k", b7: "r", d7: "r", g7: "p", h7: "p", e7: "N", d5: "Q", g1: "K" },
        moves: ["Qg8#"],
      },
    ],
    question: {
      prompt: "White to move. Play the assisted checkmate: the knight on e7 does the protecting.",
      fen: "7k/1r1r2pp/8/3Q4/8/8/8/6K1 w - - 0 1",
      turn: "w",
      options: ["Qg8#", "Qxd7", "Qg5"],
      answer_index: 0,
      explain: "Qg8 is mate because the knight on e7 covers the queen: the king cannot take her, and g7 and h7 are blocked by his own pawns.",
    },
  },
  {
    id: "checkmate-with-the-queen",
    title: "Checkmate with the Queen",
    summary: "Walk the lone king to the edge, then bring your own king.",
    steps: [
      {
        text: "The queen alone cannot mate a king in the middle of the board, but she can drive him to the edge. In the corner the job is easy: Qg7, protected by the white king, is mate.",
        pieces: { h8: "k", g5: "Q", f6: "K" },
        moves: ["Qg7#"],
      },
      {
        text: "From here the black king sits in the center on d5 and could step to d4, e4 or e5. The queen takes those squares away: Qe3.",
        pieces: { d5: "k", h3: "Q", d1: "K" },
        moves: ["Qe3"],
      },
      {
        text: "The king goes to d6 and the queen follows to e4, always a knight's move away, always shrinking the box.",
        pieces: { d6: "k", e3: "Q", d1: "K" },
        moves: ["Qe4"],
      },
      {
        text: "Step by step the king is pushed to the edge. But watch out at the end: if the queen shadows the king to b6 here, the black king has no move and is not in check. That is stalemate, a draw.",
        pieces: { a8: "k", b5: "Q", c2: "K" },
        note: "Qb6 would be stalemate. Leave the king two squares to shuffle between and walk your own king up.",
      },
      {
        text: "So bring the king. Once he is close enough to protect the queen, the mate appears: Qb7.",
        pieces: { a7: "k", b5: "Q", c6: "K" },
        moves: ["Qb7#"],
      },
    ],
    question: {
      prompt: "White to move. The kings are close, so the mate is there. Play it.",
      fen: "8/k7/2K5/1Q6/8/8/8/8 w - - 0 1",
      turn: "w",
      options: ["Qb7#", "Qb6", "Qa5"],
      answer_index: 0,
      explain: "Qb7 is mate: the white king on c6 protects the queen and covers b6 and b7, so the black king on a7 has nowhere to go. Qb6 is the stalemate trap instead, no check and no move.",
    },
  },
  {
    id: "checkmate-with-two-rooks",
    title: "Checkmate with Two Rooks",
    summary: "The rook roller: one rook cuts, the other checks.",
    steps: [
      {
        text: "Two rooks mate a lone king easily: one rook covers a file, the other checks along the next one, and the king is pushed to the edge a file at a time. Here the rook on c2 owns the c-file, so the black king cannot step onto it.",
        pieces: { d7: "k", c2: "R", b1: "R", a1: "K" },
        show: "c2",
      },
      {
        text: "Rd1+ checks along the d-file, and because c2 is covered, the king must go towards the edge.",
        pieces: { d7: "k", c2: "R", b1: "R", a1: "K" },
        moves: ["Rd1+"],
      },
      {
        text: "Re2+ takes over the e-file, and the d-file stays closed behind.",
        pieces: { e7: "k", c2: "R", d1: "R", a1: "K" },
        moves: ["Re2+"],
      },
      {
        text: "Rf1+ pushes him again. The rooks take turns, and the king has fewer files every time.",
        pieces: { f7: "k", e2: "R", d1: "R", a1: "K" },
        moves: ["Rf1+"],
      },
      {
        text: "Rg2+ and the king is on the h-file with nowhere left to run.",
        pieces: { g6: "k", e2: "R", f1: "R", a1: "K" },
        moves: ["Rg2+"],
      },
      {
        text: "Rh1 is checkmate.",
        pieces: { h7: "k", g2: "R", f1: "R", a1: "K" },
        moves: ["Rh1#"],
      },
      {
        text: "The same ladder works on ranks. Here the rook on h4 covers the fourth rank, so the other rook checks along the fifth and the king is rolled up the board.",
        pieces: { b5: "k", h4: "R", g3: "R", a1: "K" },
        show: "h4",
      },
      {
        text: "Rg5+ starts the climb, and the ladder finishes with Rh8 mate.",
        pieces: { b5: "k", h4: "R", g3: "R", a1: "K" },
        moves: ["Rg5+"],
      },
    ],
    question: {
      prompt: "How do two rooks mate a lone king?",
      options: ["One rook cuts off a file, the other checks along the next", "Both rooks check at once", "The rooks stay together on one file"],
      answer_index: 0,
      explain: "They take turns: one rook guards the file behind, the other checks and pushes the king to the edge.",
    },
  },
  {
    id: "checkmate-with-the-rook",
    title: "Checkmate with the Rook",
    summary: "Shrink the box, and bring the king when the rook cannot.",
    steps: [
      {
        text: "King and rook against a lone king is a win, but it takes patience. The rook cannot move diagonally, so the enemy king can approach it from a diagonal. The rook builds a box, and the king protects it.",
        pieces: { e5: "k", h1: "R", e1: "K" },
        moves: ["Rh4"],
        note: "The black king is now inside a box that ends at the fourth rank.",
      },
      {
        text: "The king comes closer and the rook has to be defended, so the white king follows.",
        pieces: { f5: "k", h4: "R", e1: "K" },
        moves: ["Kf2"],
      },
      {
        text: "Every move, ask the same question: can the rook safely shrink the box? If yes, move the rook. If not, move the king closer.",
        pieces: { g5: "k", h4: "R", f2: "K" },
        moves: ["Kg3"],
      },
      {
        text: "Here the rook can shrink it again.",
        pieces: { g5: "k", h4: "R", g3: "K" },
        moves: ["Rg4+"],
      },
      {
        text: "And again, once the king has moved away.",
        pieces: { f5: "k", g4: "R", g3: "K" },
        moves: ["Rf4+"],
      },
      {
        text: "When the rook cannot shrink the box safely, only check the king if it is mate. Otherwise bring the king up.",
        pieces: { e5: "k", f4: "R", g3: "K" },
        moves: ["Kf3"],
      },
      {
        text: "Little by little the king is walked into the corner, and the rook gives the last check from the side. Rc8 is mate: the white king covers the escape squares.",
        pieces: { a8: "k", c7: "R", b6: "K" },
        moves: ["Rc8#"],
      },
    ],
    question: {
      prompt: "When the rook cannot safely shrink the box, what do you do?",
      options: ["Bring your king closer", "Check anyway", "Trade the rook"],
      answer_index: 0,
      explain: "The king does the work the rook cannot: protect it, then shrink the box again.",
    },
  },
];
