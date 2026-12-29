import { START_FEN } from "./helpers.js";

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
  ],
};

export default level4;
