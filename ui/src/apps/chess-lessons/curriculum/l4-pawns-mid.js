// Level 4, topic 3 - "Activating Your Pieces", part three.
// Positions and moves taken from the course videos board frames.
export const pawnsInMiddlegame = [
  {
    id: "pawns-in-the-middlegame",
    title: "Pawns in the Middlegame",
    summary: "Pawn majorities and the minority attack: which side of the board to play on, and how a structure turns into a plan.",
    steps: [
      {
        text: "Pawns decide which side of the board the middlegame is played on. White's four kingside pawns outnumber Black's three, but they stand in front of White's own king, so pushing them opens lines towards it. Black's extra pawn on the queenside is the asset that can walk forward without exposing anyone. This is Capablanca with the black pieces, and the queenside is his side of the board.",
        fen: "1r3rk1/ppq2ppp/4b3/2p5/4Q3/2R1P1P1/PP3PBP/R5K1 b - - 0 1",
      },
      {
        text: "Black starts the majority moving with ...b5. The pawn takes space and the queenside majority is on its way.",
        fen: "1r3rk1/ppq2ppp/4b3/2p5/4Q3/2R1P1P1/PP3PBP/R5K1 b - - 0 1",
        moves: ["b5"],
      },
      {
        text: "White plays a3 to take b4 away from the pawns and slow the advance down. It makes Black work for the space but it cannot stop the majority.",
        fen: "1r3rk1/ppq2ppp/4b3/2p5/4Q3/2R1P1P1/PP3PBP/R5K1 b - - 0 1",
        moves: ["b5","a3"],
      },
      {
        text: "Black takes even more ground with ...c4, planting a pawn deep in White's half and cramping the queenside pieces.",
        fen: "1r3rk1/ppq2ppp/4b3/2p5/4Q3/2R1P1P1/PP3PBP/R5K1 b - - 0 1",
        moves: ["b5","a3","c4"],
      },
      {
        text: "The plan continues with ...a5 and ...b4. The majority is not there to win a pawn move by move; it is there to make a passed pawn, and in this game that pawn decided the result.",
        fen: "1r3rk1/ppq2ppp/4b3/2p5/4Q3/2R1P1P1/PP3PBP/R5K1 b - - 0 1",
        moves: ["b5","a3","c4"],
      },
      {
        text: "Later in the game the majority is far advanced and Black's rook threatens to land on c2. White cannot take it, because the b-pawn would run through to promotion. White's Bd1 covers the square instead, so Black breaks through with ...c3: after bxc3 comes ...b2, and White's rook cannot stop the pawn and guard the bishop on d1 at the same time. Rxb2 and Rxd1 left Capablanca a bishop up for two pawns, and he converted without trouble.",
        fen: "1r3rk1/ppq2ppp/4b3/2p5/4Q3/2R1P1P1/PP3PBP/R5K1 b - - 0 1",
        moves: ["b5","a3","c4"],
      },
      {
        text: "A different structure, and this time White has the fewer pawns. In this Queen's Gambit Declined position Black's queenside pawns outnumber White's, yet White is the one who plays there. The idea is the minority attack: attack on the side where you are outnumbered, because the trades you force there leave the defender with a pawn no other pawn can guard.",
        fen: "r1bqr1k1/pp1nbppp/2p2n2/3p2B1/1P1P4/2NBPN2/P1Q2PPP/1R3RK1 b - - 0 1",
      },
      {
        text: "White's b-pawn is already on b4 and the target is c6. If Black blocks with ...b5, the c6 pawn loses the b7 pawn that defended it, and it becomes a long-term target on the c-file.",
        fen: "r1bqr1k1/pp1nbppp/2p2n2/3p2B1/1P1P4/2NBPN2/P1Q2PPP/1R3RK1 b - - 0 1",
        moves: ["b5"],
      },
      {
        text: "If Black guards the b5 square with ...a6, White plays a4 and b5 anyway. Black has to answer ...Nf8 to hold the square, White's b-pawn crashes through, and after the a-pawns and then the c-pawn are traded the b-file is open and Black's d-pawn is hanging.",
        fen: "r1bqr1k1/pp1nbppp/2p2n2/3p2B1/1P1P4/2NBPN2/P1Q2PPP/1R3RK1 b - - 0 1",
        moves: ["a6","a4","Nf8","b5","axb5","axb5","cxb5","Bxb5"],
      },
      {
        text: "If Black pushes ...c5 instead, White takes the pawn and Black's d5 pawn is left isolated. Trying to get the pawn back with ...Bxc5 walks into Bxf6: the queen cannot recapture without dropping d5, and after gxf6 Black's kingside pawns are broken and Rfd1 piles onto the weak d-pawn.",
        fen: "r1bqr1k1/pp1nbppp/2p2n2/3p2B1/1P1P4/2NBPN2/P1Q2PPP/1R3RK1 b - - 0 1",
        moves: ["c5","dxc5","Bxc5","Bxf6"],
      },
      {
        text: "If Black simply develops with ...Ng6, the minority attack has already done its job: bxc6 and bxc6 leave a weak pawn on c6 that will be pressed down the open c-file for the rest of the game.",
        fen: "r1bqr1k1/pp1nbppp/2p2n2/3p2B1/1P1P4/2NBPN2/P1Q2PPP/1R3RK1 b - - 0 1",
        moves: ["Ng6","bxc6","bxc6"],
      },
      {
        text: "The third position needs no majority and no minority attack. Black has every piece except the rook on a8 aimed at the kingside, but there are no open lines to work with. The pawns can make them: ...f4 hits the knight on e3 and the g3 pawn at the same time.",
        fen: "r1bq1rk1/pp4pp/2pb1n2/3p1p2/3P4/1NP1N1PP/PP3PB1/R2Q1RK1 b - - 0 1",
      },
      {
        text: "If the knight steps away, ...fxg3 simply wins a pawn. If White takes the pawn instead, the dark-squared bishop recaptures on f4 and comes to life.",
        fen: "r1bq1rk1/pp4pp/2pb1n2/3p1p2/3P4/1NP1N1PP/PP3PB1/R2Q1RK1 b - - 0 1",
        moves: ["f4","gxf4","Bxf4"],
      },
      {
        text: "One pawn trade changes the whole position. The bishop on f4 eyes the h2 to b8 diagonal and the king on g1, the light-squared bishop now presses the h3 pawn that has no pawn to defend it, and with f5 empty the rook on f8 gets the f-file as soon as the knight moves. Black's pieces are ready to join the attack and White's are still spectators.",
        fen: "r1bq1rk1/pp4pp/2pb1n2/3p1p2/3P4/1NP1N1PP/PP3PB1/R2Q1RK1 b - - 0 1",
        moves: ["f4","gxf4","Bxf4"],
      },
    ],
    question: {
      "prompt": "What is the minority attack?",
      "options": [
        "Attacking the side where you have fewer pawns, to create a weakness",
        "Attacking with your smallest piece",
        "Trading all your pawns on one side"
      ],
      "answer_index": 0,
      "explain": "You attack where you are weaker in pawns. Every trade there leaves the defender with a pawn no other pawn can defend, and that pawn becomes the target."
    },
  },
];
