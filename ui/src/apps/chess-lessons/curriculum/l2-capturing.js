// Level 2, topic 3 - "Capturing Pieces".
// Follows the course videos: same positions, same moves, same order.
export const capturingPieces = [
  {
    id: "value-of-the-pieces",
    title: "Value of the Pieces",
    summary: "Pawns 1, knights and bishops 3, rooks 5, queen 9.",
    steps: [
      {
        text: "You cannot judge a trade without numbers. A pawn is worth 1, a knight 3, a bishop 3, a rook 5 and the queen 9. The king is worth the whole game.",
        pieces: {},
        note: "Knights and bishops are equal in value, though one or the other is usually better in a given position.",
      },
      {
        text: "So count before you capture. Here White can take the black queen with a rook: 5 for 9 is four points gained, and a great trade.",
        fen: "r5k1/1pqr1ppp/8/8/8/1P2Q2P/5PP1/2R2RK1 w - - 0 1",
        show: "c1",
      },
      {
        text: "Rxc7: rook for queen.",
        fen: "r5k1/1pqr1ppp/8/8/8/1P2Q2P/5PP1/2R2RK1 w - - 0 1",
        moves: ["Rxc7"],
      },
      {
        text: "The same move against a knight is a different story: a rook for a knight loses two points.",
        fen: "4r1k1/1pp2ppp/2n5/8/1P6/P7/5PPP/2R2RK1 w - - 0 1",
        show: "c1",
        note: "Rxc6 gives 5 away for 3.",
      },
      {
        text: "Even trades are fine. Rxd8 Rxd8 and both sides have traded a rook for a rook.",
        fen: "3r1rk1/1pb2ppp/2p5/2P5/1P5B/P5P1/5P1P/3R1RK1 w - - 0 1",
        moves: ["Rxd8"],
      },
      {
        text: "But look at the other option first: Bxd8 wins a rook with a bishop, and only then the rooks come off. When you are ahead in material, trading is good; when you are behind, keep the pieces on.",
        fen: "3r1rk1/1pb2ppp/2p5/2P5/1P5B/P5P1/5P1P/3R1RK1 w - - 0 1",
        moves: ["Bxd8"],
      },
    ],
    question: {
      fen: "3r1rk1/1pb2ppp/2p5/2P5/1P5B/P5P1/5P1P/3R1RK1 w - - 0 1",
      prompt: "This is the position the video ends on. Play the capture that wins material.",
      answer: "Bxd8",
      hint: "Look at what the bishop on h4 is pointing at, and what is defending the square it lands on.",
      explain: "Bxd8 wins the exchange: a bishop for a rook. The bishop is not really lost, because the rook on d1 recaptures if Black takes back.",
    },
  },
  {
    id: "tactics-and-hanging-pieces",
    title: "Tactics and Hanging Pieces",
    summary: "A piece nobody defends is a piece you can take.",
    steps: [
      {
        text: "Strategy is the long plan; tactics are the short moves that win material right now. The simplest tactic of all is the hanging piece: a piece that nothing defends.",
        pieces: {},
      },
      {
        text: "Look for the piece nobody is guarding. Here it is Black's rook on c6: no black piece can come to its help, and White's bishop on f3 is looking straight at it.",
        fen: "6k1/p3qppp/1pr1pn2/8/8/4PB2/PP2QPPP/3R2K1 w - - 0 1",
        show: "c6",
        note: "Unprotected and within reach: a free rook.",
      },
      {
        text: "The same question in a busier position: which black piece is standing alone? The rook on a8. Nothing defends it, and White's queen has a clear diagonal to it.",
        fen: "r3nrk1/p3qp1p/1p4p1/2p1P3/2P1QP2/1P1B4/P5PP/4RRK1 w - - 0 1",
        show: "a8",
      },
      {
        text: "Qxa8, and White has won a rook for free.",
        fen: "r3nrk1/p3qp1p/1p4p1/2p1P3/2P1QP2/1P1B4/P5PP/4RRK1 w - - 0 1",
        moves: ["Qxa8"],
      },
      {
        text: "It works both ways. Here Black notices two loose white pieces, the rook on d2 and the knight on a3, and one move attacks both.",
        fen: "2rq1rk1/bp2npp1/p2pp2p/7Q/NP6/1P6/P2R1PPP/1B3RK1 b - - 0 1",
        show: "d2",
      },
      {
        text: "Qa5 hits the rook and the knight at once, and it looks like Black has won one of them. But White's queen already covers a5, so the black queen is the one hanging.",
        fen: "2rq1rk1/bp2npp1/p2pp2p/7Q/NP6/1P6/P2R1PPP/1B3RK1 b - - 0 1",
        moves: ["Qa5", "Qxa5"],
      },
      {
        text: "And the other side of the lesson: here White is one move from promoting on b8 and expecting mate. But the bishop on g3 covers b8, so the new queen is hanging the moment she appears.",
        pieces: { g8: "k", b7: "P", f7: "p", g7: "p", h7: "p", a4: "p", e2: "r", g3: "b", f3: "P", g2: "P", h3: "P", f1: "R", g1: "K" },
      },
      {
        text: "b8=Q Bxb8: the promotion square was covered all along.",
        fen: "6k1/1P3ppp/8/8/p7/5PbP/4r1P1/5RK1 w - - 0 1",
        moves: ["b8=Q", "Bxb8"],
      },
    ],
    question: {
      prompt: "White to move. Which piece is going spare, and how does White take it?",
      fen: "r3nrk1/p3qp1p/1p4p1/2p1P3/2P1QP2/1P1B4/P5PP/4RRK1 w - - 0 1",
      turn: "w",
      options: ["Qxa8", "Qh7+", "Qe2"],
      answer_index: 0,
      explain: "The rook on a8 is the only black piece nothing defends, and White's queen reaches it down the a-file diagonal. Qh7+ loses the queen to Kxh7, and Qe2 just retreats.",
    },
  },
  {
    id: "counting-captures",
    title: "Counting Captures",
    summary: "Count attackers and defenders before you take.",
    steps: [
      {
        text: "Before capturing, count. If you have more attackers than your opponent has defenders, you make the first and the last capture, and you come out ahead. Here White has two attackers on d5 and Black one defender.",
        fen: "3r2k1/5pp1/5b1p/3p4/8/3R1B1P/P4PP1/6K1 w - - 0 1",
        show: "d3",
      },
      {
        text: "Rxd5 Rxd5 Bxd5: both sides lose a rook, but White also wins a pawn. That is what one extra attacker is worth.",
        fen: "3r2k1/5pp1/5b1p/3p4/8/3R1B1P/P4PP1/6K1 w - - 0 1",
        moves: ["Rxd5"],
      },
      {
        text: "Equal numbers is different: two attackers against two defenders usually favours the defence, because the defender captures last.",
        fen: "3r1nk1/p4pp1/4b2p/3p4/P2R4/4PB1P/5PP1/1N4K1 w - - 0 1",
        show: "d4",
      },
      {
        text: "Bxd5 Rxd5 Rxd5 Bxd5 and Black has won a bishop for a pawn. White needs one more attacker, which is why Nc3 comes first.",
        fen: "3r1nk1/p4pp1/4b2p/3p4/P2R4/4PB1P/5PP1/1N4K1 w - - 0 1",
        moves: ["Bxd5"],
      },
      {
        text: "And capture with your least valuable piece first: taking with the rook lets Black answer with the cheap bishop and you lose the exchange. With three attackers against two, Bxd5 first wins a pawn.",
        fen: "3r1nk1/p4pp1/4b2p/3p4/P2R4/2N1PB1P/5PP1/6K1 w - - 0 1",
        moves: ["Bxd5"],
      },
    ],
    question: {
      fen: "3r1nk1/p4pp1/4b2p/3p4/P2R4/2N1PB1P/5PP1/6K1 w - - 0 1",
      prompt: "This is the position the video ends on. One capture here wins material: play it.",
      answer: "Bxd5",
      hint: "Count the attackers and the defenders of each candidate square before you touch anything.",
      explain: "Bxd5. The bishop takes the pawn and the defenders cannot recapture without losing more than they gain, so White is simply a pawn up.",
    },
  },
  {
    id: "forks",
    title: "Forks",
    summary: "One piece, two targets, and only one can be saved.",
    steps: [
      {
        text: "A fork is a double attack: one piece hitting two things at once. The knight is the specialist. Here White is a lot of material down, but Ne7+ hits the king and the queen together.",
        pieces: { g8: "k", c6: "q", d5: "N", a2: "P", g1: "K" },
        show: "d5",
      },
      {
        text: "Ne7+ and the king must move, so the queen falls next move.",
        pieces: { g8: "k", c6: "q", d5: "N", a2: "P", g1: "K" },
        moves: ["Ne7+"],
      },
      {
        text: "The same idea can hit four pieces. This is a family fork: king, queen and both rooks.",
        fen: "2r3k1/p4ppp/1pr3q1/3Np3/4P3/1P6/P3QPPP/3R1RK1 w - - 0 1",
        show: "d5",
      },
      {
        text: "Ne7+ forks the lot. Take the queen, not a rook.",
        fen: "2r3k1/p4ppp/1pr3q1/3Np3/4P3/1P6/P3QPPP/3R1RK1 w - - 0 1",
        moves: ["Ne7+"],
      },
      {
        text: "Other pieces fork too. Here a pawn push attacks the bishop on d6 and the knight on f6 at the same time: a pawn fork, and the cheapest piece does the damage.",
        fen: "r1b1k2r/pp2qppp/1npbpn2/3p4/3PP3/2NB1N2/PPP2PPP/R1BQR1K1 w KQkq - 0 1",
        show: "e4",
      },
      {
        text: "e5 forks both, and when one of them moves the pawn takes the other.",
        fen: "r1b1k2r/pp2qppp/1npbpn2/3p4/3PP3/2NB1N2/PPP2PPP/R1BQR1K1 w KQkq - 0 1",
        moves: ["e5"],
      },
      {
        text: "And a queen fork wins a rook here: Qd1+ checks the king and attacks the rook on a4.",
        fen: "3k4/8/8/8/r7/5Q2/8/6K1 w - - 0 1",
        show: "f3",
      },
      {
        text: "Qd1+ and Qxa4 next.",
        fen: "3k4/8/8/8/r7/5Q2/8/6K1 w - - 0 1",
        moves: ["Qd1+"],
      },
    ],
    question: {
      fen: "3k4/8/8/8/r7/5Q2/8/6K1 w - - 0 1",
      prompt: "This is the position the video ends on. White has a fork in one move: play it.",
      answer: "Qd1+",
      hint: "A check that also attacks the rook is worth more than a check that does not.",
      explain: "Qd1+ forks the king on d8 and the rook on a4: Black has to answer the check, and the rook goes next.",
    },
  },
  {
    id: "pins",
    title: "Pins",
    summary: "A piece that cannot move is a piece you can attack again.",
    steps: [
      {
        text: "A pin freezes a piece: it cannot move because something more valuable stands behind it. When the piece behind is the king, the pin is absolute and the pinned piece is legally stuck.",
        fen: "4r1k1/5pp1/5q1p/8/3Q4/8/P3NPPP/1R2K3 w - - 0 1",
        show: "e2",
        note: "The knight on e2 cannot move: the rook on e8 would take the king.",
      },
      {
        text: "Because the knight cannot recapture, the white queen on d4 has no protection. Black simply takes her.",
        fen: "4r1k1/5pp1/5q1p/8/3Q4/8/P3NPPP/1R2K3 b - - 0 1",
        moves: ["Qxd4"],
      },
      {
        text: "When a piece other than the king stands behind, the pin is relative: the pinned piece could move, it just should not. Here the pawn on c7 cannot leave the queen on d8 alone with the bishop on a5.",
        fen: "r2q2k1/p1p2ppp/3p4/B7/8/4P1QP/PP3PP1/2R4K b - - 0 1",
        show: "c7",
      },
      {
        text: "And a pin can be created: after Nxc6 Qxc6, the black queen lines up with her king, so Bb5 pins her and wins material.",
        fen: "r1b1k2r/p1p1ppbp/1pnq1np1/8/3NP3/2N1B2P/PPP2PP1/R2QKB1R w KQkq - 0 1",
        moves: ["Nxc6"],
      },
      {
        text: "Qxc6 walks into the pin, and Bb5 leaves the queen with nowhere to go.",
        fen: "r1b1k2r/p1p1ppbp/1pq2np1/8/4P3/2N1B2P/PPP2PP1/R2QKB1R w KQkq - 0 1",
        moves: ["Bb5"],
      },
    ],
    question: {
      fen: "r1b1k2r/p1p1ppbp/1pq2np1/8/4P3/2N1B2P/PPP2PP1/R2QKB1R w KQkq - 0 1",
      prompt: "This is the position the video ends on. Play the move that creates the pin.",
      answer: "Bb5",
      hint: "Look down the b-file: what is standing behind the knight on c6?",
      explain: "Bb5 pins the knight on c6 against the king: the knight cannot move without exposing the king, so it is as good as frozen.",
    },
  },
  {
    id: "piling-up",
    title: "Piling Up",
    summary: "A pinned piece cannot run, so add attackers to it.",
    steps: [
      {
        text: "The best thing about a pin is that the pinned piece cannot run away. So do not capture it yet: add another attacker first, until you have more attackers than defenders.",
        fen: "4k3/pbp3pp/1pn5/1B3n2/P7/4PN1P/5PP1/R5K1 w - - 0 1",
        show: "b5",
      },
      {
        text: "Here the black knight on c6 is pinned to the king by the bishop on b5. Ne5 adds a second attacker.",
        fen: "4k3/pbp3pp/1pn5/1B3n2/P7/4PN1P/5PP1/R5K1 w - - 0 1",
        moves: ["Ne5"],
      },
      {
        text: "Black defends with Ne7, but the knight on c6 is still pinned and still short of defenders. White wins it.",
        fen: "4k3/pbp3pp/1pn5/1B2Nn2/P7/4P2P/5PP1/R5K1 b - - 0 1",
        moves: ["Ne7"],
      },
      {
        text: "The same idea from the other side: here White's knight on f3 is pinned to the queen by the bishop on g4, and Nxd4 piles on it. Recapture with the queen and the queen goes too.",
        fen: "r2q1rk1/ppp1bppp/2np1n2/4p3/2B1P1b1/2NP1NP1/PPP2P1P/R1BQK2R b KQ - 0 1",
        moves: ["Nxd4"],
      },
    ],
    question: {
      fen: "r2q1rk1/ppp1bppp/2np1n2/4p3/2B1P1b1/2NP1NP1/PPP2P1P/R1BQK2R b KQ - 0 1",
      prompt: "This is the position the video ends on. Play the move that adds another attacker to the square White is defending.",
      answer: "Nxd4",
      hint: "Count how many of your pieces can reach d4, and how many of White's can defend it.",
      explain: "Nxd4 takes the pawn and piles up on d4: more of Black's pieces can reach that square than White's, so the pawn was not really defended.",
    },
  },
  {
    id: "skewers",
    title: "Skewers",
    summary: "The valuable piece moves, and the one behind it is lost.",
    steps: [
      {
        text: "A skewer is a pin turned around: the valuable piece is in front and has to move, leaving the piece behind it to be taken. The worst case is king and queen on the same line.",
        fen: "5rk1/4b3/8/8/3K4/8/1Q6/8 b - - 0 1",
        show: "e7",
      },
      {
        text: "Bf6+ checks the king on d4, and the line continues to the queen on b2. The king steps aside and the queen is lost.",
        fen: "5rk1/4b3/8/8/3K4/8/1Q6/8 b - - 0 1",
        moves: ["Bf6+"],
      },
      {
        text: "Skewers work on diagonals and on ranks. Here the bishop on h4 swings to g3 and lines up the queen on e5 with the rook on b8.",
        fen: "1r4k1/5ppp/4pn2/1p2q3/7B/4P3/4QPPP/5RK1 w - - 0 1",
        show: "h4",
      },
      {
        text: "Bg3 and the queen must move, leaving the rook to be taken.",
        fen: "1r4k1/5ppp/4pn2/1p2q3/7B/4P3/4QPPP/5RK1 w - - 0 1",
        moves: ["Bg3"],
      },
      {
        text: "On a rank: the rook checks on g7 and the black king has to step off the seventh rank, leaving the knight on b7 hanging.",
        fen: "8/1n2k3/8/8/6R1/8/8/6K1 w - - 0 1",
        show: "g4",
      },
      {
        text: "Rg7+ and Rxb7.",
        fen: "8/1n2k3/8/8/6R1/8/8/6K1 w - - 0 1",
        moves: ["Rg7+"],
      },
    ],
    question: {
      fen: "8/1n2k3/8/8/6R1/8/8/6K1 w - - 0 1",
      prompt: "This is the position the video ends on. Play the skewer.",
      answer: "Rg7+",
      hint: "Attack the more valuable piece first and let it move out of the way.",
      explain: "Rg7+ checks the king, and when it steps off the seventh rank the rook takes the knight behind it.",
    },
  },
  {
    id: "avoiding-bad-trades",
    title: "Avoiding Bad Trades",
    summary: "Just because you can take does not mean you should.",
    steps: [
      {
        text: "You will often have several captures to choose from, and most of them are bad. Here White has four options: three of them trade a more valuable piece for a cheaper one. The bishop on g2 is the exception.",
        fen: "r2r2k1/2p2ppp/p2bn3/1p6/8/1PN3P1/1PP2PBP/3RR1K1 w - - 0 1",
        show: "g2",
      },
      {
        text: "Bxa8 Rxa8: White has given a bishop for a rook. That is the one good trade in the position.",
        fen: "r2r2k1/2p2ppp/p2bn3/1p6/8/1PN3P1/1PP2PBP/3RR1K1 w - - 0 1",
        moves: ["Bxa8"],
      },
      {
        text: "A tempting check is not a reason to give material away. Bxf2+ trades a bishop for a pawn and White recaptures calmly.",
        fen: "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq - 0 1",
        moves: ["Bxf2+"],
      },
      {
        text: "After Kxf2 White's king cannot castle, and Black throws the checks in anyway: ...Nf6 and ...Ng4+. White simply plays Rf1 and then Kg1, where two pawns guard the king, and Black is a piece down for nothing.",
        fen: "r1bqk1nr/pppp1ppp/2n5/4p3/2B1P3/2N2N2/PPPP1KPP/R1BQ3R b kq - 0 1",
        moves: ["Nf6", "Rf1", "Ng4+", "Kg1"],
      },
      {
        text: "Trading a developed piece for an undeveloped one usually helps the opponent. Bxb8 Rxb8 leaves White with two pieces out against Black's whole army.",
        fen: "rnbqkb1r/pp2pppp/2p2n2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq - 0 1",
        moves: ["Bxb8"],
      },
      {
        text: "And when a pawn attacks your bishop, do not trade it off out of fear. Here Bxc6 helps Black: his knight on e7 recaptures and his bishop on f8 is suddenly free. Bc4 or Ba4 keep the pressure instead.",
        fen: "r1bqkb1r/1pppnppp/p1n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQ1RK1 w kq - 0 1",
        show: "b5",
      },
    ],
    question: {
      prompt: "White has four captures here, and three of them lose material. Which one is the good trade?",
      fen: "r2r2k1/2p2ppp/p2bn3/1p6/8/1PN3P1/1PP2PBP/3RR1K1 w - - 0 1",
      options: ["Bxa8", "Nxb5", "Rxd6"],
      answer_index: 0,
      explain: "Bxa8 Rxa8 gives a bishop for a rook. The other captures hand over a more valuable piece for a cheaper one.",
    },
  },
];
