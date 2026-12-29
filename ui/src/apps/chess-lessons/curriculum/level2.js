import { START_FEN } from "./helpers.js";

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
      lessons: [
        {
          id: "control-the-center",
          title: "Control the Center",
          summary: "The four central squares are the best real estate on the board.",
          steps: [
            {
              text: "The centre is d4, e4, d5 and e5. A piece in the centre reaches more squares, and a pawn there takes space from your opponent.",
              fen: START_FEN,
              highlight: ["d4", "e4", "d5", "e5"],
            },
            {
              text: "A pawn on e4 already controls d5 and f5, two central squares, and opens lines for the bishop and the queen.",
              fen: START_FEN,
              moves: ["e4"],
              arrows: [["e2", "e4"]],
              note: "One move, and three pieces have more room.",
            },
            {
              text: "A knight on the rim covers two squares in the centre; a knight on f3 covers four. Same piece, twice the reach.",
              pieces: { f3: "N", a3: "N", e1: "K", e8: "k" },
              highlight: ["d4", "e5", "d2", "e1", "g1", "h2", "h4", "g5"],
              note: "The knight on a3 has four squares; the one on f3 has eight, four of them central.",
            },
          ],
          question: {
            prompt: "Why fight for the centre first?",
            options: ["Because pieces there reach more squares", "Because the king starts there", "Because pawns cannot move otherwise"],
            answer_index: 0,
            explain: "Central pieces cover more of the board, and central pawns take space from your opponent.",
          },
        },
        {
          id: "develop-your-pieces",
          title: "Develop Your Pieces",
          summary: "Knights and bishops out, one move each, before anything fancy.",
          steps: [
            {
              text: "Developing means moving a piece from its starting square to somewhere it does something. Knights first, because they are slow to get into the game.",
              fen: START_FEN,
              moves: ["e4", "e5", "Nf3"],
              arrows: [["g1", "f3"]],
            },
            {
              text: "One move per piece. Moving the same knight three times in the opening leaves the rest of your army at home, and the clock does not stop.",
              fen: "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2",
              moves: ["Nc6", "Bc4"],
              note: "Two moves, two pieces developed, and the bishop already eyes f7.",
            },
            {
              text: "Bishops next, then castle, then connect the rooks. The queen can wait: she has nowhere urgent to be and gets chased.",
              fen: "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
              moves: ["O-O"],
            },
          ],
          question: {
            prompt: "Which pieces should usually come out first in the opening?",
            options: ["The queen and rooks", "Knights and bishops", "The king"],
            answer_index: 1,
            explain: "Knights and bishops. They are the pieces that need help getting into the game, and they do not get chased.",
          },
        },
        {
          id: "protect-your-king",
          title: "Protect Your King",
          summary: "Castle early, and do not open the pawns in front of him.",
          steps: [
            {
              text: "The king starts in the middle, where the game will be fought. Castling puts him behind a wall of pawns and brings a rook toward the centre.",
              fen: "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 1",
              moves: ["O-O"],
              arrows: [["e1", "g1"]],
            },
            {
              text: "Do not push the pawns in front of your castled king without a reason. Every pawn move there creates a square an enemy piece can use.",
              pieces: { g8: "k", f7: "p", g7: "p", h7: "p", e1: "K", a1: "R" },
              highlight: ["g6", "h6", "f6"],
              note: "After g5 and h5, the squares in front of the king are weak forever: pawns cannot go back.",
            },
            {
              text: "Castling is also a developing move: it brings the rook closer to the middle and takes the king out of the line of fire in one go.",
              fen: "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq - 0 1",
              moves: ["O-O"],
            },
          ],
          question: {
            prompt: "What does castling do for your king?",
            options: ["Puts him behind pawns and activates a rook", "Makes him immune to check", "Lets him attack the enemy king"],
            answer_index: 0,
            explain: "It tucks the king away and brings the rook into the game. It does not make him immune to anything.",
          },
        },
        {
          id: "active-pieces",
          title: "Active Pieces",
          summary: "A piece with squares is worth more than the same piece with none.",
          steps: [
            {
              text: "Activity is how many squares a piece controls and how useful they are. A rook on an open file is a different piece from a rook behind its own pawns.",
              pieces: { a1: "R", a2: "P", b2: "P", e1: "K", e8: "k" },
              highlight: ["a1"],
              note: "This rook has one square: b1. Its own pawns take away the rest.",
            },
            {
              text: "Give it an open file and it sees the whole board. Opening a file usually means trading the pawns on it.",
              pieces: { a1: "R", e1: "K", e8: "k", h8: "r" },
              highlight: ["a2", "a3", "a4", "a5", "a6", "a7", "a8", "b1", "c1", "d1"],
              note: "The same rook, seven squares up the file and half the first rank.",
            },
            {
              text: "Ask of every piece: where would it rather be? A bishop stuck behind pawns is a problem you can usually fix with one pawn move.",
              fen: "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 1",
              highlight: ["c4", "c5"],
            },
          ],
          question: {
            prompt: "What makes a piece active?",
            options: ["Its value in points", "How many useful squares it controls", "How close it is to your king"],
            answer_index: 1,
            explain: "Activity is reach and usefulness, not value. A well-placed knight beats a badly placed rook.",
          },
        },
        {
          id: "your-opponents-move",
          title: "Your Opponent's Move",
          summary: "Every move is a threat or an invitation. Find out which.",
          steps: [
            {
              text: "Before you move, ask what your opponent's last move changed: what does it attack, what does it defend, and what does it leave behind?",
              fen: "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",
              arrows: [["f8", "c5"]],
              note: "Bc5 attacks nothing yet, but it points at f2 and prepares to castle.",
            },
            {
              text: "A move that only makes your own plan can walk into a one-move tactic. Check the opponent's threats first, then play yours.",
              fen: "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 1",
              moves: ["Nxe5"],
              note: "Nxe5 wins a pawn only if the knight on c6 cannot recapture. It can, so the move just loses a knight.",
            },
            {
              text: "The habit is simple: their threat, then your plan. Ten seconds of that saves most lost games.",
              fen: START_FEN,
              highlight: ["e4", "e5"],
            },
          ],
          question: {
            prompt: "What should you look at first on your turn?",
            options: ["Your opponent's last move and its threats", "Your own favourite piece", "The clock"],
            answer_index: 0,
            explain: "Their move first. It tells you what changed, and most blunders come from ignoring it.",
          },
        },
        {
          id: "phases-of-the-game",
          title: "Phases of the Game",
          summary: "Opening, middlegame, endgame: each asks a different question.",
          steps: [
            {
              text: "The opening is the first ten moves or so: develop, control the centre, castle. You are building an army, not attacking yet.",
              fen: "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 1",
              note: "Both sides developed and castled. The opening is over.",
            },
            {
              text: "The middlegame is where pieces meet. You look for a weakness and attack it, usually the king or a pawn that cannot be defended.",
              fen: "r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 0 1",
              arrows: [["c4", "f7"]],
            },
            {
              text: "The endgame starts when the queens come off or the board empties. Now the king is a strong piece and pawns decide the result.",
              pieces: { e1: "K", e4: "P", f2: "P", e8: "k", d5: "p" },
              highlight: ["e4", "d5"],
            },
          ],
          question: {
            prompt: "When does the endgame begin?",
            options: ["After move 40", "When few pieces are left and the king can come out", "When someone castles"],
            answer_index: 1,
            explain: "It is about material, not move numbers. Once the heavy pieces are gone, the king becomes a fighter.",
          },
        },
      ],
    },
    {
      id: "winning-the-game",
      title: "Winning the Game",
      subtitle: "Turning a good position into mate",
      lessons: [
        {
          id: "the-four-move-checkmate",
          title: "The 4-Move Checkmate",
          summary: "The mate every beginner meets once, and never again.",
          steps: [
            {
              text: "Two pieces can mate f7 before Black develops: the bishop on c4 and the queen on h5 both aim at it.",
              fen: START_FEN,
              moves: ["e4", "e5", "Bc4", "Nc6", "Qh5"],
              arrows: [["c4", "f7"], ["h5", "f7"]],
              note: "Two attackers, one defender: the king.",
            },
            {
              text: "Black's natural 3...Nf6 attacks the queen but does not defend f7. The mate is one move away.",
              fen: "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3",
              moves: ["Nf6"],
            },
            {
              text: "Qxf7 is mate: the queen is protected by the bishop, and the black king has no square to run to.",
              fen: "r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4",
              moves: ["Qxf7#"],
            },
          ],
          question: {
            prompt: "How do you stop the four-move mate?",
            options: ["Defend f7 or block the queen's diagonal", "Attack the queen with your king", "Castle immediately"],
            answer_index: 0,
            explain: "Defend f7 (for example with Qe7 or g6) or meet Qh5 with a move that covers the diagonal.",
          },
        },
        {
          id: "assisted-checkmates",
          title: "Assisted Checkmates",
          summary: "A queen or rook cannot mate alone: it needs the king's help.",
          steps: [
            {
              text: "A lone queen can check a bare king forever without mating him. She needs the king to take squares away.",
              pieces: { h8: "k", e1: "K", d5: "Q" },
              note: "The queen alone cannot make progress: every check sends the king to a square she already controls.",
            },
            {
              text: "Bring the king up. Once he controls the escape squares, the queen delivers mate.",
              pieces: { h8: "k", f7: "K", g6: "Q" },
              highlight: ["g8", "h7"],
              note: "White plays Qg7 mate: the queen is protected by the king on f7.",
            },
            {
              text: "The method is always the same: use the queen to cut the king off, walk your own king up, then mate.",
              pieces: { h8: "k", f7: "K", g7: "Q" },
              turn: "b",
              note: "Mate. The black king has no square and cannot take a protected queen.",
            },
          ],
          question: {
            prompt: "Why can a queen alone not mate a bare king?",
            options: ["She is not strong enough", "She needs the king to cover escape squares", "She can only mate in the corner"],
            answer_index: 1,
            explain: "The king has to take squares away. The queen checks, the king covers.",
          },
        },
        {
          id: "checkmate-with-the-queen",
          title: "Checkmate with the Queen",
          summary: "The queen cuts the king off, the king walks up, mate.",
          steps: [
            {
              text: "First job: shrink the box. A queen on d5 cuts the black king on h8 into a corner without giving check.",
              pieces: { h8: "k", d5: "Q", e1: "K" },
              highlight: ["h5", "d8"],
              note: "No check: just a smaller box. The black king cannot cross the fifth rank or the d-file.",
            },
            {
              text: "Then bring your king, square by square, until he defends the mate.",
              pieces: { h8: "k", d5: "Q", e5: "K" },
              note: "The white king is walking up the board while the queen keeps the box shut.",
            },
            {
              text: "Finally, mate on the edge. Here the queen on g7 is protected by the king on f7 and covers every escape.",
              pieces: { h8: "k", f7: "K", g7: "Q" },
              turn: "b",
            },
          ],
          question: {
            prompt: "What is the first step with king and queen against a bare king?",
            options: ["Give check immediately", "Cut the king off and make the box smaller", "Push him to the middle"],
            answer_index: 1,
            explain: "No checks yet. Use the queen to cut the king off, then bring your own king up.",
          },
        },
        {
          id: "checkmate-with-two-rooks",
          title: "Checkmate with Two Rooks",
          summary: "The ladder: one rook cuts, the other checks.",
          steps: [
            {
              text: "One rook takes away a rank; the other checks along the next rank. The king is pushed back one line at a time.",
              pieces: { h8: "k", g7: "R", a6: "R", e1: "K" },
              highlight: ["g8", "h7"],
              note: "The rook on g7 cuts the seventh rank. The rook on a6 will check along the sixth.",
            },
            {
              text: "When the king reaches the edge, the second rook delivers mate on the last rank.",
              pieces: { h8: "k", g7: "R", a8: "R", e1: "K" },
              turn: "b",
              note: "Mate: the rook on a8 covers the eighth rank, the rook on g7 covers g8 and h7.",
            },
            {
              text: "The ladder works against any king, and it does not need your own king at all. That is why two rooks are worth more than a queen in many endgames.",
              pieces: { a1: "k", b7: "R", c6: "R", h1: "K" },
              highlight: ["b8", "a8"],
            },
          ],
          question: {
            prompt: "How do two rooks mate a lone king?",
            options: ["Both rooks check at once", "One rook cuts a rank, the other checks", "The rooks take turns checking from the same square"],
            answer_index: 1,
            explain: "The ladder: one rook takes a rank away, the other checks along the next one.",
          },
        },
        {
          id: "checkmate-with-the-rook",
          title: "Checkmate with the Rook",
          summary: "King and rook: the king leads, the rook cuts.",
          steps: [
            {
              text: "The rook cannot mate alone either. First use it to cut the king off near the edge.",
              pieces: { h8: "k", a4: "R", e1: "K" },
              highlight: ["h4", "a8"],
              note: "The rook on a4 holds the fourth rank, so the black king cannot come down.",
            },
            {
              text: "Walk the king up until the two kings face each other with one square between them. That is where the rook does the work.",
              pieces: { h8: "k", a4: "R", f6: "K" },
            },
            {
              text: "Mate comes on the edge, with the rook checking along the rank the king cannot leave.",
              pieces: { h8: "k", a8: "R", g6: "K" },
              turn: "b",
              note: "Mate: the rook covers the eighth rank, the white king covers g7 and h7.",
            },
          ],
          question: {
            prompt: "Which piece must lead in a king and rook endgame?",
            options: ["The rook", "The king", "Neither, the rook mates alone"],
            answer_index: 1,
            explain: "The king leads and the rook follows: he takes squares away, the rook delivers the mate.",
          },
        },
      ],
    },
    {
      id: "capturing-pieces",
      title: "Capturing Pieces",
      subtitle: "What things are worth, and when to take",
      lessons: [
        {
          id: "value-of-the-pieces",
          title: "Value of the Pieces",
          summary: "Pawn 1, knight 3, bishop 3, rook 5, queen 9.",
          steps: [
            {
              text: "The usual numbers: pawn 1, knight 3, bishop 3, rook 5, queen 9. The king is priceless, because losing him ends the game.",
              fen: START_FEN,
              note: "These numbers are a guide for trades, not a law of chess.",
            },
            {
              text: "The numbers answer one question: is this trade good? Trading a knight for a rook wins two points; trading a rook for a bishop loses two.",
              pieces: { d4: "N", e5: "r", e1: "K", e8: "k" },
              highlight: ["d4", "e5"],
              note: "Nxe5 would win a rook for a knight: three for five.",
            },
            {
              text: "Two minor pieces are usually stronger than a rook, and a rook and two pawns roughly equal a bishop and a knight. Use the numbers, then look at the position.",
              pieces: { a1: "R", c1: "B", f1: "N", e1: "K", e8: "k" },
              highlight: ["a1", "c1", "f1"],
            },
          ],
          question: {
            prompt: "What is a rook worth compared with a bishop?",
            options: ["The same", "About two points more", "About two points less"],
            answer_index: 1,
            explain: "Five against three. That is why winning a rook for a bishop is worth doing.",
          },
        },
        {
          id: "tactics-and-hanging-pieces",
          title: "Tactics and Hanging Pieces",
          summary: "A piece that is attacked and not defended is free.",
          steps: [
            {
              text: "A hanging piece is attacked and undefended. Before every move, look for one: yours or theirs.",
              pieces: { d4: "Q", d6: "r", e1: "K", e8: "k" },
              highlight: ["d4", "d6"],
              note: "The rook on d6 is attacked by the queen and defended by nothing: Qxd6 wins it.",
            },
            {
              text: "Look along your diagonals, files and ranks for a piece standing on its own. It does not have to be a big piece.",
              pieces: { g2: "B", a8: "n", e1: "K", e8: "k" },
              highlight: ["a8"],
              note: "The knight on a8 is attacked by the bishop and defended by nothing: Bxa8 wins it.",
            },
            {
              text: "The habit: after every move, ask what is now undefended on both sides. Most beginner games are decided by this one question.",
              fen: "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 3 3",
              arrows: [["c4", "f7"]],
            },
          ],
          question: {
            prompt: "What is a hanging piece?",
            options: ["A piece that is attacked and undefended", "A piece on the edge of the board", "A piece that has not moved"],
            answer_index: 0,
            explain: "Attacked with no defender. It is usually free, if you can reach it safely.",
          },
        },
        {
          id: "counting-captures",
          title: "Counting Captures",
          summary: "Count attackers and defenders before you take.",
          steps: [
            {
              text: "Count how many of your pieces attack a square and how many of theirs defend it. More attackers than defenders usually means a winning capture.",
              pieces: { d4: "P", c3: "N", e3: "B", d5: "p", c6: "n", e1: "K", e8: "k" },
              highlight: ["d5"],
              note: "Two attackers (knight, bishop) against one defender (knight): the capture works.",
            },
            {
              text: "Order matters. Take with the cheapest piece first, so you lose less if the trade continues.",
              pieces: { d4: "P", d5: "p", c3: "N", e1: "K", e8: "k" },
              moves: ["Nxd5"],
              note: "The knight takes: if Black recaptures with the pawn, we have traded a knight for a pawn, which is bad. Count first.",
            },
            {
              text: "Count the whole sequence, not just the first move. A capture that looks free often ends with you losing a piece two moves later.",
              fen: "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 1",
              highlight: ["e5"],
            },
          ],
          question: {
            prompt: "Two of your pieces attack a square and one enemy piece defends it. What does that usually mean?",
            options: ["The capture wins material", "You should not capture", "The capture is illegal"],
            answer_index: 0,
            explain: "More attackers than defenders means you come out ahead, as long as the values work out.",
          },
        },
        {
          id: "forks",
          title: "Forks",
          summary: "One move, two targets: the knight's specialty.",
          steps: [
            {
              text: "A fork attacks two pieces at once. The knight is the best forker, because nothing it attacks can be defended by moving one piece.",
              pieces: { e1: "K", e8: "k", c3: "N", a4: "r", e4: "r" },
              highlight: ["a4", "e4"],
              note: "Nd5 attacks both rooks at once. Only one can move.",
            },
            {
              text: "Queens fork too, and so do pawns: a pawn push that attacks two pieces is a fork as well.",
              pieces: { a1: "K", e8: "k", d4: "P", c5: "r", e5: "r" },
              moves: ["d5"],
              note: "The pawn steps between the rooks and attacks both.",
            },
            {
              text: "Look for forks when your opponent's pieces stand on the same colour, or a knight's distance apart. That is where they get hit.",
              pieces: { e1: "K", e8: "k", e5: "N", c6: "q", g6: "r" },
              highlight: ["c6", "g6"],
            },
          ],
          question: {
            prompt: "Which piece is the most dangerous forker?",
            options: ["The bishop", "The knight", "The rook"],
            answer_index: 1,
            explain: "The knight. Its attack cannot be blocked, and the two targets are often both valuable.",
          },
        },
        {
          id: "pins",
          title: "Pins",
          summary: "A piece that cannot move because something better is behind it.",
          steps: [
            {
              text: "A pin attacks a piece that cannot move without exposing something more valuable behind it. An absolute pin is against the king: that piece may not move at all.",
              pieces: { g1: "K", e1: "R", e7: "n", e8: "k" },
              highlight: ["e7"],
              note: "The knight on e7 is pinned to the king by the rook: it is not allowed to move.",
            },
            {
              text: "A relative pin holds a piece in front of a more valuable one. The piece may move, but usually at a cost.",
              pieces: { e1: "K", e8: "k", d8: "q", f6: "n", g5: "B" },
              highlight: ["f6"],
              note: "The knight on f6 shields the queen on d8. Moving it loses the queen, so it is stuck.",
            },
            {
              text: "Pins are how you win material without a tactic: pile more attackers onto the pinned piece until it falls.",
              pieces: { g1: "K", e1: "R", e2: "Q", e7: "n", e8: "k" },
              highlight: ["e7"],
              note: "The queen on e2 is a second attacker on the pinned knight: it cannot run, so it will fall.",
            },
          ],
          question: {
            prompt: "What makes a pin absolute?",
            options: ["The pinned piece is worth more than the attacker", "The piece behind it is the king", "The pin is on a diagonal"],
            answer_index: 1,
            explain: "An absolute pin is against the king, so the pinned piece is not allowed to move at all.",
          },
        },
        {
          id: "piling-up",
          title: "Piling Up",
          summary: "One attacker is not enough: add a second.",
          steps: [
            {
              text: "A defended piece is not a target until you attack it more times than it is defended. Piling up means adding attackers to one square.",
              pieces: { e1: "K", e8: "k", d5: "n", c6: "p", f4: "N", b3: "B", d1: "Q" },
              highlight: ["d5"],
              note: "Three attackers on d5, one defender: the knight will fall.",
            },
            {
              text: "The same idea works on a pinned piece or a piece that cannot move for another reason. Attack it again and again.",
              pieces: { e1: "K", e8: "k", d5: "n", c4: "B", f3: "N" },
              highlight: ["d5"],
            },
            {
              text: "Watch the count: piling up on a piece defended by two is a mistake if you only have two attackers.",
              pieces: { e1: "K", e8: "k", d5: "n", c6: "p", e6: "p", c4: "B", f3: "N" },
              highlight: ["d5"],
              note: "Two attackers, two defenders: nothing happens unless another piece joins.",
            },
          ],
          question: {
            prompt: "When does piling up win material?",
            options: ["When you attack more times than the piece is defended", "When you use the queen", "When the piece is on the edge"],
            answer_index: 0,
            explain: "You need more attackers than defenders, or a defender that is pinned or overloaded.",
          },
        },
        {
          id: "skewers",
          title: "Skewers",
          summary: "A pin backwards: the valuable piece is in front.",
          steps: [
            {
              text: "A skewer attacks a valuable piece with something less valuable behind it on the same line. The valuable piece has to move, and what was behind it falls.",
              pieces: { a2: "R", a7: "k", a8: "r", e1: "K" },
              moves: ["Ra1+"],
              highlight: ["a8"],
              note: "Check up the file. The king must step aside, and then the rook on a8 is hanging.",
            },
            {
              text: "The same idea works on a diagonal with a bishop.",
              pieces: { d2: "B", g7: "k", h8: "r", e1: "K" },
              moves: ["Bc3+"],
              highlight: ["h8"],
              note: "The king moves off the diagonal and the rook on h8 falls.",
            },
            {
              text: "Look for skewers whenever a king and a heavy piece share a file or a diagonal. The king has to move first, which is what makes it work.",
              pieces: { a1: "R", a8: "r", b7: "k", e1: "K" },
              moves: ["Rxa8"],
              note: "The king has already stepped off the file: the rook behind it is lost.",
            },
          ],
          question: {
            prompt: "How is a skewer different from a pin?",
            options: ["The more valuable piece is in front", "It only works with knights", "It is the same thing"],
            answer_index: 0,
            explain: "In a pin the valuable piece is behind; in a skewer it is in front and must move away.",
          },
        },
        {
          id: "avoiding-bad-trades",
          title: "Avoiding Bad Trades",
          summary: "Every trade should have a reason.",
          steps: [
            {
              text: "A trade is bad when you give more than you get, or when it helps your opponent. Trading your active bishop for a passive knight is usually bad even at equal value.",
              pieces: { c4: "B", f6: "n", e1: "K", e8: "k" },
              highlight: ["c4", "f6"],
            },
            {
              text: "Do not trade into a lost endgame. If your opponent has a passed pawn and you trade everything else, you have just made their job easy.",
              pieces: { e1: "K", d5: "P", e8: "k", a2: "R", h2: "r" },
              highlight: ["d5"],
            },
            {
              text: "And do not take a pawn that costs you the initiative. Material is a means, not the goal.",
              fen: "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 1",
              highlight: ["e5"],
            },
          ],
          question: {
            prompt: "When is a trade a bad idea?",
            options: ["When it gives away your best piece for a worse one", "Whenever it is not forced", "When it is your move"],
            answer_index: 0,
            explain: "Trades should improve your position. Giving an active piece for a passive one is a loss even at equal value.",
          },
        },
      ],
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

