// Level 4, topic 1 - "Key Openings".
// Follows the course videos: same lines, same moves, same order.
export const keyOpenings = [
  {
    id: "offbeat-openings",
    title: "Offbeat Openings",
    summary: "The English, Bird's and the Nimzo-Larsen: what each one does, and what it gives up.",
    steps: [
      { text: "Most games start with e4 or d4. This one does not. c4 is the English Opening, the most popular of the unusual first moves, and it takes aim at d5 from the side.", fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1", moves: ["c4"] },
      { text: "The simplest answer: put a pawn in the centre anyway. White has not occupied d4, so Black can claim it first.", fen: "rnbqkbnr/pppppppp/8/8/2P5/8/PP1PPPPP/RNBQKBNR b KQkq c3 0 1", moves: ["e5"] },
      { text: "White develops and covers both d5 and e4 with the knight.", fen: "rnbqkbnr/pppp1ppp/8/4p3/2P5/8/PP1PPPPP/RNBQKBNR w KQkq e6 0 2", moves: ["Nc3"] },
      { text: "Black develops a knight toward the centre as well.", fen: "rnbqkbnr/pppp1ppp/8/4p3/2P5/2N5/PP1PPPPP/R1BQKBNR b KQkq - 1 2", moves: ["Nf6"] },
      { text: "White prepares Bg2 on the long diagonal. Notice that every white move so far helps control d5 and e4. The English is flexible: it can stay quiet and positional or open up into a sharp fight, and Black can hit the centre with d5, prepare it with c6, or just play Nc6.", fen: "rnbqkb1r/pppp1ppp/5n2/4p3/2P5/2N5/PP1PPPPP/R1BQKBNR w KQkq - 2 3", moves: ["g3"] },
      { text: "The same first move, answered differently.", fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1", moves: ["c4"] },
      { text: "Black keeps the option of d5 without allowing an immediate e5.", fen: "rnbqkbnr/pppppppp/8/8/2P5/8/PP1PPPPP/RNBQKBNR b KQkq c3 0 1", moves: ["e6"] },
      { text: "White develops.", fen: "rnbqkbnr/pppp1ppp/4p3/8/2P5/8/PP1PPPPP/RNBQKBNR w KQkq - 0 2", moves: ["Nc3"] },
      { text: "Now Black takes the centre. White replies with d4 and the game slides into the same kind of position as a Queen's Gambit, only with the colours reversed and a move to spare.", fen: "rnbqkbnr/pppp1ppp/4p3/8/2P5/2N5/PP1PPPPP/R1BQKBNR b KQkq - 1 2", moves: ["d5"] },
      { text: "Two pawns in the centre. This is why the English is a serious opening and not just a surprise: it can turn into a classical structure.", fen: "rnbqkbnr/ppp2ppp/4p3/3p4/2P5/2N5/PP1PPPPP/R1BQKBNR w KQkq d6 0 3", moves: ["d4"] },
      { text: "Bird's Opening. It grabs e5 and opens the f-file, but it leaves e1-h4 slightly loose and does not develop anything.", fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1", moves: ["f4"] },
      { text: "Black takes the centre, the usual answer to a flank opening.", fen: "rnbqkbnr/pppppppp/8/8/5P2/8/PPPPP1PP/RNBQKBNR b KQkq f3 0 1", moves: ["d5"] },
      { text: "White develops and covers h4.", fen: "rnbqkbnr/ppp1pppp/8/3p4/5P2/8/PPPPP1PP/RNBQKBNR w KQkq d6 0 2", moves: ["Nf3"] },
      { text: "Black develops. Nothing is wrong with this for White, but nothing is promised either.", fen: "rnbqkbnr/ppp1pppp/8/3p4/5P2/5N2/PPPPP1PP/RNBQKB1R b KQkq - 1 2", moves: ["Nf6"] },
      { text: "The Nimzo-Larsen. The bishop goes to b2 and fires along the long diagonal.", fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1", moves: ["b3"] },
    ],
    question: {
      "prompt": "What does an unusual first move like 1.b3 or 1.f4 usually cost?",
      "options": [
        "A tempo or a share of the centre",
        "A piece",
        "The right to castle"
      ],
      "answer_index": 0,
      "explain": "The surprise is the point, not the strength. Each of these moves gives up a little of the centre or a little time, so Black equalises with accurate play."
    },
  },
  {
    id: "popular-e4-openings",
    title: "Popular 1.e4 Openings",
    summary: "The Italian Game, the danger on f7, and the start of the Ruy Lopez.",
    steps: [
      { text: "The most popular first move: a pawn in the centre, lines open for the queen and the light-squared bishop.", fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1", moves: ["e4"] },
      { text: "The classical answer, an equal share of the centre.", fen: "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1", moves: ["e5"] },
      { text: "White develops and attacks e5.", fen: "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq e6 0 2", moves: ["Nf3"] },
      { text: "Black defends e5 and develops. This is the position every e4 player has to know.", fen: "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2", moves: ["Nc6"] },
      { text: "The Italian Game, once called the quiet game. The bishop takes the a2-g8 diagonal and points at f7, the one square near the black king that only the king defends.", fen: "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3", moves: ["Bc4"] },
      { text: "Black copies the idea and eyes f2 in return. Both sides can castle and the game stays solid.", fen: "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3", moves: ["Bc5"] },
      { text: "The other popular reply. It develops and hits e4, but it leaves f7 with only the king on it, and White has two pieces aimed at that square.", fen: "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3", moves: ["Nf6"] },
      { text: "The knight joins the bishop. Now f7 is attacked twice and defended once, and the tactics begin immediately.", fen: "r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4", moves: ["Ng5"] },
      { text: "With the bishop on c5 in Black's camp, White usually supports e4 first with d3 and keeps the game quiet. That is the safe way to play the Italian.", fen: "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4", moves: ["d3"] },
      { text: "Black develops.", fen: "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq - 0 4", moves: ["Nf6"] },
      { text: "But this move is available at any moment, and it is the reason Black has to be careful: the knight and bishop both hit f7.", fen: "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq - 1 5", moves: ["Ng5"] },
      { text: "Black castles and accepts the challenge.", fen: "r1bqk2r/pppp1ppp/2n2n2/2b1p1N1/2B1P3/3P4/PPP2PPP/RNBQK2R b KQkq - 2 5", moves: ["O-O"] },
      { text: "The sacrifice. White gives a knight for the pawn in front of the king to drag the king out.", fen: "r1bq1rk1/pppp1ppp/2n2n2/2b1p1N1/2B1P3/3P4/PPP2PPP/RNBQK2R w KQ - 3 6", moves: ["Nxf7"] },
      { text: "Black has to take back.", fen: "r1bq1rk1/pppp1Npp/2n2n2/2b1p3/2B1P3/3P4/PPP2PPP/RNBQK2R b KQ - 0 6", moves: ["Rxf7"] },
      { text: "And the bishop recaptures with check. Black is a pawn down with the king exposed; this is exactly the sort of position the video warns about. That is why Black often prefers the quieter ...h6 or ...Na5 against the Italian.", fen: "r1bq2k1/pppp1rpp/2n2n2/2b1p3/2B1P3/3P4/PPP2PPP/RNBQK2R w KQ - 0 7", moves: ["Bxf7+"] },
      { text: "Black takes the bishop, and the position is messy rather than clearly good for either side.", fen: "r1bq2k1/pppp1Bpp/2n2n2/2b1p3/4P3/3P4/PPP2PPP/RNBQK2R b KQ - 0 7", moves: ["Kxf7"] },
      { text: "The Ruy Lopez, the Spanish game. The bishop does not look at f7 directly; it presses the knight on c6, which is the defender of e5.", fen: "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3", moves: ["Bb5"] },
      { text: "The most common answer. Black asks the bishop what it wants to do and prepares b5.", fen: "r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3", moves: ["a6"] },
      { text: "So the bishop keeps the line and stays on the diagonal.", fen: "r1bqkbnr/1ppp1ppp/p1n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 4", moves: ["Ba4"] },
      { text: "Black pushes again.", fen: "r1bqkbnr/1ppp1ppp/p1n5/4p3/B3P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 1 4", moves: ["b5"] },
      { text: "The bishop settles on the a2-g8 diagonal, back where the Italian bishop wanted to be, and Black has spent two moves on the queenside. That tension is the whole point of the Ruy Lopez.", fen: "r1bqkbnr/2pp1ppp/p1n5/1p2p3/B3P3/5N2/PPPP1PPP/RNBQK2R w KQkq b6 0 5", moves: ["Bb3"] },
    ],
    question: {
      "prompt": "In the Italian, why is the move Ng5 so dangerous for Black?",
      "options": [
        "It attacks f7, which only the king defends",
        "It attacks the queen",
        "It wins the bishop on c5"
      ],
      "answer_index": 0,
      "explain": "The bishop on c4 and the knight on g5 both hit f7. When two pieces attack a square that one piece defends, tactics appear."
    },
  },
  {
    id: "sicilian-defense",
    title: "The Sicilian Defense",
    summary: "Why Black answers e4 with c5, and what the open Sicilian looks like.",
    steps: [
      { text: "White takes the centre.", fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1", moves: ["e4"] },
      { text: "The Sicilian. Instead of copying with e5, Black hits d4 from the side and refuses to give White a symmetrical game.", fen: "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1", moves: ["c5"] },
      { text: "White develops and prepares d4.", fen: "rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq c6 0 2", moves: ["Nf3"] },
      { text: "Black's most popular reply, developing and covering d4 again.", fen: "rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2", moves: ["Nc6"] },
      { text: "White plays it anyway. This is the open Sicilian.", fen: "r1bqkbnr/pp1ppppp/2n5/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3", moves: ["d4"] },
      { text: "Black swaps a wing pawn for a centre pawn. That trade is the deal at the heart of the Sicilian: Black gives up a pawn far from the king and gets a centre pawn off the board.", fen: "r1bqkbnr/pp1ppppp/2n5/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq d3 0 3", moves: ["cxd4"] },
      { text: "White recaptures with the knight and gets more space and faster development, because Black spent the first move on c5 instead of on a piece. Black gets a half-open c-file and two pawns in the centre. Both sides have something to look forward to.", fen: "r1bqkbnr/pp1ppppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq - 0 4", moves: ["Nxd4"] },
      { text: "One way to handle the open Sicilian: fianchetto the bishop and aim it at d4.", fen: "r1bqkbnr/pp1ppppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq - 0 4", moves: ["g6"] },
      { text: "White develops and covers e4.", fen: "r1bqkbnr/pp1ppp1p/2n3p1/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq - 0 5", moves: ["Nc3"] },
      { text: "The bishop takes the long diagonal. This is the Dragon setup, and the bishop will be the star of Black's game.", fen: "r1bqkbnr/pp1ppp1p/2n3p1/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq - 1 5", moves: ["Bg7"] },
      { text: "White develops and defends the knight, which is the piece holding the extra space together.", fen: "r1bqk1nr/pp1pppbp/2n3p1/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq - 2 6", moves: ["Be3"] },
      { text: "Black develops and hits e4.", fen: "r1bqk1nr/pp1pppbp/2n3p1/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq - 3 6", moves: ["Nf6"] },
      { text: "White takes the diagonal toward f7 and starts looking at the black king. This is the shape of a Dragon middlegame: White attacks on the kingside, Black attacks on the queenside.", fen: "r1bqk2r/pp1pppbp/2n2np1/8/3NP3/2N1B3/PPP2PPP/R2QKB1R w KQkq - 4 7", moves: ["Bc4"] },
      { text: "The other main road. Black develops first and hits e4 immediately.", fen: "r1bqkbnr/pp1ppppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq - 0 4", moves: ["Nf6"] },
      { text: "White defends e4.", fen: "r1bqkb1r/pp1ppppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R w KQkq - 1 5", moves: ["Nc3"] },
      { text: "Black supports the centre and keeps the bishop's options open.", fen: "r1bqkb1r/pp1ppppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq - 2 5", moves: ["d6"] },
      { text: "White develops.", fen: "r1bqkb1r/pp2pppp/2np1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq - 0 6", moves: ["Bc4"] },
      { text: "Black builds the small pawn centre that defines the Scheveningen: d6 and e6 together, with the game to be decided by who handles the middle better.", fen: "r1bqkb1r/pp2pppp/2np1n2/8/2BNP3/2N5/PPP2PPP/R1BQK2R b KQkq - 1 6", moves: ["e6"] },
    ],
    question: {
      "prompt": "What does Black get in exchange for giving White more space in the open Sicilian?",
      "options": [
        "A half-open c-file and a centre pawn traded off",
        "The bishop pair",
        "A lead in development"
      ],
      "answer_index": 0,
      "explain": "Black swaps the c-pawn for White's d-pawn. White gets space and faster development; Black gets the c-file and a target on d4."
    },
  },
  {
    id: "french-caro-kann",
    title: "French and Caro-Kann",
    summary: "Two openings where Black lets White build a centre and then attacks it.",
    steps: [
      { text: "White starts in the centre.", fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1", moves: ["e4"] },
      { text: "The French Defence. Black does not fight for the centre yet; the pawn on e6 prepares d5 and keeps the position closed.", fen: "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1", moves: ["e6"] },
      { text: "White takes more space while it is free.", fen: "rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2", moves: ["d4"] },
      { text: "Now Black strikes at the head of the white centre. This is the whole French idea: let White build it, then hit it.", fen: "rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq d3 0 2", moves: ["d5"] },
      { text: "The advanced variation. White pushes past and gains space, and the pawn chain from b2 to e5 appears.", fen: "rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq d6 0 3", moves: ["e5"] },
      { text: "Black attacks the base of the chain, the pawn on d4, from the side. This is the standard plan against every pawn chain: hit the base, not the head.", fen: "rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3", moves: ["c5"] },
      { text: "White props the base up. The typical French position is on the board: White has more space, Black has a clear target and a clear plan.", fen: "rnbqkbnr/pp3ppp/4p3/2ppP3/3P4/8/PPP2PPP/RNBQKBNR w KQkq c6 0 4", moves: ["c3"] },
      { text: "The most popular move: defend e4 and press d5 at the same time.", fen: "rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq d6 0 3", moves: ["Nc3"] },
      { text: "The sharp answer. The bishop pins the knight, so the knight cannot really hold e4.", fen: "rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq - 1 3", moves: ["Bb4"] },
      { text: "White pushes past the pin and keeps the pawn on e4 protected by nothing at all, which is fine because nothing attacks it yet.", fen: "rnbqk1nr/ppp2ppp/4p3/3p4/1b1PP3/2N5/PPP2PPP/R1BQKBNR w KQkq - 2 4", moves: ["e5"] },
      { text: "Black hits d4 again, exactly as in the advanced variation.", fen: "rnbqk1nr/ppp2ppp/4p3/3pP3/1b1P4/2N5/PPP2PPP/R1BQKBNR b KQkq - 0 4", moves: ["c5"] },
      { text: "The solid way to defend e4: the knight on d2 does not block the c-pawn and does not get pinned.", fen: "rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq d6 0 3", moves: ["Nd2"] },
      { text: "Black plays the same strike at d4.", fen: "rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPPN1PPP/R1BQKBNR b KQkq - 1 3", moves: ["c5"] },
      { text: "Now the other half of the lesson.", fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1", moves: ["e4"] },
      { text: "The Caro-Kann. Black prepares d5 too, but keeps the c8 bishop's diagonal open, which is the practical difference from the French.", fen: "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1", moves: ["c6"] },
      { text: "White takes the centre.", fen: "rnbqkbnr/pp1ppppp/2p5/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2", moves: ["d4"] },
      { text: "Black challenges it.", fen: "rnbqkbnr/pp1ppppp/2p5/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq d3 0 2", moves: ["d5"] },
      { text: "White pushes past again.", fen: "rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq d6 0 3", moves: ["e5"] },
      { text: "The point of the Caro-Kann: the bishop develops outside the pawn chain before the pawns close the position. In the French this bishop stays locked in behind its own pawns for most of the game.", fen: "rnbqkbnr/pp2pppp/2p5/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3", moves: ["Bf5"] },
      { text: "The main Caro-Kann line.", fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1", moves: ["e4"] },
      { text: "Black prepares d5.", fen: "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1", moves: ["c6"] },
      { text: "White takes the centre.", fen: "rnbqkbnr/pp1ppppp/2p5/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2", moves: ["d4"] },
      { text: "Black challenges it.", fen: "rnbqkbnr/pp1ppppp/2p5/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq d3 0 2", moves: ["d5"] },
      { text: "White defends e4 and presses d5.", fen: "rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq d6 0 3", moves: ["Nc3"] },
      { text: "Black settles the centre.", fen: "rnbqkbnr/pp2pppp/2p5/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq - 1 3", moves: ["dxe4"] },
      { text: "White recaptures with the knight.", fen: "rnbqkbnr/pp2pppp/2p5/8/3Pp3/2N5/PPP2PPP/R1BQKBNR w KQkq - 0 4", moves: ["Nxe4"] },
      { text: "The bishop comes out with tempo, attacking the knight.", fen: "rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq - 0 4", moves: ["Bf5"] },
      { text: "The knight retreats and the bishop stays on a good diagonal. Black has an easy, solid game: a slower start in exchange for a good bishop, which is exactly the Caro-Kann trade.", fen: "rn1qkbnr/pp2pppp/2p5/5b2/3PN3/8/PPP2PPP/R1BQKBNR w KQkq - 1 5", moves: ["Ng3"] },
    ],
    question: {
      "prompt": "What is the practical difference between the French and the Caro-Kann for Black?",
      "options": [
        "In the Caro-Kann the light-squared bishop gets out before the pawns close",
        "The Caro-Kann avoids d5",
        "The French gives Black more space"
      ],
      "answer_index": 0,
      "explain": "Both prepare d5 and let White build a centre. In the Caro-Kann the bishop comes to f5 first, which is the whole reason many players prefer it."
    },
  },
  {
    "id": "popular-d4-openings",
    "title": "Popular 1.d4 Openings",
    "summary": "The Queen's Gambit Accepted, the Slav and the Queen's Gambit Declined, in the order the course takes them.",
    "steps": [
      {
        "text": "The other big first move. It is slower than e4 and the positions are richer in plans: White is not trying to mate in fifteen moves, White is trying to get a better structure.",
        "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        "moves": [
          "d4"
        ]
      },
      {
        "text": "Black's most solid answer, and the point of it is negative: it stops White from playing e4 with a pawn in the centre.",
        "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        "moves": [
          "d4",
          "d5"
        ]
      },
      {
        "text": "The Queen's Gambit. White puts a pawn on c4 and attacks d5 at once, because removing that pawn is what makes e4 possible. It is not really a gambit, since the c4 pawn is nearly always recovered. (The other popular plan here is the London system, Bf4 first.)",
        "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        "moves": [
          "d4",
          "d5",
          "c4"
        ]
      },
      {
        "text": "The first of the three answers, and the least common: Black takes the pawn. This is the Queen's Gambit Accepted. Black does not usually try to keep it, because holding on to c4 costs too much time. The idea is the other way round: give up the centre, open the d-file, and put pressure on d4.",
        "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        "moves": [
          "d4",
          "d5",
          "c4",
          "dxc4"
        ]
      },
      {
        "text": "a4 stops the one way Black would defend the extra pawn, which is b5.",
        "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        "moves": [
          "d4",
          "d5",
          "c4",
          "dxc4",
          "a4"
        ]
      },
      {
        "text": "So the bishop comes out while it still can, developing toward the centre.",
        "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        "moves": [
          "d4",
          "d5",
          "c4",
          "dxc4",
          "a4",
          "Bf5"
        ]
      },
      {
        "text": "And e3 prepares to take on c4 with the bishop and to hold d4. This is the main line: White gets the centre and the open lines, Black gets a free tempo or two of development. Giving up the centre is a real decision, which is why most players defend d5 instead.",
        "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        "moves": [
          "d4",
          "d5",
          "c4",
          "dxc4",
          "a4",
          "Bf5",
          "e3"
        ]
      },
      {
        "text": "The Slav. Black holds d5 with the c-pawn instead of the e-pawn, and the point is the bishop on c8: with e6 still unmade, the c8-h3 diagonal stays open.",
        "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        "moves": [
          "d4",
          "d5",
          "c4",
          "c6"
        ]
      },
      {
        "text": "Both sides develop toward the centre, and White plays Nc3 to add a third attacker to d5.",
        "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        "moves": [
          "d4",
          "d5",
          "c4",
          "c6",
          "Nf3",
          "Nf6",
          "Nc3"
        ]
      },
      {
        "text": "Now Black has a choice that names the opening. The Slav proper is developing the light-squared bishop before playing e6. The Semi-Slav is playing e6 and leaving the bishop at home. Order matters: if Black plays Bf5 at once, White has the trick cxd5.",
        "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        "moves": [
          "d4",
          "d5",
          "c4",
          "c6",
          "Nf3",
          "Nf6",
          "Nc3",
          "Bf5",
          "cxd5",
          "cxd5"
        ]
      },
      {
        "text": "Qb3 hits b7 and adds a second attacker to the d5 pawn at the same time. Black has to decide which one to defend, and there is no comfortable answer: b6 weakens the light squares, and the bishop has to go back to c8.",
        "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        "moves": [
          "d4",
          "d5",
          "c4",
          "c6",
          "Nf3",
          "Nf6",
          "Nc3",
          "Bf5",
          "cxd5",
          "cxd5",
          "Qb3",
          "Qb6"
        ]
      },
      {
        "text": "So Black tries Qb6, defending b7 and offering the queens. White takes the pawn on d5, and if Black trades queens, White has the in-between move Nf6+ before recapturing. White has won a pawn after all the trades, which is why the move order matters.",
        "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        "moves": [
          "d4",
          "d5",
          "c4",
          "c6",
          "Nf3",
          "Nf6",
          "Nc3",
          "Bf5",
          "cxd5",
          "cxd5",
          "Qb3",
          "Qb6",
          "Nxd5",
          "Qxb3",
          "Nf6+"
        ]
      },
      {
        "text": "So the correct Slav move order is to take on c4 first. Black gives up the centre but threatens to hold the pawn with b5.",
        "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        "moves": [
          "d4",
          "d5",
          "c4",
          "c6",
          "Nf3",
          "Nf6",
          "Nc3",
          "dxc4"
        ]
      },
      {
        "text": "a4 stops b5, exactly as in the Queen's Gambit Accepted, and Bf5 develops the bishop toward the centre and covers e4. e3 protects d4 and prepares to recapture on c4 with the bishop. That is the main line of the Slav.",
        "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        "moves": [
          "d4",
          "d5",
          "c4",
          "c6",
          "Nf3",
          "Nf6",
          "Nc3",
          "dxc4",
          "a4",
          "Bf5",
          "e3"
        ]
      },
      {
        "text": "The third and most popular answer: the Queen's Gambit Declined. Black defends d5 with the e-pawn and gets a rock-solid centre, at the price of the bishop on c8, which now has nowhere good to go.",
        "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        "moves": [
          "d4",
          "d5",
          "c4",
          "e6"
        ]
      },
      {
        "text": "Both sides develop knights toward the centre, and White pins with Bg5.",
        "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        "moves": [
          "d4",
          "d5",
          "c4",
          "e6",
          "Nc3",
          "Nf6",
          "Bg5"
        ]
      },
      {
        "text": "Be7 unpins, e3 holds the centre and opens the way for the other bishop, and Black castles. This is the classical Queen's Gambit Declined: cramped but solid, and the whole fight is about freeing that c8 bishop.",
        "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        "moves": [
          "d4",
          "d5",
          "c4",
          "e6",
          "Nc3",
          "Nf6",
          "Bg5",
          "Be7",
          "e3",
          "O-O"
        ]
      },
      {
        "text": "Here is the difference from e4 openings. After e4 e5, White's light-squared bishop goes to c4 and stares at f7. In d4 d5 that diagonal is blocked by Black's own pawn on d5, so the bishop wants the other one: b1-h7, which means Bd3, with the knight on f3 and castling. Black's matching plan is b6 and Bb7, to control the long diagonal and hold d5.",
        "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        "moves": [
          "d4",
          "d5",
          "c4",
          "e6",
          "Nc3",
          "Nf6",
          "Bg5",
          "Be7",
          "e3",
          "O-O",
          "Bd3"
        ]
      },
      {
        "text": "And if Black wants to sharpen it, the Queen's Gambit Declined can get very sharp indeed. Black can take on c4, give the centre away, and try to keep a pawn with b5. Then e4, b5, e5, h6, Bh4, g5: White attacks the pinned knight, Black attacks the pinning bishop, and both sides have to know the theory. This is the line where a careless move loses on the spot.",
        "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        "moves": [
          "d4",
          "d5",
          "c4",
          "e6",
          "Nc3",
          "Nf6",
          "Bg5",
          "dxc4",
          "e4",
          "b5",
          "e5",
          "h6",
          "Bh4",
          "g5"
        ]
      },
      {
        "text": "So the three answers to the Queen's Gambit, in the order the video takes them: take the pawn and give up the centre (Accepted), defend it with the c-pawn and keep the bishop's diagonal (Slav), or defend it with the e-pawn and accept a cramped but safe game (Declined). The Queen's Gambit Declined is the safety-first choice, and the fight in it is always the same: can White make e4 work, and can Black free the c8 bishop.",
        "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        "moves": [
          "d4",
          "d5",
          "c4",
          "e6",
          "Nc3",
          "Nf6",
          "Bg5",
          "Be7",
          "e3",
          "O-O"
        ]
      }
    ],
    "question": {
      "prompt": "The Queen's Gambit Declined. White has castled and the d5 pawn blocks the c4 diagonal. Where does the light-squared bishop belong?",
      "fen": "rnbq1rk1/ppp1bppp/4pn2/3p2B1/2PP4/2N1P3/PP3PPP/R2QKBNR w KQ - 1 6",
      "turn": "w",
      "options": [
        "Bd3, on the b1-h7 diagonal",
        "Bc4, aiming at f7",
        "b3 and Bb2, on the long diagonal"
      ],
      "answer_index": 0,
      "explain": "With d5 on the board the c4 diagonal is closed, so the bishop goes to d3, where it looks at h7 through the black king's future castled position. Black's answer is b6 and Bb7."
    }
  },
  {
    id: "nf6-dutch",
    title: "1...Nf6 and the Dutch",
    summary: "The Nimzo-Indian, the King's Indian, and the risky Dutch Defence.",
    steps: [
      { text: "White starts with the queen's pawn.", fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1", moves: ["d4"] },
      { text: "Black stops e4 with a piece instead of a pawn. This is the flexible way to meet d4, and it can lead to several different openings.", fen: "rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq d3 0 1", moves: ["Nf6"] },
      { text: "White takes more space.", fen: "rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 1 2", moves: ["c4"] },
      { text: "Black prepares to hit the centre with d5 or to pin on the queenside.", fen: "rnbqkb1r/pppppppp/5n2/8/2PP4/8/PP2PPPP/RNBQKBNR b KQkq c3 0 2", moves: ["e6"] },
      { text: "White develops and covers d5.", fen: "rnbqkb1r/pppp1ppp/4pn2/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 3", moves: ["Nc3"] },
      { text: "The Nimzo-Indian. The bishop pins the knight, so the knight cannot support e4. Notice Black is ready to castle after only three moves.", fen: "rnbqkb1r/pppp1ppp/4pn2/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq - 1 3", moves: ["Bb4"] },
      { text: "White prepares Bd3 and e4.", fen: "rnbqk2r/pppp1ppp/4pn2/8/1bPP4/2N5/PP2PPPP/R1BQKBNR w KQkq - 2 4", moves: ["e3"] },
      { text: "Black prepares to put the other bishop on b7, where it will add a second defender to e4 and look at the white king.", fen: "rnbqk2r/pppp1ppp/4pn2/8/1bPP4/2N1P3/PP3PPP/R1BQKBNR b KQkq - 0 4", moves: ["b6"] },
      { text: "White develops.", fen: "rnbqk2r/p1pp1ppp/1p2pn2/8/1bPP4/2N1P3/PP3PPP/R1BQKBNR w KQkq - 0 5", moves: ["Bd3"] },
      { text: "The bishop takes the long diagonal and eyes g2, which only the king defends.", fen: "rnbqk2r/p1pp1ppp/1p2pn2/8/1bPP4/2NBP3/PP3PPP/R1BQK1NR b KQkq - 1 5", moves: ["Bb7"] },
      { text: "White develops.", fen: "rn1qk2r/pbpp1ppp/1p2pn2/8/1bPP4/2NBP3/PP3PPP/R1BQK1NR w KQkq - 2 6", moves: ["Nf3"] },
      { text: "Black castles.", fen: "rn1qk2r/pbpp1ppp/1p2pn2/8/1bPP4/2NBPN2/PP3PPP/R1BQK2R b KQkq - 3 6", moves: ["O-O"] },
      { text: "White castles.", fen: "rn1q1rk1/pbpp1ppp/1p2pn2/8/1bPP4/2NBPN2/PP3PPP/R1BQK2R w KQ - 4 7", moves: ["O-O"] },
      { text: "The standard exchange. Black gives up the bishop pair to double White's pawns.", fen: "rn1q1rk1/pbpp1ppp/1p2pn2/8/1bPP4/2NBPN2/PP3PPP/R1BQ1RK1 b - - 5 7", moves: ["Bxc3"] },
      { text: "White recaptures. Black has the better pawn structure, White has the two bishops. Both sides know what they are playing for in the middlegame.", fen: "rn1q1rk1/pbpp1ppp/1p2pn2/8/2PP4/2bBPN2/PP3PPP/R1BQ1RK1 w - - 0 8", moves: ["bxc3"] },
      { text: "The other main answer. The queen defends the knight, so Black cannot double the pawns, and it also supports e4.", fen: "rnbqk2r/pppp1ppp/4pn2/8/1bPP4/2N5/PP2PPPP/R1BQKBNR w KQkq - 2 4", moves: ["Qc2"] },
      { text: "So Black takes the centre instead. The play becomes similar to a Queen's Gambit Declined, and e4 is hard to achieve.", fen: "rnbqk2r/pppp1ppp/4pn2/8/1bPP4/2N5/PPQ1PPPP/R1B1KBNR b KQkq - 3 4", moves: ["d5"] },
      { text: "The King's Indian Defence. Black lets White build a big centre and plans to attack it.", fen: "rnbqkb1r/pppppppp/5n2/8/2PP4/8/PP2PPPP/RNBQKBNR b KQkq c3 0 2", moves: ["g6"] },
      { text: "White takes the centre.", fen: "rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 3", moves: ["Nc3"] },
      { text: "The bishop fianchettoes and points straight at d4. Black will castle kingside and then play e5 or c5 against the white pawns; that is the plan from move two onward.", fen: "rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq - 1 3", moves: ["Bg7"] },
      { text: "One more way to meet d4, and the riskiest one in this lesson.", fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1", moves: ["d4"] },
      { text: "The Dutch Defence. Black takes e4 and starts a kingside attack, but it develops nothing and weakens the e8-h5 diagonal. White's simplest answer is g3 and Bg2, castling into a position where Black's king is the one that may suffer.", fen: "rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq d3 0 1", moves: ["f5"] },
    ],
    question: {
      "prompt": "In the Nimzo-Indian, why does Black give up the bishop for the knight on c3?",
      "options": [
        "To double White's pawns and get the better structure",
        "To win a pawn",
        "To open the h-file"
      ],
      "answer_index": 0,
      "explain": "Black gets the better pawn structure and a target on c3; White gets the two bishops. Both sides have a clear plan in the middlegame."
    },
  },
  {
    id: "gambits",
    title: "Gambits",
    summary: "The King's Gambit and the Danish Gambit: a pawn for time and lines.",
    steps: [
      { text: "A gambit is a gamble: material now for time, lines and an attack. If the defence holds, the missing material is what decides the game.", fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1", moves: ["e4"] },
      { text: "Black accepts the invitation to a classical game.", fen: "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1", moves: ["e5"] },
      { text: "The King's Gambit. White offers the f-pawn to pull the black pawn away from the centre and open the f-file.", fen: "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq e6 0 2", moves: ["f4"] },
      { text: "Black takes. Now the e1-h4 diagonal is open and Black is already threatening Qh4+.", fen: "rnbqkbnr/pppp1ppp/8/4p3/4PP2/8/PPPP2PP/RNBQKBNR b KQkq f3 0 2", moves: ["exf4"] },
      { text: "So White develops and covers h4 at the same time. The plan is to castle quickly and use the f-file, but the price is a permanently loose king.", fen: "rnbqkbnr/pppp1ppp/8/8/4Pp2/8/PPPP2PP/RNBQKBNR w KQkq - 0 3", moves: ["Nf3"] },
      { text: "The other way to offer material: hit the centre at once.", fen: "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq e6 0 2", moves: ["d4"] },
      { text: "Black takes.", fen: "rnbqkbnr/pppp1ppp/8/4p3/3PP3/8/PPP2PPP/RNBQKBNR b KQkq d3 0 2", moves: ["exd4"] },
      { text: "The Danish Gambit. White offers a second pawn to open the centre completely.", fen: "rnbqkbnr/pppp1ppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR w KQkq - 0 3", moves: ["c3"] },
      { text: "Black takes again, two pawns up.", fen: "rnbqkbnr/pppp1ppp/8/8/3pP3/2P5/PP3PPP/RNBQKBNR b KQkq - 0 3", moves: ["dxc3"] },
      { text: "White develops with a threat on f7.", fen: "rnbqkbnr/pppp1ppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR w KQkq - 0 4", moves: ["Bc4"] },
      { text: "Black grabs a third pawn, which is exactly what the gambit invites.", fen: "rnbqkbnr/pppp1ppp/8/8/2B1P3/2p5/PP3PPP/RNBQK1NR b KQkq - 1 4", moves: ["cxb2"] },
      { text: "White recaptures, and the bishops on b2 and c4 both point at the black king. Black is three pawns up and completely undeveloped, and White has every piece ready to attack. This is the position gambit players are looking for.", fen: "rnbqkbnr/pppp1ppp/8/8/2B1P3/8/Pp3PPP/RNBQK1NR w KQkq - 0 5", moves: ["Bxb2"] },
      { text: "The correct way for Black to give material back: return a pawn to get pieces out and close the diagonals.", fen: "rnbqkbnr/pppp1ppp/8/8/2B1P3/8/PB3PPP/RN1QK1NR b KQkq - 0 5", moves: ["d5"] },
      { text: "White takes, because a bishop on d5 in the middle of the board is exactly what the gambit player wants.", fen: "rnbqkbnr/ppp2ppp/8/3p4/2B1P3/8/PB3PPP/RN1QK1NR w KQkq d6 0 6", moves: ["Bxd5"] },
      { text: "The knight comes out and hits the bishop: Black's first piece is developed, and the bishop has to move again.", fen: "rnbqkbnr/ppp2ppp/8/3B4/4P3/8/PB3PPP/RN1QK1NR b KQkq - 0 6", moves: ["Nf6"] },
      { text: "Now the deflection. The black king is doing two jobs at once, guarding f7 and standing in front of the queen on d8, and the bishop can use that.", fen: "rnbqkb1r/ppp2ppp/5n2/3B4/4P3/8/PB3PPP/RN1QK1NR w KQkq - 1 7", moves: ["Bxf7+"] },
      { text: "The king has to take, since nothing else gets out of check.", fen: "rnbqkb1r/ppp2Bpp/5n2/8/4P3/8/PB3PPP/RN1QK1NR b KQkq - 0 7", moves: ["Kxf7"] },
      { text: "And the queen goes to the other bishop's line. Black has lost a queen for a bishop, which looks like the end of the game.", fen: "rnbq1b1r/ppp2kpp/5n2/8/4P3/8/PB3PPP/RN1QK1NR w KQ - 0 8", moves: ["Qxd8"] },
      { text: "It is not. The white queen has landed on d8 in line with the bishop on f8 and the rook on h8, and the bishop can step aside with check. The check and the attack on the queen are the same move.", fen: "rnbQ1b1r/ppp2kpp/5n2/8/4P3/8/PB3PPP/RN2K1NR b KQ - 0 8", moves: ["Bb4+"] },
      { text: "White blocks with the queen, which is the best White has: the queen leaves the rook's line and picks up a bishop on the way out.", fen: "rnbQ3r/ppp2kpp/5n2/8/1b2P3/8/PB3PPP/RN2K1NR w KQ - 1 9", moves: ["Qd2"] },
      { text: "The bishop takes the queen anyway.", fen: "rnb4r/ppp2kpp/5n2/8/1b2P3/8/PB1Q1PPP/RN2K1NR b KQ - 2 9", moves: ["Bxd2+"] },
      { text: "The knight recaptures.", fen: "rnb4r/ppp2kpp/5n2/8/4P3/8/PB1b1PPP/RN2K1NR w KQ - 0 10", moves: ["Nxd2"] },
      { text: "And the rook comes to e8. Both queens are gone, the material is level, and the wild part of the game is over. This is what a gambit looks like when the defence holds.", fen: "rnb4r/ppp2kpp/5n2/8/4P3/8/PB1N1PPP/R3K1NR b KQ - 0 10", moves: ["Re8"] },
      { text: "Not every gambit belongs to White. In the Budapest Gambit, Black gives up a pawn on move two to open lines for the queen and the dark-squared bishop and to hit White's centre.", fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1" },
      { text: "White takes the centre.", fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1", moves: ["d4"] },
      { text: "Black develops first.", fen: "rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq d3 0 1", moves: ["Nf6"] },
      { text: "White builds the big pawn centre.", fen: "rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 1 2", moves: ["c4"] },
      { text: "The gambit: the e-pawn is offered to blow the centre open.", fen: "rnbqkb1r/pppppppp/5n2/8/2PP4/8/PP2PPPP/RNBQKBNR b KQkq c3 0 2", moves: ["e5"] },
      { text: "The critical test is to take the pawn and hit the knight at the same time.", fen: "rnbqkb1r/pppp1ppp/5n2/4p3/2PP4/8/PP2PPPP/RNBQKBNR w KQkq e6 0 3", moves: ["dxe5"] },
      { text: "Black starts on the e5 pawn. The point of the gambit is activity and pressure, not the pawn itself.", fen: "rnbqkb1r/pppp1ppp/5n2/4P3/2P5/8/PP2PPPP/RNBQKBNR b KQkq - 0 3", moves: ["Ng4"] },
      { text: "White props the pawn up with the bishop.", fen: "rnbqkb1r/pppp1ppp/8/4P3/2P3n1/8/PP2PPPP/RNBQKBNR w KQkq - 1 4", moves: ["Bf4"] },
      { text: "A second attacker arrives.", fen: "rnbqkb1r/pppp1ppp/8/4P3/2P2Bn1/8/PP2PPPP/RN1QKBNR b KQkq - 2 4", moves: ["Nc6"] },
      { text: "White defends the pawn again and finishes developing.", fen: "r1bqkb1r/pppp1ppp/2n5/4P3/2P2Bn1/8/PP2PPPP/RN1QKBNR w KQkq - 3 5", moves: ["Nf3"] },
      { text: "A check on the b4-e1 diagonal. White can block with either knight.", fen: "r1bqkb1r/pppp1ppp/2n5/4P3/2P2Bn1/5N2/PP2PPPP/RN1QKB1R b KQkq - 4 5", moves: ["Bb4+"] },
      { text: "White picks the solid block and keeps the pawns together.", fen: "r1bqk2r/pppp1ppp/2n5/4P3/1bP2Bn1/5N2/PP2PPPP/RN1QKB1R w KQkq - 5 6", moves: ["Nbd2"] },
      { text: "The queen joins in: it lines up on the e-file behind the white king and adds a third attacker to e5.", fen: "r1bqk2r/pppp1ppp/2n5/4P3/1bP2Bn1/5N2/PP1NPPPP/R2QKB1R b KQkq - 6 6", moves: ["Qe7"] },
      { text: "White wants the knight on d2 unpinned, so a pawn comes to a3 and hits the bishop.", fen: "r1b1k2r/ppppqppp/2n5/4P3/1bP2Bn1/5N2/PP1NPPPP/R2QKB1R w KQkq - 7 7", moves: ["a3"] },
      { text: "Black ignores the threat completely. The knight takes the e5 pawn and the white king is suddenly short of squares.", fen: "r1b1k2r/ppppqppp/2n5/4P3/1bP2Bn1/P4N2/1P1NPPPP/R2QKB1R b KQkq - 0 7", moves: ["Ngxe5"] },
      { text: "White takes the bishop, and that loses on the spot. White was still fine after taking the knight and playing e3, but grabbing the bishop is fatal.", fen: "r1b1k2r/ppppqppp/2n5/4n3/1bP2B2/P4N2/1P1NPPPP/R2QKB1R w KQkq - 0 8", moves: ["axb4"] },
      { text: "Mate. The pawn on e2 is pinned by the queen, every square round the king is covered, and the knight on d3 cannot be taken by anything. A gambit wins by force against a greedy defender.", fen: "r1b1k2r/ppppqppp/2n5/4n3/1PP2B2/5N2/1P1NPPPP/R2QKB1R b KQkq - 0 8", moves: ["Nd3#"] },
    ],
    question: {
      "prompt": "Black to move. White has just taken the queen on d8. How does Black get a queen back?",
      "fen": "rnbQ1b1r/ppp2kpp/5n2/8/4P3/8/PB3PPP/RN2K1NR b KQ - 0 8",
      "turn": "b",
      "options": ["Bb4+", "Nxe4", "Bd6"],
      "answer_index": 0,
      "explain": "Bb4+ checks the king and moves the f8 bishop out of the way, so the rook on h8 attacks the white queen down the eighth rank. White has to answer the check first, and the queen is lost anyway."
    },
  },
  {
    id: "opening-traps",
    title: "Opening Traps",
    summary: "The copycat trap and how to avoid the traps you meet in the first moves.",
    steps: [
      { text: "Some players defend by copying every move, on the theory that a good move is good for both sides. The first trap in the video shows where that breaks down.", fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1", moves: ["e4"] },
      { text: "Black copies.", fen: "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1", moves: ["e5"] },
      { text: "White develops and attacks e5.", fen: "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq e6 0 2", moves: ["Nf3"] },
      { text: "Black copies again, the Russian game. This is a perfectly good defence when Black follows it up correctly.", fen: "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2", moves: ["Nf6"] },
      { text: "White takes the pawn, and now Black has a choice.", fen: "rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3", moves: ["Nxe5"] },
      { text: "The copycat move. Black takes back at once, and this is the mistake.", fen: "rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq - 0 3", moves: ["Nxe4"] },
      { text: "The point. The e-file has no pawns left, so the queen attacks the knight and it has nowhere comfortable to go.", fen: "rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPP1PPP/RNBQKB1R w KQkq - 0 4", moves: ["Qe2"] },
      { text: "Black tries to keep copying and defend the knight.", fen: "rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPPQPPP/RNB1KB1R b KQkq - 1 4", moves: ["Qe7"] },
      { text: "White simply takes it, and Black is a piece down. The correct move at move four was d6, the main line of the Russian game, which keeps the position solid.", fen: "rnb1kb1r/ppppqppp/8/4N3/4n3/8/PPPPQPPP/RNB1KB1R w KQkq - 2 5", moves: ["Qxe4"] },
      { text: "The solid alternative the video names is d6, hitting the knight before taking on e4. The copycat instead grabs the pawn, and that is where the trouble starts. Here Black tries to hold the material by protecting the knight with d5.", fen: "rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPPQPPP/RNB1KB1R b KQkq - 1 4", moves: ["d5"] },
      { text: "White keeps the queen defended and hits the knight again with d3. The knight has no comfortable square and Black is already on the edge of trouble.", fen: "rnbqkb1r/ppp2ppp/8/3pN3/4n3/8/PPPPQPPP/RNB1KB1R w KQkq - 0 5", moves: ["d3"] },
      { text: "Retreating the knight loses the queen by force: the knight on e5 steps aside with check and attacks the queen in the same move.", fen: "rnbqkb1r/ppp2ppp/8/3pN3/4n3/3P4/PPP1QPPP/RNB1KB1R b KQkq - 1 5", moves: ["Nf6"] },
      { text: "The discovered check. The queen on e2 now looks straight at the king, and the knight that moved is attacking the queen.", fen: "rnbqkb1r/ppp2ppp/5n2/3pN3/8/3P4/PPP1QPPP/RNB1KB1R w KQkq - 2 6", moves: ["Nc6+"] },
      { text: "Blocking does not help. The queen comes to e7 and the knight simply takes it.", fen: "rnbqkb1r/ppp2ppp/2N2n2/3p4/8/3P4/PPP1QPPP/RNB1KB1R b KQkq - 3 6", moves: ["Qe7"] },
      { text: "A queen for nothing, from a player who only wanted to copy. That is the whole lesson of the first trap.", fen: "rnb1kb1r/ppp1qppp/2N2n2/3p4/8/3P4/PPP1QPPP/RNB1KB1R w KQkq - 4 7", moves: ["Nxe7"] },
      {
        text: "The Caro-Kann is one of the soundest defences to e4, and it still contains a trap: not in the opening moves themselves, but in a developing move that looks completely natural.",
        fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
      },
      {
        text: "White takes the centre.",
        fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        moves: ["e4"],
      },
      {
        text: "The Caro-Kann. Black prepares d5 without blocking the light-squared bishop.",
        fen: "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1",
        moves: ["c6"],
      },
      {
        text: "White builds a big centre.",
        fen: "rnbqkbnr/pp1ppppp/2p5/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",
        moves: ["d4"],
      },
      {
        text: "Black hits it at once.",
        fen: "rnbqkbnr/pp1ppppp/2p5/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq d3 0 2",
        moves: ["d5"],
      },
      {
        text: "White defends e4 with a piece.",
        fen: "rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq d6 0 3",
        moves: ["Nc3"],
      },
      {
        text: "Black takes.",
        fen: "rnbqkbnr/pp2pppp/2p5/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq - 1 3",
        moves: ["dxe4"],
      },
      {
        text: "White recaptures with the knight, which now sits in the middle of the board.",
        fen: "rnbqkbnr/pp2pppp/2p5/8/3Pp3/2N5/PPP2PPP/R1BQKBNR w KQkq - 0 4",
        moves: ["Nxe4"],
      },
      {
        text: "The knight comes out to support the other one. Black's plan is to develop the second knight to f6 as well, so that whichever knight White takes, a knight takes back.",
        fen: "rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq - 0 4",
        moves: ["Nd7"],
      },
      {
        text: "The odd move. It blocks the light-squared bishop, which is why it is not a good move for its own sake, but it does set something up.",
        fen: "r1bqkbnr/pp1npppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq - 1 5",
        moves: ["Qe2"],
      },
      {
        text: "Black develops without asking what the white queen is doing. This is the losing move.",
        fen: "r1bqkbnr/pp1npppp/2p5/8/3PN3/8/PPP1QPPP/R1B1KBNR b KQkq - 2 5",
        moves: ["Ngf6"],
      },
      {
        text: "Mate. The queen pins the e7 pawn to the king, every square around the king is taken by one of Black's own pieces, and the knight on d6 cannot be captured. Smothered mate, in six moves.",
        fen: "r1bqkb1r/pp1npppp/2p2n2/8/3PN3/8/PPP1QPPP/R1B1KBNR w KQkq - 3 6",
        moves: ["Nd6#"],
      },
      {
        text: "What Black should have played: e6, opening the dark-squared bishop and making the smothered mate impossible. The white queen then simply looks badly placed, which is the point of the whole section: a trap is only worth playing when the position is good even if the opponent sees it.",
        fen: "r1bqkbnr/pp1npppp/2p5/8/3PN3/8/PPP1QPPP/R1B1KBNR b KQkq - 2 5",
        moves: ["e6"],
      },
      {
        text: "The Queen's Gambit Declined has a trap of its own, and this one catches White.",
        fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
      },
      {
        text: "White starts with the queen's pawn.",
        fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        moves: ["d4"],
      },
      {
        text: "Black takes the centre.",
        fen: "rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq d3 0 1",
        moves: ["d5"],
      },
      {
        text: "The Queen's Gambit.",
        fen: "rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq d6 0 2",
        moves: ["c4"],
      },
      {
        text: "Declined, in the solid way.",
        fen: "rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq c3 0 2",
        moves: ["e6"],
      },
      {
        text: "White develops and adds a defender for the c4 pawn.",
        fen: "rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 3",
        moves: ["Nc3"],
      },
      {
        text: "Black develops.",
        fen: "rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq - 1 3",
        moves: ["Nf6"],
      },
      {
        text: "The pin: the bishop hits the f6 knight, and behind it is the queen.",
        fen: "rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq - 2 4",
        moves: ["Bg5"],
      },
      {
        text: "Black defends d5 with the other knight instead of unpinning with Be7. The point is that the queen no longer defends d5, because a knight is in the way.",
        fen: "rnbqkb1r/ppp2ppp/4pn2/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR b KQkq - 3 4",
        moves: ["Nbd7"],
      },
      {
        text: "White takes, and Black recaptures.",
        fen: "r1bqkb1r/pppn1ppp/4pn2/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR w KQkq - 4 5",
        moves: ["cxd5"],
      },
      {
        text: "The pawn is back on d5, defended only by the knight on d7.",
        fen: "r1bqkb1r/pppn1ppp/4pn2/3P2B1/3P4/2N5/PP2PPPP/R2QKBNR b KQkq - 0 5",
        moves: ["exd5"],
      },
      {
        text: "White takes the pawn. It looks free, because the knight on f6 appears pinned to the queen.",
        fen: "r1bqkb1r/pppn1ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq - 0 6",
        moves: ["Nxd5"],
      },
      {
        text: "The knight is pinned to the queen, and it makes no difference: it can still take. This is the trap.",
        fen: "r1bqkb1r/pppn1ppp/5n2/3N2B1/3P4/8/PP2PPPP/R2QKBNR b KQkq - 0 6",
        moves: ["Nxd5"],
      },
      {
        text: "White takes the queen, which is what the pin promised.",
        fen: "r1bqkb1r/pppn1ppp/8/3n2B1/3P4/8/PP2PPPP/R2QKBNR w KQkq - 0 7",
        moves: ["Bxd8"],
      },
      {
        text: "The check comes first. The c3 knight is gone, so the diagonal to the king is open.",
        fen: "r1bBkb1r/pppn1ppp/8/3n4/3P4/8/PP2PPPP/R2QKBNR b KQkq - 0 7",
        moves: ["Bb4+"],
      },
      {
        text: "White has to block with the queen, and the king is left with d2 as its only square.",
        fen: "r1bBk2r/pppn1ppp/8/3n4/1b1P4/8/PP2PPPP/R2QKBNR w KQkq - 1 8",
        moves: ["Qd2"],
      },
      {
        text: "The bishop takes the queen with check.",
        fen: "r1bBk2r/pppn1ppp/8/3n4/1b1P4/8/PP1QPPPP/R3KBNR b KQkq - 2 8",
        moves: ["Bxd2+"],
      },
      {
        text: "The king recaptures.",
        fen: "r1bBk2r/pppn1ppp/8/3n4/3P4/8/PP1bPPPP/R3KBNR w KQkq - 0 9",
        moves: ["Kxd2"],
      },
      {
        text: "And the black king takes the bishop on d8. Count it up: Black has given a queen and taken a queen, and won a knight for a pawn.",
        fen: "r1bBk2r/pppn1ppp/8/3n4/3P4/8/PP1KPPPP/R4BNR b kq - 0 9",
        moves: ["Kxd8"],
      },
      {
        text: "One more trap, and this one is about the Queen's Gambit itself, which is not really a gambit at all: the c4 pawn is usually recovered. The trap comes when Black decides to keep it.",
        fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
      },
      {
        text: "White starts with the queen's pawn, and Black takes the centre.",
        fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        moves: ["d4"],
      },
      {
        text: "Black takes the centre.",
        fen: "rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq d3 0 1",
        moves: ["d5"],
      },
      {
        text: "The Queen's Gambit.",
        fen: "rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq d6 0 2",
        moves: ["c4"],
      },
      {
        text: "Black accepts the pawn.",
        fen: "rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq c3 0 2",
        moves: ["dxc4"],
      },
      {
        text: "White chooses the quiet e3 rather than the aggressive e4. Black's sound plan here is to develop the kingside and castle.",
        fen: "rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 3",
        moves: ["e3"],
      },
      {
        text: "Instead Black holds on to the extra pawn with b5, defending c4 with the b pawn.",
        fen: "rnbqkbnr/ppp1pppp/8/8/2pP4/4P3/PP3PPP/RNBQKBNR b KQkq - 0 3",
        moves: ["b5"],
      },
      {
        text: "White attacks the defender at once.",
        fen: "rnbqkbnr/p1p1pppp/8/1p6/2pP4/4P3/PP3PPP/RNBQKBNR w KQkq b6 0 4",
        moves: ["a4"],
      },
      {
        text: "Black props the pawn up again with c6, so the b5 pawn has a second defender.",
        fen: "rnbqkbnr/p1p1pppp/8/1p6/P1pP4/4P3/1P3PPP/RNBQKBNR b KQkq a3 0 4",
        moves: ["c6"],
      },
      {
        text: "White takes on b5, and Black has to recapture with the c pawn.",
        fen: "rnbqkbnr/p3pppp/2p5/1p6/P1pP4/4P3/1P3PPP/RNBQKBNR w KQkq - 0 5",
        moves: ["axb5"],
      },
      {
        text: "And that is the point: the c6 pawn is no longer on c6, so the diagonal from h1 to a8 has opened.",
        fen: "rnbqkbnr/p3pppp/2p5/1P6/2pP4/4P3/1P3PPP/RNBQKBNR b KQkq - 0 5",
        moves: ["cxb5"],
      },
      {
        text: "The queen comes to f3, and the rook on a8 is attacked with no good square to go to. The threat is to win it outright.",
        fen: "rnbqkbnr/p3pppp/8/1p6/2pP4/4P3/1P3PPP/RNBQKBNR w KQkq - 0 6",
        moves: ["Qf3"],
      },
      {
        text: "Black blocks the diagonal with the knight, which gives up a whole piece to save the rook.",
        fen: "rnbqkbnr/p3pppp/8/1p6/2pP4/4PQ2/1P3PPP/RNB1KBNR b KQkq - 1 6",
        moves: ["Nc6"],
      },
      {
        text: "The queen takes the knight with check, and Black has to block with the bishop, which finally lets the queen on d8 protect a8 again.",
        fen: "r1bqkbnr/p3pppp/2n5/1p6/2pP4/4PQ2/1P3PPP/RNB1KBNR w KQkq - 2 7",
        moves: ["Qxc6+"],
      },
      {
        text: "The bishop blocks and attacks the white queen. The rook is safe now, but Black has given a knight for nothing: this is what happens when you try to hold the c4 pawn in the Queen's Gambit.",
        fen: "r1bqkbnr/p3pppp/2Q5/1p6/2pP4/4P3/1P3PPP/RNB1KBNR b KQkq - 0 7",
        moves: ["Bd7"],
      },
    ],
    question: {
      "prompt": "White to move. Black has just recaptured on b5 with the c-pawn. How does White punish Black for holding on to the c4 pawn?",
      "fen": "rnbqkbnr/p3pppp/8/1p6/2pP4/4P3/1P3PPP/RNBQKBNR w KQkq - 0 6",
      "turn": "w",
      "options": ["Qf3", "Qd3", "Bd3"],
      "answer_index": 0,
      "explain": "The c6 pawn has left, so the h1-a8 diagonal is open and Qf3 hits the rook on a8. Black's only way to save it is to give up a knight with Nc6, so White wins a whole piece."
    },
  },
];

