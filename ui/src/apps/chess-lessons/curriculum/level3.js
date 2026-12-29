import { START_FEN } from "./helpers.js";

const level3 = {
  id: "level-3",
  kicker: "Level 3",
  title: "Intermediate",
  subtitle: "Key concepts: pieces, endgames, tactics",
  topics: [
    {
      id: "make-the-most-of-pieces",
      title: "Make the Most of Your Pieces",
      subtitle: "Where each piece belongs",
      lessons: [
        {
          id: "using-your-knights",
          title: "Using Your Knights",
          summary: "Centralise, find an outpost, and keep off the rim.",
          steps: [
            {
              text: "A knight wants a square in the centre where nothing can chase it. d5 and e5 for White, d4 and e4 for Black, are the squares worth fighting for.",
              pieces: { d5: "N", a1: "K", h8: "k", c7: "p", e7: "p" },
              highlight: ["d5"],
              note: "From d5 the knight covers eight squares, several of them in Black's half.",
            },
            {
              text: "An outpost is a square the enemy pawns can no longer attack. A knight there is a permanent guest.",
              pieces: { d5: "N", c6: "p", e6: "p", a1: "K", h8: "k" },
              highlight: ["d5"],
              note: "Black's c-pawn and e-pawn have already gone past d5: no pawn can ever hit this knight.",
            },
            {
              text: "Knights are slow, so they need targets that do not move: a pawn chain, a blocked position, a king in the corner. In open positions bishops are usually better.",
              pieces: { f5: "N", e4: "p", d5: "p", a1: "K", h8: "k", c8: "B" },
              highlight: ["f5", "c8"],
            },
          ],
          question: {
            prompt: "What is a knight outpost?",
            options: ["A square the enemy pawns can no longer attack", "The corner of the board", "A square defended by the queen"],
            answer_index: 0,
            explain: "An outpost is safe from pawns, so a knight there cannot be chased away.",
          },
        },
        {
          id: "using-your-bishops",
          title: "Using Your Bishops",
          summary: "Long diagonals, open positions, and the bishop pair.",
          steps: [
            {
              text: "A bishop is only as good as its diagonal. Give it a clear line and it works from the other end of the board.",
              pieces: { b2: "B", a1: "K", h8: "k", d4: "p", f6: "p" },
              highlight: ["d4", "f6"],
              note: "The long diagonal cuts through the centre and reaches both wings.",
            },
            {
              text: "A bishop behind its own pawns is a bad bishop: it defends pawns it cannot help and attacks nothing.",
              pieces: { c1: "B", b2: "P", d2: "P", e3: "P", a1: "K", h8: "k" },
              highlight: ["c1"],
              note: "Three of its own pawns stand on its colour. Move them, or move the bishop.",
            },
            {
              text: "Two bishops together are worth more than a bishop and a knight in an open position: they cover both colours and work on both wings.",
              pieces: { c1: "B", f1: "B", a1: "K", h8: "k" },
              highlight: ["c1", "f1"],
            },
          ],
          question: {
            prompt: "What makes a bishop bad?",
            options: ["Being on the edge", "Being blocked by its own pawns", "Being traded early"],
            answer_index: 1,
            explain: "A bishop needs open diagonals. Pawns on its own colour leave it with nothing to do.",
          },
        },
        {
          id: "using-your-rooks",
          title: "Using Your Rooks",
          summary: "Open files, the seventh rank, and doubled rooks.",
          steps: [
            {
              text: "Rooks belong on open files, where nothing blocks them. A rook on a closed file is a spectator.",
              pieces: { d1: "R", d2: "P", a1: "K", h8: "k" },
              highlight: ["d1"],
              note: "One square: the rook is behind its own pawn.",
            },
            {
              text: "The seventh rank is the rook's favourite: it attacks pawns that have not moved and traps the king on the back rank.",
              pieces: { d7: "R", a1: "K", h8: "k", f7: "p", g7: "p" },
              highlight: ["f7", "g7"],
              note: "Two pawns attacked at once, and the black king is cut off on the eighth rank.",
            },
            {
              text: "Doubled rooks on one file are stronger than the same rooks on two files: the second one supports the first and they double the pressure.",
              pieces: { d1: "R", d2: "R", a1: "K", h8: "k" },
              highlight: ["d1", "d2"],
            },
          ],
          question: {
            prompt: "Where do rooks want to be?",
            options: ["On open files and the seventh rank", "In the corner", "In front of their own pawns"],
            answer_index: 0,
            explain: "Open files and the seventh rank. That is where they attack pawns and cut the king off.",
          },
        },
        {
          id: "using-your-queen",
          title: "Using Your Queen",
          summary: "Strong everywhere, safe nowhere: bring her out late.",
          steps: [
            {
              text: "The queen is the strongest piece and the easiest to attack. Every enemy piece that touches her gains a tempo, so she belongs behind the army, not in front of it.",
              fen: "rnbqkbnr/pppp1ppp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR b KQkq - 1 2",
              note: "The queen on h5 is already being attacked by g6 or Nf6, and both moves help Black develop.",
            },
            {
              text: "She is at her best on a line with a target: a diagonal toward the enemy king, a file toward a weak pawn.",
              pieces: { h5: "Q", a8: "k", f7: "p", g7: "p", a1: "K" },
              arrows: [["h5", "f7"]],
            },
            {
              text: "Queen and rook on the same file or rank is a battery: the queen leads and the rook supports, or the other way round.",
              pieces: { d1: "Q", d2: "R", a1: "K", h8: "k" },
              highlight: ["d1", "d2"],
            },
          ],
          question: {
            prompt: "Why is bringing the queen out early a problem?",
            options: ["She is slow", "Every attack on her helps your opponent develop", "She cannot capture pawns"],
            answer_index: 1,
            explain: "She is easy to attack, so your opponent develops with tempo while she runs.",
          },
        },
        {
          id: "using-your-king",
          title: "Using Your King",
          summary: "Shelter in the middlegame, a fighter in the endgame.",
          steps: [
            {
              text: "In the middlegame the king is a liability: he needs pawns in front of him and pieces around him, which is what castling gives him.",
              fen: "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 1",
              moves: ["O-O"],
            },
            {
              text: "In the endgame he becomes a piece: he attacks pawns, defends his own, and blocks the enemy pawns from promoting.",
              pieces: { e1: "K", e4: "P", d5: "p", e8: "k" },
              highlight: ["e4", "d5"],
              note: "The white king on e1 is doing nothing. He should be walking toward the pawns.",
            },
            {
              text: "The king also fights for the opposition: two kings face to face with one square between them, and whoever has to move loses ground.",
              pieces: { e4: "K", e6: "k", e5: "P" },
              highlight: ["e4", "e6"],
              note: "White to move would have to give way; Black to move must step aside and let the pawn through.",
            },
          ],
          question: {
            prompt: "What changes about the king in the endgame?",
            options: ["He becomes a strong attacking piece", "He must stay in the corner", "He can move two squares"],
            answer_index: 0,
            explain: "With few pieces left, the king is safe in the open and becomes one of your best pieces.",
          },
        },
        {
          id: "using-your-pawns",
          title: "Using Your Pawns",
          summary: "They cannot go back, so every push is a promise.",
          steps: [
            {
              text: "Pawns are the skeleton of the position. Their structure decides where your pieces can go and which squares are weak forever.",
              pieces: { d4: "P", e4: "P", d5: "p", e5: "p", a1: "K", e8: "k" },
              highlight: ["d4", "e4", "d5", "e5"],
              note: "A locked pawn chain: both sides will now play on the wings, where the pawns can still move.",
            },
            {
              text: "A passed pawn has no enemy pawn in front of it on its file or the neighbouring ones. It is worth a piece in the endgame, because it must be stopped.",
              pieces: { d5: "P", a1: "K", e8: "k", h7: "p" },
              highlight: ["d5"],
            },
            {
              text: "Every pawn move leaves a square behind it that can never be defended by a pawn again. Check what you are giving away before you push.",
              pieces: { e4: "P", f7: "p", g7: "p", h7: "p", a1: "K", e8: "k" },
              moves: ["e5"],
              highlight: ["d5", "f5"],
              note: "e5 gains space but gives up control of d5 and f5 for good.",
            },
          ],
          question: {
            prompt: "What is a passed pawn?",
            options: ["A pawn with no enemy pawn in front of it", "A pawn that has not moved", "A pawn on the seventh rank"],
            answer_index: 0,
            explain: "No enemy pawn on its file or the two next to it can stop it, so it has to be stopped by pieces.",
          },
        },
        {
          id: "pieces-working-together",
          title: "Pieces Working Together",
          summary: "Two coordinated pieces beat two good ones.",
          steps: [
            {
              text: "Coordination means your pieces cover each other and aim at the same target. A queen alone is a target; a queen with a bishop behind her is an attack.",
              pieces: { b2: "B", h5: "Q", g8: "k", f7: "p", g7: "p", h7: "p", a1: "K" },
              arrows: [["b2", "h8"], ["h5", "f7"]],
              note: "Bishop on the long diagonal, queen on the h-file: both point at the king's shelter.",
            },
            {
              text: "Look for pairs that multiply: rook and rook on a file, bishop and queen on a diagonal, knight and pawn covering the same squares.",
              pieces: { d1: "R", d2: "R", a1: "K", e8: "k", d7: "p" },
              highlight: ["d7"],
            },
            {
              text: "The test of a move is not whether the piece is active but whether it helps the others. A well-placed piece that does not fit the plan is still a problem.",
              fen: "r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 0 1",
              highlight: ["c4", "f3"],
            },
          ],
          question: {
            prompt: "What does coordination mean?",
            options: ["Pieces covering each other and aiming at the same target", "Having more pieces than your opponent", "Keeping all your pieces at home"],
            answer_index: 0,
            explain: "Pieces that support each other multiply their strength. Isolated stars usually lose to a coordinated team.",
          },
        },
      ],
    },
  ],
};

export default level3;
