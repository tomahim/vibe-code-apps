import { START_FEN, pos } from "./helpers.js";

const level1 = {
  id: "level-1",
  kicker: "Level 1",
  title: "New to Chess",
  subtitle: "The pieces, the rules, and your first game",
  topics: [
    {
      id: "how-to-move",
      title: "How to Move the Pieces",
      subtitle: "One piece at a time, on an empty board",
      lessons: [
        {
          id: "king-and-the-goal",
          title: "The King and the Goal",
          summary: "The king moves one square in any direction. Lose him and the game is over.",
          steps: [
            {
              text: "The king is the whole game. He moves one square in any direction: straight or diagonal. Lose him and you lose, whatever else is on the board.",
              pieces: { e1: "K", e8: "k" },
              show: "e1",
            },
            {
              text: "In the middle of the board he has eight squares to choose from. He is slow, which is why you spend the opening keeping him safe rather than marching him out.",
              pieces: { d4: "K", h8: "k" },
              show: "d4",
            },
            {
              text: "On the edge he loses squares. A king in the corner has only three. That is the whole idea of checkmate: take away the squares, not just attack the king.",
              pieces: { a1: "K", h8: "k" },
              show: "a1",
            },
            {
              text: "Here the black king is attacked by the queen and every square around him is covered by the queen or the white king. He cannot move, block, or capture. That is checkmate.",
              pieces: { a8: "k", b7: "Q", c6: "K" },
              turn: "b",
              highlight: ["b7"],
              note: "The queen is protected by the king, so the black king cannot take her.",
            },
          ],
          question: {
            prompt: "A king in the corner of the board can move to how many squares?",
            options: ["Three", "Five", "Eight"],
            answer_index: 0,
            explain: "Three. The two edges of the board already take away five of the eight squares.",
          },
        },
        {
          id: "the-queen",
          title: "The Queen",
          summary: "The strongest piece: any distance, straight or diagonal.",
          steps: [
            {
              text: "The queen moves like a rook and a bishop together: any number of squares in a straight line or on a diagonal. Nothing in the middle of the board reaches further.",
              pieces: { d4: "Q", a1: "K", b8: "k" },
              show: "d4",
            },
            {
              text: "She stops at the edge and cannot jump. Put a piece in her path and the squares behind it are closed to her.",
              pieces: { d4: "Q", d6: "P", f4: "p", a1: "K", b8: "k" },
              show: "d4",
              note: "The white pawn on d6 blocks the file; the black pawn on f4 is a piece she can capture.",
            },
            {
              text: "Because she is worth so much, bring her out late. A queen that arrives before her army usually gets chased around by cheaper pieces.",
              fen: "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 1",
              moves: ["Qh5"],
              note: "The early queen sortie: one move, and Black can already develop with tempo by attacking her.",
            },
          ],
          question: {
            prompt: "Which squares can the queen on d4 reach in one move, on an empty board?",
            options: ["Only the diagonals", "Only the files and ranks", "Both, as far as the edge"],
            answer_index: 2,
            explain: "Both. She combines the rook and the bishop, which is why she is the strongest piece.",
          },
        },
        {
          id: "the-rook",
          title: "The Rook",
          summary: "Straight lines only, as far as the board allows.",
          steps: [
            {
              text: "The rook moves any number of squares along its file or its rank. It cannot move diagonally and it cannot jump.",
              pieces: { d4: "R", a1: "K", h8: "k" },
              show: "d4",
            },
            {
              text: "Fourteen squares from anywhere in the middle. On an empty board a rook is strongest when it has open lines, which is why rooks belong on open files.",
              pieces: { a1: "R", e4: "p", a6: "P", h8: "k", e1: "K" },
              show: "a1",
              note: "The rook on a1 can go up to a6, but the file is closed above the white pawn.",
            },
            {
              text: "Two rooks working on the same file are called doubled rooks. Together they can push a king back one rank at a time.",
              pieces: { a1: "R", a2: "R", h8: "k", e1: "K" },
              highlight: ["a1", "a2"],
            },
          ],
          question: {
            prompt: "How many squares does a rook on d4 control on an empty board?",
            options: ["Seven", "Fourteen", "Twenty-one"],
            answer_index: 1,
            explain: "Fourteen: seven along the file and seven along the rank.",
          },
        },
        {
          id: "the-bishop",
          title: "The Bishop",
          summary: "Diagonals only, and only on its own colour.",
          steps: [
            {
              text: "The bishop moves any number of squares on a diagonal. It never leaves the colour it starts on: one bishop lives on light squares, the other on dark ones.",
              pieces: { c1: "B", h8: "k", e1: "K" },
              show: "c1",
              note: "This bishop started on c1, a dark square, so every square it can ever reach is dark.",
            },
            {
              text: "From the centre a bishop sees thirteen squares; from a corner it sees only seven. Bishops like open positions and long diagonals.",
              pieces: { d4: "B", b8: "k", e1: "K" },
              show: "d4",
            },
            {
              text: "Two bishops together cover both colours and are a powerful pair in the middlegame and the endgame. A single bishop can never attack a square of the other colour.",
              pieces: { c1: "B", f1: "B", h8: "k", e1: "K" },
              highlight: ["c1", "f1"],
            },
          ],
          question: {
            prompt: "A bishop that starts on a light square can reach...",
            options: ["Only light squares", "Any square eventually", "Only the two long diagonals"],
            answer_index: 0,
            explain: "Only light squares. It never changes colour, which is why a bishop and a knight cover different ground.",
          },
        },
        {
          id: "the-knight",
          title: "The Knight",
          summary: "The only piece that jumps: two squares one way, one the other.",
          steps: [
            {
              text: "The knight moves in an L: two squares in one direction, then one square to the side. It is the only piece that jumps over anything in its way.",
              pieces: { d4: "N", h8: "k", e1: "K" },
              show: "d4",
            },
            {
              text: "From the middle it reaches eight squares. From the edge, far fewer. A knight on the rim is dim: keep it near the centre.",
              pieces: { a1: "N", h8: "k", e1: "K" },
              show: "a1",
            },
            {
              text: "The jump also means a knight can attack through a wall of pawns, which no other piece can do.",
              pieces: { d4: "N", d5: "P", d6: "P", e5: "P", c5: "P", h8: "k", e1: "K" },
              show: "d4",
              note: "Surrounded by pawns, the knight still reaches every square it normally could.",
            },
          ],
          question: {
            prompt: "What makes the knight different from every other piece?",
            options: ["It moves backwards", "It jumps over pieces", "It captures diagonally only"],
            answer_index: 1,
            explain: "It jumps. Nothing in the way stops it, which is why knights are so good in closed positions.",
          },
        },
        {
          id: "the-pawn",
          title: "The Pawn",
          summary: "Forward only, one square at a time, two on its first move.",
          steps: [
            {
              text: "Pawns move straight ahead one square. On their first move only, they may go two. They never move backwards.",
              pieces: { e2: "P", e1: "K", e8: "k" },
              show: "e2",
            },
            {
              text: "Pawns capture differently from how they move: one square diagonally forward. A pawn cannot capture what is straight in front of it.",
              pieces: { d4: "P", c5: "p", e5: "p", e1: "K", e8: "k" },
              show: "d4",
              note: "The pawn can take either black pawn but cannot move forward: both squares ahead are blocked.",
            },
            {
              text: "They are slow and they cannot go back, so every pawn move is a decision you cannot undo. Push them with a purpose.",
              fen: START_FEN,
              moves: ["e4"],
              note: "One pawn move in the centre opens the way for a bishop and the queen at once.",
            },
          ],
          question: {
            prompt: "How does a pawn capture?",
            options: ["Straight ahead", "One square diagonally forward", "Two squares forward"],
            answer_index: 1,
            explain: "One square diagonally forward. That is why pawns can never capture the piece directly in front of them.",
          },
        },
        {
          id: "pawn-promotion",
          title: "Pawn Promotion",
          summary: "Reach the last rank and your pawn becomes a queen.",
          steps: [
            {
              text: "A pawn that reaches the far end of the board must change into another piece: a queen, rook, bishop, or knight. Almost always it is a queen.",
              pieces: { e7: "P", e8: "k", a1: "K", h1: "k" },
              turn: "w",
              show: "e7",
              note: "The black king stands on e8, so this pawn cannot walk in. It needs the diagonal.",
            },
            {
              text: "Promotion is how a small pawn becomes a queen worth nine points, which is why the endgame is often about who promotes first.",
              pieces: { d7: "P", h8: "k", a1: "K" },
              show: "d7",
            },
            {
              text: "You can promote to any piece, and you can have more than one queen. Underpromotion to a knight is rare but it does happen, when a knight gives check and a queen would not.",
              pieces: { b7: "P", a8: "k", e1: "K" },
              moves: ["b8=N"],
              note: "Promoting to a knight here forks the king on a8 and the rook on h8 in one move.",
            },
          ],
          question: {
            prompt: "Your pawn reaches the eighth rank. What happens?",
            options: ["It stays a pawn", "It must become a queen, rook, bishop or knight", "It is removed from the board"],
            answer_index: 1,
            explain: "You choose queen, rook, bishop or knight. The pawn never stays a pawn.",
          },
        },
        {
          id: "setting-up-the-board",
          title: "Setting Up the Board",
          summary: "A light square on your right, queen on her own colour.",
          steps: [
            {
              text: "White sets up at the bottom, black at the top. The rule that gets everything else right: a light square in the right-hand corner. That is h1 for White.",
              fen: START_FEN,
              highlight: ["h1"],
            },
            {
              text: "Rooks in the corners, then knights, then bishops. The queen goes on her own colour, so the white queen starts on the light square d1 and the black queen on the dark square d8.",
              fen: START_FEN,
              highlight: ["d1", "d8"],
              note: "Queen on her own colour: white queen on a light square, black queen on a dark one.",
            },
            {
              text: "The king takes the remaining square next to the queen, and eight pawns stand in front of the pieces.",
              fen: START_FEN,
              highlight: ["e1", "e8", "a2", "b2", "c2", "d2", "e2", "f2", "g2", "h2"],
            },
          ],
          question: {
            prompt: "Where does the white queen start?",
            options: ["d1, a light square", "e1, next to the king", "c1, beside the bishop"],
            answer_index: 0,
            explain: "d1. The queen always starts on her own colour, and d1 is a light square.",
          },
        },
      ],
    },
    {
      id: "playing-the-game",
      title: "Playing the Game",
      subtitle: "Check, mate, draws, and the special moves",
      lessons: [
        {
          id: "language-of-chess",
          title: "The Language of Chess",
          summary: "Files, ranks, and how a move is written.",
          steps: [
            {
              text: "Every square has a name: a letter for the file, a number for the rank. Files run a to h from White's left, ranks run 1 to 8 from White's side.",
              fen: START_FEN,
              highlight: ["e4"],
              badges: { e4: "e4" },
            },
            {
              text: "Pieces have letters too: K king, Q queen, R rook, B bishop, N knight. Pawns have no letter, so e4 means a pawn moves to e4.",
              fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
              moves: ["Nf3"],
              note: "Nf3: the knight (N, because K is taken) goes to f3.",
            },
            {
              text: "An x means a capture, and the rest you can read as you go: Bxe5 is a bishop taking on e5, O-O is castling kingside.",
              fen: "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 1",
              moves: ["Bc4"],
            },
          ],
          question: {
            prompt: "What does Nf3 mean?",
            options: ["A pawn goes to f3", "The knight goes to f3", "The king goes to f3"],
            answer_index: 1,
            explain: "N is the knight. K is the king, so the knight takes the next available letter.",
          },
        },
        {
          id: "moving-and-capturing",
          title: "Moving and Capturing",
          summary: "You take a piece by landing on its square.",
          steps: [
            {
              text: "A move is only legal if your own piece is not already on the square. To capture, you move onto the square of an enemy piece and take it off the board.",
              pieces: { e4: "R", e7: "p", a1: "K", h8: "k" },
              show: "e4",
              note: "The rook can move up to e6 or capture the pawn on e7. It cannot land on e8 in one go.",
            },
            {
              text: "You may never capture your own pieces, and you may never leave your king in check. Those two rules decide most of what is legal.",
              fen: START_FEN,
              moves: ["e4", "d5", "exd5"],
              note: "exd5: the pawn takes on d5. From then on White has a pawn there instead of Black's.",
            },
            {
              text: "Captures are not compulsory. Sometimes the strongest move is to leave a piece alone and improve something else.",
              pieces: { d4: "Q", d5: "p", a1: "K", b8: "k" },
              highlight: ["d4", "d5"],
            },
          ],
          question: {
            prompt: "Can a piece capture one of its own pieces?",
            options: ["Yes, to open a line", "No, never", "Only the queen can"],
            answer_index: 1,
            explain: "Never. You can only capture enemy pieces, by landing on their square.",
          },
        },
        {
          id: "check",
          title: "Check",
          summary: "Attack the king and your opponent must answer at once.",
          steps: [
            {
              text: "When a piece attacks the enemy king, that is check. It is not checkmate yet: the opponent simply has to deal with it.",
              fen: "rnbqkbnr/ppp2ppp/8/3pp3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 1",
              moves: ["Bb5"],
              note: "Bb5+ checks the black king along the diagonal. Black must respond.",
            },
            {
              text: "You are never allowed to leave your own king in check, and you may not make a move that ignores a check against you.",
              pieces: { e1: "K", e8: "k", e5: "r" },
              turn: "w",
              highlight: ["e5"],
              note: "The rook checks along the e-file. White has to block, move, or capture it.",
            },
            {
              text: "Check is a tool, not a goal. A check that does not improve your position just pushes the enemy king where he wanted to go anyway.",
              pieces: { e1: "K", a8: "k", h5: "Q" },
              highlight: ["h5"],
            },
          ],
          question: {
            prompt: "Your opponent gives check. What are your options?",
            options: ["Move the king, block the check, or capture the checking piece", "Only move the king", "Ignore it if you can win material"],
            answer_index: 0,
            explain: "All three are legal answers to a check. Ignoring it is not.",
          },
        },
        {
          id: "getting-out-of-check",
          title: "Getting Out of Check",
          summary: "Three ways out: move, block, or take the attacker.",
          steps: [
            {
              text: "Move the king to a square that is not attacked. Here the rook checks on the e-file, so the king steps off it.",
              pieces: { e1: "K", e8: "k", e5: "r" },
              turn: "w",
              moves: ["Kd1"],
              highlight: ["e5"],
            },
            {
              text: "Block the line. If the check comes from a rook, bishop or queen, you can put a piece in the way.",
              pieces: { e1: "K", e8: "k", e5: "r", c1: "B" },
              turn: "w",
              moves: ["Be3"],
            },
            {
              text: "Capture the piece giving check, if something of yours can reach it. If the attacker is protected, capturing may still be wrong, so count first.",
              pieces: { e1: "K", e8: "k", e5: "r", a5: "R" },
              turn: "w",
              moves: ["Rxe5+"],
              note: "The rook on a5 takes the checker. If the checking piece is protected, count the trade before you do it.",
            },
          ],
          question: {
            prompt: "Which of these does not get you out of check?",
            options: ["Moving the king", "Blocking the line", "Castling out of check"],
            answer_index: 2,
            explain: "You cannot castle out of, through, or into check. The king may not pass through an attacked square.",
          },
        },
        {
          id: "checkmate",
          title: "Checkmate",
          summary: "Check plus no legal answer. The game ends there.",
          steps: [
            {
              text: "Checkmate is a check with no way out: the king cannot move, nothing can block, nothing can capture. The game is over immediately.",
              pieces: { h8: "k", g7: "Q", f6: "K" },
              turn: "b",
              highlight: ["g7"],
            },
            {
              text: "The most common mates come from a queen and king working together, or a rook cutting off a rank while the king takes the escape squares.",
              pieces: { a8: "k", h7: "R", f6: "K" },
              turn: "b",
              highlight: ["h7"],
              note: "The rook covers the seventh rank and the king covers the corner squares: back-rank mate.",
            },
            {
              text: "If the king is attacked but can escape, it is only check. Before you play a check, look at the squares you are giving away.",
              pieces: { g8: "k", h5: "Q", e1: "K" },
              turn: "b",
              highlight: ["h5"],
            },
          ],
          question: {
            prompt: "What is the difference between check and checkmate?",
            options: ["Nothing, they are the same", "Checkmate has no legal answer to the check", "Checkmate is check by the queen"],
            answer_index: 1,
            explain: "Checkmate is check with no escape. That is why it ends the game.",
          },
        },
        {
          id: "fastest-checkmate",
          title: "Fastest Checkmate",
          summary: "The two-move mate that punishes a careless f-pawn.",
          steps: [
            {
              text: "The fastest possible mate takes two moves and needs Black's help. After 1.e4 e5 2.Bc4, the bishop eyes f7, the weakest square in Black's camp.",
              fen: START_FEN,
              moves: ["e4", "e5", "Bc4"],
              arrows: [["c4", "f7"]],
              note: "f7 is defended only by the king, so a queen and bishop can often take it together.",
            },
            {
              text: "If Black plays 2...Nc6 and then something careless, 3.Qh5 threatens Qxf7 mate. The queen and bishop both hit f7.",
              fen: "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq - 2 3",
              moves: ["Qh5", "Nf6"],
              arrows: [["h5", "f7"], ["c4", "f7"]],
              note: "3...Nf6 looks natural and loses on the spot.",
            },
            {
              text: "4.Qxf7 is mate: the queen takes on f7 protected by the bishop, and the black king has nowhere to go.",
              fen: "r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4",
              moves: ["Qxf7#"],
            },
          ],
          question: {
            prompt: "Why is f7 the target in these early mates?",
            options: ["It is the only square the queen can reach", "Only the king defends it", "It is always a dark square"],
            answer_index: 1,
            explain: "Only the king defends f7 at the start, so two attackers are usually enough.",
          },
        },
        {
          id: "stalemate",
          title: "Stalemate",
          summary: "No legal move and no check: a draw, however far ahead you were.",
          steps: [
            {
              text: "Stalemate is when the side to move has no legal move and is not in check. The game is a draw, even if one side has a queen and the other a lone king.",
              pieces: { a8: "k", c7: "Q", b6: "K" },
              turn: "b",
              note: "Black is not in check, has no legal move, and the game is drawn. The queen on c7 took away the last squares.",
            },
            {
              text: "The danger appears when you are winning: every check looks good, and one careless move leaves the enemy king with nothing to do.",
              pieces: { h8: "k", g6: "Q", f7: "K" },
              turn: "b",
              note: "Q g7 would be stalemate here. Qh7 is mate instead.",
            },
            {
              text: "The fix is simple: when the enemy king is nearly cornered, leave him one square until your own king arrives.",
              pieces: { a8: "k", c6: "Q", b5: "K" },
              turn: "b",
              highlight: ["c6"],
            },
          ],
          question: {
            prompt: "You have a queen and king against a lone king. Your opponent has no legal move and is not in check. What is the result?",
            options: ["You win", "Draw by stalemate", "Your opponent must move anyway"],
            answer_index: 1,
            explain: "Stalemate is a draw. Watch the escape squares as the enemy king gets squeezed.",
          },
        },
        {
          id: "other-draws",
          title: "Other Draws",
          summary: "Fifty moves, threefold repetition, and not enough material.",
          steps: [
            {
              text: "Not every game ends in a win. A draw is a real result: half a point each.",
              pieces: { e1: "K", e8: "k" },
              highlight: ["e1", "e8"],
              note: "King against king is an automatic draw: nobody can make progress.",
            },
            {
              text: "Threefold repetition: the same position three times, with the same side to move, and either player may claim a draw. Fifty moves without a capture or a pawn move is also a draw.",
              pieces: { e1: "K", e8: "k", d1: "Q" },
              highlight: ["d1"],
            },
            {
              text: "Insufficient material: king and bishop against king, or king and knight against king, cannot mate. With a rook or a queen you can.",
              pieces: { e1: "K", c1: "B", e8: "k" },
              highlight: ["c1"],
              note: "A lone bishop can never mate a bare king, whatever the position.",
            },
          ],
          question: {
            prompt: "Which of these is an automatic draw?",
            options: ["King and rook against king", "King and bishop against king", "Queen against king"],
            answer_index: 1,
            explain: "King and bishop cannot force mate, so it is a draw by insufficient material.",
          },
        },
        {
          id: "castling",
          title: "Castling",
          summary: "King and rook in one move, if nobody is in the way.",
          steps: [
            {
              text: "Castling moves the king two squares toward a rook and puts the rook on the other side of him. It is the only move that moves two pieces at once.",
              pieces: { e1: "K", h1: "R", a1: "R", e8: "k" },
              castling: "KQ",
              moves: ["O-O"],
              note: "Kingside: the king goes to g1 and the rook jumps to f1.",
            },
            {
              text: "Queenside works the same way: the king goes to c1 and the rook to d1.",
              pieces: { e1: "K", a1: "R", h1: "R", e8: "k" },
              castling: "KQ",
              moves: ["O-O-O"],
            },
            {
              text: "Four conditions: king and rook have not moved, no pieces between them, the king is not in check, and the king does not pass through or land on an attacked square.",
              pieces: { e1: "K", h1: "R", f1: "B", g1: "N", e8: "k" },
              castling: "KQ",
              highlight: ["f1", "g1"],
              note: "Here castling is illegal: pieces stand between the king and the rook.",
            },
          ],
          question: {
            prompt: "Which of these stops you from castling kingside?",
            options: ["Your rook is attacked", "There is a bishop on f1", "Your opponent has castled"],
            answer_index: 1,
            explain: "A piece between the king and the rook blocks castling. Attacks on the rook do not matter.",
          },
        },
        {
          id: "en-passant",
          title: "En Passant",
          summary: "Take a pawn that has just run past you.",
          steps: [
            {
              text: "If an enemy pawn uses its two-square move to land beside your pawn, you may capture it as if it had moved only one square. This is en passant, and it is only available on the very next move.",
              pieces: { e5: "P", d7: "p", e1: "K", e8: "k" },
              turn: "b",
              moves: ["d5"],
              note: "Black's pawn jumps from d7 to d5, right past the white pawn on e5.",
            },
            {
              text: "The capture is played onto the empty square the pawn passed through, and the captured pawn comes off the board.",
              pieces: { e5: "P", d5: "p", e1: "K", e8: "k" },
              turn: "w",
              ep: "d6",
              moves: ["exd6"],
              note: "White plays exd6 and the black pawn on d5 is removed.",
            },
            {
              text: "Wait one move and the chance is gone. It is the one capture in chess that has an expiry date.",
              pieces: { e5: "P", d5: "p", e1: "K", e8: "k" },
              turn: "w",
              highlight: ["e5"],
              note: "If White plays something else first, en passant is no longer legal.",
            },
          ],
          question: {
            prompt: "How long do you have to play an en passant capture?",
            options: ["One move: the next move only", "Three moves", "As long as the pawn stays on that square"],
            answer_index: 0,
            explain: "Only on the move right after the double step. After that, the right is gone.",
          },
        },
        {
          id: "finding-the-right-move",
          title: "Finding the Right Move",
          summary: "A short checklist before every move.",
          steps: [
            {
              text: "Start with what changed. What did your opponent's last move attack, and what did it stop defending?",
              fen: "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
              arrows: [["f8", "c5"]],
            },
            {
              text: "Then look for checks, captures and threats, for both sides. Most blunders are a move that ignores one of the three.",
              pieces: { e1: "K", e8: "k", d4: "Q", d5: "p", a8: "r" },
              highlight: ["d4", "d5"],
              note: "Before moving the queen, ask what your opponent can do to her.",
            },
            {
              text: "Finally, ask what your worst-placed piece is doing, and improve it. A move that fixes your position is rarely a mistake.",
              fen: "rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
              moves: ["O-O"],
              note: "Castling does two jobs at once: the king is safer and the rook is closer to the centre.",
            },
          ],
          question: {
            prompt: "What should you check first, before every move?",
            options: ["Checks, captures and threats for both sides", "Which piece is prettiest", "Whether you can move the same piece twice"],
            answer_index: 0,
            explain: "Checks, captures and threats. They decide most tactics and prevent most blunders.",
          },
        },
        {
          id: "playing-a-game",
          title: "Playing a Game",
          summary: "Put it together: opening, middlegame, endgame.",
          steps: [
            {
              text: "The opening is about three things: control the centre, develop your pieces, and get the king safe. That is usually ten moves of work.",
              fen: START_FEN,
              moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5"],
              note: "Both sides have a pawn in the centre, a knight out, a bishop out, and castling available.",
            },
            {
              text: "The middlegame is where you look for targets: a weak pawn, an exposed king, a badly placed piece. Plan around the weakness, not around the pieces.",
              fen: "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 1",
              arrows: [["c4", "f7"]],
              note: "Both sides are developed. Now the question is which weakness to attack.",
            },
            {
              text: "The endgame is about the king and the pawns. The king becomes a fighting piece, and every pawn move counts because it cannot be undone.",
              pieces: { e1: "K", e4: "P", e8: "k", d5: "p" },
              highlight: ["e4", "d5"],
            },
          ],
          question: {
            prompt: "What are the three jobs of the opening?",
            options: ["Attack, defend, repeat", "Control the centre, develop, keep the king safe", "Trade everything, then promote"],
            answer_index: 1,
            explain: "Centre, development, king safety. Do those and the middlegame plays itself.",
          },
        },
      ],
    },
  ],
};

export default level1;
