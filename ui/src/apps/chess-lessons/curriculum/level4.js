import { START_FEN } from "./helpers.js";
import advancedTopics from "./advanced/index.js";

const level4 = {
  id: "level-4",
  kicker: "Level 4",
  title: "Advanced",
  subtitle: "Taking control: openings, plans, technique",
  topics: [
    {
      id: "key-openings",
      title: "Key Openings",
      subtitle: "What the main lines are trying to do",
      lessons: [
        {
          id: "offbeat-openings",
          title: "Offbeat Openings",
          summary: "Unusual first moves: playable, but they concede something.",
          steps: [
            {
              text: "Offbeat openings avoid theory. They are not bad, but each one gives something up: space, the centre, or time.",
              fen: START_FEN,
              moves: ["b3"],
              note: "1.b3 (the Nimzo-Larsen) develops the bishop to b2 but does not fight for the centre yet.",
            },
            {
              text: "1.g3 and 1.b4 are the same family: a bishop on the long diagonal and a slow build. If Black plays accurately, White is only equal.",
              fen: START_FEN,
              moves: ["g3", "d5", "Bg2"],
              arrows: [["g2", "c6"]],
            },
            {
              text: "The advantage of an offbeat opening is surprise, not superiority. Play one if you know the plans; do not play one to avoid learning the plans.",
              fen: START_FEN,
              moves: ["b4"],
              note: "1.b4 (the Polish) grabs space on the queenside and can be met by 1...e5 with an immediate fight.",
            },
          ],
          question: {
            prompt: "What does an offbeat opening usually give up?",
            options: ["Nothing at all", "Space, the centre or time", "The right to castle"],
            answer_index: 1,
            explain: "It trades theoretical surprise for something concrete: usually central control or development speed.",
          },
        },
        {
          id: "popular-e4-openings",
          title: "Popular 1.e4 Openings",
          summary: "The Italian, the Scotch and the Spanish.",
          steps: [
            {
              text: "The Italian is the oldest: bishop to c4, knight to f3, castle, then play in the centre. It is back at the top level because it is sound and flexible.",
              fen: START_FEN,
              moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "c3"],
              note: "c3 prepares d4 and builds the big centre.",
            },
            {
              text: "The Scotch opens the centre at once with d4. It leads to open positions where development and piece activity matter more than memory.",
              fen: START_FEN,
              moves: ["e4", "e5", "Nf3", "Nc6", "d4", "exd4", "Nxd4"],
            },
            {
              text: "The Spanish (Ruy Lopez) puts pressure on the knight that defends e5. It is a slow squeeze, and it has been the main line for five hundred years.",
              fen: START_FEN,
              moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "a6", "Ba4"],
              arrows: [["b5", "c6"]],
            },
          ],
          question: {
            prompt: "What is the Italian's plan after Bc4?",
            options: ["Castle and push d4 to build a centre", "Attack h7 immediately", "Trade queens"],
            answer_index: 0,
            explain: "c3 and d4 build the centre, with the bishop already pointing at f7.",
          },
        },
        {
          id: "sicilian-defense",
          title: "Popular 1.e4: The Sicilian Defense",
          summary: "The most popular answer to 1.e4, and the sharpest.",
          steps: [
            {
              text: "1...c5 fights for d4 from the side. Black accepts a space disadvantage in exchange for a queenside majority and unbalanced play.",
              fen: START_FEN,
              moves: ["e4", "c5", "Nf3", "d6", "d4", "cxd4", "Nxd4"],
              arrows: [["c5", "d4"]],
            },
            {
              text: "The Open Sicilian gives both sides what they want: Black gets a half-open c-file, White gets space and the d4 knight.",
              fen: "rnbqkbnr/pp2pppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq - 0 4",
              highlight: ["c4", "c5", "c6"],
            },
            {
              text: "Black's plan is a queenside attack with ...a6, ...b5 and the rook on c8. White's plan is the kingside. The race is the point of the opening.",
              fen: "r1bqkb1r/1p2pppp/p1np1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq - 0 6",
              arrows: [["a8", "c8"]],
            },
          ],
          question: {
            prompt: "Why does Black play 1...c5 against 1.e4?",
            options: ["To trade queens", "To fight for d4 from the side and unbalance the game", "To castle faster"],
            answer_index: 1,
            explain: "The c-pawn hits d4, and Black gets the c-file and a queenside majority in return for space.",
          },
        },
        {
          id: "french-and-caro-kann",
          title: "Popular 1.e4: French and Caro-Kann",
          summary: "Solid chains, one bishop problem.",
          steps: [
            {
              text: "The French (1...e6) builds a pawn chain with d5. The cost is the light-squared bishop, which starts behind its own pawns.",
              fen: START_FEN,
              moves: ["e4", "e6", "d4", "d5", "e5", "c5"],
              note: "Black attacks the base of White's chain with c5 and the queen's bishop stays stuck on c8 for a while.",
            },
            {
              text: "The Caro-Kann (1...c6) gets the same d5 without shutting the bishop in. That is the whole reason players prefer one over the other.",
              fen: START_FEN,
              moves: ["e4", "c6", "d4", "d5", "Nc3", "dxe4", "Nxe4", "Bf5"],
              arrows: [["c8", "f5"]],
            },
            {
              text: "Both are solid and both accept a slightly cramped game. Black plays for a good endgame rather than an early attack.",
              fen: "rn1qkbnr/pp2pppp/2p5/5b2/3PN3/8/PPP2PPP/RNBQKB1R w KQkq - 0 5",
              highlight: ["e4"],
            },
          ],
          question: {
            prompt: "What is the practical difference between the French and the Caro-Kann?",
            options: ["The Caro-Kann keeps the light-squared bishop free", "The French wins more space", "The Caro-Kann avoids d5"],
            answer_index: 0,
            explain: "Both play d5. The Caro-Kann develops the bishop to f5 first, which the French cannot do easily.",
          },
        },
        {
          id: "popular-d4-openings",
          title: "Popular 1.d4 Openings",
          summary: "Queen's Gambit, Slav and London systems.",
          steps: [
            {
              text: "The Queen's Gambit offers the c-pawn to distract Black's d5 pawn. It is not a real gambit: White can usually win the pawn back.",
              fen: START_FEN,
              moves: ["d4", "d5", "c4", "e6", "Nc3", "Nf6"],
              arrows: [["c4", "d5"]],
            },
            {
              text: "The Slav defends d5 with c6, keeping the c-file and the bishop's diagonal open. It is the most solid answer to the Queen's Gambit.",
              fen: START_FEN,
              moves: ["d4", "d5", "c4", "c6", "Nf3", "Nf6"],
            },
            {
              text: "The London is the club player's system: d4, Nf3, Bf4, e3, c3, and a kingside attack later. Easy to learn, hard to refute.",
              fen: "rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R w KQkq - 2 4",
              highlight: ["f4", "e3"],
            },
          ],
          question: {
            prompt: "Why is the Queen's Gambit not really a gambit?",
            options: ["Because White usually regains the pawn", "Because it is illegal", "Because Black never takes"],
            answer_index: 0,
            explain: "If Black holds the extra pawn, the position becomes bad for Black, so White gets the centre instead.",
          },
        },
        {
          id: "d4-nf6-and-dutch",
          title: "Popular 1.d4: 1...Nf6 and the Dutch",
          summary: "Hypermodern and aggressive answers.",
          steps: [
            {
              text: "1...Nf6 attacks d5 from a distance and keeps the pawn back. This is hypermodern: control the centre with pieces, then hit it with pawns.",
              fen: START_FEN,
              moves: ["d4", "Nf6", "c4", "e6", "Nf3", "b6"],
              note: "The Nimzo-Indian and Queen's Indian set-ups: bishops on b7 and b4, pressure on e4 and c3.",
            },
            {
              text: "The Dutch (1...f5) is the opposite: an immediate claim on e4 and a kingside attack, at the cost of weakening the king's position.",
              fen: START_FEN,
              moves: ["d4", "f5", "g3", "Nf6", "Bg2", "e6"],
              arrows: [["f5", "e4"]],
            },
            {
              text: "Both are fighting choices. 1...Nf6 is flexible and 1...f5 is committed: pick according to whether you want a long game or a sharp one.",
              fen: "rnbqkb1r/ppppp1pp/5n2/5p2/3P4/6P1/PPP1PP1P/RNBQKBNR w KQkq - 0 3",
              highlight: ["e4"],
            },
          ],
          question: {
            prompt: "What does 1...f5 (the Dutch) aim at?",
            options: ["The e4 square and a kingside attack", "A quick queen trade", "A queenside pawn majority"],
            answer_index: 0,
            explain: "The f-pawn takes e4 under control and prepares a kingside build-up, at the cost of king safety.",
          },
        },
        {
          id: "gambits",
          title: "Gambits",
          summary: "A pawn for time and lines.",
          steps: [
            {
              text: "A gambit gives a pawn for development or the centre. The Queen's Gambit is a positional one; the King's Gambit is a fight.",
              fen: START_FEN,
              moves: ["e4", "e5", "f4", "exf4", "Nf3"],
              note: "The King's Gambit: a pawn for the f-file and a fast attack. Objectively doubtful, practically dangerous.",
            },
            {
              text: "Accepting a gambit means holding the extra pawn through the attack. Declining means giving the centre back but keeping the game calm.",
              fen: "rnbqkbnr/pppp1ppp/8/8/4Pp2/5N2/PPPP2PP/RNBQKB1R b KQkq - 0 3",
              highlight: ["f4", "d4"],
            },
            {
              text: "Play a gambit when you know the follow-up, and accept one when you can calculate the defence. Otherwise the pawn is just a pawn.",
              fen: START_FEN,
              moves: ["d4", "d5", "c4", "dxc4", "e4"],
              note: "The Queen's Gambit Accepted: Black takes and White builds a big centre with e4.",
            },
          ],
          question: {
            prompt: "What does a gambit buy?",
            options: ["Time, lines and the centre", "An extra piece", "A guaranteed attack"],
            answer_index: 0,
            explain: "A pawn is given for development or central control. If the compensation is not there, the pawn was just lost.",
          },
        },
        {
          id: "opening-traps",
          title: "Opening Traps",
          summary: "The same traps come up again and again.",
          steps: [
            {
              text: "Most opening traps punish a natural move played without checking the threats. Learn the traps so you can avoid them, not to win with them.",
              fen: "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",
              moves: ["Nd4"],
              note: "3...Nd4 attacks the knight on f3 and the pawn on c2. The trick: Nxe5 loses to Qg5.",
            },
            {
              text: "The most common trap in club chess is the knight on d4 fork: it looks like a free pawn and it is not.",
              fen: "r1bqkbnr/pppp1ppp/8/4p3/2BnP3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
              note: "Nxd4 exd4 Qxd4?? loses the queen to Nc6. Always look at what the knight attacks next.",
            },
            {
              text: "The rule that avoids most traps: after every opponent's move, ask what it now attacks. Ten seconds, most games saved.",
              fen: START_FEN,
              moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Nd4"],
              highlight: ["d4"],
            },
          ],
          question: {
            prompt: "Why learn opening traps?",
            options: ["To avoid falling into them", "To win every game in ten moves", "To play faster"],
            answer_index: 0,
            explain: "Knowing the traps protects you. Using them only works against players who do not know them.",
          },
        },
      ],
    },
    {
      id: "choosing-the-best-move",
      title: "Choosing the Best Move",
      subtitle: "Candidates, plans, and playing badly well",
      lessons: [
        {
          id: "how-to-choose-a-move",
          title: "How to Choose a Move",
          summary: "Three candidates, then evaluate.",
          steps: [
            {
              text: "Do not look for the best move. Look for three candidate moves, then compare them. The first idea is rarely the only one.",
              fen: "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 1",
              highlight: ["d3", "d4", "a4"],
              note: "Three normal plans: d3 to keep it solid, d4 to open the centre, a4 for space on the wing.",
            },
            {
              text: "Evaluate by asking three questions: is my king safe, what is my worst piece, and what does my opponent want?",
              fen: "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 1",
              moves: ["d3"],
              note: "d3 is the solid choice: it protects e4 and prepares Be3 and a slow build.",
            },
            {
              text: "In a sharp position the checklist is different: checks, captures, threats, for both sides, and only then plans.",
              pieces: { e1: "K", e8: "k", d1: "Q", d5: "q", e4: "P", d4: "p" },
              highlight: ["d4", "e4"],
            },
          ],
          question: {
            prompt: "What is the first step in choosing a move?",
            options: ["List two or three candidate moves", "Play the first idea you see", "Check the clock"],
            answer_index: 0,
            explain: "Candidates first, then compare. One idea is a guess; three is a choice.",
          },
        },
        {
          id: "making-a-plan",
          title: "Making a Plan",
          summary: "A plan comes from the position, not from taste.",
          steps: [
            {
              text: "A plan answers one question: where is my play? It comes from the pawn structure, not from which piece you like.",
              pieces: { d4: "P", e5: "P", d5: "p", e6: "p", a1: "K", h8: "k" },
              highlight: ["f2", "f3", "f4"],
              note: "The centre is locked, so play happens on the wings: White pushes f4-f5 on the kingside.",
            },
            {
              text: "When you have a space advantage on one side, that is where the plan lives. When you are cramped, your plan is to trade and free your position.",
              pieces: { c4: "P", d5: "P", e4: "P", c7: "p", e7: "p", a1: "K", h8: "k" },
              highlight: ["b2", "b3", "b4"],
            },
            {
              text: "A plan does not need to be deep. 'Put my rook on the open file and my knight on the outpost' is a plan.",
              pieces: { d1: "R", d4: "N", a1: "K", e8: "k", d7: "p" },
              highlight: ["d1", "d4"],
            },
          ],
          question: {
            prompt: "Where does a plan come from?",
            options: ["The pawn structure and the position's features", "The piece you like best", "The opening you played"],
            answer_index: 0,
            explain: "Structure decides where the play is. Pieces follow the plan, not the other way round.",
          },
        },
        {
          id: "positional-play",
          title: "Positional Play",
          summary: "Small improvements, one move at a time.",
          steps: [
            {
              text: "Positional play is improving your position without a tactical idea: better squares, safer king, worse pawns for the opponent.",
              fen: "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 1",
              moves: ["d3"],
              note: "One small move: it protects e4, prepares Be3, and does not commit anything.",
            },
            {
              text: "The most useful positional question is: which of my pieces is worst placed? Fix that piece.",
              pieces: { c1: "B", d2: "P", e3: "P", a1: "K", e8: "k", c8: "b" },
              highlight: ["c1"],
            },
            {
              text: "Prophylaxis is the other half: stop your opponent's plan before you start yours.",
              pieces: { g8: "k", f7: "p", g7: "p", h7: "p", a1: "K", e1: "R", h4: "Q" },
              turn: "b",
              moves: ["h6"],
              note: "h6 stops Qh5 and gives the king a square: one move that answers two threats.",
            },
          ],
          question: {
            prompt: "What is prophylaxis?",
            options: ["Stopping your opponent's plan before playing yours", "Attacking first", "Trading pieces"],
            answer_index: 0,
            explain: "It means taking away their idea. Often the strongest move is the one that stops theirs.",
          },
        },
        {
          id: "good-and-bad-pieces",
          title: "Good & Bad Pieces",
          summary: "A piece's value is its job, not its price.",
          steps: [
            {
              text: "A bishop with open diagonals is worth more than a bishop stuck behind its own pawns. Same piece, different job.",
              pieces: { b2: "B", a1: "K", h8: "k", d4: "p" },
              highlight: ["d4"],
            },
            {
              text: "A rook on an open file or the seventh rank is a good rook. A rook defending a pawn on its own second rank is a bad one.",
              pieces: { d7: "R", a1: "K", h8: "k", g7: "p", h7: "p" },
              highlight: ["g7", "h7"],
            },
            {
              text: "A knight on the rim has four squares; in the centre, eight. Before you move a piece, ask what it will do on the square you choose.",
              pieces: { a4: "N", d5: "n", a1: "K", h8: "k" },
              highlight: ["a4", "d5"],
            },
          ],
          question: {
            prompt: "What makes a piece good?",
            options: ["The squares and the job it has", "Its value in points", "How long it has been on the board"],
            answer_index: 0,
            explain: "Activity and usefulness. A cheap piece doing a job beats an expensive one doing nothing.",
          },
        },
        {
          id: "playing-a-bad-position",
          title: "Playing a Bad Position",
          summary: "Defend with small moves and no new weaknesses.",
          steps: [
            {
              text: "In a bad position, do not try to solve everything at once. Make the position solid and wait for a chance.",
              pieces: { e1: "K", f2: "P", g2: "P", h2: "P", e8: "k", d5: "q", h5: "r" },
              highlight: ["f2", "g2", "h2"],
              note: "Keep the pawns together and the king covered. No new holes.",
            },
            {
              text: "Trade what you can. Every piece off the board is one fewer attacker against your king.",
              pieces: { e1: "K", d1: "R", e8: "k", d8: "r", h5: "q" },
              highlight: ["d1", "d8"],
            },
            {
              text: "Defence is a skill of its own: look for the move that keeps you in the game, not the move that wins it.",
              pieces: { g8: "k", f7: "p", g7: "p", h7: "p", a1: "K", e1: "R" },
              turn: "b",
              moves: ["h6"],
            },
          ],
          question: {
            prompt: "What is the right approach in a bad position?",
            options: ["Stay solid, trade, and wait for a chance", "Attack immediately", "Resign"],
            answer_index: 0,
            explain: "Defend without creating new weaknesses. Bad positions are often saved by patience, not brilliance.",
          },
        },
        {
          id: "when-youre-losing",
          title: "When You're Losing",
          summary: "Create problems instead of playing on hope.",
          steps: [
            {
              text: "When you are losing, the practical question changes: what is hardest for your opponent to answer?",
              pieces: { e1: "K", h8: "k", d5: "q", d1: "Q", a1: "R", g2: "R" },
              highlight: ["d5"],
            },
            {
              text: "Complications help the side that is behind. Trades help the side that is ahead.",
              pieces: { e1: "K", e7: "k", d4: "P", a8: "R", h8: "r", h1: "R" },
              highlight: ["d4"],
            },
            {
              text: "And look for the drawing resources: perpetual check, stalemate, a fortress, or a passed pawn of your own.",
              pieces: { a1: "K", h8: "k", h5: "Q", g7: "p" },
              moves: ["Qe8+", "Kh7", "Qh5+"],
            },
          ],
          question: {
            prompt: "You are losing. What helps you most?",
            options: ["Keeping the position complicated", "Trading everything", "Playing faster"],
            answer_index: 0,
            explain: "Complications give the side that is behind chances. Trades only make the deficit clearer.",
          },
        },
        {
          id: "winning-the-won-game",
          title: "Winning the Won Game",
          summary: "Technique: simplify, avoid counterplay, then convert.",
          steps: [
            {
              text: "When you are winning, the goal is a position where nothing can go wrong: fewer pieces, a clear plan, no counterplay.",
              pieces: { e1: "K", d4: "P", e7: "k", a8: "R", h8: "r", h1: "R" },
              highlight: ["a8", "h8"],
            },
            {
              text: "Trade pieces, not pawns. The extra pawn has to survive to the endgame.",
              pieces: { d4: "P", e5: "p", a1: "K", e7: "k", a8: "R", h8: "r" },
              highlight: ["d4"],
            },
            {
              text: "Do not rush. A won game is won by not losing it: stop their counterplay first, promote second.",
              pieces: { e4: "P", e5: "K", e8: "k" },
              highlight: ["e5"],
            },
          ],
          question: {
            prompt: "You are a piece up. What do you do?",
            options: ["Trade pieces and keep it simple", "Attack immediately", "Push every pawn"],
            answer_index: 0,
            explain: "Simplify. Every trade makes the extra material worth more and your opponent's chances smaller.",
          },
        },
        {
          id: "overcoming-your-emotions",
          title: "Overcoming Your Emotions",
          summary: "Tilt, impatience and the clock.",
          steps: [
            {
              text: "Most lost games are lost twice: once on the board and once in the head. After a bad move, the position has not changed; your mood has.",
              pieces: { e1: "K", e8: "k", d5: "q", d1: "Q" },
              highlight: ["d5"],
            },
            {
              text: "When you are winning, slow down. The most common way to lose a won game is to play quickly because it feels over.",
              pieces: { e4: "P", e5: "K", e8: "k" },
              highlight: ["e5"],
            },
            {
              text: "And when you are losing, keep playing. Practical chances come from the opponent having to find the right move under pressure.",
              pieces: { a1: "K", h8: "k", h5: "Q", g7: "p" },
              moves: ["Qe8+"],
            },
          ],
          question: {
            prompt: "What is the most common way to lose a won game?",
            options: ["Playing too fast because it feels over", "Trading too little", "Castling late"],
            answer_index: 0,
            explain: "Speed is the enemy of technique. Slow down when you are winning.",
          },
        },
      ],
    },
    {
      id: "activating-your-pieces",
      title: "Activating Your Pieces",
      subtitle: "Getting every piece into the game",
      lessons: [
        {
          id: "breakthrough",
          title: "Breakthrough",
          summary: "Open a second front where you are stronger.",
          steps: [
            {
              text: "A breakthrough is a pawn sacrifice that opens a file or creates a passed pawn. You give a pawn to change the structure for good.",
              pieces: { b5: "P", c5: "P", b7: "p", c7: "p", a1: "K", e8: "k" },
              highlight: ["b6"],
            },
            {
              text: "It works when you have more force on that wing than your opponent. Count the pawns before you push.",
              pieces: { b5: "P", c5: "P", b7: "p", c7: "p", a1: "K", e8: "k" },
              moves: ["b6", "cxb6", "c6"],
              note: "Two pawns break one, and the c-pawn becomes passed.",
            },
            {
              text: "The same idea works with pieces: a sacrifice on a key square that opens the position for your rooks.",
              pieces: { e1: "K", g8: "k", f7: "p", g7: "p", h7: "p", d5: "Q", h1: "R" },
              arrows: [["d5", "f7"]],
            },
          ],
          question: {
            prompt: "When does a pawn breakthrough work?",
            options: ["When you have more force on that wing", "When you are behind in material", "Only in the endgame"],
            answer_index: 0,
            explain: "You need the advantage where you break through, otherwise the sacrifice just loses a pawn.",
          },
        },
        {
          id: "pawns-in-the-middlegame",
          title: "Pawns in the Middlegame",
          summary: "Pawn moves make squares for pieces.",
          steps: [
            {
              text: "Pawns are not just material: they create the squares your pieces use. A pawn on e5 gives a knight on f3 the d4 square.",
              pieces: { e5: "P", f3: "N", a1: "K", h8: "k" },
              highlight: ["d4"],
            },
            {
              text: "A pawn break is a push that challenges the enemy structure. It is usually the moment the middlegame plan starts.",
              pieces: { e4: "P", d5: "p", a1: "K", h8: "k" },
              moves: ["e5"],
              note: "e5 gains space and takes d6 and f6 away from the black knight.",
            },
            {
              text: "Every push weakens something behind it. Push when the squares you gain are worth more than the ones you leave.",
              pieces: { g2: "P", g3: "P", h2: "P", a1: "K", g8: "k", f7: "p", g7: "p", h7: "p" },
              highlight: ["f3", "h3"],
            },
          ],
          question: {
            prompt: "What does a pawn move give your pieces?",
            options: ["Squares", "Extra moves", "Protection from checks"],
            answer_index: 0,
            explain: "Pawns make the map. Their moves decide which squares your pieces can use.",
          },
        },
        {
          id: "blockading-pawns",
          title: "Blockading Pawns",
          summary: "A knight on the square in front of a pawn.",
          steps: [
            {
              text: "The best blockader of a passed pawn is a knight: it sits in front of the pawn and still attacks in every direction.",
              pieces: { d5: "P", d6: "n", a1: "K", h8: "k" },
              highlight: ["d6"],
            },
            {
              text: "A bishop is a worse blockader because it defends the pawn from a distance but loses its diagonals doing it.",
              pieces: { d5: "P", d6: "b", a1: "K", h8: "k" },
              highlight: ["d6"],
            },
            {
              text: "Blockade first, then attack the pawn. The piece in front stops it for good, and the rest of your army can take their time.",
              pieces: { d5: "P", d6: "n", c6: "p", a1: "K", h8: "k" },
              highlight: ["c6"],
            },
          ],
          question: {
            prompt: "Which piece blockades a passed pawn best?",
            options: ["A knight", "A bishop", "A rook"],
            answer_index: 0,
            explain: "The knight stops the pawn and keeps its full range. A bishop or rook on that square is doing much less.",
          },
        },
        {
          id: "isolated-and-hanging-pawns",
          title: "Isolated and Hanging Pawns",
          summary: "A weakness that also gives you space and lines.",
          steps: [
            {
              text: "An isolated pawn cannot be defended by another pawn. It is a target in the endgame, but in the middlegame it gives space and open lines.",
              pieces: { d4: "P", a1: "K", h8: "k", c5: "p", e5: "p" },
              highlight: ["d4"],
            },
            {
              text: "Hanging pawns are two pawns side by side with no neighbours. They control a lot of squares and can become a target if they are blocked.",
              pieces: { c4: "P", d4: "P", a1: "K", h8: "k", b6: "p", e6: "p" },
              highlight: ["c4", "d4"],
            },
            {
              text: "With an isolated pawn, your plan is activity: the pawn is a reason to attack, not to defend.",
              pieces: { d4: "P", d1: "Q", c3: "N", f3: "N", a1: "K", h8: "k" },
              highlight: ["d4", "f3"],
            },
          ],
          question: {
            prompt: "What is the plan when you have an isolated pawn?",
            options: ["Play actively and use the space it gives", "Defend it with every piece", "Trade it immediately"],
            answer_index: 0,
            explain: "The pawn gives space and lines. Activity is the compensation; passivity makes the weakness fatal.",
          },
        },
        {
          id: "outposts",
          title: "Outposts",
          summary: "A square enemy pawns can never attack.",
          steps: [
            {
              text: "An outpost is a square in enemy territory that no pawn can attack. A knight there is worth a rook in many positions.",
              pieces: { d5: "N", c6: "p", e6: "p", a1: "K", h8: "k" },
              highlight: ["d5"],
              note: "Both black pawns have gone past d5: nothing can chase this knight.",
            },
            {
              text: "To use an outpost, remove the piece that defends the square, then occupy it.",
              pieces: { d5: "n", c6: "p", e6: "p", d1: "Q", a1: "K", h8: "k" },
              arrows: [["d1", "d5"]],
            },
            {
              text: "Outposts matter most for knights, because a knight needs a stable square more than any other piece.",
              pieces: { e5: "N", d6: "p", f6: "p", a1: "K", h8: "k" },
              highlight: ["e5"],
            },
          ],
          question: {
            prompt: "What makes a square an outpost?",
            options: ["No enemy pawn can attack it", "It is in the centre", "It is defended by your queen"],
            answer_index: 0,
            explain: "Pawns are the only pieces a knight cannot outrun: if no pawn can reach the square, a knight can stay there.",
          },
        },
        {
          id: "using-the-bishop-pair",
          title: "Using the Bishop Pair",
          summary: "Two bishops want an open board.",
          steps: [
            {
              text: "The bishop pair is an advantage when the position is open: two bishops cover both colours and reach both wings.",
              pieces: { c1: "B", f1: "B", a1: "K", h8: "k" },
              highlight: ["c1", "f1"],
            },
            {
              text: "With the pair, open the position. Trade pawns, avoid locking the centre, and let the bishops work.",
              pieces: { d4: "P", e4: "P", d5: "p", e5: "p", c1: "B", f1: "B", a1: "K", h8: "k" },
              highlight: ["d4", "e4"],
            },
            {
              text: "Against the pair, keep the position closed and give your knight a good square. A blocked board is worth a piece.",
              pieces: { d5: "n", d4: "P", e5: "P", a1: "K", h8: "k" },
              highlight: ["d5"],
            },
          ],
          question: {
            prompt: "When is the bishop pair strongest?",
            options: ["In an open position", "In a locked position", "When the queens are off"],
            answer_index: 0,
            explain: "Open lines are what bishops need. In a closed position a knight can be just as good.",
          },
        },
        {
          id: "bishops-vs-knights",
          title: "Bishops vs Knights",
          summary: "Open board: bishops. Locked board: knights.",
          steps: [
            {
              text: "The rule of thumb: bishops prefer open positions with pawns on both wings; knights prefer closed positions with a fixed structure.",
              pieces: { c4: "B", f4: "n", a1: "K", h8: "k" },
              highlight: ["c4", "f4"],
            },
            {
              text: "A knight needs an outpost. Without one it drifts; with one it can be the best piece on the board.",
              pieces: { d5: "N", c6: "p", e6: "p", a1: "K", h8: "k" },
              highlight: ["d5"],
            },
            {
              text: "When you have a bishop against a knight, put your pawns on the opposite colour to your bishop and open the position.",
              pieces: { b2: "B", d4: "P", e4: "P", a1: "K", h8: "k", f6: "n" },
              highlight: ["d4", "e4"],
            },
          ],
          question: {
            prompt: "You have a bishop, your opponent a knight. What do you want?",
            options: ["An open position with pawns on both wings", "A locked centre", "Fewer pawns"],
            answer_index: 0,
            explain: "Bishops need lines. Open the position and give the bishop long diagonals.",
          },
        },
        {
          id: "batteries",
          title: "Batteries",
          summary: "Two pieces on one line, aimed at one target.",
          steps: [
            {
              text: "A battery is two pieces on the same line: the front one attacks, the back one supports. Queen and rook on a file is the classic.",
              pieces: { d1: "Q", d2: "R", a1: "K", h8: "k", d7: "p" },
              highlight: ["d7"],
            },
            {
              text: "Batteries are how you break through a defended square: the front piece trades, the back one recaptures with more force.",
              pieces: { h1: "Q", h2: "R", a1: "K", h8: "k", h7: "p" },
              arrows: [["h1", "h7"]],
            },
            {
              text: "Bishop and queen on a diagonal works the same way, and it is the usual set-up before a sacrifice on h7 or g7.",
              pieces: { d3: "Q", b1: "B", a1: "K", g8: "k", h7: "p", g7: "p" },
              arrows: [["b1", "h7"]],
            },
          ],
          question: {
            prompt: "What is a battery?",
            options: ["Two pieces on one line aimed at the same target", "Two pawns side by side", "Two rooks on different files"],
            answer_index: 0,
            explain: "The pieces multiply their force on one line, which is how defended squares get broken.",
          },
        },
        {
          id: "pigs-on-the-seventh",
          title: "Pigs on the 7th Rank",
          summary: "Two rooks on the seventh eat everything.",
          steps: [
            {
              text: "Two rooks on the seventh rank are called pigs, because they eat everything in sight: pawns that have not moved, and the king's shelter.",
              pieces: { d7: "R", e7: "R", a1: "K", h8: "k", f7: "p", g7: "p", h7: "p" },
              highlight: ["f7", "g7", "h7"],
            },
            {
              text: "They are strongest when the enemy king is stuck on the eighth rank, cut off from the rest of the board.",
              pieces: { d7: "R", e7: "R", a1: "K", g8: "k", f7: "p", g7: "p", h7: "p" },
              highlight: ["g8"],
            },
            {
              text: "Getting both rooks there takes preparation: open the file, then bring the second rook up behind the first.",
              pieces: { d1: "R", d2: "R", a1: "K", h8: "k", d7: "p" },
              highlight: ["d7"],
            },
          ],
          question: {
            prompt: "What makes two rooks on the seventh so strong?",
            options: ["They attack pawns and cut the king off", "They defend each other", "They can mate alone"],
            answer_index: 0,
            explain: "They take pawns that cannot move and trap the king on the back rank.",
          },
        },
        {
          id: "windmill",
          title: "Windmill",
          summary: "Discovered checks that strip the board.",
          steps: [
            {
              text: "A windmill is a discovered check that repeats. A bishop hides behind a rook; move the rook and the bishop checks the king.",
              pieces: { b2: "B", g7: "R", h8: "k", c1: "K", a8: "q" },
              highlight: ["g7"],
              note: "The bishop's diagonal runs b2-c3-d4-e5-f6-g7-h8, but the rook on g7 blocks it.",
            },
            {
              text: "Move the rook and the check arrives from the bishop while the rook does damage of its own.",
              pieces: { b2: "B", g7: "R", h8: "k", c1: "K", a8: "q" },
              moves: ["Rg8+"],
              note: "The bishop checks on h8 and the rook lands on the eighth rank, attacking the queen on a8.",
            },
            {
              text: "The full windmill repeats this: the rook goes back and forth, every move is a discovered check, and every move takes something.",
              pieces: { b2: "B", g8: "R", h8: "k", c1: "K", a8: "q" },
              turn: "b",
              highlight: ["a8"],
            },
          ],
          question: {
            prompt: "What is a windmill?",
            options: ["A series of discovered checks that wins material", "A pawn storm", "Two rooks on the seventh"],
            answer_index: 0,
            explain: "The checking piece keeps moving and returning, and every move wins something.",
          },
        },
      ],
    },
    ...advancedTopics,
  ],
};

export default level4;
