// Level 4, topic 2 - "Choosing the Best Move".
// Rebuilt from the course videos: positions and moves come from the board frames.
export const choosingTheBestMove = [
  {
    "id": "how-to-choose-a-move",
    "title": "How to Choose a Move",
    "summary": "Look for the tactic, then ask what changed after every move.",
    "steps": [
      {
        "text": "A position where White is winning and the tactic is real: the rooks are doubled on the f-file and Black's king is the weaker one. Rxf7+ looks obvious and it is good.",
        "fen": "q1r3r1/p2n1pkp/1p2p3/2p1P3/2P2R2/P3Q3/1P1N2PP/5R1K w - - 0 1",
        "moves": [
          "Rxf7+"
        ]
      },
      {
        "text": "Black steps into the corner.",
        "fen": "q1r3r1/p2n1pkp/1p2p3/2p1P3/2P2R2/P3Q3/1P1N2PP/5R1K w - - 0 1",
        "moves": [
          "Rxf7+",
          "Kh8"
        ]
      },
      {
        "text": "And this is the mistake the lesson is built around. White has calculated that the knight on d7 can be won, so he takes it, and never asks what changed on the board after his last move.",
        "fen": "q1r3r1/p2n1pkp/1p2p3/2p1P3/2P2R2/P3Q3/1P1N2PP/5R1K w - - 0 1",
        "moves": [
          "Rxf7+",
          "Kh8",
          "Rxd7"
        ]
      },
      {
        "text": "What changed is the g-file. With the black king off g7, the rook on g8 now looks straight down at g2, and the queen on a8 joins it. Qxg2 is mate, and White has lost a position that was winning.",
        "fen": "q1r3r1/p2n1pkp/1p2p3/2p1P3/2P2R2/P3Q3/1P1N2PP/5R1K w - - 0 1",
        "moves": [
          "Rxf7+",
          "Kh8",
          "Rxd7",
          "Qxg2#"
        ]
      },
      {
        "text": "So back up. After Kh8, the question is not only what you can do but what your opponent can do, and the answer is mate on g2. White has to deal with that and keep the attack: Qh3 defends g2 and threatens mate of its own.",
        "fen": "q1r3r1/p2n1pkp/1p2p3/2p1P3/2P2R2/P3Q3/1P1N2PP/5R1K w - - 0 1",
        "moves": [
          "Rxf7+",
          "Kh8",
          "Qh3"
        ]
      },
      {
        "text": "Black has to stop it, and Nf8 is the only way to cover h7. Now White brings the other rook in with Re7, threatening Rxf8#: Black's pieces are all on the back rank and none of them can help.",
        "fen": "q1r3r1/p2n1pkp/1p2p3/2p1P3/2P2R2/P3Q3/1P1N2PP/5R1K w - - 0 1",
        "moves": [
          "Rxf7+",
          "Kh8",
          "Qh3",
          "Nf8",
          "Re7"
        ]
      },
      {
        "text": "A second position, and the same question with no tactics in sight. White is more active, and the tempting move is Qf3, hitting the rook on a8 and clearing the way for g4. Before playing it, ask what Black can do.",
        "fen": "r7/2qr3k/3pb1p1/p4pBp/Pp1b1P2/1P1P2QP/2P3P1/1KNR3R w - - 0 1"
      },
      {
        "text": "Qc3 is the answer. Black ignores the attacked rook, because the rook does not matter: the queen lands next to the white king, and there is no defence to Qb2 mate. A move that makes a threat is not the same as a move that answers your opponent's.",
        "fen": "r7/2qr3k/3pb1p1/p4pBp/Pp1b1P2/1P1P2QP/2P3P1/1KNR3R w - - 0 1",
        "moves": [
          "Qf3",
          "Qc3"
        ]
      },
      {
        "text": "So White has to see it first. Ne2 covers c3 and attacks the bishop on d4 at the same time, which is the move: defend and improve. Black saves the bishop with Bg7.",
        "fen": "r7/2qr3k/3pb1p1/p4pBp/Pp1b1P2/1P1P2QP/2P3P1/1KNR3R w - - 0 1",
        "moves": [
          "Ne2",
          "Bg7"
        ]
      },
      {
        "text": "And now Qf3 works, because the c3 square is covered. After Rc8 and the threat of Qc2, Rd2 holds everything together. Sometimes the right move is the patient one.",
        "fen": "r7/2qr3k/3pb1p1/p4pBp/Pp1b1P2/1P1P2QP/2P3P1/1KNR3R w - - 0 1",
        "moves": [
          "Ne2",
          "Bg7",
          "Qf3",
          "Rc8",
          "Rd2"
        ]
      },
      {
        "text": "A third position, and this one is an endgame. Material is level; Black's one weakness is the doubled pawns on c6 and c7, and the c6 pawn is the target. The tempting move is Ne5, hitting it at once.",
        "fen": "5bk1/2p2ppp/2p1pn2/3p4/2PP4/1P2PN2/2N1KPPP/8 w - - 0 1"
      },
      {
        "text": "But Ne5 lets Black play c5, and the doubled pawns are fixed: next comes cxd4 and Black's position is solid. If you attack a weakness before you have frozen it, the weakness often walks away.",
        "fen": "5bk1/2p2ppp/2p1pn2/3p4/2PP4/1P2PN2/2N1KPPP/8 w - - 0 1",
        "moves": [
          "Ne5",
          "c5"
        ]
      },
      {
        "text": "So the first move is c5, which freezes the c6 pawn and takes the square away from Black's own c-pawn. Now the target cannot move, and the knights can take their time.",
        "fen": "5bk1/2p2ppp/2p1pn2/3p4/2PP4/1P2PN2/2N1KPPP/8 w - - 0 1",
        "moves": [
          "c5"
        ]
      },
      {
        "text": "Nd7 tries to stop Ne5, but Nb4 attacks c6 anyway, and after Nb8 the last piece arrives: Ne5, and the c6 pawn falls. Freeze the weakness first, then attack it.",
        "fen": "5bk1/2p2ppp/2p1pn2/3p4/2PP4/1P2PN2/2N1KPPP/8 w - - 0 1",
        "moves": [
          "c5",
          "Nd7",
          "Nb4",
          "Nb8",
          "Ne5"
        ]
      }
    ],
    "question": {
      "prompt": "White is winning and has just played Rxf7+. Black replies Kh8. What should White do?",
      "fen": "q1r3rk/p2n1R1p/1p2p3/2p1P3/2P5/P3Q3/1P1N2PP/5R1K w - - 1 2",
      "turn": "w",
      "options": [
        "Qh3, defending g2 and threatening mate",
        "Rxd7, winning the knight while the rook is there",
        "Rf3, saving the rook and keeping the pressure"
      ],
      "answer_index": 0,
      "explain": "After Kh8 the rook on g8 and the queen on a8 both look at g2. Qh3 covers g2 and threatens mate on h7, so White keeps the attack and stops Black's."
    }
  },
  {
    id: "making-a-plan",
    title: "Making a Plan",
    summary: "When there is no tactic: find the worst piece and give it a job.",
    steps: [
      { text: "Material is level and nothing is hanging, so there is no tactic to find. Black has to make a plan. The first question the video asks is where the tension is: both sides are pushing on d4, and the white knight on f3 is the piece holding that square together.", fen: "3q1rk1/pp1bn1p1/2n1pb1p/3p4/3P4/2NBBNP1/PP1Q1P1P/3R1RK1 b - - 0 1" },
      { text: "Then look for the worst piece. Black's bishop on d7 defends e6 and does nothing else. The odd-looking Be8 starts a two-move plan: the bishop is heading for h5, where it will hit the knight on f3.", fen: "3q1rk1/pp1bn1p1/2n1pb1p/3p4/3P4/2NBBNP1/PP1Q1P1P/3R1RK1 b - - 0 1", moves: ["Be8"] },
      { text: "White takes the open file with the rook, which is what a good player does while waiting.", fen: "3qbrk1/pp2n1p1/2n1pb1p/3p4/3P4/2NBBNP1/PP1Q1P1P/3R1RK1 w - - 1 2", moves: ["Rfe1"] },
      { text: "There it is. From h5 the bishop hits the knight on f3, and nothing defends that knight, so White has to spend a move on it. The piece that was doing nothing is now the one making the threats.", fen: "3qbrk1/pp2n1p1/2n1pb1p/3p4/3P4/2NBBNP1/PP1Q1P1P/3RR1K1 b - - 2 2", moves: ["Bh5"] },
      { text: "White defends the knight and clears the d-file.", fen: "3q1rk1/pp2n1p1/2n1pb1p/3p3b/3P4/2NBBNP1/PP1Q1P1P/3RR1K1 w - - 3 3", moves: ["Be2"] },
      { text: "And the second worst piece follows: the knight on e7 comes to f5, where it eyes d4 and g3 and cannot be pushed away. Two small improving moves, and Black has a comfortable game with every piece working.", fen: "3q1rk1/pp2n1p1/2n1pb1p/3p3b/3P4/2N1BNP1/PP1QBP1P/3RR1K1 b - - 4 3", moves: ["Nf5"] },
      {
        "text": "A second position, and the same question: what is the plan? Both sides are fighting for d4 again. White has just played the odd-looking Bd3, which attacks the bishop on f5 and, more to the point, cuts the queen's line to d4. Before you plan anything, check the tactics, because the position is asking for one.",
        "fen": "r3k2r/1pp2pp1/p1nqpn1p/5b2/P2P4/2NB1N1P/1PP2PP1/R2Q1RK1 b kq - 0 1"
      },
      {
        "text": "The obvious move is the trap: if Black takes the pawn, the knight comes back, the queen takes the knight, and then Bb5+ arrives. The bishop leaves d3, the d-file opens, and the white queen on d1 is suddenly looking straight at the black queen on d4. Black loses the queen. Taking on d4 is not available, so the plan has to be something else.",
        "fen": "r3k2r/1pp2pp1/p1nqpn1p/5b2/P2P4/2NB1N1P/1PP2PP1/R2Q1RK1 b kq - 0 1",
        "moves": [
          "Nxd4",
          "Nxd4",
          "Qxd4",
          "Bb5+"
        ]
      },
      {
        "text": "There are two ways to play it. The safe way is to take the bishop on d3 and castle kingside, and the position stays solid. The better way is to notice that every black minor piece is already developed and the queen is active on d6, which means the king can go to the other side.",
        "fen": "r3k2r/1pp2pp1/p1nqpn1p/5b2/P2P4/2NB1N1P/1PP2PP1/R2Q1RK1 b kq - 0 1",
        "moves": [
          "O-O-O"
        ]
      },
      {
        "text": "Castling queenside turns the tactic around: now Nxd4 really is a threat, because the bishop can no longer come to b5 with check. White has to spend a move on defence, and the knight goes to e2 to hold d4.",
        "fen": "r3k2r/1pp2pp1/p1nqpn1p/5b2/P2P4/2NB1N1P/1PP2PP1/R2Q1RK1 b kq - 0 1",
        "moves": [
          "O-O-O",
          "Ne2"
        ]
      },
      {
        "text": "When the kings are on opposite sides, both players should attack as hard as they can against the enemy king, and the pawns are the way in. g5 starts the storm: the white pawn on h3 is a hook, and Black is going to rip the lines open around it.",
        "fen": "r3k2r/1pp2pp1/p1nqpn1p/5b2/P2P4/2NB1N1P/1PP2PP1/R2Q1RK1 b kq - 0 1",
        "moves": [
          "O-O-O",
          "Ne2",
          "g5"
        ]
      },
      {
        "text": "White has no time to do the same on the other wing. c3 holds d4 and prepares b4, which is the right idea and a move too slow.",
        "fen": "r3k2r/1pp2pp1/p1nqpn1p/5b2/P2P4/2NB1N1P/1PP2PP1/R2Q1RK1 b kq - 0 1",
        "moves": [
          "O-O-O",
          "Ne2",
          "g5",
          "c3"
        ]
      },
      {
        "text": "g4 hits the knight on f3 and the pawn on h3 at the same time, and the next move opens a file against the king. Black's pieces were better placed for this race, which is why the plan was castling queenside in the first place.",
        "fen": "r3k2r/1pp2pp1/p1nqpn1p/5b2/P2P4/2NB1N1P/1PP2PP1/R2Q1RK1 b kq - 0 1",
        "moves": [
          "O-O-O",
          "Ne2",
          "g5",
          "c3",
          "g4"
        ]
      },
      {
        "text": "A third position, and this time the plan is an endgame one. Material is level and nothing is loose, so there is no tactic to look for. Look instead at what cannot change. Black's pawns on a5, c5 and e5 cannot move at all: White's pawns on a4, c4 and e4 are standing right in front of them, and every one of those black pawns is on a dark square. That makes them fixed targets for White's dark-squared bishop, and it leaves Black's bishop stuck behind its own pawns. White's pawns are all on light squares, where the black bishop can never touch them.",
        "fen": "5bk1/1q5p/6p1/p1p1p3/P1P1P3/3Q2P1/5BKP/8 w - - 0 1"
      },
      {
        "text": "So the plan is to trade queens and take the position down to the ending where the dark squares matter. Qd5+ forces it. Note the recapture: cxd5 lets Black play c4, the bishop comes alive and Black has chances. exd5 is the move, keeping the c-pawn where it blocks the c5 pawn and leaves the bishop shut in.",
        "fen": "5bk1/1q5p/6p1/p1p1p3/P1P1P3/3Q2P1/5BKP/8 w - - 0 1",
        "moves": [
          "Qd5+",
          "Qxd5",
          "exd5"
        ]
      },
      {
        "text": "White is already threatening Be1 and Bb4, hitting a5 and c5 together, so Black has to answer that first. Bd6 defends both pawns and keeps an eye on c7, from where the bishop can look after a5 as well.",
        "fen": "5bk1/1q5p/6p1/p1p1p3/P1P1P3/3Q2P1/5BKP/8 w - - 0 1",
        "moves": [
          "Qd5+",
          "Qxd5",
          "exd5",
          "Bd6"
        ]
      },
      {
        "text": "The king is the next piece to improve. Kf3, Kf7, Ke4, Kf6: both kings come to the middle, but White's arrives on a square where it attacks e5, and Black's can only hold things together.",
        "fen": "5bk1/1q5p/6p1/p1p1p3/P1P1P3/3Q2P1/5BKP/8 w - - 0 1",
        "moves": [
          "Qd5+",
          "Qxd5",
          "exd5",
          "Bd6",
          "Kf3",
          "Kf7",
          "Ke4",
          "Kf6"
        ]
      },
      {
        "text": "Now the bishop. Be1 threatens b4, Black has to answer with Bc7, and then Bc3 hits a5 and e5 at the same time. Black's bishop is tied to c7 because it has to cover both, and the black king cannot move without losing one of the pawns. Two weaknesses, one bishop: that is how a level ending is won.",
        "fen": "5bk1/1q5p/6p1/p1p1p3/P1P1P3/3Q2P1/5BKP/8 w - - 0 1",
        "moves": [
          "Qd5+",
          "Qxd5",
          "exd5",
          "Bd6",
          "Kf3",
          "Kf7",
          "Ke4",
          "Kf6",
          "Be1",
          "Bc7",
          "Bc3"
        ]
      },
      {
        "text": "Black can only wait, and the waiting moves run out. h6 is one. White waits too, with h3, and now Black has to find another move.",
        "fen": "5bk1/1q5p/6p1/p1p1p3/P1P1P3/3Q2P1/5BKP/8 w - - 0 1",
        "moves": [
          "Qd5+",
          "Qxd5",
          "exd5",
          "Bd6",
          "Kf3",
          "Kf7",
          "Ke4",
          "Kf6",
          "Be1",
          "Bc7",
          "Bc3",
          "h6",
          "h3"
        ]
      },
      {
        "text": "h5 stops White playing h5 himself, so White simply freezes the kingside with h4. Black's pawns cannot move, the bishop cannot move without giving up a pawn, and the king cannot move either. Black is in zugzwang.",
        "fen": "5bk1/1q5p/6p1/p1p1p3/P1P1P3/3Q2P1/5BKP/8 w - - 0 1",
        "moves": [
          "Qd5+",
          "Qxd5",
          "exd5",
          "Bd6",
          "Kf3",
          "Kf7",
          "Ke4",
          "Kf6",
          "Be1",
          "Bc7",
          "Bc3",
          "h6",
          "h3",
          "h5",
          "h4"
        ]
      },
      {
        "text": "From here it is a matter of technique, and the technique is Bxe5+. The black king cannot cover e5 and g5 at the same time, so after the bishop takes the pawn, hxg5+ follows and the white king walks in. The d5 pawn, passed and protected by the king, wins the game on its own. That is what the whole plan was for: trade queens, fix the targets, improve every piece, and only then take something.",
        "fen": "5bk1/1q5p/6p1/p1p1p3/P1P1P3/3Q2P1/5BKP/8 w - - 0 1",
        "moves": [
          "Qd5+",
          "Qxd5",
          "exd5",
          "Bd6",
          "Kf3",
          "Kf7",
          "Ke4",
          "Kf6",
          "Be1",
          "Bc7",
          "Bc3",
          "h6",
          "h3",
          "h5",
          "h4"
        ]
      }
    ],
    question: {
      "prompt": "Black's bishop on d7 is the worst piece on the board. What is the two-move plan that improves it and attacks the knight on f3?",
      "fen": "3q1rk1/pp1bn1p1/2n1pb1p/3p4/3P4/2NBBNP1/PP1Q1P1P/3R1RK1 b - - 0 1",
      "turn": "b",
      "options": [
        "Be8, then Bh5",
        "Rc8, then Rd8",
        "Ne7, then Nf5"
      ],
      "answer_index": 0,
      "explain": "The bishop was only guarding e6. Be8 is the first step of a two-move plan that puts it on h5, where it hits the knight on f3, the piece holding d4 together. The knight on e7 comes to f5 afterwards."
    },
  },
    {
      id: "positional-play",
      title: "Positional Play",
      summary: "Two positional habits that win games without a single tactic: improve your worst piece, and trade it for one of their good ones.",
      steps: [
      {
        text: "Black is cramped here and there is no tactic to find, which is exactly when a plan is needed. The way to find one is to look for the piece doing the least. The knights are working, the bishop on d6 is well placed, and the bishop on e8 does nothing at all: it is not defending anything and it is in the way of the rooks.",
        fen: "2r1brk1/pp1nq1pp/2pb1n2/3p1p2/3P4/1P2PNP1/PB1NQBPP/R3R1K1 b - - 0 1",
      },
      {
        text: "So it goes to h5. From there it pins the knight on f3 to the queen on e2, it lets the rooks look at each other, and it leaves the e8 square free for a rook on the half-open e-file. The worst piece has become a good one.",
        fen: "2r1brk1/pp1nq1pp/2pb1n2/3p1p2/3P4/1P2PNP1/PB1NQBPP/R3R1K1 b - - 0 1",
        moves: ["Bh5"],
      },
      {
        text: "White centralises the queen, which unpins the knight and hits the pawn on f5.",
        fen: "2r2rk1/pp1nq1pp/2pb1n2/3p1p1b/3P4/1P2PNP1/PB1NQBPP/R3R1K1 w - - 1 2",
        moves: ["Qd3"],
      },
      {
        text: "The knight goes to e4, in the middle of the board. It blocks the queen's aim at f5, it cannot be pushed away easily, and f6 is now free for another piece. Two small improving moves, and the cramped side has a comfortable game: that is what positional play looks like.",
        fen: "2r2rk1/pp1nq1pp/2pb1n2/3p1p1b/3P4/1P1QPNP1/PB1N1BPP/R3R1K1 b - - 2 2",
        moves: ["Ne4"],
      },
        {
          text: "White has the pawn chain from b2 to e5 and more space, and the bishop on d3 looks down the b1 to h7 diagonal at the black king. Black is the cramped side, and the cure for a cramped position is to find the piece that does less than its opposite number. Here it is the light-squared bishop on b7: its own pawn on d5 shuts it in.",
          fen: "rn1q1rk1/pb1nbppp/1p2p3/2pp4/3P4/P1PBNN2/1P3PPP/R1BQ1RK1 b - - 0 1",
          highlight: ["b7","d5","d3"],
        },
        {
          text: "So Black offers to trade it for the bishop that is doing all the work. The bishop goes to a6, where it can be taken, and Black is happy if it is.",
          fen: "rn1q1rk1/pb1nbppp/1p2p3/2pp4/3P4/P1PBNN2/1P3PPP/R1BQ1RK1 b - - 0 1",
          moves: ["Ba6"],
          highlight: ["a6","d3"],
        },
        {
          text: "White takes, because a bishop staring at h7 is worth more than a bishop with nowhere to go. That is the whole point of the trade: the material stays level, but the pieces left on the board suit Black better.",
          fen: "rn1q1rk1/p2nbppp/bp2p3/2pp4/3P4/P1PBNN2/1P3PPP/R1BQ1RK1 w - - 1 2",
          moves: ["Bxa6"],
        },
        {
          text: "Black recaptures with the knight from b8. The knight on a6 is not a good piece, but the pressure on the kingside is gone: there is no light-squared bishop on the b1 to h7 diagonal any more.",
          fen: "rn1q1rk1/p2nbppp/Bp2p3/2pp4/3P4/P1P1NN2/1P3PPP/R1BQ1RK1 b - - 0 2",
          moves: ["Nxa6"],
        },
        {
          text: "White attacks the knight with the queen, so Black has to decide where it goes. c7 is safe but passive.",
          fen: "r2q1rk1/p2nbppp/np2p3/2pp4/3P4/P1P1NN2/1P3PPP/R1BQ1RK1 w - - 0 3",
          moves: ["Qe2"],
          highlight: ["a6","e2"],
        },
        {
          text: "The answer is to go backwards. Nab8 looks like a wasted move, and it is not: from b8 the knight is heading for c6, where it hits the white centre, and that is worth a move that looks bad. Judge the plan, not the move.",
          fen: "r2q1rk1/p2nbppp/np2p3/2pp4/3P4/P1P1NN2/1P2QPPP/R1B2RK1 b - - 1 3",
          moves: ["Nab8"],
          highlight: ["b8","c6"],
        },
      {
        text: "White is comfortable here: Black's c pawns are doubled, the bishop on f3 points straight at the weak c6 pawn, and White only has to finish developing and take the centre. The good plan is to play d3 first, opening the dark-squared bishop, and only then c3 and d4.",
        fen: "r1bq2k1/p1p2ppp/2p1r3/1pb5/8/5B2/PPPP1PPP/R1BQ1RK1 w - - 0 1",
      },
      {
        text: "The tempting shortcut is c3 at once, threatening d4, which would hit the bishop on c5 and take over the centre. But look at what the c2 pawn was doing: it covered d3. Push it to c3 and d3 is a hole.",
        fen: "r1bq2k1/p1p2ppp/2p1r3/1pb5/8/5B2/PPPP1PPP/R1BQ1RK1 w - - 0 1",
        moves: ["c3"],
      },
      {
        text: "Black takes the hole at once. The queen on d3 stops d4 for good, because the pawn cannot jump over it, and from there the queen dominates the whole position. Every pawn push gives up squares as well as taking them, and this is what it costs.",
        fen: "r1bq2k1/p1p2ppp/2p1r3/1pb5/8/2P2B2/PP1P1PPP/R1BQ1RK1 b - - 0 1",
        moves: ["Qd3"],
      },
      ],
      question: {
        prompt: "Your pieces are worse than your opponent's and you have less space. What is the most reliable way to improve your position?",
        options: ["Trade your bad piece for one of their good ones","Attack at once, before they finish developing","Push pawns on the wing to gain space"],
        answer_index: 0,
        explain: "With less space, every trade of your worst piece for one of their best makes the position easier to play. Attacking from a cramped position usually just creates weaknesses.",
      },
    },
  {
    "id": "good-and-bad-pieces",
    "title": "Good and Bad Pieces",
    "summary": "The same piece can be worth a lot or almost nothing, depending on the square.",
    "steps": [
      {
        "text": "Material is level here, and the two rooks are the whole story. White's rook on d1 sits on the only open file and looks straight into Black's camp. Black's rook on e8 defends its own pawns and attacks nothing.",
        "fen": "4r1k1/p1p3p1/Pp3p1p/1P2p2P/2P3P1/4P3/5P2/3R2K1 w - - 0 1"
      },
      {
        "text": "White puts the rook on the seventh rank. Now it hits c7 and g7 at the same time, and Black has to defend both.",
        "fen": "4r1k1/p1p3p1/Pp3p1p/1P2p2P/2P3P1/4P3/5P2/3R2K1 w - - 0 1",
        "moves": [
          "Rd7"
        ]
      },
      {
        "text": "So the black rook is pushed back to the passive job of guarding c7. That is a good piece against a bad one: the white rook does two jobs, the black rook does one, and Black has no way to change it. White's plan from here is the simplest one on the board: bring the king to b7, take on a7, and run the a-pawn in.",
        "fen": "4r1k1/p1pR2p1/Pp3p1p/1P2p2P/2P3P1/4P3/5P2/6K1 b - - 1 1",
        "moves": [
          "Rc8"
        ]
      },
      {
        "text": "A different position, and the same question. Black's first instinct is to hit the bishop on c4 with the knight: Na5 attacks it, and if White takes, the pawns in front of the king come apart. It looks active, and it is the move most players make.",
        "fen": "r1b1r1k1/1pqpbppp/p1n1p3/2p1P3/2B2B2/P1PP1N2/1P2QPPP/3R1RK1 b - - 0 1",
        "moves": [
          "Na5"
        ]
      },
      {
        "text": "White simply steps the bishop back to a2, where it is still a good piece: it looks down the a2-g8 diagonal, and once the d3 pawn moves it will point at the black king along b1-h7. The knight, though, has left c6, where it controlled the centre, and landed on the rim with half the squares it had a move ago and nothing to do. One move turned a good piece into a bad one.",
        "fen": "r1b1r1k1/1pqpbppp/p1n1p3/2p1P3/2B2B2/P1PP1N2/1P2QPPP/3R1RK1 b - - 0 1",
        "moves": [
          "Na5",
          "Ba2"
        ]
      },
      {
        "text": "So what should Black have played? Look for the piece that is doing nothing, and here it is the bishop on c8, which has not moved all game. The move is b5: it attacks the bishop and gains a tempo, it takes queenside space, and it opens b7 for that bishop.",
        "fen": "r1b1r1k1/1pqpbppp/p1n1p3/2p1P3/2B2B2/P1PP1N2/1P2QPPP/3R1RK1 b - - 0 1",
        "moves": [
          "b5"
        ]
      },
      {
        "text": "After the bishop steps back to a2, Black plays Bb7. Now the bishop sits on the long h1-a8 diagonal, one of the best pieces on the board, and the rooks are connected. Nothing was won and nothing was lost, but Black's worst piece became a good one, and the whole position is easier to play.",
        "fen": "r1b1r1k1/1pqpbppp/p1n1p3/2p1P3/2B2B2/P1PP1N2/1P2QPPP/3R1RK1 b - - 0 1",
        "moves": [
          "b5",
          "Ba2",
          "Bb7"
        ]
      },
      {
        "text": "One more position, and this time the question is for both sides. Both light-squared bishops are good: Black's on d7 looks down two long diagonals, a4-e8 and h3-c8, and White's on f3 points at the weak b7 pawn. White's dark-squared bishop on c3 defends two pawns but is shut in by them. The worst piece on the board is Black's knight on d8, stuck on the back rank with only c6 and e6 to go to.",
        "fen": "3n4/1p1b1p1k/p5p1/P5Pp/3P3P/2B2B2/8/6K1 w - - 0 1"
      },
      {
        "text": "White to move, and d5 takes both of those squares away: the pawn now covers c6 and e6, so the knight has no legal move at all. The same move opens the diagonal of the bishop on c3, so Bf6 is coming, and the knight has nowhere to run.",
        "fen": "3n4/1p1b1p1k/p5p1/P5Pp/3P3P/2B2B2/8/6K1 w - - 0 1",
        "moves": [
          "d5"
        ]
      },
      {
        "text": "Black has to give the knight a square, and the only way is to move the f7 pawn. After f5, White takes it in passing: gxf6, and White's pawns on f6 and d5 are both deep in Black's half.",
        "fen": "3n4/1p1b1p1k/p5p1/P5Pp/3P3P/2B2B2/8/6K1 w - - 0 1",
        "moves": [
          "d5",
          "f5",
          "gxf6"
        ]
      },
      {
        "text": "The last touch is d6, which clears d5 and gives the bishop on f3 its diagonal back, with b7 still in its sights. Two active bishops and an extra pawn: that is what good pieces are worth.",
        "fen": "3n4/1p1b3k/p4Pp1/P2P3p/7P/2B2B2/8/6K1 b - - 0 2"
      }
    ],
    "question": {
      "prompt": "White to move. Black's knight on d8 has only c6 and e6. How does White paralyse it?",
      "fen": "3n4/1p1b1p1k/p5p1/P5Pp/3P3P/2B2B2/8/6K1 w - - 0 1",
      "turn": "w",
      "options": [
        "d5, taking both squares away from the knight",
        "Bf6 at once, hitting the back rank",
        "d6, pushing past the knight"
      ],
      "answer_index": 0,
      "explain": "d5 covers c6 and e6, so the knight has no move left, and the same push opens the c3 bishop's diagonal. Black has to play ...f5 to make room, and then gxf6 wins a pawn."
    }
  },
  {
    id: "playing-a-bad-position",
    title: "Playing a Bad Position",
    summary: "What to do when the position is bad: do not make it worse, and do not be too proud to play an ugly move.",
    steps: [
      { text: "White's queen on g4 hits the g6 pawn, and Black has no comfortable way to defend it. In the video the two choices are pushing the pawn to g6 or stepping the king to f8. Pushing the pawn looks natural, and this is the position after g6.", fen: "r1b1k1nr/pp3p1p/2n1p1p1/q2pP3/2pP2QP/P1P5/2PB1PP1/R3KBNR w - - 0 1" },
      { text: "And this is why it is a decision and not a reflex. The pawn on g6 no longer covers f6 or h6, so the dark squares around the king are weaker, and the black bishop is on c8, not on the dark squares where it could help. White has a pawn on h4, and now it becomes a hook: h5 attacks the g6 pawn and threatens to open the h-file with hxg6 for the rook on h1.", fen: "r1b1k1nr/pp3p1p/2n1p1p1/q2pP3/2pP2QP/P1P5/2PB1PP1/R3KBNR w - - 0 1", moves: ["h5"] },
      { text: "The video's point: when you are worse, the first rule is not to make it worse. The king move to f8 loses the right to castle, which looks terrible, but it keeps every pawn where it is, in a position where the centre is closed and the king is in no immediate danger. The ugly move is the better one.", fen: "r1b1k1nr/pp3p1p/2n1p1p1/q2pP2P/2pP2Q1/P1P5/2PB1PP1/R3KBNR b - - 0 1" },
      { text: "A different kind of bad position: White is short of space. The black pawn on d4 takes squares away from the bishop on b2 and leaves the knight on c2 with nothing to do, while Black's pieces move around freely. The d4 pawn is the cause of the problem, and the c5 pawn is what defends it.", fen: "r2qr1k1/pp2bppp/2n1bn2/2p5/2Pp4/1P1P1NP1/PBNQ1PBP/R3R1K1 w - - 0 1" },
      { text: "So White attacks the defender rather than the pawn itself: b4 hits the c5 pawn, the piece holding d4 together.", fen: "r2qr1k1/pp2bppp/2n1bn2/2p5/2Pp4/1P1P1NP1/PBNQ1PBP/R3R1K1 w - - 0 1", moves: ["b4"] },
      { text: "If Black takes it, the centre collapses: after cxb4 the knight takes on d4, regaining the pawn and opening the long diagonal for the bishop on g2.", fen: "r2qr1k1/pp2bppp/2n1bn2/2p5/2Pp4/1P1P1NP1/PBNQ1PBP/R3R1K1 w - - 0 1", moves: ["b4","cxb4","Nfxd4"] },
      { text: "If Black holds the pawn with b6, the light squares around it get weaker and the knight on c6 loses the pawn that was guarding it. b5 drives the knight back to a5, and then the other knight goes to g5: it attacks the bishop on e6, and with the bishop on g2 the rook on a8 is under fire as well.", fen: "r2qr1k1/pp2bppp/2n1bn2/2p5/2Pp4/1P1P1NP1/PBNQ1PBP/R3R1K1 w - - 0 1", moves: ["b4","b6","b5","Na5","Ng5"] },
      { text: "Black's best is Qd7: the rooks are connected and Bh3 is coming, to trade off the bishop that is doing the damage.", fen: "r2qr1k1/pp2bppp/2n1bn2/2p5/2Pp4/1P1P1NP1/PBNQ1PBP/R3R1K1 w - - 0 1", moves: ["b4","b6","b5","Na5","Ng5","Qd7"] },
      { text: "White keeps adding pieces. Ba3 brings the passive bishop into the game and puts the c5 pawn under real pressure, the pawn that holds Black's centre together. Fighting the space advantage and waking up the passive pieces is what turned this position around: White has the initiative on the queenside without having won anything.", fen: "r2qr1k1/pp2bppp/2n1bn2/2p5/2Pp4/1P1P1NP1/PBNQ1PBP/R3R1K1 w - - 0 1", moves: ["b4","b6","b5","Na5","Ng5","Qd7","Ba3"] },
      { text: "This is the third position in the video, and it is bad for Black: less space, the king stuck in the centre, a rook on the open e-file looking at it, and the dark-squared bishop on f8 with no way out. Castling queenside is the plan, but the f7 pawn falls to a bishop as soon as Black does it.", fen: "r3kb1r/ppqn2pb/2p1Nn1p/8/3P3P/6N1/PPP2PP1/R1BQR1K1 b - - 0 1" },
      { text: "Black's queen is attacked, and moving it lets White's rook on e1 through: after Qb6 the knight steps to c7 with check, forking the check on the king and the rook on a8. Black's king is left in the middle, White gets the material back and keeps the attack. The natural ...e6 was the losing move.", fen: "r3kb1r/ppqn2pb/2p1Nn1p/8/3P3P/6N1/PPP2PP1/R1BQR1K1 b - - 0 1", moves: ["Qb6","Nc7+"] },
      { text: "So the video goes back to the position before ...e6. Black's problems are all in one place: White has more space, the rook on e1 points at the king on the open file, the bishop on f8 has no good square, and castling queenside would leave f7 hanging to the bishop. The natural ...e6 is exactly what White wants, as the previous steps showed.", fen: "r3kb1r/ppqnpppb/2p2n1p/8/2BP1N1P/6N1/PPP2PP1/R1BQR1K1 b - - 0 1" },
      { text: "Bronstein's answer is the move nobody wants to play: the bishop on h7, his best piece, buries itself on g8. It defends f7, and that is the whole problem solved, because now Black can castle queenside and get the king out of the centre. The move that works is the move to play, however ugly it looks.", fen: "r3kb1r/ppqnpppb/2p2n1p/8/2BP1N1P/6N1/PPP2PP1/R1BQR1K1 b - - 0 1", moves: ["Bg8"] },
    ],
    question: {
      "prompt": "You are worse and have to choose between a natural move and an ugly one that solves your problem. Which do you play?",
      "options": [
        "The one that solves the problem, however it looks",
        "The natural one, to keep the position normal",
        "The one that attacks something"
      ],
      "answer_index": 0,
      "explain": "In a bad position the goal is to stay in the game. If the ugly move holds the position together, play it."
    },
  },
  {
    id: "when-youre-losing",
    title: "When You're Losing",
    summary: "Keep the game complicated, look for checks, and never hand over a draw for free.",
    steps: [
      { text: "Black is a bishop up, so the game is Black's to lose. Two rules for the side that is winning: offer trades, and check every check your opponent can give.", fen: "6k1/4qpp1/3pb3/pp6/1n1Q1N2/1P4PP/P1r1PP1K/R7 b - - 0 1" },
      { text: "Black offers the queen trade and skewers the white queen against the rook on a1. That is the right idea.", fen: "6k1/4qpp1/3pb3/pp6/1n1Q1N2/1P4PP/P1r1PP1K/R7 b - - 0 1", moves: ["Qf6"] },
      { text: "But the losing side should not cooperate. White refuses the trade, grabs a pawn and offers the rook instead: anything to keep the position messy.", fen: "6k1/5pp1/3pbq2/pp6/1n1Q1N2/1P4PP/P1r1PP1K/R7 w - - 1 2", moves: ["Qxd6"] },
      { text: "Black takes the rook, which looks crushing.", fen: "6k1/5pp1/3Qbq2/pp6/1n3N2/1P4PP/P1r1PP1K/R7 b - - 0 2", moves: ["Qxa1"] },
      { text: "And here is what Black missed: the queen on d8 checks, and after Kh7 there is Qh4+, then Qd8+ again. The checks never stop and the game is a draw. A winning position is not won until you have looked at the checks.", fen: "6k1/5pp1/3Qb3/pp6/1n3N2/1P4PP/P1r1PP1K/q7 w - - 0 3", moves: ["Qd8+"] },
      {
        "text": "A second example, and this time White is the side that is winning: a rook and a pawn up, and the queens facing each other on the e-file. Trading queens is the simplest way to convert, which is exactly why Black has to look for something else.",
        "fen": "8/7k/7p/1p2q1n1/1P6/8/5PBP/1R2Q1K1 b - - 0 1"
      },
      {
        "text": "Black refuses the trade. Qg7 keeps the queen on, keeps the position complicated, and does one more thing: the queen now looks down the g-file at the white king. That is the whole point of refusing, and it is the kind of thing the winning side has to look for.",
        "fen": "8/7k/7p/1p2q1n1/1P6/8/5PBP/1R2Q1K1 b - - 0 1",
        "moves": [
          "Qg7"
        ]
      },
      {
        "text": "White should simply play Kh1, step off the g-file, and then convert the extra material at leisure. Instead White plays h4, assuming the checks on the g-file do not add up to anything.",
        "fen": "8/7k/7p/1p2q1n1/1P6/8/5PBP/1R2Q1K1 b - - 0 1",
        "moves": [
          "Qg7",
          "h4"
        ]
      },
      {
        "text": "Nf3+ is the point. The bishop on g2 cannot take, because it is pinned by the queen on g7 against the king, and the knight forks the king and the queen. One careless move and the winning position is gone.",
        "fen": "8/7k/7p/1p2q1n1/1P6/8/5PBP/1R2Q1K1 b - - 0 1",
        "moves": [
          "Qg7",
          "h4",
          "Nf3+"
        ]
      },
      {
        "text": "White takes the check with Kf1 and Black picks up the queen with Nxe1. White recaptures with Rxe1, and this is the part worth remembering: the game is not over. The king covers the bishop and the f2 pawn, so the only loose things in White's camp are the b4 and h4 pawns.",
        "fen": "8/7k/7p/1p2q1n1/1P6/8/5PBP/1R2Q1K1 b - - 0 1",
        "moves": [
          "Qg7",
          "h4",
          "Nf3+",
          "Kf1",
          "Nxe1",
          "Rxe1"
        ]
      },
      {
        "text": "Qd4 goes after them. Re4 is the right defence: the rook attacks the queen and protects b4 and h4 at the same time.",
        "fen": "8/7k/7p/1p2q1n1/1P6/8/5PBP/1R2Q1K1 b - - 0 1",
        "moves": [
          "Qg7",
          "h4",
          "Nf3+",
          "Kf1",
          "Nxe1",
          "Rxe1",
          "Qd4",
          "Re4"
        ]
      },
      {
        "text": "Black tries Qd1+, White blocks with Re1, Black swings to b3, and White brings the rook back to e4. Every white piece defends every other, and Black cannot make progress. That is the lesson from the other side of the board: the defender kept creating problems, and the winner let one slip by not looking at the checks.",
        "fen": "8/7k/7p/1p2q1n1/1P6/8/5PBP/1R2Q1K1 b - - 0 1",
        "moves": [
          "Qg7",
          "h4",
          "Nf3+",
          "Kf1",
          "Nxe1",
          "Rxe1",
          "Qd4",
          "Re4",
          "Qd1+",
          "Re1",
          "Qb3",
          "Re4"
        ]
      },
      {
        "text": "A third position, and it is the same story from the defender's side. White has two passed pawns on the queenside and a winning position on paper, and it is Black's move. Black cannot stop the pawns, so the question is what Black can do instead: play to your own strengths. Black has more space on the kingside, and a queen and a light-squared bishop that can both look at h3.",
        "fen": "2bq1rrk/Q5b1/1P1p4/P2Pp2p/4Pp2/5PpP/3BB1P1/1R2R2K b - - 0 1"
      },
      {
        "text": "Qh4 is the move. The queen joins the bishop in hitting h3, and suddenly White has a real problem on the kingside that has nothing to do with the queenside pawns.",
        "fen": "2bq1rrk/Q5b1/1P1p4/P2Pp2p/4Pp2/5PpP/3BB1P1/1R2R2K b - - 0 1",
        "moves": [
          "Qh4"
        ]
      },
      {
        "text": "White should deal with it: Bf1, defending the kingside and taking the sting out of the attack, and then the queenside pawns win the game at leisure. Instead White gets excited and pushes b7, one move from promoting, convinced the attack is too slow to matter.",
        "fen": "2bq1rrk/Q5b1/1P1p4/P2Pp2p/4Pp2/5PpP/3BB1P1/1R2R2K b - - 0 1",
        "moves": [
          "Qh4",
          "b7"
        ]
      },
      {
        "text": "Bxh3. The bishop is offered for nothing, and it cannot really be taken. This is the move the winning side misses when it is busy counting its own pawns.",
        "fen": "2bq1rrk/Q5b1/1P1p4/P2Pp2p/4Pp2/5PpP/3BB1P1/1R2R2K b - - 0 1",
        "moves": [
          "Qh4",
          "b7",
          "Bxh3"
        ]
      },
      {
        "text": "If White accepts with gxh3, the game ends quickly: Qxh3+ Kg1, Qh2+ Kf1, g2+ Kf2, and g1=Q is mate. The pawn that was defending the king has walked into the attack instead.",
        "fen": "2bq1rrk/Q5b1/1P1p4/P2Pp2p/4Pp2/5PpP/3BB1P1/1R2R2K b - - 0 1",
        "moves": [
          "Qh4",
          "b7",
          "Bxh3",
          "gxh3",
          "Qxh3+",
          "Kg1",
          "Qh2+",
          "Kf1",
          "g2+",
          "Kf2",
          "g1=Q#"
        ]
      },
      {
        "text": "So White tries to make room for the king with Bd3. Bxg2+ Kxg2 Qh2+ Kf1, and now Black has to be careful, because the obvious Qf2+ loses the queen to Qxf2 and White is winning again. The winning move is g2+ instead: Ke2, and now g1=Q, Kd1, Qxa7. Black has a second queen and a completely winning position.",
        "fen": "2bq1rrk/Q5b1/1P1p4/P2Pp2p/4Pp2/5PpP/3BB1P1/1R2R2K b - - 0 1",
        "moves": [
          "Qh4",
          "b7",
          "Bxh3",
          "Bd3",
          "Bxg2+",
          "Kxg2",
          "Qh2+",
          "Kf1",
          "g2+",
          "Ke2",
          "g1=Q",
          "Kd1",
          "Qxa7"
        ]
      }
    ],
    question: {
      "prompt": "What should the losing side try to do?",
      "options": [
        "Keep pieces on and look for checks",
        "Trade everything and hope",
        "Defend passively and wait"
      ],
      "answer_index": 0,
      "explain": "The defender wants complications, especially checks. The winning side wants trades and a simple position."
    },
  },
  {
    id: "winning-the-won-game",
    title: "Winning the Won Game",
    summary: "Lasker's own game: how the won game slips away, and how to finish one.",
    steps: [
      { text: "White is a queen up in waiting: the pawn on h7 promotes next move. The only question is how to get the king out of the rook checks without allowing a trick.", fen: "5k2/1p4pP/p7/1p1p4/8/8/2r2KPP/8 w - - 0 1" },
      { text: "The simple way. Keep the king near the pawn, take the checks, and promote. In the game Lasker chose something else, and that is the point of the lesson.", fen: "5k2/1p4pP/p7/1p1p4/8/8/2r2KPP/8 w - - 0 1", moves: ["Kf1"] },
      { text: "Black checks.", fen: "5k2/1p4pP/p7/1p1p4/8/8/2r3PP/5K2 b - - 1 1", moves: ["Rc1+"] },
      { text: "The king walks up the board, staying in touch with the pawn.", fen: "5k2/1p4pP/p7/1p1p4/8/8/6PP/2r2K2 w - - 2 2", moves: ["Ke2"] },
      { text: "Another check.", fen: "5k2/1p4pP/p7/1p1p4/8/8/4K1PP/2r5 b - - 3 2", moves: ["Rc2+"] },
      { text: "And the checks run out: the king covers the promotion square. This is how a won game is won, with the simplest move that keeps everything defended.", fen: "5k2/1p4pP/p7/1p1p4/8/8/2r1K1PP/8 w - - 4 3", moves: ["Kd3"] },
      { text: "This is what Lasker actually played: the king went forward to g3 and then g4, hunting the rook instead of escorting the pawn.", fen: "5k2/1p4pP/p7/1p1p4/8/8/2r2KPP/8 w - - 0 1", moves: ["Kg3"] },
      { text: "The check comes anyway.", fen: "5k2/1p4pP/p7/1p1p4/8/6K1/2r3PP/8 b - - 1 1", moves: ["Rc3+"] },
      { text: "And the king keeps walking into the open board.", fen: "5k2/1p4pP/p7/1p1p4/8/2r3K1/6PP/8 w - - 2 2", moves: ["Kg4"] },
      { text: "One more check, and now the black rook has a target in mind.", fen: "5k2/1p4pP/p7/1p1p4/6K1/2r5/6PP/8 b - - 3 2", moves: ["Rc4+"] },
      { text: "The king goes on. From here the black rook plays Rh4, and if the king takes it, g5 opens the way for the black king to catch the h-pawn. The won game is gone. Marching the king toward the enemy pieces is the classic way to throw one away.", fen: "5k2/1p4pP/p7/1p1p4/2r3K1/8/6PP/8 w - - 4 3", moves: ["Kg5"] },
    ],
    question: {
      "prompt": "What is the safest way to win a won endgame?",
      "options": [
        "Keep the king with the pawn and take the simplest route",
        "Walk the king up the board to attack",
        "Push the pawn at once"
      ],
      "answer_index": 0,
      "explain": "Lasker lost his way by walking the king forward. The simplest continuation, keeping the king near the pawn, wins without any tactics for the opponent."
    },
  },
  {
    "id": "overcoming-your-emotions",
    "title": "Overcoming Your Emotions",
    "summary": "Playing a much higher-rated opponent: look at the position, not the rating.",
    "steps": [
      {
        "text": "This is a game from the course author's own tournament: he is seventeen, rated 1791, against a 2394 who was the top seed. White has an isolated queen's pawn, which means two things at once: a target in the endgame, and open files and active pieces now. The whole game is about which of those two wins, and about not letting the rating play the moves.",
        "fen": "r1bq1rk1/pp1nbppp/4pn2/6B1/2BP4/2N2N2/PP3PPP/R2Q1RK1 b - - 0 1"
      },
      {
        "text": "Black starts on the pawn's blockade square. Nb6 hits the bishop on c4, which is the piece helping to hold d4 together.",
        "fen": "r1bq1rk1/pp1nbppp/4pn2/6B1/2BP4/2N2N2/PP3PPP/R2Q1RK1 b - - 0 1",
        "moves": [
          "Nb6"
        ]
      },
      {
        "text": "The bishop steps back to d3, where it still points at the kingside.",
        "fen": "r1bq1rk1/pp1nbppp/4pn2/6B1/2BP4/2N2N2/PP3PPP/R2Q1RK1 b - - 0 1",
        "moves": [
          "Nb6",
          "Bd3"
        ]
      },
      {
        "text": "Nfd5 is the textbook plan against an isolated pawn: block the square in front of it, and start trading pieces. The knight also eyes the bishop on e3.",
        "fen": "r1bq1rk1/pp1nbppp/4pn2/6B1/2BP4/2N2N2/PP3PPP/R2Q1RK1 b - - 0 1",
        "moves": [
          "Nb6",
          "Bd3",
          "Nfd5"
        ]
      },
      {
        "text": "So the bishops come off. Bxe7 Qxe7, and Black is one trade closer to the ending he wants, where the d4 pawn is simply weak.",
        "fen": "r1bq1rk1/pp1nbppp/4pn2/6B1/2BP4/2N2N2/PP3PPP/R2Q1RK1 b - - 0 1",
        "moves": [
          "Nb6",
          "Bd3",
          "Nfd5",
          "Bxe7",
          "Qxe7"
        ]
      },
      {
        "text": "But the pawn is not weak yet. Rfe1 puts the rook on the semi-open e-file, where it looks straight through to the black queen on e7, and White's pieces are all working.",
        "fen": "r1bq1rk1/pp1nbppp/4pn2/6B1/2BP4/2N2N2/PP3PPP/R2Q1RK1 b - - 0 1",
        "moves": [
          "Nb6",
          "Bd3",
          "Nfd5",
          "Bxe7",
          "Qxe7",
          "Rfe1"
        ]
      },
      {
        "text": "Black plays a normal-looking move with f5. It is the kind of move a much higher-rated player makes that looks scary: the pawns are coming, the king is going to be attacked. It threatens nothing yet. The e6 pawn is now backward, on an open file, with only pieces to defend it, and f5 has taken the pawn off the a2-g8 diagonal, which is where the black king lives.",
        "fen": "r1bq1rk1/pp1nbppp/4pn2/6B1/2BP4/2N2N2/PP3PPP/R2Q1RK1 b - - 0 1",
        "moves": [
          "Nb6",
          "Bd3",
          "Nfd5",
          "Bxe7",
          "Qxe7",
          "Rfe1",
          "f5"
        ]
      },
      {
        "text": "The moment to notice is this one: the position, not the rating. Qb3 puts the queen on that same a2-g8 diagonal, pointing at the king, and adds a second attacker to the d5 knight.",
        "fen": "r1bq1rk1/pp1nbppp/4pn2/6B1/2BP4/2N2N2/PP3PPP/R2Q1RK1 b - - 0 1",
        "moves": [
          "Nb6",
          "Bd3",
          "Nfd5",
          "Bxe7",
          "Qxe7",
          "Rfe1",
          "f5",
          "Qb3"
        ]
      },
      {
        "text": "Black sees it and moves the queen off the e-file with Qf6, because the e6 pawn was pinned and Nxd5 was in the air: after Nxd5 Nxd5 Qxd5 exd5 Rxe7, White wins a piece.",
        "fen": "r1bq1rk1/pp1nbppp/4pn2/6B1/2BP4/2N2N2/PP3PPP/R2Q1RK1 b - - 0 1",
        "moves": [
          "Nb6",
          "Bd3",
          "Nfd5",
          "Bxe7",
          "Qxe7",
          "Rfe1",
          "f5",
          "Qb3",
          "Qf6"
        ]
      },
      {
        "text": "White keeps going at the knight. Nxd5, and Black recaptures with the knight rather than the pawn, because opening the e-file would hand White the attack as well.",
        "fen": "r1bq1rk1/pp1nbppp/4pn2/6B1/2BP4/2N2N2/PP3PPP/R2Q1RK1 b - - 0 1",
        "moves": [
          "Nb6",
          "Bd3",
          "Nfd5",
          "Bxe7",
          "Qxe7",
          "Rfe1",
          "f5",
          "Qb3",
          "Qf6",
          "Nxd5",
          "Nxd5"
        ]
      },
      {
        "text": "Bc4 adds another attacker to d5.",
        "fen": "r1bq1rk1/pp1nbppp/4pn2/6B1/2BP4/2N2N2/PP3PPP/R2Q1RK1 b - - 0 1",
        "moves": [
          "Nb6",
          "Bd3",
          "Nfd5",
          "Bxe7",
          "Qxe7",
          "Rfe1",
          "f5",
          "Qb3",
          "Qf6",
          "Nxd5",
          "Nxd5",
          "Bc4"
        ]
      },
      {
        "text": "Black defends with Rd8, and White adds more pressure with Re5, which also clears the way for the other rook to come to e1.",
        "fen": "r1bq1rk1/pp1nbppp/4pn2/6B1/2BP4/2N2N2/PP3PPP/R2Q1RK1 b - - 0 1",
        "moves": [
          "Nb6",
          "Bd3",
          "Nfd5",
          "Bxe7",
          "Qxe7",
          "Rfe1",
          "f5",
          "Qb3",
          "Qf6",
          "Nxd5",
          "Nxd5",
          "Bc4",
          "Rd8",
          "Re5"
        ]
      },
      {
        "text": "Black has to move the knight, and Nc7 is the only safe square. Rae1 brings the last piece into the game: every white piece is developed and the e6 pawn is under real pressure.",
        "fen": "r1bq1rk1/pp1nbppp/4pn2/6B1/2BP4/2N2N2/PP3PPP/R2Q1RK1 b - - 0 1",
        "moves": [
          "Nb6",
          "Bd3",
          "Nfd5",
          "Bxe7",
          "Qxe7",
          "Rfe1",
          "f5",
          "Qb3",
          "Qf6",
          "Nxd5",
          "Nxd5",
          "Bc4",
          "Rd8",
          "Re5",
          "Nc7",
          "Rae1"
        ]
      },
      {
        "text": "Black defends the weak pawn again with Re8. The risky move has left Black passive, defending a pawn that cannot move.",
        "fen": "r1bq1rk1/pp1nbppp/4pn2/6B1/2BP4/2N2N2/PP3PPP/R2Q1RK1 b - - 0 1",
        "moves": [
          "Nb6",
          "Bd3",
          "Nfd5",
          "Bxe7",
          "Qxe7",
          "Rfe1",
          "f5",
          "Qb3",
          "Qf6",
          "Nxd5",
          "Nxd5",
          "Bc4",
          "Rd8",
          "Re5",
          "Nc7",
          "Rae1",
          "Re8"
        ]
      },
      {
        "text": "Now the technique. White would love to play d5 at once, but there is no hurry, and a strong position is easier to win when it stays simple. Black's only active idea is b5, so White stops it first with a4.",
        "fen": "r1bq1rk1/pp1nbppp/4pn2/6B1/2BP4/2N2N2/PP3PPP/R2Q1RK1 b - - 0 1",
        "moves": [
          "Nb6",
          "Bd3",
          "Nfd5",
          "Bxe7",
          "Qxe7",
          "Rfe1",
          "f5",
          "Qb3",
          "Qf6",
          "Nxd5",
          "Nxd5",
          "Bc4",
          "Rd8",
          "Re5",
          "Nc7",
          "Rae1",
          "Re8",
          "a4"
        ]
      },
      {
        "text": "Black plays b5 anyway. Taking with the bishop would run into Rb8, pinning it to the queen, so White takes with the pawn: axb5, Rb8.",
        "fen": "r1bq1rk1/pp1nbppp/4pn2/6B1/2BP4/2N2N2/PP3PPP/R2Q1RK1 b - - 0 1",
        "moves": [
          "Nb6",
          "Bd3",
          "Nfd5",
          "Bxe7",
          "Qxe7",
          "Rfe1",
          "f5",
          "Qb3",
          "Qf6",
          "Nxd5",
          "Nxd5",
          "Bc4",
          "Rd8",
          "Re5",
          "Nc7",
          "Rae1",
          "Re8",
          "a4",
          "b5",
          "axb5",
          "Rb8"
        ]
      },
      {
        "text": "With b5 under control the pawn advance comes: d5, and Black cannot take it without opening the e-file. Bb7 finally develops the bishop, too late.",
        "fen": "r1bq1rk1/pp1nbppp/4pn2/6B1/2BP4/2N2N2/PP3PPP/R2Q1RK1 b - - 0 1",
        "moves": [
          "Nb6",
          "Bd3",
          "Nfd5",
          "Bxe7",
          "Qxe7",
          "Rfe1",
          "f5",
          "Qb3",
          "Qf6",
          "Nxd5",
          "Nxd5",
          "Bc4",
          "Rd8",
          "Re5",
          "Nc7",
          "Rae1",
          "Re8",
          "a4",
          "b5",
          "axb5",
          "Rb8",
          "d5",
          "Bb7"
        ]
      },
      {
        "text": "The pawn marches: d6, Nd5, d7, Re7. The isolated pawn has become a passed pawn, and it is pushing Black's pieces around instead of the other way.",
        "fen": "r1bq1rk1/pp1nbppp/4pn2/6B1/2BP4/2N2N2/PP3PPP/R2Q1RK1 b - - 0 1",
        "moves": [
          "Nb6",
          "Bd3",
          "Nfd5",
          "Bxe7",
          "Qxe7",
          "Rfe1",
          "f5",
          "Qb3",
          "Qf6",
          "Nxd5",
          "Nxd5",
          "Bc4",
          "Rd8",
          "Re5",
          "Nc7",
          "Rae1",
          "Re8",
          "a4",
          "b5",
          "axb5",
          "Rb8",
          "d5",
          "Bb7",
          "d6",
          "Nd5",
          "d7",
          "Re7"
        ]
      },
      {
        "text": "And here is the hardest moment of the game: White is winning, which is exactly when it is easy to relax. The combination is Bxd5, and after Black recaptures, Qxd5 is a queen sacrifice. After exd5 and Rxe7, the e-file belongs to the rooks and the d7 pawn is one square from promoting.",
        "fen": "r1bq1rk1/pp1nbppp/4pn2/6B1/2BP4/2N2N2/PP3PPP/R2Q1RK1 b - - 0 1",
        "moves": [
          "Nb6",
          "Bd3",
          "Nfd5",
          "Bxe7",
          "Qxe7",
          "Rfe1",
          "f5",
          "Qb3",
          "Qf6",
          "Nxd5",
          "Nxd5",
          "Bc4",
          "Rd8",
          "Re5",
          "Nc7",
          "Rae1",
          "Re8",
          "a4",
          "b5",
          "axb5",
          "Rb8",
          "d5",
          "Bb7",
          "d6",
          "Nd5",
          "d7",
          "Re7",
          "Bxd5",
          "Bxd5",
          "Qxd5",
          "exd5"
        ]
      },
      {
        "text": "Black plays Qd6 and White checks with Re8+.",
        "fen": "r1bq1rk1/pp1nbppp/4pn2/6B1/2BP4/2N2N2/PP3PPP/R2Q1RK1 b - - 0 1",
        "moves": [
          "Nb6",
          "Bd3",
          "Nfd5",
          "Bxe7",
          "Qxe7",
          "Rfe1",
          "f5",
          "Qb3",
          "Qf6",
          "Nxd5",
          "Nxd5",
          "Bc4",
          "Rd8",
          "Re5",
          "Nc7",
          "Rae1",
          "Re8",
          "a4",
          "b5",
          "axb5",
          "Rb8",
          "d5",
          "Bb7",
          "d6",
          "Nd5",
          "d7",
          "Re7",
          "Bxd5",
          "Bxd5",
          "Qxd5",
          "exd5",
          "Rxe7",
          "Qd6"
        ]
      },
      {
        "text": "Kf7, and the last piece joins in: Ng5+, Kf6, and R1e6+ forks the king and the queen. After Qxe6 Nxe6 White is completely winning, and the d7 pawn decides it. The lesson is not the combination, it is what came before every move of it: stop, look at the position, and do not let the opponent's rating or your own nerves choose the move.",
        "fen": "r1bq1rk1/pp1nbppp/4pn2/6B1/2BP4/2N2N2/PP3PPP/R2Q1RK1 b - - 0 1",
        "moves": [
          "Nb6",
          "Bd3",
          "Nfd5",
          "Bxe7",
          "Qxe7",
          "Rfe1",
          "f5",
          "Qb3",
          "Qf6",
          "Nxd5",
          "Nxd5",
          "Bc4",
          "Rd8",
          "Re5",
          "Nc7",
          "Rae1",
          "Re8",
          "a4",
          "b5",
          "axb5",
          "Rb8",
          "d5",
          "Bb7",
          "d6",
          "Nd5",
          "d7",
          "Re7",
          "Bxd5",
          "Bxd5",
          "Qxd5",
          "exd5",
          "Rxe7",
          "Qd6",
          "Re8+",
          "Kf7",
          "Ng5+",
          "Kf6",
          "R1e6+",
          "Qxe6",
          "Nxe6"
        ]
      }
    ],
    "question": {
      "prompt": "Black is to move and the natural Bd7 is coming. What is White's threat?",
      "fen": "r1b2rk1/pp2q1pp/1n2p3/3n1p2/3P4/1QNB1N2/PP3PPP/R3R3 b - - 1 5",
      "turn": "b",
      "options": [
        "Nxd5!, and after Nxd5 Qxd5 exd5 Rxe7 White wins a piece",
        "Bxf5, winning a pawn",
        "d5 at once, opening the centre"
      ],
      "answer_index": 0,
      "explain": "The e6 pawn is pinned to the queen on e7, so the d5 knight is defended by a pawn that cannot move. Nxd5 works, and the rook on e1 is what makes it work."
    }
  },
];

