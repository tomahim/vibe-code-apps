// Level 4, topic 3 - "Activating Your Pieces", part three.
// Positions and moves taken from the course videos board frames.
export const pawnsInMiddlegame = [
  {
    id: "pawns-in-the-middlegame",
    title: "Pawns in the Middlegame",
    summary: "Pawn majorities and the minority attack: which side of the board to play on.",
    steps: [
      { text: "Pawns decide which side of the board you play on. Here White has three pawns on the queenside against Black's four, and the video's idea is the minority attack: attack where you are weaker in pawns, because every trade there leaves the defender with a weakness.", fen: "r1bq1rk1/p2nbppp/2p2n2/1p1p2B1/1P1P4/2NBPN2/P1Q2PPP/1R3RK1 w - - 0 1" },
      { text: "Black has blocked with b5, and this is the move that keeps the attack going. White hits the b5 pawn, and if Black takes, White gets a passed pawn on the b-file; if Black holds, the c6 pawn stays as the long-term target on the open c-file.", fen: "r1bq1rk1/p2nbppp/2p2n2/1p1p2B1/1P1P4/2NBPN2/P1Q2PPP/1R3RK1 w - - 0 1", moves: ["a4"] },
      { text: "That is the whole plan of the minority attack: you are not trying to win with the pawns you have on that side, you are trying to leave your opponent with a pawn that cannot be defended by another pawn. The video then follows the same idea in the other direction, where Black has the majority and pushes it to make a passed pawn.", fen: "r1bq1rk1/p2nbppp/2p2n2/1p1p2B1/PP1P4/2NBPN2/2Q2PPP/1R3RK1 b - a3 0 1" },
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
