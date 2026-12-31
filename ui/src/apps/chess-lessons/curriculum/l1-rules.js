// Level 1, topic 2 - "Playing the Game".
// Follows the course videos: same positions, same moves, same order.
// The wording is our own; no course text, video or frame is reproduced.
export const playingTheGame = [
  {
    id: "language-of-chess",
    title: "The Language of Chess",
    summary: "Every square has a name, and every move can be written down.",
    steps: [
      {
        text: "Every square has a name: its coordinates. The columns are files, lettered a to h from White's left; the rows are ranks, numbered 1 to 8 from White's side.",
        pieces: {},
        highlight: ["a1"],
        note: "The bottom left corner is a1: letter first, then number.",
      },
      {
        text: "Where the e-file meets the fourth rank is e4. The long diagonal from a1 runs through b2, c3, d4, e5, f6 and g7 up to h8.",
        pieces: {},
        arrows: [["a1", "h8"]],
        highlight: ["e4"],
      },
      {
        text: "Moves are written the same way: the piece's letter, then the square it goes to. A king moving to e2 is Ke2.",
        pieces: { e1: "K", e8: "k" },
        moves: ["Ke2"],
      },
      {
        text: "Black answers in the same language: the black king to d7 is Kd7.",
        pieces: { e2: "K", e8: "k" },
        turn: "b",
        moves: ["Kd7"],
      },
      {
        text: "The pieces are K for king, Q for queen, R for rook, B for bishop. The knight cannot be K, so it is N: a knight to e6 is Ne6.",
        pieces: { g5: "N", e8: "k", e1: "K" },
        moves: ["Ne6"],
      },
      {
        text: "Pawns have no letter at all. A pawn move is written as the square it lands on: this pawn goes from e2 to e4, so the move is written e4.",
        pieces: { e2: "P" },
        show: "e2",
        moves: ["e4"],
      },
    ],
    question: {
      prompt: "How is a pawn move written?",
      options: ["As just the square it lands on", "With a capital P, then the square", "With the file it started on, then the square"],
      answer_index: 0,
      explain: "Just the square: e4. Only the other pieces carry a letter.",
    },
  },
  {
    id: "moving-and-capturing",
    title: "Moving and Capturing",
    summary: "To capture you land on the square and the piece comes off.",
    steps: [
      {
        text: "To capture, you move your piece onto the square of your opponent's piece and take it off the board. You do not stop in front of it: you replace it.",
        pieces: { g1: "K", a2: "R", e2: "q", g8: "k" },
        show: "a2",
      },
      {
        text: "The rook goes all the way to e2 and the black queen leaves the board.",
        pieces: { g1: "K", a2: "R", e2: "q", g8: "k" },
        moves: ["Rxe2"],
      },
      {
        text: "The knight captures the same way, and nothing gets in his way: he jumps over whatever stands between him and his target.",
        pieces: { g1: "K", d2: "Q", c7: "n", c6: "r", d5: "p", h8: "k" },
        show: "d2",
      },
      {
        text: "The queen takes the pawn on d5.",
        pieces: { g1: "K", d2: "Q", c7: "n", c6: "r", d5: "p", h8: "k" },
        moves: ["Qxd5"],
      },
      {
        text: "And the black knight jumps in to take the queen.",
        pieces: { g1: "K", d5: "Q", c7: "n", c6: "r", h8: "k" },
        turn: "b",
        moves: ["Nxd5"],
      },
      {
        text: "You never have to capture, but taking more of your opponent's pieces than you lose makes winning much easier.",
        pieces: { b3: "Q", e6: "q", f1: "R", h7: "k", g1: "K" },
        show: "b3",
        note: "The queen can take the black queen on e6.",
      },
      {
        text: "A capture is written with an x: Qxe6. A pawn that captures writes the file it came from, then x, then the square: bxa8. And if it promotes on that move, the new piece goes at the end.",
        pieces: { b7: "P", a8: "r", g2: "R", g1: "K", h7: "k" },
        moves: ["bxa8=Q"],
      },
    ],
    question: {
      prompt: "How do you write a capture?",
      options: ["With an x between the piece and the square", "With a minus sign", "With the word takes"],
      answer_index: 0,
      explain: "An x: Qxe6 means the queen captures on e6.",
    },
  },
  {
    id: "check",
    title: "Check",
    summary: "The king is attacked, and the next move has to deal with it.",
    steps: [
      {
        text: "Check means one piece is threatening to capture the other side's king: look out, king in danger. Here the bishop can give check.",
        pieces: { h8: "k", h4: "B", f3: "P", f2: "K", f1: "R" },
        show: "h4",
      },
      {
        text: "Bishop to f6: the bishop now looks straight at the black king, so Black has to deal with the check.",
        pieces: { h8: "k", h4: "B", f3: "P", f2: "K", f1: "R" },
        moves: ["Bf6"],
      },
      {
        text: "A rook gives check along a rank. Rook to d1 and the white king on g1 is attacked.",
        pieces: { g8: "k", d4: "r", g2: "P", h2: "P", g1: "K" },
        turn: "b",
        moves: ["Rd1"],
      },
      {
        text: "A knight checks in its own crooked way: from f4 to g6, and the king on h8 is in check.",
        pieces: { h8: "k", g5: "p", f4: "N", g2: "P", h2: "P", h1: "K" },
        moves: ["Ng6"],
      },
      {
        text: "Check is written by adding a plus to the move: Ng6+. One extra sign, and everyone knows the king is attacked.",
        pieces: { h8: "k", g5: "p", f4: "N", g2: "P", h2: "P", h1: "K" },
        note: "The notation for the move above is Ng6+.",
      },
    ],
    question: {
      prompt: "What does check mean?",
      options: ["Your king is attacked and you must deal with it", "Your king cannot move", "You have lost the game"],
      answer_index: 0,
      explain: "Check is an attack on the king. You are never allowed to leave it there: you must stop it on your next move.",
    },
  },
  {
    id: "getting-out-of-check",
    title: "Getting Out of Check",
    summary: "Move the king, block the check, or take the piece that gives it.",
    steps: [
      {
        text: "You cannot ignore check and play something else. There are three ways out: move the king, block the line, or capture the piece that is giving check. Here the black rook gives check on the first rank.",
        pieces: { a8: "k", c7: "r", g7: "r", g3: "R", g2: "P", h2: "P", g1: "K" },
        turn: "b",
        show: "c7",
        note: "Rc1+ and White has to answer it.",
      },
      {
        text: "The simplest way is to step the king off the attacked line.",
        pieces: { a8: "k", c1: "r", g7: "r", g3: "R", g2: "P", h2: "P", g1: "K" },
        moves: ["Kf2"],
      },
      {
        text: "Another way is to put something in the way, so the line is blocked. Here the black queen checks along the diagonal and White can block it with the rook.",
        pieces: { g8: "k", g7: "q", f2: "R", h2: "P", g1: "K" },
        note: "If nothing can block and the king cannot move, capturing the checking piece is what is left.",
      },
      {
        text: "Often the best answer is to take the piece that is giving check. Here White gives check with the queen on h8, and Black simply takes it.",
        pieces: { a8: "q", f8: "k", f7: "p", g6: "n", h3: "Q", g3: "P", f2: "P", h2: "P", g1: "K" },
        moves: ["Qh8+"],
      },
      {
        text: "The knight takes the queen and the check is gone.",
        pieces: { a8: "q", f8: "k", f7: "p", h8: "Q", g6: "n", g3: "P", f2: "P", h2: "P", g1: "K" },
        turn: "b",
        moves: ["Nxh8"],
      },
    ],
    question: {
      prompt: "Which of these is NOT a way out of check?",
      options: ["Ignore it and play somewhere else", "Move the king", "Capture the piece giving check"],
      answer_index: 0,
      explain: "You must deal with the check. Move the king, block the line, or take the checking piece.",
    },
  },
  {
    id: "checkmate",
    title: "Checkmate",
    summary: "Check the king cannot escape, and the game is over.",
    steps: [
      {
        text: "If the king is in check and cannot move away, cannot block, and the checking piece cannot be taken, that is checkmate. The game ends there, whatever else is on the board.",
        pieces: { h8: "k", h6: "K", f5: "Q" },
        show: "f5",
      },
      {
        text: "Queen to f8: the king is checked, the queen is protected by the white king, and every square around the black king is covered.",
        pieces: { h8: "k", h6: "K", f5: "Q" },
        moves: ["Qf8#"],
      },
      {
        text: "A king surrounded by his own pieces is not safe either. Here the rook lands on f8 and the black king is smothered by his own army.",
        pieces: { h8: "k", g7: "p", h7: "p", b6: "r", a5: "q", b5: "r", b4: "p", c4: "p", d4: "b", c3: "n", d3: "n", f1: "R", h1: "K" },
        show: "f1",
      },
      {
        text: "Rook to f8, checkmate. Nothing can take the rook and nothing can step between: the black king has no square left. You never take the king off the board, the game simply stops.",
        pieces: { h8: "k", g7: "p", h7: "p", b6: "r", a5: "q", b5: "r", b4: "p", c4: "p", d4: "b", c3: "n", d3: "n", f1: "R", h1: "K" },
        moves: ["Rf8#"],
      },
    ],
    question: {
      fen: "7k/6pp/1r6/qr6/1ppb4/2nn4/8/5R1K w - - 0 1",
      prompt: "This is the position at the end of the video. White is winning, but not yet: play the move that ends the game.",
      answer: "Rf8#",
      hint: "The black king is boxed in by its own pieces. Which piece can reach the eighth rank?",
      explain: "Rf8 is mate. Nothing can take the rook and nothing can block the check, because the king's own pieces fill every square it could run to.",
    },
  },
  {
    id: "fastest-checkmate",
    title: "Fastest Checkmate",
    summary: "Two moves for Black, three for White, and both need a mistake.",
    steps: [
      {
        text: "Games can be long, but they can also end in two moves. None of these mates can be forced: they only happen if the losing side helps. White starts with f3, which already weakens the diagonal to the king.",
        fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        moves: ["f3"],
      },
      {
        text: "Black plays e5, opening the queen's path towards h4.",
        fen: "rnbqkbnr/pppppppp/8/8/8/5P2/PPPPP1PP/RNBQKBNR b KQkq - 0 1",
        moves: ["e5"],
      },
      {
        text: "White plays g4, which weakens the same diagonal again.",
        fen: "rnbqkbnr/pppp1ppp/8/4p3/8/5P2/PPPPP1PP/RNBQKBNR w KQkq - 0 1",
        moves: ["g4"],
      },
      {
        text: "Queen to h4 is checkmate: the king cannot move, nothing can block, and nothing can take the queen. Two moves, and the game is over.",
        fen: "rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq - 0 1",
        moves: ["Qh4#"],
      },
      {
        text: "The same idea works for White, and it takes one move longer. e4, and Black answers f6.",
        fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        moves: ["e4"],
      },
      {
        text: "f6 leaves the same diagonal open.",
        fen: "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1",
        moves: ["f6"],
      },
      {
        text: "d4, and Black plays g5, which is the mistake.",
        fen: "rnbqkbnr/ppppp1pp/5p2/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 1",
        moves: ["d4"],
      },
      {
        text: "g5 opens the diagonal for the white queen.",
        fen: "rnbqkbnr/ppppp1pp/5p2/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq - 0 1",
        moves: ["g5"],
      },
      {
        text: "Queen to h5, checkmate in three for White. The fastest mate for Black is two moves, for White three: hope you are never on the wrong side of it.",
        fen: "rnbqkbnr/ppppp2p/5p2/6p1/3PP3/8/PPP2PPP/RNBQKBNR w KQkq - 0 1",
        moves: ["Qh5#"],
      },
    ],
    question: {
      fen: "rnbqkbnr/ppppp2p/5p2/6p1/3PP3/8/PPP2PPP/RNBQKBNR w KQkq - 0 1",
      prompt: "This is the position the video ends on. Black has pushed the pawns in front of the king: play the move that mates at once.",
      answer: "Qh5#",
      hint: "The e-file is open and the queen has a diagonal that ends next to the black king.",
      explain: "Qh5 is mate. The queen covers every square around the king, and nothing Black owns can take her or block the diagonal.",
    },
  },
  {
    id: "stalemate",
    title: "Stalemate",
    summary: "No check and no legal move: a draw, even when you are winning.",
    steps: [
      {
        text: "Stalemate is the other way a king can be trapped. He is not in check, but he has no legal move and neither does anything else. That is a draw: nobody wins.",
        pieces: { g8: "K", f6: "q", h6: "k" },
        show: "g8",
        note: "White is not in check, and every square around his king is covered. Stalemate.",
      },
      {
        text: "It is easy to fall into when you are winning. Here White plays queen to c2, one square closer, and the black king has nothing left.",
        pieces: { c3: "K", d2: "Q", a1: "k" },
        show: "d2",
      },
      {
        text: "Qc2 and it is a draw. The queen on b2 would have been checkmate instead: a king can never be stalemated while he is in check.",
        pieces: { c3: "K", d2: "Q", a1: "k" },
        moves: ["Qc2"],
      },
      {
        text: "Here is the same idea as a rescue. Black is a queen down and about to be mated, but Black's queen can give a check that has to be taken.",
        pieces: { a8: "k", c7: "R", g7: "P", h7: "q", b6: "Q", f6: "P", f5: "N", g4: "B", g2: "P", h2: "P", h1: "K" },
        turn: "b",
        show: "h7",
      },
      {
        text: "Queen takes h2, check. White has to take the queen, and once she is gone Black has only the king, with no legal move and no check: stalemate. A great save.",
        pieces: { a8: "k", c7: "R", g7: "P", h7: "q", b6: "Q", f6: "P", f5: "N", g4: "B", g2: "P", h2: "P", h1: "K" },
        turn: "b",
        moves: ["Qxh2+"],
      },
      {
        text: "White recaptures, and the game is drawn.",
        pieces: { a8: "k", c7: "R", g7: "P", b6: "Q", f6: "P", f5: "N", g4: "B", g2: "P", h2: "q", h1: "K" },
        moves: ["Kxh2"],
      },
    ],
    question: {
      prompt: "What is stalemate?",
      options: ["No check, and the side to move has no legal move", "Check with no escape", "Both sides agree to stop"],
      answer_index: 0,
      explain: "No check and no legal move: a draw. Watch for it when you are winning.",
    },
  },
  {
    id: "other-draws",
    title: "Other Draws",
    summary: "Agreement, repetition, not enough pieces, and fifty moves.",
    steps: [
      {
        text: "Stalemate is only one of the ways a game can be drawn. This is the stalemate from before: White has no legal move and is not in check.",
        fen: "6K1/8/5q1k/8/8/8/8/8 b - - 0 1",
        note: "White is stuck: no legal move, and no check.",
      },
      {
        text: "The simplest draw is agreement: one player offers, and the other accepts or declines. It usually happens when neither side can see a way to win, as here, where the pawns are jammed against each other and both kings are stuck behind them.",
        fen: "8/8/5p2/k1p1pPp1/1pPpP1P1/1P1P4/K7/8 w - - 0 1",
      },
      {
        text: "The same position three times is also a draw. Either player can claim it on their turn, and online it is usually called automatically. Shuffling a queen and king back and forth is how it happens.",
        fen: "k7/2Q5/pp6/8/8/8/4rq2/7K w - - 0 1",
        moves: ["Qc8+", "Ka7", "Qc7+", "Ka8"],
        note: "Same position, third time: drawn.",
      },
      {
        text: "If neither side has enough material to mate, the game is drawn too. A lone king against a lone king cannot be won by anyone.",
        pieces: { h2: "K", e1: "k" },
      },
      {
        text: "And if fifty moves go by with no capture and no pawn move, either player can claim a draw. It stops a game going on forever, with rooks shuffling back and forth like this.",
        fen: "kr6/8/8/8/8/8/8/K2R4 w - - 0 1",
      },
    ],
    question: {
      prompt: "Which of these is NOT a way to draw?",
      options: ["Capturing the last enemy piece", "Threefold repetition", "The fifty-move rule"],
      answer_index: 0,
      explain: "Taking the last piece does not draw the game by itself; the other three are real draw rules.",
    },
  },
  {
    id: "castling",
    title: "Castling",
    summary: "King to safety, rook to the middle, one move.",
    steps: [
      {
        text: "Castling moves two pieces at once and still counts as one move: the king goes two squares towards a rook, and that rook jumps to the square on the other side of the king. It gets the king out of the middle and brings the rook into the game.",
        fen: "r3k2r/ppp2ppp/8/8/8/8/PPP2PPP/R3K2R w KQkq - 0 1",
        show: "e1",
      },
      {
        text: "Kingside, written 0-0: the king goes to g1 and the rook to f1.",
        fen: "r3k2r/ppp2ppp/8/8/8/8/PPP2PPP/R3K2R w KQkq - 0 1",
        moves: ["O-O"],
      },
      {
        text: "Queenside, written 0-0-0: the king goes to c1 and the rook to d1. Black can do the same on either side.",
        fen: "r3k2r/ppp2ppp/8/8/8/8/PPP2PPP/R3K2R b KQkq - 0 1",
        moves: ["O-O-O"],
      },
      {
        text: "There are conditions. You cannot castle out of check, through check, or into check, and nothing may stand between the king and the rook. Here the bishop on c4 covers f1, the square the king would cross, so kingside castling is not allowed; the bishop on f4 covers c1, where the king would land, so queenside is not allowed either.",
        fen: "4k3/8/8/8/2b2b2/8/PPP2PPP/R3K2R w KQ - 0 1",
        note: "f1 is covered, and so is c1: White cannot castle to either side.",
      },
      {
        text: "The king and the rook must both be on their original squares: once either has moved, that castling is gone for the rest of the game. Here both are untouched and the way is clear, so it is one move.",
        fen: "r3k3/ppp5/8/8/8/8/5PPP/4K2R w K - 0 1",
        moves: ["O-O"],
        note: "King on e1, rook on h1, nothing between them: 0-0.",
      },
    ],
    question: {
      fen: "r3k3/ppp5/8/8/8/8/5PPP/4K2R w K - 0 1",
      prompt: "This is the position the video ends on. Play the move that gets the king out of the centre.",
      answer: "O-O",
      hint: "The king and the rook have not moved, and the squares between them are empty.",
      explain: "O-O castles short: the king goes to g1 and the rook to f1 in one move. It is the only move where two pieces move at once.",
    },
  },
  {
    id: "en-passant",
    title: "En Passant",
    summary: "A pawn that runs past yours can still be taken, once.",
    steps: [
      {
        text: "En passant is the strangest rule in chess. It exists because pawns may move two squares on their first move: a pawn could slip past an enemy pawn without ever being able to be taken. So it can be taken in passing.",
        fen: "8/8/8/6k1/1p3p1p/1Pp1pP1P/2P1P1P1/5K2 w - - 0 1",
      },
      {
        text: "White pushes the pawn from g2 to g4, two squares, and it lands right beside the black pawn on h4.",
        fen: "8/8/8/6k1/1p3p1p/1Pp1pP1P/2P1P1P1/5K2 w - - 0 1",
        moves: ["g4"],
      },
      {
        text: "Black takes it as if it had only moved one square: the pawn captures onto g3, and the white pawn leaves the board from g4. This only works on the very next move.",
        fen: "8/8/8/6k1/1p3pPp/1Pp1pP1P/2P1P3/5K2 b - g3 0 1",
        moves: ["hxg3"],
      },
      {
        text: "It works for both colours. Here a black pawn runs from f7 to f5 beside the white pawn on g5.",
        fen: "k7/5p2/8/6P1/8/8/8/K7 b - - 0 1",
        moves: ["f5"],
      },
      {
        text: "And White takes it on f6, in passing.",
        fen: "k7/8/8/5pP1/8/8/8/K7 w - f6 0 1",
        moves: ["gxf6"],
      },
    ],
    question: {
      fen: "k7/8/8/5pP1/8/8/8/K7 w - f6 0 1",
      prompt: "This is the position the video ends on: the black pawn has just run from f7 to f5, past the white pawn. Take it.",
      answer: "gxf6",
      hint: "The pawn is not on f6. The capture happens in passing.",
      explain: "gxf6 takes the pawn as if it had only moved one square. The black pawn comes off the board from f5, and the white pawn lands on f6.",
    },
  },
  {
    id: "finding-the-right-move",
    title: "Finding the Right Move",
    summary: "Look at your checks, your captures, and what your opponent wants.",
    steps: [
      {
        text: "In a real game nobody tells you what to move. You look at the board, weigh your own ideas against your opponent's plans, and pick the move that improves your position most. Sometimes it jumps out at you: rook to h8 is checkmate.",
        fen: "2r1rk2/3R4/1p6/8/2P4R/7P/6PK/8 w - - 0 1",
        show: "h4",
      },
      {
        text: "Black is three pawns up and brings the queen to d4, forgetting what the eighth rank was doing. White has exactly one check, and it is mate.",
        fen: "6k1/1p3ppp/p7/2p5/1n1q4/4Q2P/5PP1/5BK1 w - - 0 1",
        show: "e3",
      },
      {
        text: "Queen to e8: the queen is on the eighth rank, the black king has no square, and nothing can take the queen or block the check. That is a back rank mate.",
        fen: "6k1/1p3ppp/p7/2p5/1n1q4/4Q2P/5PP1/5BK1 w - - 0 1",
        moves: ["Qe8#"],
      },
      {
        text: "Here it looks like Black is about to mate on the back rank. Blocking with the rook does not help, because the rook is simply taken. Look for another piece: the bishop all the way over on h8 can come to the rescue.",
        fen: "7B/1kp1np2/1p6/r7/1P2R3/8/5PPP/6K1 w - - 0 1",
        show: "h8",
      },
      {
        text: "Bishop takes a1: capturing the checking piece is often the best way out of check.",
        fen: "7B/1kp1np2/1p6/r7/1P2R3/8/5PPP/6K1 w - - 0 1",
        moves: ["Bxa1"],
      },
      {
        text: "And sometimes your best move is also your only move. White is in check here, so there is nothing to choose: the king steps aside.",
        fen: "6k1/5ppp/1q6/4P3/5P2/8/6PP/R4BK1 w - - 0 1",
        moves: ["Kh1"],
      },
      {
        text: "Before you settle on a move, look for a better one. Taking the pawn with the rook looks fine, but the pawn on a7 is one square from promoting.",
        fen: "6k1/P5pp/2n5/8/4p3/8/5PPP/4R1K1 w - - 0 1",
        show: "a7",
      },
      {
        text: "a8=Q: the new queen gives check and attacks the knight at the same time, and after the king moves, the queen takes the knight.",
        fen: "6k1/P5pp/2n5/8/4p3/8/5PPP/4R1K1 w - - 0 1",
        moves: ["a8=Q"],
      },
    ],
    question: {
      fen: "6k1/P5pp/2n5/8/4p3/8/5PPP/4R1K1 w - - 0 1",
      prompt: "This is the position the video ends on. Play the move that decides the game.",
      answer: "a8=Q",
      hint: "The pawn on a7 is one square from the last rank, and the black knight is too far away to stop it.",
      explain: "a8=Q: the pawn promotes, and the new queen is more than the knight and the pawns can deal with.",
    },
  },
  {
    id: "playing-a-game",
    title: "Playing a Game",
    summary: "A short game where two pieces finish the job together.",
    steps: [
      {
        text: "Time to see the ideas in a real game. Two pieces working together can be a force, and a king surrounded by his own army is not always safe.",
        fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
      },
      {
        text: "e4 takes the centre and opens lines for the queen and the light-squared bishop.",
        fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        moves: ["e4"],
      },
      {
        text: "Black plays c6, preparing d5 to hit the pawn on e4.",
        fen: "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1",
        moves: ["c6"],
      },
      {
        text: "d4 takes more space and opens the other bishop.",
        fen: "rnbqkbnr/pp1ppppp/2p5/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 1",
        moves: ["d4"],
      },
      {
        text: "Black strikes in the centre with d5, threatening to take on e4.",
        fen: "rnbqkbnr/pp1ppppp/2p5/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq - 0 1",
        moves: ["d5"],
      },
      {
        text: "Being attacked is no reason to panic: even trades are fine, giving pieces away is not. White could push e5, take on d5, or protect the pawn and develop at the same time.",
        fen: "rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq - 0 1",
        show: "e4",
      },
      {
        text: "Knight to c3 does both jobs.",
        fen: "rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq - 0 1",
        moves: ["Nc3"],
      },
      {
        text: "Black takes on e4 and the knight recaptures, landing in the middle of the board.",
        fen: "rnbqkbnr/pp2pppp/2p5/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq - 1 3",
        moves: ["dxe4"],
      },
      {
        text: "The knight takes back on e4.",
        fen: "rnbqkbnr/pp2pppp/2p5/8/3Pp3/2N5/PPP2PPP/R1BQKBNR w KQkq - 0 4",
        moves: ["Nxe4"],
      },
      {
        text: "Black develops the knight to d7, preparing to bring the other knight to f6 and keep a piece ready to recapture. The price is that the light-squared bishop is shut in.",
        fen: "rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq - 0 4",
        moves: ["Nd7"],
      },
      {
        text: "Bishop to c4 puts it on a strong diagonal, pointing at f7, the weakest point in Black's camp.",
        fen: "r1bqkbnr/pp1npppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq - 1 5",
        moves: ["Bc4"],
      },
      {
        text: "Black brings the other knight out to f6, hitting the knight on e4.",
        fen: "r1bqkbnr/pp1npppp/2p5/8/2BPN3/8/PPP2PPP/R1BQK1NR b KQkq - 2 5",
        moves: ["Ngf6"],
      },
      {
        text: "Knight to g5 sidesteps the attack and joins the bishop in hitting f7. Black should now play e6 to cover f7. Instead comes h6, attacking the knight and hoping it retreats.",
        fen: "r1bqkb1r/pp1npppp/2p2n2/8/2BPN3/8/PPP2PPP/R1BQK1NR w KQkq - 3 6",
        moves: ["Ng5"],
      },
      {
        text: "h6 walks into it. Can you see the move that wins at once?",
        fen: "r1bqkb1r/pp1npppp/2p2n2/6N1/2BP4/8/PPP2PPP/R1BQK1NR b KQkq - 4 6",
        moves: ["h6"],
      },
      {
        text: "Bishop takes f7, checkmate. The black king is smothered by his own pieces and cannot escape the attack.",
        fen: "r1bqkb1r/pp1nppp1/2p2n1p/6N1/2BP4/8/PPP2PPP/R1BQK1NR w KQkq - 0 7",
        moves: ["Bxf7#"],
      },
    ],
    question: {
      prompt: "What is the final move of the game?",
      options: ["Bishop takes f7, checkmate", "Knight takes f7, check", "Queen to h5, checkmate"],
      answer_index: 0,
      explain: "Bxf7#: the bishop and the knight both hit f7, and the king is trapped by his own pieces.",
    },
  },
];
