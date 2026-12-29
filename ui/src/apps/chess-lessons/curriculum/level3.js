import { START_FEN } from "./helpers.js";
import { makeTheMostOfPieces } from "./l3-pieces.js";
import { understandingEndgames } from "./l3-endgames.js";
import { winningWithTactics } from "./l3-tactics.js";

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
      lessons: makeTheMostOfPieces,
    },
    {
      id: "understanding-endgames",
      title: "Understanding Endgames",
      subtitle: "Passed pawns, the square of the pawn, and escorting",
      lessons: understandingEndgames,
    },
    {
      id: "winning-with-tactics",
      title: "Winning with Tactics",
      subtitle: "Sacrifices, traps and the tactics that win material",
      lessons: winningWithTactics,
    },
    {
      id: "forcing-moves",
      title: "Forcing Moves",
      subtitle: "Checks, captures and threats",
      lessons: [
        {
          id: "powerful-moves",
          title: "Powerful Moves",
          summary: "The three forcing moves: check, capture, threat.",
          steps: [
            {
              text: "A check forces an answer. It is the most forcing move there is, because the opponent has no choice about replying.",
              pieces: { a1: "K", h8: "k", h1: "Q", h7: "p" },
              moves: ["Qxh7+"],
              note: "The queen takes the pawn and checks. Black must answer now.",
            },
            {
              text: "A capture forces less, but it still changes the material and demands attention.",
              pieces: { a1: "K", e8: "k", d1: "Q", d8: "q" },
              moves: ["Qxd8+"],
              note: "A capture that is also a check is the strongest of all.",
            },
            {
              text: "A threat is the weakest forcing move: it does something next move unless it is stopped. Still, a mate threat must be answered.",
              pieces: { a1: "K", g8: "k", f7: "p", g7: "p", h7: "p", e1: "R" },
              highlight: ["e8"],
              note: "The rook on e1 threatens Re8 mate: the black king cannot leave the back rank.",
            },
          ],
          question: {
            prompt: "Which is the most forcing move?",
            options: ["A check", "A threat", "A quiet developing move"],
            answer_index: 0,
            explain: "A check leaves no choice. That is why you calculate checks first.",
          },
        },
        {
          id: "combinations",
          title: "Combinations",
          summary: "A chain of forcing moves that ends in a win.",
          steps: [
            {
              text: "A combination is a short sequence where every move is forcing, so the opponent has no time to do anything else.",
              pieces: { a1: "K", e8: "k", c7: "r", e7: "r", c3: "N" },
              highlight: ["d5"],
              note: "The knight on c3 can jump to d5, where it attacks both rooks.",
            },
            {
              text: "The fork is the forcing move: whichever rook moves, the other is taken.",
              pieces: { a1: "K", e8: "k", c7: "r", e7: "r", c3: "N" },
              moves: ["Nd5"],
              highlight: ["c7", "e7"],
            },
            {
              text: "A combination does not have to be long. Three or four forcing moves is usually enough to win a piece or a pawn.",
              pieces: { a1: "K", e8: "k", e7: "r", d5: "N" },
              moves: ["Nxe7"],
            },
          ],
          question: {
            prompt: "What makes a combination work?",
            options: ["Every move is forcing", "It is long", "It uses the queen"],
            answer_index: 0,
            explain: "Forcing moves leave the opponent no time. That is what makes a combination a calculation rather than a hope.",
          },
        },
        {
          id: "checkmate-in-three",
          title: "Checkmate in 3 Moves",
          summary: "Sacrifice, forced recapture, mate.",
          steps: [
            {
              text: "A three-move mate usually starts with a sacrifice that forces the reply. Here the queen can go to g8, protected by the knight on h6.",
              pieces: { a1: "K", h8: "k", f8: "r", g7: "p", h7: "p", b3: "Q", h6: "N" },
              highlight: ["g8"],
              note: "The king cannot take the queen because the knight defends g8.",
            },
            {
              text: "The rook has to take, and it lands on the square where it blocks its own king.",
              pieces: { a1: "K", h8: "k", f8: "r", g7: "p", h7: "p", b3: "Q", h6: "N" },
              moves: ["Qg8+", "Rxg8"],
            },
            {
              text: "The knight mates the king that its own pieces have surrounded. Three moves, all forced.",
              pieces: { a1: "K", h8: "k", g8: "r", g7: "p", h7: "p", f7: "N" },
              turn: "b",
            },
          ],
          question: {
            prompt: "What does the first move of a forced mate usually do?",
            options: ["Forces the reply, often with a sacrifice", "Improves the worst piece", "Trades queens"],
            answer_index: 0,
            explain: "A forced mate starts with a move the opponent cannot refuse.",
          },
        },
        {
          id: "queen-sacrifices",
          title: "Queen Sacrifices",
          summary: "Give the strongest piece for a forced mate.",
          steps: [
            {
              text: "A queen sacrifice is the most dramatic move in chess, and it is only sound when the follow-up is forced.",
              pieces: { a1: "K", g8: "k", f7: "p", g7: "p", h7: "p", h5: "Q", e1: "R", b2: "B" },
              arrows: [["b2", "h8"], ["h5", "f7"]],
              note: "The bishop and queen both point at the black king's shelter.",
            },
            {
              text: "The queen goes to the square where she must be taken, and the piece behind her does the work.",
              pieces: { a1: "K", h8: "k", f8: "r", g7: "p", h7: "p", b3: "Q", h6: "N" },
              moves: ["Qg8+", "Rxg8"],
            },
            {
              text: "Then the knight mates. The queen bought exactly one move, and that was the whole point.",
              pieces: { a1: "K", h8: "k", g8: "r", g7: "p", h7: "p", f7: "N" },
              turn: "b",
            },
          ],
          question: {
            prompt: "When is a queen sacrifice sound?",
            options: ["When the follow-up is forced", "When you are losing anyway", "When the queen is attacked"],
            answer_index: 0,
            explain: "It is sound when the replies are forced and the line ends in mate or a bigger win.",
          },
        },
        {
          id: "saving-draws",
          title: "Saving Draws",
          summary: "When you are lost, look for a draw.",
          steps: [
            {
              text: "A lost position can often be saved by a perpetual check: check the king forever and the game is drawn by repetition.",
              pieces: { a1: "K", h8: "k", h5: "Q", g7: "p" },
              moves: ["Qe8+", "Kh7", "Qh5+"],
              note: "The queen keeps checking. If the king has no shelter, the checks never end.",
            },
            {
              text: "The other rescue is stalemate: if your only pieces are taken away and you have no legal move, the game is a draw.",
              pieces: { a1: "k", c2: "Q", b3: "K" },
              turn: "b",
              note: "Black is not in check and has no legal move: stalemate, a draw.",
            },
            {
              text: "Both ideas need the same habit: when you are losing, stop looking for a win and start looking for a rule that saves you.",
              pieces: { a1: "k", c2: "Q", b3: "K" },
              turn: "b",
              highlight: ["c2", "b3"],
            },
          ],
          question: {
            prompt: "What is a perpetual check?",
            options: ["Checking forever so the position repeats and the game is drawn", "A check that wins the queen", "Checking with two pieces at once"],
            answer_index: 0,
            explain: "If the checks cannot be escaped, the same position repeats three times and the game is drawn.",
          },
        },
      ],
    },
    {
      id: "reading-the-board",
      title: "Reading the Board",
      subtitle: "Structure, space and when to trade",
      lessons: [
        {
          id: "pawn-structures",
          title: "Pawn Structures",
          summary: "Doubled, isolated, backward, passed.",
          steps: [
            {
              text: "Doubled pawns cannot defend each other and block their own file. They are a weakness, though the open file can be compensation.",
              pieces: { c4: "P", c5: "P", d5: "p", a1: "K", e8: "k" },
              highlight: ["c4", "c5"],
            },
            {
              text: "An isolated pawn has no friendly pawn on the files beside it. It cannot be defended by a pawn, so pieces have to look after it.",
              pieces: { d4: "P", a1: "K", e8: "k", e5: "p", c5: "p" },
              highlight: ["d4"],
            },
            {
              text: "A backward pawn is behind its neighbours on a half-open file, and the square in front of it is a hole for enemy pieces.",
              pieces: { d3: "P", c4: "P", e4: "P", d5: "p", a1: "K", e8: "k" },
              highlight: ["d4"],
              note: "The d4 square is a hole: no pawn can ever defend it.",
            },
          ],
          question: {
            prompt: "What is an isolated pawn?",
            options: ["A pawn with no friendly pawns on the files beside it", "A pawn on the edge", "A pawn that cannot move"],
            answer_index: 0,
            explain: "It cannot be defended by a pawn, so it needs piece protection and often becomes a target.",
          },
        },
        {
          id: "pawn-chains",
          title: "Pawn Chains",
          summary: "Attack the base, not the head.",
          steps: [
            {
              text: "A pawn chain is a diagonal line of pawns defending each other. The pawn at the front is the head, the one at the back is the base.",
              pieces: { d4: "P", e5: "P", c3: "P", e6: "p", d5: "p", f7: "p", a1: "K", h8: "k" },
              highlight: ["c3", "d4", "e5"],
              note: "White's chain c3-d4-e5: the base is c3.",
            },
            {
              text: "The head is protected by everything behind it. The base is protected by nothing, so that is where you attack.",
              pieces: { c3: "P", d4: "P", e5: "P", b4: "p", a1: "K", h8: "k" },
              arrows: [["b4", "c3"]],
            },
            {
              text: "This is why the French and the King's Indian revolve around the base of a chain. Break the base and the whole line falls.",
              fen: "rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR w KQkq - 0 4",
              highlight: ["d4", "e5"],
            },
          ],
          question: {
            prompt: "Where do you attack a pawn chain?",
            options: ["At its base", "At its head", "In the middle"],
            answer_index: 0,
            explain: "The base is the only pawn in the chain that nothing defends.",
          },
        },
        {
          id: "space",
          title: "Space",
          summary: "More room means more squares for your pieces.",
          steps: [
            {
              text: "Space is how many squares your pawns and pieces control on the other side of the board. More space means your pieces move freely and theirs do not.",
              pieces: { d5: "P", e4: "P", c4: "P", a1: "K", e8: "k", d6: "p", e6: "p" },
              highlight: ["d5", "e4", "c4"],
            },
            {
              text: "With more space, avoid trades: every trade gives the cramped side relief. Play on the side where you have more room.",
              pieces: { d5: "P", e4: "P", c4: "P", a1: "K", e8: "k", d6: "p", e6: "p" },
              highlight: ["a2", "b2", "a3", "b3"],
            },
            {
              text: "With less space, trade pieces and find a break. A cramped position that never opens is a slow loss.",
              pieces: { d6: "p", e6: "p", a1: "K", e8: "k", d5: "P", e4: "P" },
              highlight: ["c7", "f7"],
            },
          ],
          question: {
            prompt: "You have more space. What should you avoid?",
            options: ["Trading pieces", "Advancing pawns", "Castling"],
            answer_index: 0,
            explain: "Trades relieve the cramped side. Keep the pieces on and squeeze.",
          },
        },
        {
          id: "open-closed-semi-open",
          title: "Open, Closed, Semi-open Games",
          summary: "What the pawn structure asks of your pieces.",
          steps: [
            {
              text: "An open game has few pawns in the centre and open lines. Bishops shine, and speed matters.",
              fen: "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 1",
              highlight: ["c4", "c5"],
            },
            {
              text: "A closed game has locked pawn chains. Knights are better than bishops, and play happens on the wings.",
              pieces: { d4: "P", e5: "P", d5: "p", e6: "p", a1: "K", h8: "k", c1: "B", f1: "B" },
              highlight: ["d4", "e5", "d5", "e6"],
            },
            {
              text: "Semi-open means one side has no pawn in the centre. The side with the pawn gets space; the other gets open lines for the rooks.",
              fen: "rnbqkb1r/pp2pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq - 0 4",
              highlight: ["d4"],
            },
          ],
          question: {
            prompt: "In a closed position, which piece is usually better?",
            options: ["A knight", "A bishop", "A rook"],
            answer_index: 0,
            explain: "Bishops need open diagonals. When pawns lock the centre, knights find squares bishops cannot.",
          },
        },
        {
          id: "push-capture-or-ignore",
          title: "Push, Capture, or Ignore",
          summary: "Deciding what to do with a pawn tension.",
          steps: [
            {
              text: "When two pawns face each other, you have three choices: push past, capture, or leave the tension and play elsewhere.",
              pieces: { e4: "P", d5: "p", a1: "K", e8: "k" },
              highlight: ["e4", "d5"],
            },
            {
              text: "Push when it gains space or opens a line for a piece. Capture when it improves your structure or wins material.",
              pieces: { e4: "P", d5: "p", a1: "K", e8: "k" },
              moves: ["exd5"],
              note: "Taking here leaves White with a pawn on d5 and a half-open e-file.",
            },
            {
              text: "Ignoring the tension keeps your options open. The pawns stay fixed, and both sides wait for a better moment.",
              pieces: { e4: "P", d5: "p", a1: "K", e8: "k" },
              note: "Nothing has to be decided yet. That is often the strongest choice.",
            },
          ],
          question: {
            prompt: "When is leaving a pawn tension alone the best move?",
            options: ["When you have no better reason to commit", "Never, always capture", "When you are losing"],
            answer_index: 0,
            explain: "Keeping the tension keeps your options. Commit only when the push or the capture gains something concrete.",
          },
        },
        {
          id: "when-to-trade-pieces",
          title: "When to Trade Pieces",
          summary: "Trade when it helps your position, not to be safe.",
          steps: [
            {
              text: "Trade when you are ahead in material: fewer pieces means your extra material decides the game.",
              pieces: { a1: "K", e7: "k", d4: "P", a8: "R", h8: "r", h1: "R" },
              highlight: ["a8", "h8"],
            },
            {
              text: "Trade when your opponent's piece is better than yours. Taking the strong bishop for your passive knight is a win even at equal value.",
              pieces: { c4: "B", f6: "n", a1: "K", e8: "k" },
              highlight: ["c4", "f6"],
            },
            {
              text: "Do not trade when you are attacking. Every attacker you trade is one fewer piece around the enemy king.",
              pieces: { h5: "Q", g5: "B", f3: "N", h8: "k", g7: "p", h7: "p", a1: "K" },
              highlight: ["h5", "g5", "f3"],
            },
          ],
          question: {
            prompt: "You are attacking the king. Should you trade pieces?",
            options: ["No, keep the attackers", "Yes, to simplify", "Only trade pawns"],
            answer_index: 0,
            explain: "Attacks need pieces. Trading them helps the defender, not you.",
          },
        },
        {
          id: "advanced-notation",
          title: "Advanced Chess Notation",
          summary: "Reading a score with all its symbols.",
          steps: [
            {
              text: "A move is the piece letter plus the square: Nf3. A capture adds x: Nxf3. A check adds +, mate adds #.",
              fen: "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
              moves: ["Bc4"],
              note: "Bc4: bishop to c4. If it captured something, it would be Bxc4.",
            },
            {
              text: "When two identical pieces can reach the same square, the file or rank is added: Nbd2 means the knight from the b-file, R1e2 the rook from the first rank.",
              pieces: { b1: "N", f1: "N", d2: "P", a1: "K", e8: "k" },
              note: "Both knights could reach d2 if it were empty, so Nbd2 or Nfd2 names which one.",
            },
            {
              text: "The rest of the shorthand: O-O is castling kingside, O-O-O queenside, e8=Q is a promotion, and e.p. means en passant.",
              fen: "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
              moves: ["O-O"],
              note: "In a score, the result at the end is 1-0 for White, 0-1 for Black, 1/2-1/2 for a draw.",
            },
          ],
          question: {
            prompt: "What does Nbd2 mean?",
            options: ["The knight from the b-file goes to d2", "A knight captures on d2", "Two knights go to d2"],
            answer_index: 0,
            explain: "When two knights could reach d2, the file of the moving one is added to say which.",
          },
        },
      ],
    },
  ],
};

export default level3;
