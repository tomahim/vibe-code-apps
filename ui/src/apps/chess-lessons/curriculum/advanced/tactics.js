const topic = {
  id: "advanced-tactics",
  title: "Advanced Tactics",
  subtitle: "Combinations that need more than one idea",
  lessons: [
    // LESSONS
    {
      id: "exchange-sacrifices",
      title: "Exchange Sacrifices",
      summary: "Giving a rook for a minor piece to open lines, to fix a structure, or to keep a bad position alive.",
      steps: [
        {
          text: "An exchange sacrifice is giving a rook for a minor piece. It sounds like a bad trade, and it usually is if you count material only. The point is what the rook buys: lines, a defender removed, or a structure you can live with. In this position White has just played g4, so the knight has to go back to f6, and Black has two bishops, a rook on c4 and the queen on a5 aimed at White's castled king.",
          fen: "r5k1/1pp1pbpp/3pb1p1/q6n/2r1P1P1/2N1BP2/PPPQN3/1K1R3R b - - 0 1",
        },
        {
          text: "The knight jumps in and hits both the knight on e2 and the rook on h1. White has to deal with two things at once.",
          fen: "r5k1/1pp1pbpp/3pb1p1/q6n/2r1P1P1/2N1BP2/PPPQN3/1K1R3R b - - 0 1",
          moves: ["Ng3"],
        },
        {
          text: "In the game White takes the knight, which is exactly what Black wants: the knight on c3 has just lost the piece that was holding White's position together.",
          fen: "r5k1/1pp1pbpp/3pb1p1/q7/2r1P1P1/2N1BPn1/PPPQN3/1K1R3R w - - 1 2",
          moves: ["Nxg3"],
        },
        {
          text: "Now the exchange sacrifice works. The rook takes the c3 knight and White cannot accept it: after bxc3 the queen comes to a2 with check and a1 is mate, because White's own queen on d2 blocks the escape square. The video's point is about timing: with the knight still on e2, the same sacrifice fails, because the knight recaptures on c3 and the position stays solid. Remove the defender first.",
          fen: "r5k1/1pp1pbpp/3pb1p1/q7/2r1P1P1/2N1BPN1/PPPQ4/1K1R3R b - - 0 2",
          moves: ["Rxc3"],
        },
        {
          text: "White takes the rook, because the alternative is losing the knight for nothing.",
          fen: "r5k1/1pp1pbpp/3pb1p1/q7/4P1P1/2r1BPN1/PPPQ4/1K1R3R w - - 0 3",
          moves: ["bxc3"],
        },
        {
          text: "The queen takes the a2 pawn with check.",
          fen: "r5k1/1pp1pbpp/3pb1p1/q7/4P1P1/2P1BPN1/P1PQ4/1K1R3R b - - 0 3",
          moves: ["Qxa2+"],
        },
        {
          text: "The king has to go to the first rank: d2 is taken by White's own queen, so there is no escape square left.",
          fen: "r5k1/1pp1pbpp/3pb1p1/8/4P1P1/2P1BPN1/q1PQ4/1K1R3R w - - 0 4",
          moves: ["Kc1"],
        },
        {
          text: "And the queen drops to a1: mate. Black has the material back and the attack as well, which is the whole point of the sacrifice.",
          fen: "r5k1/1pp1pbpp/3pb1p1/8/4P1P1/2P1BPN1/q1PQ4/2KR3R b - - 1 4",
          moves: ["Qa1+"],
        },
        {
          text: "Not every exchange sacrifice is about mate. In this game Timman has just played f6, hitting the knight on e5, and Andersson ignores it: there is no attack on the king here, so this one is a positional exchange sacrifice.",
          fen: "2r1kb1r/p5pp/4pp2/npP1N3/bR6/2P1B1P1/P2KPPBP/1R6 w - - 0 1",
        },
        {
          text: "The rook takes the b5 pawn and offers itself.",
          fen: "2r1kb1r/p5pp/4pp2/npP1N3/bR6/2P1B1P1/P2KPPBP/1R6 w - - 0 1",
          moves: ["Rxb5"],
        },
        {
          text: "Black takes the rook.",
          fen: "2r1kb1r/p5pp/4pp2/nRP1N3/b7/2P1B1P1/P2KPPBP/1R6 b - - 0 1",
          moves: ["Bxb5"],
        },
        {
          text: "The other rook recaptures on b5, and the account is a rook for a bishop and a pawn.",
          fen: "2r1kb1r/p5pp/4pp2/nbP1N3/8/2P1B1P1/P2KPPBP/1R6 w - - 0 2",
          moves: ["Rxb5"],
        },
        {
          text: "Black takes the knight while he can.",
          fen: "2r1kb1r/p5pp/4pp2/nRP1N3/8/2P1B1P1/P2KPPBP/8 b - - 0 2",
          moves: ["fxe5"],
        },
        {
          text: "And White takes the knight on a5. White has given a rook for a knight and a pawn, and in return has two bishops pointing at the queenside, a passed pawn on c5, and a black army sitting on the back rank.",
          fen: "2r1kb1r/p5pp/4p3/nRP1p3/8/2P1B1P1/P2KPPBP/8 w - - 0 3",
          moves: ["Rxa5"],
        },
        {
          text: "Black has to defend the a7 pawn.",
          fen: "2r1kb1r/p5pp/4p3/R1P1p3/8/2P1B1P1/P2KPPBP/8 b - - 0 3",
          moves: ["Rc7"],
        },
        {
          text: "White grabs more space and prepares Rxa7. A passed a-pawn is coming, and the black rooks have nowhere to go. Material was not the point of this sacrifice; the position was.",
          fen: "4kb1r/p1r3pp/4p3/R1P1p3/8/2P1B1P1/P2KPPBP/8 w - - 1 4",
          moves: ["c6"],
        },
        {
          text: "The third one is the hardest to see: an exchange sacrifice played purely to defend. Botvinnik has the black pieces, his pawns are doubled on the c-file, and White's plan is to win the c5 pawn with Qf2 and Na4 and then simply be a pawn up with no counterplay for Black.",
          fen: "1r1r2k1/2b1q1pp/b1p3pp/p1p1p3/2P1P3/1PN1BP2/P1Q3PP/1R1R2K1 b - - 0 1",
        },
        {
          text: "The rook steps into the middle of the board and offers itself. Black is not attacking anything: the idea is to fix the pawn structure and keep the position closed.",
          fen: "1r1r2k1/2b1q1pp/b1p3pp/p1p1p3/2P1P3/1PN1BP2/P1Q3PP/1R1R2K1 b - - 0 1",
          moves: ["Rd4"],
        },
        {
          text: "White declines for the moment and hits the rook.",
          fen: "1r4k1/2b1q1pp/b1p3pp/p1p1p3/2PrP3/1PN1BP2/P1Q3PP/1R1R2K1 w - - 1 2",
          moves: ["Ne2"],
        },
        {
          text: "And Botvinnik ignores it. The bishop on a6 was doing nothing, so it steps to a better diagonal while the rook waits to be taken.",
          fen: "1r4k1/2b1q1pp/b1p3pp/p1p1p3/2PrP3/1P2BP2/P1Q1N1PP/1R1R2K1 b - - 2 2",
          moves: ["Bc8"],
        },
        {
          text: "White takes the exchange.",
          fen: "1rb3k1/2b1q1pp/2p3pp/p1p1p3/2PrP3/1P2BP2/P1Q1N1PP/1R1R2K1 w - - 3 3",
          moves: ["Nxd4"],
        },
        {
          text: "The c-pawn recaptures, and everything changes: the doubled pawns are gone, Black has a passed pawn on d4, and that pawn sits on the only open file, so White's two rooks have nowhere to come in.",
          fen: "1rb3k1/2b1q1pp/2p3pp/p1p1p3/2PNP3/1P2BP2/P1Q3PP/1R1R2K1 b - - 0 3",
          moves: ["cxd4"],
        },
        {
          text: "White plays the bishop to f2. The video points out that Bd2 kept the advantage, with a3 and b4 coming to open the queenside for the rooks.",
          fen: "1rb3k1/2b1q1pp/2p3pp/p3p3/2PpP3/1P2BP2/P1Q3PP/1R1R2K1 w - - 0 4",
          moves: ["Bf2"],
        },
        {
          text: "And Black gets a strong pawn centre. White's extra exchange is worth little if the rooks cannot get into the game, and Botvinnik went on to win on the kingside. A defensive exchange sacrifice is a way of turning a lost position into a playable one.",
          fen: "1rb3k1/2b1q1pp/2p3pp/p3p3/2PpP3/1P3P2/P1Q2BPP/1R1R2K1 b - - 1 4",
          moves: ["c5"],
        },
      ],
      question: {
        prompt: "What does an exchange sacrifice give up?",
        options: ["A rook for a minor piece","A queen for two rooks","A bishop for a knight"],
        answer_index: 0,
        explain: "An exchange sacrifice is a rook for a bishop or knight. You play it for the lines or the structure it buys, not for material, and the video shows it used for attack, for a better position, and for defence.",
      },
    },
    {
      id: "clearance-sacrifices",
      title: "Clearance Sacrifices",
      summary: "Getting your own pieces out of the way: clearing a line or a square so the attack can land.",
      steps: [
        {
          text: "A clearance sacrifice is not about material or even about the king: it is about getting your own pieces out of each other's way. Here Tal has already given a rook, and his rook on f7 and bishop on g7 are sitting right in front of the black king on g8. They look strong, and they are in each other's way.",
          fen: "1rq1r1k1/5RBp/p2p1p2/2p1p3/2P1P2Q/1P6/P5PP/3b2K1 w - - 0 1",
        },
        {
          text: "The bishop steps into the corner. It looks like a retreat and it is the opposite: the seventh rank is now clear, so the rook on f7 covers h7 and the queen on h4 is ready to land there. Black cannot take the bishop, because the mate on h7 does not care where the bishop is.",
          fen: "1rq1r1k1/5RBp/p2p1p2/2p1p3/2P1P2Q/1P6/P5PP/3b2K1 w - - 0 1",
          moves: ["Bh8"],
        },
        {
          text: "Black takes the rook instead. If the king does nothing, Qxh7 is mate.",
          fen: "1rq1r1kB/5R1p/p2p1p2/2p1p3/2P1P2Q/1P6/P5PP/3b2K1 b - - 1 1",
          moves: ["Kxf7"],
        },
        {
          text: "The queen takes the f6 pawn with check, and the king has to go back.",
          fen: "1rq1r2B/5k1p/p2p1p2/2p1p3/2P1P2Q/1P6/P5PP/3b2K1 w - - 0 2",
          moves: ["Qxf6+"],
        },
        {
          text: "The king retreats to g8.",
          fen: "1rq1r2B/5k1p/p2p1Q2/2p1p3/2P1P3/1P6/P5PP/3b2K1 b - - 0 2",
          moves: ["Kg8"],
        },
        {
          text: "And Qg7 is mate: the bishop on h8 defends the queen, the pawns on h7 and g8 cover nothing, and the king has nowhere to go. The piece that looked like it was running away was the one that made the mate work.",
          fen: "1rq1r1kB/7p/p2p1Q2/2p1p3/2P1P3/1P6/P5PP/3b2K1 w - - 1 3",
          moves: ["Qg7#"],
        },
        {
          text: "The second position is the same idea . Réti has driven the black king into the corner with Bf7+ and Kh8, and now he plays a clearance move that opens the f-file and interferes with the defence at the same time.",
          fen: "3r1b1k/ppq2Bpp/2p5/2P2Q2/8/1P4P1/P6P/5RK1 w - - 0 1",
        },
        {
          text: "The bishop goes to e8. The f-file is clear for the queen and the rook, and the black bishop on f8 has lost its defender. White threatens Qxf8+ followed by Rxf8 mate, and Black has no good answer.",
          fen: "3r1b1k/ppq2Bpp/2p5/2P2Q2/8/1P4P1/P6P/5RK1 w - - 0 1",
          moves: ["Be8"],
        },
        {
          text: "Taking the bishop is the natural try, and it loses on the spot.",
          fen: "3rBb1k/ppq3pp/2p5/2P2Q2/8/1P4P1/P6P/5RK1 b - - 1 1",
          moves: ["Rxe8"],
        },
        {
          text: "The queen sacrifice: the queen takes the bishop on f8 with check.",
          fen: "4rb1k/ppq3pp/2p5/2P2Q2/8/1P4P1/P6P/5RK1 w - - 0 2",
          moves: ["Qxf8+"],
        },
        {
          text: "Black has to take, because the king cannot.",
          fen: "4rQ1k/ppq3pp/2p5/2P5/8/1P4P1/P6P/5RK1 b - - 0 2",
          moves: ["Rxf8"],
        },
        {
          text: "And the rook recaptures on f8: mate. Réti's opponent resigned here. The video also gives the other try: Bxc5+ instead of taking the bishop runs into Qxc5, and Black still cannot take the bishop on e8 because Qf8 is mate.",
          fen: "5r1k/ppq3pp/2p5/2P5/8/1P4P1/P6P/5RK1 w - - 0 3",
          moves: ["Rxf8#"],
        },
        {
          text: "The third one is square clearance rather than line clearance, and it is the hardest to spot. Black has just played Nh5, hitting the bishop on g3. Look at the queen on f6 and the king on h8: they are on the same diagonal, and the square that would let a bishop pin them is e5.",
          fen: "2r2r1k/pb5p/1p3qp1/4R2n/3P4/1B4B1/P1Q2PPP/3R2K1 w - - 0 1",
        },
        {
          text: "The rook takes the knight. It wins a piece, and more importantly it clears e5: the bishop on g3 now has a diagonal to e5, and from there it pins the queen to the king. Black cannot take the rook and cannot stop the bishop, so the knight was simply lost. That is square clearance: you give up nothing and you open a square for a piece that was doing nothing.",
          fen: "2r2r1k/pb5p/1p3qp1/4R2n/3P4/1B4B1/P1Q2PPP/3R2K1 w - - 0 1",
          moves: ["Rxh5"],
        },
      ],
      question: {
        prompt: "What is a clearance sacrifice?",
        options: ["Giving up material to open a line or a square for your own pieces","Trading a rook for a knight","Sacrificing a pawn to win a pawn back"],
        answer_index: 0,
        explain: "The point is the space you open, not the material you give. Tal's Bh8 and Réti's Be8 clear a line, and Rxh5 clears the e5 square for the bishop.",
      },
    },
    {
      id: "overloaded-defender",
      title: "The Overloaded Defender",
      summary: "One piece, two jobs: attack one of them.",
      steps: [
        {
          text: "A defender with two jobs does neither well. Look for the piece guarding both a pawn or piece and a square near the king.",
          pieces: { g1: "K", h5: "Q", e1: "R", g8: "k", f8: "r", f7: "p", g7: "p", h7: "p" },
          highlight: ["f8", "f7"],
          note: "The black rook has to watch the f7 pawn and the back rank at the same time.",
        },
        {
          text: "Re8 puts the question to it. The rook is attacked on f8, and it cannot leave the eighth rank without exposing the king behind it.",
          pieces: { g1: "K", h5: "Q", e1: "R", g8: "k", f8: "r", f7: "p", g7: "p", h7: "p" },
          moves: ["Re8"],
          note: "The black king is shielded from the check by its own rook: one defender, two jobs.",
        },
        {
          text: "Whichever job the piece does, the other one fails. That is the whole point of attacking an overloaded defender.",
          pieces: { g1: "K", h5: "Q", e8: "R", g8: "k", f7: "p", g7: "p", h7: "p" },
          turn: "b",
          highlight: ["e8"],
          note: "With the rook gone from f8, the eighth rank belongs to White.",
        },
      ],
      question: {
        prompt: "How do you exploit an overloaded defender?",
        options: ["Attack one of its two jobs, so it cannot cover both", "Trade it off at once", "Ignore it and attack on the other wing"],
        answer_index: 0,
        explain: "The defender can only answer one threat. Make two, and one of them works.",
      },
    },
    {
      id: "mating-net",
      title: "Building a Mating Net",
      summary: "Cover the escape squares first, check last.",
      steps: [
        {
          text: "Not every mate starts with a check. A mating net is built move by move: take away the squares the king could run to, then mate when it has nowhere to go.",
          pieces: { h1: "K", a7: "R", b1: "R", h8: "k" },
          highlight: ["g7", "h7"],
          note: "The rook on a7 has already cut off the seventh rank: the black king is stuck on the eighth.",
        },
        {
          text: "With one rook holding the rank behind the king, the other delivers mate along the edge. This is the ladder, and it is the simplest mating net there is.",
          pieces: { h1: "K", a7: "R", b1: "R", h8: "k" },
          moves: ["Rb8"],
          note: "Rb8 is mate: g8 is covered by the rook on b8, and g7 and h7 by the rook on a7.",
        },
        {
          text: "Before you look for a check, look at the escape squares. If they are already covered, the check is mate; if they are not, the quiet move that covers them is the strongest move on the board.",
          pieces: { h1: "K", a7: "R", b1: "R", h8: "k" },
          highlight: ["g8", "g7", "h7"],
          note: "Three escape squares, three squares covered. That is a net.",
        },
      ],
      question: {
        prompt: "What is a mating net?",
        options: ["A series of checks", "A position where every escape square is covered before the mate arrives", "A sacrifice to open a file"],
        answer_index: 1,
        explain: "The net is the coverage, not the check. Once the escape squares are gone, any check is mate.",
      },
    },
    {
      id: "x-ray-attacks",
      title: "X-ray Attacks",
      summary: "Attack through a piece to the one behind it.",
      steps: [
        {
          text: "An x-ray attack works through a piece: the piece in front cannot move, and the real target is the one behind it.",
          pieces: { g1: "K", d1: "R", d5: "n", d8: "q", g8: "k" },
          highlight: ["d8"],
          note: "The rook cannot reach the queen yet, but the knight in between cannot move without losing it.",
        },
        {
          text: "This is why a pinned piece is a bad defender. It cannot move, so whatever it was supposed to guard is not really guarded.",
          pieces: { g1: "K", g5: "B", f6: "n", e7: "k" },
          highlight: ["f6"],
          note: "The knight on f6 is pinned to the king on e7. Everything it defends is defended by a piece that cannot leave.",
        },
        {
          text: "The way to use it: attack the pinned piece with a pawn. It cannot run, and the squares it was covering fall with it.",
          pieces: { g1: "K", g5: "B", f6: "n", e7: "k", e4: "P" },
          arrows: [["e4", "e5"]],
          note: "e4-e5 attacks the pinned knight. It has to be defended by another piece, or it is lost.",
        },
      ],
      question: {
        prompt: "What is an x-ray attack?",
        options: ["An attack through a piece to the piece behind it", "Two pieces attacking the same square", "An attack that only works along a rank"],
        answer_index: 0,
        explain: "The front piece blocks the line but cannot hold it: when it moves or falls, the attack arrives on the piece behind.",
      },
    },
  ],
};

export default topic;
