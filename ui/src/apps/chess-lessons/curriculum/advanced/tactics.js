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
      id: "overloading",
      title: "Overloading",
      summary: "Give one defender two jobs it cannot both do. Both examples are the ones the video shows; the Capablanca queen sacrifice the video describes is in the question.",
      steps: [
        {
          text: "White's knight on f3 has one job: it guards h2, where the black queen and the knight on g4 are waiting to mate. White is also worried about a fork on f2, so the queen steps out of the way and hits the rook on e8 at the same time.",
          fen: "4r1k1/pRp2ppp/8/7q/2P3n1/5N2/P5PP/3Q3K w - - 0 1",
          moves: ["Qa4"],
        },
        {
          text: "The queen has left the back rank. That is one job too many for the knight: it already guards h2, and now it has to guard the back rank as well.",
          fen: "4r1k1/pRp2ppp/8/7q/Q1P3n1/5N2/P5PP/7K b - - 1 1",
          moves: ["Re1+"],
        },
        {
          text: "The rook is offered for nothing. The check has to be answered, and the knight is the only piece that can answer it.",
          fen: "6k1/pRp2ppp/8/7q/Q1P3n1/5N2/P5PP/4r2K w - - 2 2",
          moves: ["Nxe1"],
        },
        {
          text: "The knight leaves h2 to do the second job, and the square it was guarding is bare.",
          fen: "6k1/pRp2ppp/8/7q/Q1P3n1/8/P5PP/4N2K b - - 0 2",
          moves: ["Qxh2#"],
        },
        {
          text: "Mate. One piece was asked to do two jobs, and that is all an overloaded piece means.",
          fen: "6k1/pRp2ppp/8/8/Q1P3n1/8/P5Pq/4N2K w - - 0 3",
        },
        {
          text: "The video shows a second way to cash in, from the same position: the queen takes on h2 first, and the knight has to take back.",
          fen: "4r1k1/pRp2ppp/8/7q/Q1P3n1/5N2/P5PP/7K b - - 1 1",
          moves: ["Qxh2+"],
        },
        {
          text: "Forced. The knight that was guarding the back rank is now on h2.",
          fen: "4r1k1/pRp2ppp/8/8/Q1P3n1/5N2/P5Pq/7K w - - 0 2",
          moves: ["Nxh2"],
        },
        {
          text: "The rook comes to the first rank with check.",
          fen: "4r1k1/pRp2ppp/8/8/Q1P3n1/8/P5PN/7K b - - 0 2",
          moves: ["Re1+"],
        },
        {
          text: "Blocking is the only move.",
          fen: "6k1/pRp2ppp/8/8/Q1P3n1/8/P5PN/4r2K w - - 1 3",
          moves: ["Nf1"],
        },
        {
          text: "And the rook takes the blocker, with the same knight doing the same two jobs badly.",
          fen: "6k1/pRp2ppp/8/8/Q1P3n1/8/P5P1/4rN1K b - - 2 3",
          moves: ["Rxf1#"],
        },
        {
          text: "Mate on the back rank. The knight that left h2 to answer the check is taken, and the king has nowhere to go.",
          fen: "6k1/pRp2ppp/8/8/Q1P3n1/8/P5P1/5r1K w - - 0 4",
        },
        {
          text: "Second example. The white king sits on h2 behind its pawns, and the rook on g1 is the only piece guarding g2. The rook has one job, and that job is the king's life.",
          fen: "3r1rk1/pp3ppp/8/2p5/4PB1n/P1P2qPP/Q3RP1K/6R1 b - - 0 1",
          moves: ["Qg2+"],
        },
        {
          text: "The queen is given away on g2. The rook has to take, because nothing else can.",
          fen: "3r1rk1/pp3ppp/8/2p5/4PB1n/P1P3PP/Q3RPqK/6R1 w - - 1 2",
          moves: ["Rxg2"],
        },
        {
          text: "The rook takes, and the square it was guarding is now empty, with the back rank open behind it.",
          fen: "3r1rk1/pp3ppp/8/2p5/4PB1n/P1P3PP/Q3RPRK/8 b - - 0 2",
          moves: ["Nf3+"],
        },
        {
          text: "The knight comes in with check. The king has exactly one square.",
          fen: "3r1rk1/pp3ppp/8/2p5/4PB2/P1P2nPP/Q3RPRK/8 w - - 1 3",
          moves: ["Kh1"],
        },
        {
          text: "Into the corner, where the rook that was guarding the back rank is no longer there.",
          fen: "3r1rk1/pp3ppp/8/2p5/4PB2/P1P2nPP/Q3RPR1/7K b - - 2 3",
          moves: ["Rd1+"],
        },
        {
          text: "The other rook arrives on the first rank.",
          fen: "5rk1/pp3ppp/8/2p5/4PB2/P1P2nPP/Q3RPR1/3r3K w - - 3 4",
          moves: ["Rg1"],
        },
        {
          text: "Blocking is the only move.",
          fen: "5rk1/pp3ppp/8/2p5/4PB2/P1P2nPP/Q3RP2/3r2RK b - - 4 4",
          moves: ["Rxg1#"],
        },
        {
          text: "And the rook takes the blocker. Mate, with the knight covering both g1 and h2: the same overloaded defender as the first example.",
          fen: "5rk1/pp3ppp/8/2p5/4PB2/P1P2nPP/Q3RP2/6rK w - - 0 5",
        },
      ],
      question: {
        prompt: "Why does an overloaded piece lose material or the game?",
        options: ["It is asked to defend two things at once, and it can only be in one of those places","It is pinned to the king","It has no squares to move to"],
        answer_index: 0,
        explain: "A defender with two jobs can only do one of them. The video's third example is Capablanca sacrificing his queen on g7 because Black's queen had to guard both the back rank and the g7 square: whatever it did, the other job went undone.",
      },
    },
    {
      "id": "interference",
      "title": "Interference",
      "summary": "Block the line a defender needs. All three of the video's examples: the rook that cuts the h-file, Karpov's rook on f5, and the bishop that lands on a square three pieces can capture and cannot be taken.",
      "steps": [
        {
          "text": "White's queen on d3 and bishop on b1 share the long diagonal that ends on h7, the square in front of the black king. Black has just played the queen to h4, where it guards h7 and threatens mate on h1, a square the bishop on b7 covers. Checking the king does not work here. What works is standing in the way of the defence.",
          "fen": "2r1r2k/pb3pp1/1p1R4/6P1/7q/1P1Q4/P4P2/1B3RK1 w - - 0 1",
          "moves": [
            "Rh6+"
          ]
        },
        {
          "text": "The rook lands on h6. It is check, and it also attacks h7, the square the black queen was guarding. The pawn on g7 is the only piece that can take it.",
          "fen": "2r1r2k/pb3pp1/1p5R/6P1/7q/1P1Q4/P4P2/1B3RK1 b - - 1 1",
          "moves": [
            "gxh6"
          ]
        },
        {
          "text": "The pawn takes, and h7 is left with nothing in front of it. The queen arrives there, the bishop on b1 protects her, and the king cannot take or run: mate.",
          "fen": "2r1r2k/pb3p2/1p5p/6P1/7q/1P1Q4/P4P2/1B3RK1 w - - 0 2",
          "moves": [
            "Qh7#"
          ]
        },
        {
          "text": "Taking with the queen is Black's best try. Giving the queen for the rook is better than being mated.",
          "fen": "2r1r2k/pb3p1Q/1p5p/6P1/7q/1P6/P4P2/1B3RK1 b - - 1 2"
        },
        {
          "text": "The pawn takes back. White has traded a rook for a queen, and the attack on a king with no defenders left is worth more than the material.",
          "fen": "2r1r2k/pb3pp1/1p5R/6P1/7q/1P1Q4/P4P2/1B3RK1 b - - 1 1",
          "moves": [
            "Kg8"
          ]
        },
        {
          "text": "If the king steps aside instead, the rook that was blocking the queen simply takes the queen. Moving the king loses the queen for nothing.",
          "fen": "2r1r1k1/pb3pp1/1p5R/6P1/7q/1P1Q4/P4P2/1B3RK1 w - - 2 2",
          "moves": [
            "Rxh4"
          ]
        },
        {
          "text": "The queen that was holding the position together is gone, and White is a whole queen up with the attack still running.",
          "fen": "2r1r1k1/pb3pp1/1p6/6P1/7R/1P1Q4/P4P2/1B3RK1 b - - 0 2"
        },
        {
          "text": "Back to the position after the rook check, to see the point of the move once more: the queen on h4 was the only defender of h7, and the rook stood between the two.",
          "fen": "2r1r2k/pb3pp1/1p5R/6P1/7q/1P1Q4/P4P2/1B3RK1 b - - 1 1",
          "moves": [
            "Qxh6"
          ]
        },
        {
          "text": "The rook on h6 is untouchable by the queen in the long run: taking it costs the queen, and declining costs the queen as well.",
          "fen": "2r1r2k/pb3pp1/1p5q/6P1/8/1P1Q4/P4P2/1B3RK1 w - - 0 2",
          "moves": [
            "gxh6"
          ]
        },
        {
          "text": "White has won a queen for a rook, and the black king is left with nothing around it to defend with.",
          "fen": "2r1r2k/pb3pp1/1p5P/8/8/1P1Q4/P4P2/1B3RK1 b - - 0 2"
        },
        {
          "text": "Second example, the video's Karpov position. White's queen on h7 and bishop on b3 both point at f7, the square beside the black king, but the black queen on f3 guards f7 along the f-file. Black is also threatening to take the knight on e2.",
          "fen": "r4k2/pp1b1p1Q/3pp1n1/7R/4P3/1B3q2/P1P1N3/1K6 w - - 0 1",
          "moves": [
            "Rf5"
          ]
        },
        {
          "text": "Karpov's move is the rook to f5. It attacks nothing: it stands on the f-file between the black queen and f7, so the guard is gone and Qxf7 is mate.",
          "fen": "r4k2/pp1b1p1Q/3pp1n1/5R2/4P3/1B3q2/P1P1N3/1K6 b - - 1 1",
          "moves": [
            "exf5"
          ]
        },
        {
          "text": "The pawn on e6 can take the rook, but that pawn was the only thing standing between the bishop on b3 and f7. Taking opens the diagonal.",
          "fen": "r4k2/pp1b1p1Q/3p2n1/5p2/4P3/1B3q2/P1P1N3/1K6 w - - 0 2",
          "moves": [
            "Qxf7#"
          ]
        },
        {
          "text": "Mate. The rook on f5 protects the queen, and the king has no square.",
          "fen": "r4k2/pp1b1Q2/3p2n1/5p2/4P3/1B3q2/P1P1N3/1K6 b - - 0 2"
        },
        {
          "text": "Karpov's opponent found the best move in a bad position: the queen takes on b3 with check, giving itself up for the rook.",
          "fen": "r4k2/pp1b1p1Q/3pp1n1/5R2/4P3/1B3q2/P1P1N3/1K6 b - - 1 1",
          "moves": [
            "Qxb3+"
          ]
        },
        {
          "text": "The pawn recaptures. Black is a queen down, but the attack is gone.",
          "fen": "r4k2/pp1b1p1Q/3pp1n1/5R2/4P3/1q6/P1P1N3/1K6 w - - 0 2",
          "moves": [
            "axb3"
          ]
        },
        {
          "text": "Black takes the rook on f5 with the pawn.",
          "fen": "r4k2/pp1b1p1Q/3pp1n1/5R2/4P3/1P6/2P1N3/1K6 b - - 0 2",
          "moves": [
            "exf5"
          ]
        },
        {
          "text": "The knight comes to f4, attacking the black knight on g6.",
          "fen": "r4k2/pp1b1p1Q/3p2n1/5p2/4P3/1P6/2P1N3/1K6 w - - 0 3",
          "moves": [
            "Nf4"
          ]
        },
        {
          "text": "That knight cannot leave g6: if it does, Qh8 checks the king on f8 and skewers the rook on a8 behind it. Karpov converted from there.",
          "fen": "r4k2/pp1b1p1Q/3p2n1/5p2/4PN2/1P6/2P5/1K6 b - - 1 3"
        },
        {
          "text": "Third example. Black is putting White under pressure: the queen is ready to take on g2 and on g1. Both squares are covered, by the bishop on d5 and the rook on e1, so neither idea works yet. Black's bishop lands on e4, a square three white pieces can capture, and not one of those captures saves the game.",
          "fen": "5r1k/b3Rppp/p2B4/P2B4/Q1P1b3/8/1r3qPP/4R2K w - - 0 1",
          "moves": [
            "Bxe4"
          ]
        },
        {
          "text": "The bishop takes the bishop. White's bishop has left d5 and now sits on e4, where it blocks the e-file.",
          "fen": "5r1k/b3Rppp/p2B4/P7/Q1P1B3/8/1r3qPP/4R2K b - - 0 1",
          "moves": [
            "Qxe1#"
          ]
        },
        {
          "text": "The queen takes on e1. The white rook is gone, and the rook on e7 cannot recapture because White's own bishop is standing on e4. Mate.",
          "fen": "5r1k/b3Rppp/p2B4/P7/Q1P1B3/8/1r4PP/4q2K w - - 0 2"
        },
        {
          "text": "Instead the rook takes the bishop, which looks natural: it removes the intruder and keeps the e-file.",
          "fen": "5r1k/b3Rppp/p2B4/P2B4/Q1P1b3/8/1r3qPP/4R2K w - - 0 1",
          "moves": [
            "Rxe4"
          ]
        },
        {
          "text": "But the rook has left e1, and the queen takes on g2 with the rook on b2 behind it.",
          "fen": "5r1k/b4ppp/p2B4/P2B4/Q1P1R3/8/1r3qPP/4R2K b - - 0 1",
          "moves": [
            "Qxg2#"
          ]
        },
        {
          "text": "Mate. The king is boxed in by its own pawns, and nothing can take the queen.",
          "fen": "5r1k/b4ppp/p2B4/P2B4/Q1P1R3/8/1r4qP/4R2K w - - 0 2"
        },
        {
          "text": "White's last try: the rook goes to g1, where it covers g2 as well as the first rank.",
          "fen": "5r1k/b3Rppp/p2B4/P2B4/Q1P1b3/8/1r3qPP/4R2K w - - 0 1",
          "moves": [
            "Rg1"
          ]
        },
        {
          "text": "The queen takes the rook, and the bishop on a7 covers g1 down the long diagonal, so the king cannot take back.",
          "fen": "5r1k/b3Rppp/p2B4/P2B4/Q1P1b3/8/1r3qPP/6RK b - - 1 1",
          "moves": [
            "Qxg1#"
          ]
        },
        {
          "text": "Mate. Three ways to capture the bishop, three mates: that is what an interference move is worth.",
          "fen": "5r1k/b3Rppp/p2B4/P2B4/Q1P1b3/8/1r4PP/6qK w - - 0 2"
        }
      ],
      "question": {
        "prompt": "What does an interference move do?",
        "options": [
          "It puts a piece on a square the defender needs, so the defence stops working",
          "It takes the defending piece off the board",
          "It forces the king to move"
        ],
        "answer_index": 0,
        "explain": "Rh6 does not capture the queen and does not attack the king's square directly: it stands on the h-file between the black queen and the h7 square it was guarding. With the guard cut off, the mate arrives."
      }
    },
    {
      "id": "underpromotion",
      "title": "Underpromotion",
      "summary": "The queen is not always the piece to promote to. The video's three examples: a rook that avoids stalemate, a knight that forks king and queen, and an endgame where a rook promotion beats a stalemate trick.",
      "steps": [
        {
          "text": "A pawn one square from promoting and the enemy king in the corner. The reflex is to make a queen. Look at what that queen covers: g8 and g7 along its lines, while the white king covers g6 and h6. Every square around the black king is covered, and the black king is not in check.",
          "fen": "8/5P1k/8/7K/8/8/8/8 w - - 0 1",
          "moves": [
            "f8=Q"
          ]
        },
        {
          "text": "That is stalemate, and the game is drawn. The strongest piece on the board was the wrong piece to take.",
          "fen": "5Q2/7k/8/7K/8/8/8/8 b - - 0 1"
        },
        {
          "text": "Less is more. Promote to a rook instead.",
          "fen": "8/5P1k/8/7K/8/8/8/8 w - - 0 1",
          "moves": [
            "f8=R"
          ]
        },
        {
          "text": "The rook on f8 covers g8 but not g7, so the black king still has a move.",
          "fen": "5R2/7k/8/7K/8/8/8/8 b - - 0 1",
          "moves": [
            "Kg7"
          ]
        },
        {
          "text": "It has to step away, and king and rook against a bare king wins from there.",
          "fen": "5R2/6k1/8/7K/8/8/8/8 w - - 1 2"
        },
        {
          "text": "Second example. Black is one move from making a queen on f1, but the knight on e3 guards f1, so the pawn cannot promote while that knight is there. The black queen takes the guard.",
          "fen": "8/6pk/1Q5p/1p6/p3q3/P3N2P/5pPK/8 b - - 0 1",
          "moves": [
            "Qxe3"
          ]
        },
        {
          "text": "White recaptures, and the road to f1 is open.",
          "fen": "8/6pk/1Q5p/1p6/p7/P3q2P/5pPK/8 w - - 0 2",
          "moves": [
            "Qxe3"
          ]
        },
        {
          "text": "A queen here lets White check on e4 and hold the draw. A knight is a different story.",
          "fen": "8/6pk/7p/1p6/p7/P3Q2P/5pPK/8 b - - 0 2",
          "moves": [
            "f1=N+"
          ]
        },
        {
          "text": "The knight forks the king on h2 and the queen on e3. The king has to move.",
          "fen": "8/6pk/7p/1p6/p7/P3Q2P/6PK/5n2 w - - 0 3",
          "moves": [
            "Kg1"
          ]
        },
        {
          "text": "And the king steps away from the fork.",
          "fen": "8/6pk/7p/1p6/p7/P3Q2P/6P1/5nK1 b - - 1 3",
          "moves": [
            "Nxe3"
          ]
        },
        {
          "text": "And the knight takes the queen. Black has given up a queen for a knight and comes out of it a queen ahead, with nothing left to defend.",
          "fen": "8/6pk/7p/1p6/p7/P3n2P/6P1/6K1 w - - 0 4"
        },
        {
          "text": "Third example. The pawn is one square from promoting, and the white king is in check from the rook on the third rank. Several king moves are legal; only one of them wins.",
          "fen": "8/2P5/8/8/8/1K1r4/8/k7 w - - 0 1",
          "moves": [
            "Kc2"
          ]
        },
        {
          "text": "The king steps to c2, where it attacks the rook. That is the point: from here no rook check can skewer the king and the new queen on the c-file.",
          "fen": "8/2P5/8/8/8/3r4/2K5/k7 b - - 1 1",
          "moves": [
            "Rd4"
          ]
        },
        {
          "text": "The rook slides to d4, which looks pointless. It is a trap, and it works if White promotes automatically.",
          "fen": "8/2P5/8/8/3r4/8/2K5/k7 w - - 2 2",
          "moves": [
            "c8=Q"
          ]
        },
        {
          "text": "The queen arrives, and the rook comes to c4 with check.",
          "fen": "2Q5/8/8/8/3r4/8/2K5/k7 b - - 0 2",
          "moves": [
            "Rc4+"
          ]
        },
        {
          "text": "The queen has to take it.",
          "fen": "2Q5/8/8/8/2r5/8/2K5/k7 w - - 1 3",
          "moves": [
            "Qxc4"
          ]
        },
        {
          "text": "The queen takes, and Black has no legal move while not in check. Stalemate: the extra queen has drawn the game.",
          "fen": "8/8/8/8/2Q5/8/2K5/k7 b - - 0 3"
        },
        {
          "text": "Back to the trap, and promote to a rook instead. With a rook on c8 the stalemate idea fails, because after the rooks come off the black king can still go to a2.",
          "fen": "8/2P5/8/8/3r4/8/2K5/k7 w - - 2 2",
          "moves": [
            "c8=R"
          ]
        },
        {
          "text": "Black's only defence: the rook goes to a4, guarding the a-file so that Ra8 is no longer mate.",
          "fen": "2R5/8/8/8/3r4/8/2K5/k7 b - - 0 2",
          "moves": [
            "Ra4"
          ]
        },
        {
          "text": "The king goes to b3. It covers a2, attacks the rook on a4, and Rc1 is mate. Black cannot answer both.",
          "fen": "2R5/8/8/8/r7/8/2K5/k7 w - - 1 3",
          "moves": [
            "Kb3"
          ]
        },
        {
          "text": "One square covered and one piece attacked: that is the endgame in a single move.",
          "fen": "2R5/8/8/8/r7/1K6/8/k7 b - - 2 3"
        },
        {
          "text": "Second try from the start, for comparison: the king runs to b4.",
          "fen": "8/2P5/8/8/8/1K1r4/8/k7 w - - 0 1",
          "moves": [
            "Kb4"
          ]
        },
        {
          "text": "Black answers with the king to b2, giving itself room on the a-file.",
          "fen": "8/2P5/8/8/1K6/3r4/8/k7 b - - 1 1",
          "moves": [
            "Kb2"
          ]
        },
        {
          "text": "White promotes anyway, and the rook checks on b3.",
          "fen": "8/2P5/8/8/1K6/3r4/1k6/8 w - - 2 2",
          "moves": [
            "c8=Q"
          ]
        },
        {
          "text": "The king has to run.",
          "fen": "2Q5/8/8/8/1K6/3r4/1k6/8 b - - 0 2",
          "moves": [
            "Rb3+"
          ]
        },
        {
          "text": "The rook checks again on a3.",
          "fen": "2Q5/8/8/8/1K6/1r6/1k6/8 w - - 1 3",
          "moves": [
            "Ka5"
          ]
        },
        {
          "text": "The king steps back towards the pawn.",
          "fen": "2Q5/8/8/K7/8/1r6/1k6/8 b - - 2 3",
          "moves": [
            "Ra3+"
          ]
        },
        {
          "text": "The rook returns to b3, and the checks never stop: the king can never step onto the c-file without losing the queen. Draw.",
          "fen": "2Q5/8/8/K7/8/r7/1k6/8 w - - 3 4",
          "moves": [
            "Kb6"
          ]
        },
        {
          "text": "That is the line the underpromotion avoids.",
          "fen": "2Q5/8/1K6/8/8/r7/1k6/8 b - - 4 4"
        },
        {
          "text": "Third try from the start: the king goes to c4.",
          "fen": "8/2P5/8/8/8/1K1r4/8/k7 w - - 0 1",
          "moves": [
            "Kc4"
          ]
        },
        {
          "text": "Black's rook drops to d1, and the king and pawn are lined up on the c-file, so White cannot promote without a skewer.",
          "fen": "8/2P5/8/8/2K5/3r4/8/k7 b - - 1 1",
          "moves": [
            "Rd1"
          ]
        },
        {
          "text": "Same story: the rook checks from behind and the game is drawn.",
          "fen": "8/2P5/8/8/2K5/8/8/k2r4 w - - 2 2"
        }
      ],
      "question": {
        "prompt": "When is a rook the right piece to promote to?",
        "options": [
          "When a queen would leave the enemy king with no legal move, so the game is drawn",
          "When the rook attacks more squares than the queen",
          "Only when the promotion square is attacked"
        ],
        "answer_index": 0,
        "explain": "A queen covers more squares than a rook, and sometimes one of those squares is the only one the enemy king could still move to. Take that square away and the position is stalemate; leave it open with a rook and the king has to move, which is enough to win."
      }
    },
  ],
};

export default topic;
