// Level 3, topic 3 - "Winning with Tactics".
// Follows the course videos: same positions, same order.
export const winningWithTactics = [
  {
    id: "sacrificing-to-win",
    title: "Sacrificing to Win",
    summary: "Give material to force mate, and see the mate before you give it.",
    steps: [
      {
        text: "A sacrifice is giving up something for something better. Sometimes what you get is a forced checkmate, and then the material does not matter at all.",
        fen: "r5k1/5ppp/q7/4Q3/8/7P/5PP1/4R1K1 w - - 0 1",
        show: "e5",
      },
      {
        text: "Qe8+ throws the queen at the back rank. Black has to take, because the rook on a8 is the only defender there.",
        fen: "r5k1/5ppp/q7/4Q3/8/7P/5PP1/4R1K1 w - - 0 1",
        moves: ["Qe8+"],
      },
      {
        text: "Rxe8 is forced, and the a8 rook has left the eighth rank. Rxe8 is mate.",
        fen: "4r1k1/5ppp/q7/8/8/7P/5PP1/4R1K1 w - - 0 1",
        moves: ["Rxe8#"],
      },
      {
        text: "Not every sacrifice is a mate. Here Black gives a knight to fork the king and the queen: Nf3+ and the rook on e1 falls as well.",
        fen: "4r1k1/2q2ppp/3p4/2p5/2P5/2P2n2/2R2PPP/4Q1K1 w - - 0 1",
      },
      {
        text: "And sometimes you sacrifice on instinct: Bxh7+ rips open the king's cover, and the attack that follows is worth more than a bishop.",
        fen: "r3brk1/5ppp/1qnNp3/p1ppP3/3P4/P1PBR3/1P4PP/3Q1RK1 w - - 0 1",
        moves: ["Bxh7+"],
      },
    ],
    question: {
          "prompt": "White can give up the queen for a forced mate here. What is the move?",
          "fen": "r5k1/5ppp/q7/4Q3/8/7P/5PP1/4R1K1 w - - 0 1",
          "options": [
                "Qe8+",
                "Qxa6",
                "Qh8+"
          ],
          "answer_index": 0,
          "explain": "Material is a means, not the score. If the sacrifice ends the game or wins more, take it."
    },
  },
  {
    id: "trapped-piece",
    title: "Trapped Piece",
    summary: "A piece with no squares is a piece you win.",
    steps: [
      {
        text: "Sixty-four squares can still run out. A knight on the rim has few places to go, and it does not take much to take them all away.",
        fen: "8/1p6/p1b5/8/7p/KP3N2/5k2/8 w - - 0 1",
        show: "h4",
      },
      {
        text: "The knight grabs the pawn on h4, which looks free. It is not free: ...Be4 covers every square the knight can jump to, f3, f5, g2 and g6, and the king walks up to collect it.",
        fen: "8/1p6/p1b5/8/7p/KP3N2/5k2/8 w - - 0 1",
        moves: ["Nxh4", "Be4"],
        note: "A knight on the rim has no escape once a bishop covers its squares.",
      },
      {
        text: "A second trap, and this one starts from a normal-looking position. White castles, which looks like a good move, and Black plays c5, hitting the knight on d4.",
        fen: "r2q1rk1/1bp2pbp/p2p1np1/1p6/3NP3/1BN1Q3/PPP2PPP/R3K2R w KQ - 0 1",
        moves: ["O-O", "c5"],
      },
      {
        text: "The knight retreats to f3, and the pawn keeps walking: c4. Now look at the bishop on b3. a4 is covered by the b5 pawn, a2 and c2 are its own pawns, c4 is the black pawn, and the knight on f6 covers d5. A bishop that looked free three moves ago is lost.",
        fen: "r2q1rk1/1b3pbp/p2p1np1/1pp5/3NP3/1BN1Q3/PPP2PPP/R4RK1 w - - 1 2",
        moves: ["Nf3", "c4"],
        note: "Every square the bishop can reach is taken away.",
      },
      {
        text: "Bishops get trapped the same way. This one looked free three moves ago; now the pawn on b4 has taken its squares and the next move takes the bishop.",
        fen: "r1b1r1k1/1p1nbppp/pq1ppn2/8/3NP3/P1NBBP2/1PPQ2PP/R4RK1 w - - 0 1",
        show: "d3",
      },
      {
        text: "And even the queen. She grabs a pawn on b2, and White has one move that takes away every square: the rook comes to b1, and the queen is lost. It has to be the f-rook, because the a-rook is guarding a3, the queen's only other way out.",
        fen: "r1b1r1k1/1p1nbppp/p2ppn2/8/3NP3/P1NBBP2/1qPQ2PP/R4RK1 w - - 0 1",
        moves: ["Rfb1"],
      },
    ],
    question: {
          "prompt": "Black's queen on b2 has only one safe square, b6. How does White take it away and trap her?",
          "fen": "r1b1r1k1/1p1nbppp/p2ppn2/8/3NP3/P1NBBP2/1qPQ2PP/R4RK1 w - - 0 1",
          "options": [
                "Rfb1",
                "Rab1",
                "Qd3"
          ],
          "answer_index": 0,
          "explain": "A trap is geometry: every escape square is covered, so the piece is lost next move."
    },
  },
  {
    id: "discovered-attack",
    title: "Discovered Attack",
    summary: "Move one piece, and another one starts attacking.",
    steps: [
      {
        text: "Sometimes the strongest move is made by a piece that is not the one attacking. Move a piece out of the way and the piece behind it suddenly points at something valuable.",
        fen: "5rk1/3q1ppp/8/8/8/3B1N1P/5PP1/3R2K1 w - - 0 1",
      },
      {
        text: "The rook on d1 and the queen on d7 are on the same file, with only the bishop in between. Bxh7+ moves it with tempo.",
        fen: "5rk1/3q1ppp/8/8/8/3B1N1P/5PP1/3R2K1 w - - 0 1",
        moves: ["Bxh7+"],
      },
      {
        text: "The king has to take, and only then does the rook see the queen: Rxd7 wins the queen for a bishop.",
        fen: "5r2/3q1ppk/8/8/8/5N1P/5PP1/3R2K1 w - - 0 1",
        moves: ["Rxd7"],
      },
      {
        text: "The discovered attack also works when the piece that moves is the one that attacks. Here d4 hits the bishop on c5, and it opens the dark-squared bishop's line to the queen on g5 at the same time.",
        fen: "r1b1k1nr/1ppp1ppp/p1n5/2b1p1q1/2B1P3/8/PPPP1PPP/RNBQ1RK1 w kq - 0 1",
        moves: ["d4"],
      },
    ],
    question: {
      fen: "r1b1k1nr/1ppp1ppp/p1n5/2b1p1q1/2B1P3/8/PPPP1PPP/RNBQ1RK1 w kq - 0 1",
      prompt: "This is the position the video ends on. Play the move that sets the discovered attack going.",
      answer: "d4",
      hint: "One of White's pieces is standing in the way of another. Move the small one.",
      explain: "d4 takes the centre and clears the d2 square, so the bishop on c1 comes into the game at the same time.",
    },
  },
  {
    id: "discovered-check",
    title: "Discovered Check",
    summary: "A discovered attack against the king: the opponent has no choice.",
    steps: [
      {
        text: "A discovered check is the same idea aimed at the king. Because the king must be saved, the piece that moved gets a completely free move.",
        fen: "4k3/1qp5/8/3p4/8/8/4BPPP/4R1K1 w - - 0 1",
      },
      {
        text: "The rook on e1 and the king on e8 face each other, with the bishop in between. Ba6 attacks the queen on b7 and uncovers the rook at the same time.",
        fen: "4k3/1qp5/8/3p4/8/8/4BPPP/4R1K1 w - - 0 1",
        moves: ["Ba6"],
      },
      {
        text: "The king steps aside, and the bishop takes the queen. The check bought the bishop its move.",
        fen: "5k2/1qp5/B7/3p4/8/8/5PPP/4R1K1 w - - 0 1",
        moves: ["Bxb7"],
      },
      {
        text: "Here White is about to be mated on g2, and the same weapon saves the game: Ne5 attacks the queen on g4 and uncovers the rook's check on c8.",
        fen: "2k3r1/pp3p2/1p3n2/7p/2N3q1/8/PP1Q1PPP/2R3K1 w - - 0 1",
        moves: ["Ne5"],
      },
      {
        text: "The king has to step off the file, and the knight has all the time in the world to help itself to the queen.",
        fen: "2k3r1/pp3p2/1p3n2/4N2p/6q1/8/PP1Q1PPP/2R3K1 b - - 1 1",
        moves: ["Kb8"],
      },
      {
        text: "Nxg4, and White is a queen up. The check paid for the knight's trip.",
        fen: "1k4r1/pp3p2/1p3n2/4N2p/6q1/8/PP1Q1PPP/2R3K1 w - - 2 2",
        moves: ["Nxg4"],
      },
      {
        text: "The same idea works in a middlegame. Black has just grabbed the bishop on b5, and the open e-file runs straight to his king with only the knight on e5 in the way.",
        fen: "r1bqkb1r/pppp1ppp/2n5/1n2N3/8/8/PPPP1PPP/RNBQR1K1 w - - 0 1",
      },
      {
        text: "There are several good moves here, and the best takes something on the way out: Nxc6 removes the knight on c6, hits the queen on d8 and uncovers the rook's check at the same time.",
        fen: "r1bqkb1r/pppp1ppp/2n5/1n2N3/8/8/PPPP1PPP/RNBQR1K1 w - - 0 1",
        moves: ["Nxc6"],
      },
      {
        text: "Black can only put something in the way. The queen on e7 holds the file for a move.",
        fen: "r1bqkb1r/pppp1ppp/2N5/1n6/8/8/PPPP1PPP/RNBQR1K1 b - - 0 1",
        moves: ["Qe7"],
      },
      {
        text: "Nxe7 wins the queen. The knight has taken a knight and a queen in two moves, and the check is what bought the time.",
        fen: "r1b1kb1r/ppppqppp/2N5/1n6/8/8/PPPP1PPP/RNBQR1K1 w - - 1 2",
        moves: ["Nxe7"],
      },
    ],
    question: {
          "prompt": "Black's queen on b7 looks safe. How does White use a discovered check to win it?",
          "fen": "4k3/1qp5/8/3p4/8/8/4BPPP/4R1K1 w - - 0 1",
          "options": [
                "Ba6",
                "Bf3",
                "Bd3"
          ],
          "answer_index": 0,
          "explain": "The king comes first. Whatever the moving piece does is a free hit."
    },
  },
  {
    id: "double-check",
    title: "Double Check",
    summary: "Two checks at once: the king must move.",
    steps: [
      {
        text: "A double check is two pieces giving check at the same time. You cannot block two lines or capture two pieces at once, so the king has to move.",
        fen: "6bk/ppp3r1/7N/8/8/1P6/P1P5/1K5R w - - 0 1",
      },
      {
        text: "Nf7+ is check from the knight and from the rook on h1 at the same time. There is no defence to that.",
        fen: "6bk/ppp3r1/7N/8/8/1P6/P1P5/1K5R w - - 0 1",
        moves: ["Nf7+"],
      },
      {
        text: "The knight can also arrive with a discovered double check: it moves out of the queen's line and checks on its own square as well. Ng3+ here is mate.",
        fen: "K1R5/P6P/1P3NP1/2Bn1Q2/8/p5b1/1pp3qp/1kr5 b - - 0 1",
        show: "d5",
      },
      {
        text: "And when the two checking pieces are both attacked, it still does not matter: Ne7+ checks with the knight and the queen, and Black cannot take both.",
        fen: "5bk1/3b2pp/8/3N4/r1Q5/7P/3r2P1/5B1K w - - 0 1",
        moves: ["Ne7+"],
      },
    ],
    question: {
      fen: "5bk1/3b2pp/8/3N4/r1Q5/7P/3r2P1/5B1K w - - 0 1",
      prompt: "This is the position the video ends on. Play the double check.",
      answer: "Ne7+",
      hint: "One knight move can uncover the queen and give check with the knight at the same time.",
      explain: "Ne7+ is double check: the knight checks the king and uncovers the queen's line. Nothing can block two checks at once, so the king has to move.",
    },
  },
  {
    id: "remove-the-defender",
    title: "Remove the Defender",
    summary: "Take away the guard and the piece behind it falls.",
    steps: [
      {
        text: "A defended piece cannot be taken, until the defender goes. The simplest way is to capture it, even at a price.",
        fen: "3r1rk1/1pq1bppp/p1p1pn2/8/3P2N1/2PQ3P/PPB2PP1/R3R1K1 w - - 0 1",
      },
      {
        text: "The knight on f6 is the only guard of h7, where the queen wants to land. Nxf6+ takes it with check.",
        fen: "3r1rk1/1pq1bppp/p1p1pn2/8/3P2N1/2PQ3P/PPB2PP1/R3R1K1 w - - 0 1",
        moves: ["Nxf6+"],
      },
      {
        text: "The bishop recaptures, and the road to h7 is open: Qh7 mate.",
        fen: "3r1rk1/1pq2ppp/p1p1pb2/8/3P4/2PQ3P/PPB2PP1/R3R1K1 w - - 0 1",
        moves: ["Qh7#"],
      },
      {
        text: "The defender can also be removed by attacking it first, so that it has to leave. That is deflection, and the next lesson covers it.",
        fen: "5rk1/R5np/3q2p1/8/3PQ3/7P/6P1/6K1 w - - 0 1",
        moves: ["Rxg7+"],
      },
    ],
    question: {
      fen: "5rk1/R5np/3q2p1/8/3PQ3/7P/6P1/6K1 w - - 0 1",
      prompt: "This is the position the video ends on. Play the move that removes the defender.",
      answer: "Rxg7+",
      hint: "The mate square is guarded by one piece. Take that piece, and take it with tempo.",
      explain: "Rxg7+ removes the knight that was defending the square White needs, and it comes with check, so Black has no time to save anything.",
    },
  },
  {
    id: "smothered-mate",
    title: "Smothered Mate",
    summary: "The knight mates a king buried by its own pieces.",
    steps: [
      {
        text: "The smothered mate is the prettiest mate with a knight: the king is walled in by its own pieces and the knight jumps in.",
        fen: "1r5k/6pp/8/6N1/2Q5/8/8/6K1 w - - 0 1",
      },
      {
        text: "Nf7+ forces the king to g8, where it stands on the same diagonal as the queen.",
        fen: "1r5k/6pp/8/6N1/2Q5/8/8/6K1 w - - 0 1",
        moves: ["Nf7+"],
      },
      {
        text: "Nh6+ is a double check: the knight checks the king and uncovers the queen on the long diagonal at the same time. The king has to go back to h8.",
        fen: "1r4k1/5Npp/8/8/2Q5/8/8/6K1 w - - 0 1",
        moves: ["Nh6+"],
      },
      {
        text: "Now the queen sacrifice: Qg8+ forces the rook to block its own king in.",
        fen: "1r5k/6pp/7N/8/2Q5/8/8/6K1 w - - 0 1",
        moves: ["Qg8+"],
      },
      {
        text: "Rxg8 is forced, and the king is smothered by its own rook and pawns. Nf7 is mate.",
        fen: "6rk/6pp/7N/8/8/8/8/6K1 w - - 0 1",
        moves: ["Nf7#"],
      },
    ],
    question: {
      fen: "6rk/6pp/7N/8/8/8/8/6K1 w - - 0 1",
      prompt: "This is the position the video ends on. Play the smothered mate.",
      answer: "Nf7#",
      hint: "The king is walled in by its own pieces. The knight is the one piece that can reach inside.",
      explain: "Nf7 is mate: the king cannot move, and not one of the pieces around it can take the knight or block the check.",
    },
  },
  {
    id: "deflection",
    title: "Deflection",
    summary: "Drag the defender away from what it was guarding.",
    steps: [
      {
        text: "If you cannot capture the defender, make it leave. Deflection is forcing a piece away from the square it has to watch.",
        fen: "6k1/3r1ppp/5n2/8/4N3/5P2/3R2PP/6K1 w - - 0 1",
      },
      {
        text: "Nxf6+ removes the guard of d7, and after gxf6 the rook takes on d7.",
        fen: "6k1/3r1ppp/5n2/8/4N3/5P2/3R2PP/6K1 w - - 0 1",
        moves: ["Nxf6+"],
      },
      {
        text: "Taking is forced: the pawn on g7 has to deal with the check, and the rook on d7 loses the piece that was covering it.",
        fen: "6k1/3r1ppp/5N2/8/8/5P2/3R2PP/6K1 b - - 0 1",
        moves: ["gxf6"],
      },
      {
        text: "Rxd7, and White is a whole rook up. Removing the guard by taking it is the simple version of the idea.",
        fen: "6k1/3r1p1p/5p2/8/8/5P2/3R2PP/6K1 w - - 0 2",
        moves: ["Rxd7"],
      },
      {
        text: "Here the rook on c8 guards the queen on c4. Rd8+ deflects it: the rook must take, and the queen hangs.",
        fen: "2r3k1/pp3pp1/7p/8/2q5/7P/PPQ2PP1/3R2K1 w - - 0 1",
        moves: ["Rd8+"],
      },
      {
        text: "Rxd8, and Qxc4 wins the queen for a rook.",
        fen: "3r2k1/pp3pp1/7p/8/2q5/7P/PPQ2PP1/6K1 w - - 0 1",
        moves: ["Qxc4"],
      },
      {
        text: "Sometimes the guard you have to move is the king itself. Here the black king on e7 is the only thing holding the queen on d7, and the trade on c7 is all Black is expecting.",
        fen: "r7/p1Qqk1pp/4p3/1p6/8/P6P/1P4P1/5RK1 w - - 0 1",
        moves: ["Rf7+"],
      },
      {
        text: "The rook is offered and the king has to take it. Stepping aside with Ke8 walks into Qxd7 mate, because the rook on f7 covers d7 along the seventh rank.",
        fen: "r7/p1QqkRpp/4p3/1p6/8/P6P/1P4P1/6K1 b - - 1 1",
        moves: ["Kxf7"],
      },
      {
        text: "Qxd7+ wins the queen for a rook. The king that was guarding her is two files away and cannot come back in time.",
        fen: "r7/p1Qq1kpp/4p3/1p6/8/P6P/1P4P1/6K1 w - - 0 2",
        moves: ["Qxd7+"],
      },
      {
        text: "One more, and here the two rooks stare at each other on the f-file. White's rook is defended by the king on g1 and by nothing else. With Black to move, the question is how to pull that king away.",
        fen: "5rk1/2pq2pp/1p1b4/8/3P4/2N4P/1P1Q2P1/5RK1 b - - 0 1",
        moves: ["Bh2+"],
      },
      {
        text: "The bishop is lost and Black knows it. Kxh2 is forced, and the king has left the defence of the rook behind.",
        fen: "5rk1/2pq2pp/1p6/8/3P4/2N4P/1P1Q2Pb/5RK1 w - - 1 2",
        moves: ["Kxh2"],
      },
      {
        text: "Rxf1, and Black has won a rook for the bishop. The king on h2 is two files away and cannot take back.",
        fen: "5rk1/2pq2pp/1p6/8/3P4/2N4P/1P1Q2PK/5R2 b - - 0 2",
        moves: ["Rxf1"],
      },
    ],
    question: {
          "prompt": "White to move. How does White deflect the black king away from the defence of the queen?",
          "fen": "r7/p1Qqk1pp/4p3/1p6/8/P6P/1P4P1/5RK1 w - - 0 1",
          "turn": "w",
          "options": ["Rf7+", "Qxa7", "Re1+"],
          "answer_index": 0,
          "explain": "The rook checks on f7, right next to the king and the queen. If the king takes it, Qxd7 wins the queen; if the king steps away, the rook takes the queen. The defender is lured away and the piece behind it falls."
    },
  },
  {
    id: "decoy",
    title: "Decoy",
    summary: "Lure a piece onto a square where it loses.",
    steps: [
      {
        text: "A decoy is the mirror image of deflection: instead of pulling a defender away, you force a piece onto a square it does not want.",
        fen: "4q1k1/5pp1/8/5Q2/4B3/8/6K1/7R w - - 0 1",
      },
      {
        text: "Qh7+ alone lets the king escape to f8. Rh8+ first drags the king onto h8, where the queen can mate it.",
        fen: "4q1k1/5pp1/8/5Q2/4B3/8/6K1/7R w - - 0 1",
        moves: ["Rh8+"],
      },
      {
        text: "Kxh8 is forced, and Qh7 is mate with the bishop covering the flight squares.",
        fen: "4q2k/5pp1/8/5Q2/4B3/8/6K1/8 w - - 0 1",
        moves: ["Qh7#"],
      },
      {
        text: "Decoys do not have to end in mate. A pawn works just as well: here White is a whole rook down, but the queen on c7 keeps the black king off the seventh rank, so the g-pawn can walk up and give itself away.",
        fen: "8/2Q5/1r2q1pk/7p/6P1/6K1/6P1/8 w - - 0 1",
        moves: ["g5+"],
      },
      {
        text: "The pawn is check, and the king has to take it. Kxg5 drags the king into the open, away from the shelter of h6.",
        fen: "8/2Q5/1r2q1pk/6Pp/8/6K1/6P1/8 b - - 0 1",
        moves: ["Kxg5"],
      },
      {
        text: "Qf4 is mate. The king has no square left, and the queen on f4 is untouchable.",
        fen: "8/2Q5/1r2q1p1/6kp/8/6K1/6P1/8 w - - 0 2",
        moves: ["Qf4#"],
      },
      {
        text: "Decoys also win material. The bishop steps to b5 and pins the queen to the king, and Black cannot resist taking it.",
        fen: "3rkb1r/pp1q1ppp/3p2n1/3Np3/4P3/3B4/PP3PPP/R2Q1RK1 w - - 0 1",
        moves: ["Bb5"],
      },
      {
        text: "Qxb5 takes the bait, and the queen lands on a square where the knight on d5 can reach her.",
        fen: "3rkb1r/pp1q1ppp/3p2n1/1B1Np3/4P3/8/PP3PPP/R2Q1RK1 b - - 1 1",
        moves: ["Qxb5"],
      },
      {
        text: "Nc7+ forks the king on e8 and the queen on b5. White wins the queen for the bishop that was offered.",
        fen: "3rkb1r/pp3ppp/3p2n1/1q1Np3/4P3/8/PP3PPP/R2Q1RK1 w - - 0 2",
        moves: ["Nc7+"],
      },
    ],
    question: {
          "prompt": "A check on h7 only drives the king to f8. How does White drag it to h8 instead?",
          "fen": "4q1k1/5pp1/8/5Q2/4B3/8/6K1/7R w - - 0 1",
          "options": [
                "Rh8+",
                "Qh7+",
                "Qh5"
          ],
          "answer_index": 0,
          "explain": "You choose the square for the opponent's piece, and it is the wrong one."
    },
  },
  {
    id: "desperado-and-zwischenzug",
    title: "Desperado and Zwischenzug",
    summary: "A doomed piece can still take something with it, and a move can wait.",
    steps: [
      {
        text: "A piece that is going to be captured anyway has nothing to lose. Before it goes, it should take something with it. That is the desperado.",
        fen: "N4k1r/pb3ppp/1p1b1n2/2p1p3/2P5/4PN2/PP3PPP/R1B2RK1 w - - 0 1",
        show: "a8",
      },
      {
        text: "The knight on a8 is trapped, so it grabs the b6 pawn first. Nxb6, and only then does Black take it.",
        fen: "N4k1r/pb3ppp/1p1b1n2/2p1p3/2P5/4PN2/PP3PPP/R1B2RK1 w - - 0 1",
        moves: ["Nxb6"],
      },
      {
        text: "The same with a rook: it is lost to the fork on g4, so it takes h7 and a knight on the way out.",
        fen: "r2q3k/1p1r3n/p1p1p3/4Pp2/2NP1Pp1/2P2Q1R/PP4P1/2KR4 w - - 0 1",
        moves: ["Rxh7+"],
      },
      {
        text: "A zwischenzug is an in-between move: you are expected to recapture, and instead you play something more forcing first. Here Qa4+ comes before taking the bishop back.",
        fen: "r3k2r/4nppp/3ppq2/p7/3PP3/P1b5/1P1B1PPP/R2QR1K1 w kq - 0 1",
        moves: ["Qa4+"],
      },
    ],
    question: {
          "prompt": "Black's g4 pawn forks your queen and rook, and the rook cannot be saved. What should White do before moving the queen?",
          "fen": "r2q3k/1p1r3n/p1p1p3/4Pp2/2NP1Pp1/2P2Q1R/PP4P1/2KR4 w - - 0 1",
          "options": [
                "Rxh7+",
                "Qd3",
                "Rdh1"
          ],
          "answer_index": 0,
          "explain": "You are not forced to recapture. Play the more forcing move first, then take."
    },
  },
];

