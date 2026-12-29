import { START_FEN } from "./helpers.js";
import { openingPrinciples } from "./l2-opening.js";
import { winningTheGame } from "./l2-winning.js";
import { capturingPieces } from "./l2-capturing.js";

const level2 = {
  id: "level-2",
  kicker: "Level 2",
  title: "Beginner",
  subtitle: "Fundamentals: openings, mates, captures",
  topics: [
    {
      id: "opening-principles",
      title: "Opening Principles",
      subtitle: "What to do in the first ten moves",
      lessons: openingPrinciples,
    },
    {
      id: "winning-the-game",
      title: "Winning the Game",
      subtitle: "Checkmates you will actually use",
      lessons: winningTheGame,
    },
    {
      id: "capturing-pieces",
      title: "Capturing Pieces",
      subtitle: "Values, counting, and the basic tactics",
      lessons: capturingPieces,
    },
    {
      id: "finding-checkmate",
      title: "Finding Checkmate",
      subtitle: "Pawn races, back ranks and weak squares",
      lessons: [
        {
          id: "pawn-race",
          title: "Pawn Race",
          summary: "When both sides run for promotion, one tempo decides.",
          steps: [
            {
              text: "In a pawn race, count the moves each side needs to promote. The player who promotes first usually wins.",
              pieces: { a5: "P", h5: "p", e1: "K", e8: "k" },
              highlight: ["a5", "h5"],
              note: "Both pawns need four moves. White moves first, so White promotes first.",
            },
            {
              text: "A check or a capture can steal a tempo. Stopping to defend costs one move, and one move is the whole race.",
              pieces: { a6: "P", h4: "p", e1: "K", e8: "k" },
              highlight: ["a6", "h4"],
            },
            {
              text: "The king matters too: a king in front of its pawn helps it, and a king in front of the other one stops it.",
              pieces: { a4: "P", a8: "K", h4: "p", h8: "k" },
              highlight: ["a8", "h8"],
            },
          ],
          question: {
            prompt: "Two pawns race to promote from the same distance, and it is your move. Who wins?",
            options: ["You, by one tempo", "Your opponent", "Nobody, it is a draw"],
            answer_index: 0,
            explain: "One tempo is enough. Moving first in an equal race decides it.",
          },
        },
        {
          id: "back-rank-checkmates",
          title: "Back Rank Checkmates",
          summary: "A king behind its own pawns is a king in a cage.",
          steps: [
            {
              text: "A castled king with pawns in front of him can be mated along the back rank. The pawns he needs for shelter become the walls of his cell.",
              pieces: { g8: "k", f7: "p", g7: "p", h7: "p", a1: "K", e1: "R" },
              highlight: ["e8"],
              note: "The eighth rank is empty apart from the king: that is the weakness.",
            },
            {
              text: "A rook or queen arriving on the back rank mates, because the king cannot step forward and nothing can block in time.",
              pieces: { g8: "k", f7: "p", g7: "p", h7: "p", a1: "K", e8: "R" },
              turn: "b",
              note: "Mate. The rook covers f8 and h8 as well as the king's square.",
            },
            {
              text: "The cure is a quiet pawn move that gives the king a square: h3 or g3 in front of a castled king. Players call it making luft, German for air.",
              pieces: { g8: "k", f7: "p", g7: "p", h6: "p", a1: "K", e1: "R" },
              highlight: ["h7"],
              note: "With the h-pawn on h6 the king has h7, so Re8 is only a check.",
            },
          ],
          question: {
            prompt: "How do you stop a back-rank mate?",
            options: ["Trade your rook", "Give the king a square with a pawn move", "Put the king on the edge"],
            answer_index: 1,
            explain: "Make luft: one pawn move in front of the king removes the weakness for the rest of the game.",
          },
        },
        {
          id: "weak-targets-f2-and-f7",
          title: "Weak Targets: f2 and f7",
          summary: "The squares defended only by the king.",
          steps: [
            {
              text: "At the start, f2 and f7 are defended by the king alone. Two attackers on f7 is often enough to win a pawn or mate.",
              fen: "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
              arrows: [["c4", "f7"], ["f3", "e5"]],
              note: "The bishop on c4 already points at f7.",
            },
            {
              text: "The same weakness exists on f2 for Black's attacks. A queen and bishop aimed at f2 is the mirror image of the danger on f7.",
              fen: "rnbqkbnr/ppp2ppp/8/3pp3/2B1P3/8/PPPP1PPP/RNBQK1NR b KQkq - 0 1",
              arrows: [["c5", "f2"]],
            },
            {
              text: "The fix is to know the square: defend it, or accept that the first real attack will come there.",
              fen: START_FEN,
              moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Nf6"],
              highlight: ["f7"],
              note: "6...Nf6 does not defend f7. The bishop and queen can now take it.",
            },
          ],
          question: {
            prompt: "Why are f2 and f7 weak at the start of the game?",
            options: ["They are only defended by the king", "They are the furthest squares from the centre", "They are the only dark squares"],
            answer_index: 0,
            explain: "The king is their only defender at the start, so two attackers are usually enough.",
          },
        },
        {
          id: "king-safety",
          title: "King Safety",
          summary: "An exposed king loses games that were otherwise fine.",
          steps: [
            {
              text: "King safety is a budget you spend all game. Every pawn move near him and every trade of his defenders is a withdrawal.",
              fen: "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 1",
              highlight: ["e1", "e8"],
            },
            {
              text: "Castle before the position opens up. Once the centre is fluid, an uncastled king in the middle is a target, not a player.",
              fen: "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 1",
              moves: ["O-O"],
            },
            {
              text: "When the queens are off, safety matters less: the king becomes a piece again and belongs in the middle in the endgame.",
              pieces: { e1: "K", e4: "P", d5: "p", e8: "k", a8: "r", h1: "R" },
              highlight: ["e4"],
            },
          ],
          question: {
            prompt: "When does the king stop being a liability?",
            options: ["After castling", "When the queens come off and the board empties", "Never"],
            answer_index: 1,
            explain: "In the endgame the king is strong. Until then, he is the piece you protect.",
          },
        },
        {
          id: "dont-just-check",
          title: "Don't Just Check",
          summary: "A check that does not help is a free move for your opponent.",
          steps: [
            {
              text: "Every check looks tempting and most of them are wasted moves. If the enemy king simply steps to a better square, you have helped him.",
              pieces: { h8: "k", h5: "Q", e1: "K", d5: "p" },
              moves: ["Qe8+"],
              note: "Qe8+ drives the king to h7, where he is safer and still defended by his pawn.",
            },
            {
              text: "Before a check, ask what it wins. If the answer is nothing, look for a move that improves a piece instead.",
              pieces: { h8: "k", d1: "Q", e1: "K", d5: "p", a8: "r" },
              highlight: ["d5"],
              note: "Qxd5 wins a pawn and does not improve the black king at all.",
            },
            {
              text: "Save the checks for when the king has nowhere to go, or when the check wins material with a fork.",
              pieces: { g8: "k", f7: "p", g7: "p", h7: "p", e1: "Q", a1: "K" },
              moves: ["Qe6+"],
              note: "Here the check forces the king to the back rank, where the mate follows.",
            },
          ],
          question: {
            prompt: "When is a check a good move?",
            options: ["When it wins material or forces the king somewhere worse", "Whenever it is available", "When it comes from the queen"],
            answer_index: 0,
            explain: "Checks are tools. If it does not win something or trap the king, it usually wastes a move.",
          },
        },
        {
          id: "checkmate-in-two-moves",
          title: "Checkmate in 2 Moves",
          summary: "Take the escape squares first, then mate.",
          steps: [
            {
              text: "A mate in two usually starts with a quiet move that takes away the king's last square. The check comes second.",
              pieces: { h8: "k", g7: "p", h7: "p", d4: "Q", f6: "K" },
              note: "The queen on d4 can already give checks, but the king has g8. Take it away first.",
            },
            {
              text: "Qg7 would be mate if the king could not take her. So bring the king closer: Kf7 defends g7 and the mate is ready.",
              pieces: { h8: "k", g7: "p", h7: "p", d4: "Q", f6: "K" },
              moves: ["Kf7"],
              note: "Now the queen can land next to the king on g7, protected.",
            },
            {
              text: "The order is what matters: find the mating square, check that it is protected, then spend a move making it protected.",
              pieces: { h8: "k", f7: "K", g6: "Q", h7: "p" },
              moves: ["Qg7#"],
            },
          ],
          question: {
            prompt: "What usually comes first in a mate in two?",
            options: ["The check", "The move that takes away an escape square", "A trade"],
            answer_index: 1,
            explain: "Remove the escapes, then check. A check first often just pushes the king where he wanted to go.",
          },
        },
      ],
    },
    {
      id: "intro-book-openings",
      title: "Intro to Book Openings",
      subtitle: "The first moves people actually play",
      lessons: [
        {
          id: "e4-openings-white",
          title: "1.e4 Openings for Beginners (White)",
          summary: "King's pawn: open lines, fast development.",
          steps: [
            {
              text: "1.e4 is the most direct first move: it takes the centre, opens the bishop and the queen, and prepares to castle quickly.",
              fen: START_FEN,
              moves: ["e4", "e5", "Nf3", "Nc6", "Bc4"],
              note: "The Italian: both sides develop naturally and the bishops point at f7 and f2.",
            },
            {
              text: "The Scotch puts a pawn in the middle instead of a bishop on the wing: 3.d4 opens the centre immediately.",
              fen: START_FEN,
              moves: ["e4", "e5", "Nf3", "Nc6", "d4"],
              note: "3.d4 challenges e5 at once. Trades follow, and the position opens up.",
            },
            {
              text: "The Ruy Lopez puts the bishop on b5 to pressure the knight defending e5. It is the oldest opening still played at the top.",
              fen: START_FEN,
              moves: ["e4", "e5", "Nf3", "Nc6", "Bb5"],
              arrows: [["b5", "c6"]],
            },
          ],
          question: {
            prompt: "What does 1.e4 do for White?",
            options: ["Takes the centre and opens two pieces", "Attacks the black queen", "Prevents Black from castling"],
            answer_index: 0,
            explain: "It claims the centre and frees the bishop and queen. It is the most direct first move there is.",
          },
        },
        {
          id: "d4-openings-white",
          title: "1.d4 Openings for Beginners (White)",
          summary: "Queen's pawn: solid centre, slower game.",
          steps: [
            {
              text: "1.d4 takes the centre with a pawn defended by the queen. The game is usually slower and more strategic than 1.e4.",
              fen: START_FEN,
              moves: ["d4", "d5", "c4"],
              note: "The Queen's Gambit: c4 offers a pawn to pull Black's d5 pawn away from the centre.",
            },
            {
              text: "The London is the modern club player's favourite: d4, then Nf3, Bf4 and e3, building a solid wall before attacking.",
              fen: START_FEN,
              moves: ["d4", "d5", "Nf3", "Nf6", "Bf4"],
            },
            {
              text: "Both systems share the idea: hold the centre with pawns, develop behind them, then open the position when you are ready.",
              fen: "rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq - 2 4",
              highlight: ["d4", "e3"],
            },
          ],
          question: {
            prompt: "What is the idea behind 1.d4?",
            options: ["A solid centre held by pawns", "An immediate attack on the king", "Trading queens early"],
            answer_index: 0,
            explain: "1.d4 builds a defended centre and a slower, more strategic game than 1.e4.",
          },
        },
        {
          id: "e4-defences-e5-c5",
          title: "Intro to 1.e4 Defenses (1...e5 and 1...c5)",
          summary: "Meet the centre with the centre, or hit it from the side.",
          steps: [
            {
              text: "1...e5 is the classical answer: Black takes the centre too and the game becomes a fight for the middle squares.",
              fen: START_FEN,
              moves: ["e4", "e5", "Nf3", "Nc6"],
              highlight: ["e4", "e5"],
            },
            {
              text: "1...c5 is the Sicilian: Black gives up the centre for a while and attacks it from the side with a c-pawn, gaining space on the queenside.",
              fen: START_FEN,
              moves: ["e4", "c5", "Nf3", "d6", "d4", "cxd4"],
              arrows: [["c5", "d4"]],
            },
            {
              text: "Both are sound. 1...e5 gives a symmetric game; 1...c5 gives an unbalanced one where Black plays for a win with the queenside majority.",
              fen: "rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",
              highlight: ["c5", "d4"],
            },
          ],
          question: {
            prompt: "What is Black's idea in the Sicilian (1...c5)?",
            options: ["Trade queens early", "Attack the centre from the side", "Castle queenside immediately"],
            answer_index: 1,
            explain: "The c-pawn hits d4 from the side, giving Black a queenside majority and unbalanced play.",
          },
        },
        {
          id: "e4-defences-e6-c6-d5",
          title: "Intro to 1.e4 Defenses (1...e6, 1...c6, 1...d5)",
          summary: "Solid answers that build a pawn wall.",
          steps: [
            {
              text: "1...e6 is the French: a solid pawn chain, but the light-squared bishop is stuck behind the pawns for a while.",
              fen: START_FEN,
              moves: ["e4", "e6", "d4", "d5"],
              note: "Black challenges e4 at once and accepts a cramped but solid position.",
            },
            {
              text: "1...c6 is the Caro-Kann: the same idea with the bishop's freedom kept. Black plays d5 next without shutting the bishop in.",
              fen: START_FEN,
              moves: ["e4", "c6", "d4", "d5"],
            },
            {
              text: "1...d5 is the Scandinavian: Black trades a central pawn immediately and brings the queen out early, which costs time.",
              fen: START_FEN,
              moves: ["e4", "d5", "exd5", "Qxd5", "Nc3"],
              arrows: [["c3", "d5"]],
              note: "Nc3 develops and gains a tempo on the queen: exactly the problem with an early queen.",
            },
          ],
          question: {
            prompt: "What is the drawback of the Scandinavian (1...d5)?",
            options: ["The queen comes out early and loses time", "The king is exposed", "It gives up a rook"],
            answer_index: 0,
            explain: "Black recaptures with the queen, and White develops with tempo by attacking her.",
          },
        },
        {
          id: "d4-openings-black",
          title: "1.d4 Openings for Beginners (Black)",
          summary: "Block the centre, then hit it with pieces and pawns.",
          steps: [
            {
              text: "Against 1.d4, Black usually plays 1...d5: a mirror in the centre and a clear plan of developing the knight to f6.",
              fen: START_FEN,
              moves: ["d4", "d5", "c4", "e6"],
              note: "The Queen's Gambit Declined: Black holds the centre with e6 rather than giving up the d5 pawn.",
            },
            {
              text: "The King's Indian is the fighting choice: Black lets White build a big centre, then attacks it with pieces and a pawn storm.",
              fen: START_FEN,
              moves: ["d4", "Nf6", "c4", "g6", "Nc3", "Bg7"],
              note: "The bishop on g7 will press on d4 for the rest of the game.",
            },
            {
              text: "Either way the plan is the same: contest the centre, develop, and only then decide where the king goes.",
              fen: "rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 4",
              highlight: ["d4", "e5"],
            },
          ],
          question: {
            prompt: "What does Black aim for with 1...d5 against 1.d4?",
            options: ["An immediate attack on the white king", "A share of the centre and free development", "Trading all the pawns"],
            answer_index: 1,
            explain: "1...d5 contests the centre and lets Black develop naturally behind a solid pawn.",
          },
        },
      ],
    },
  ],
};

export default level2;

