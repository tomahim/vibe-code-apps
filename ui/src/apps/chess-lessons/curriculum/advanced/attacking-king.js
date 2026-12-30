const topic = {
  id: "attacking-the-king",
  title: "Attacking the King",
  subtitle: "Attacks on the king, from the first weakness to the mating net",
  lessons: [
    {
      id: "king-in-danger",
      title: "King in Danger",
      summary: "Attacking a king whose cover has gone, and the defensive resources that keep it alive.",
      steps: [
        {
          text: "Material is level and both kings sit behind pawns, but look at Black's e7 pawn: White's rook on e1 attacks it and nothing but the king defends it. A pawn held by the king alone is a target, and that is where the attack begins.",
          fen: "4k1r1/4ppr1/2qp4/7Q/8/R5PP/5P1K/4R3 w - - 0 1",
        },
        {
          text: "The rook swings to the seventh rank to hit the same pawn a second time.",
          fen: "4k1r1/4ppr1/2qp4/7Q/8/R5PP/5P1K/4R3 w - - 0 1",
          moves: ["Ra7"],
        },
        {
          text: "Black has to do something about the pawn. If it steps to e6, the f7 pawn is pinned by the queen on h5, so the pawn on e6 is simply hanging and the rook takes it with check.",
          fen: "4k1r1/4ppr1/2qp4/7Q/8/R5PP/5P1K/4R3 w - - 0 1",
          moves: ["Ra7","e6","Rxe6+"],
        },
        {
          text: "If the king steps out to f8 instead, White doubles on the seventh rank and all three heavy pieces bear down on f7. Black's position collapses.",
          fen: "4k1r1/4ppr1/2qp4/7Q/8/R5PP/5P1K/4R3 w - - 0 1",
          moves: ["Ra7","e6","Rxe6+","Kf8","Re7"],
        },
        {
          text: "Taking the rook walks the king into the middle of the board. The queen checks on a5, the rook comes to the seventh, and Kb8 tries to cover a8. The rook on a7 sacrifices itself there: the queen is lured to a8, and c7 is left undefended for mate.",
          fen: "4k1r1/4ppr1/2qp4/7Q/8/R5PP/5P1K/4R3 w - - 0 1",
          moves: ["Ra7","e6","Rxe6+","Kd8","Qa5+","Kc8","Ree7","Kb8","Ra8+","Qxa8","Qc7#"],
        },
        {
          text: "Black's other try is to push the pawn past the attack to e5. White rips the position open anyway: the rook takes on e5, and when the pawn recaptures the queen enters with check. The king runs to d8, the queen checks on b8, and d6 finishes with mate next move.",
          fen: "4k1r1/4ppr1/2qp4/7Q/8/R5PP/5P1K/4R3 w - - 0 1",
          moves: ["Ra7","e5","Rxe5+","dxe5","Qxe5+","Kd8","Qb8+","Qc8","Qd6+"],
        },
        {
          text: "A second shape of the same attack. White's bishop and queen are aimed at h7, and Black's knight on f6 is the piece holding that square. It is attacked twice and defended twice, so it is not yet a target, but it is the piece that has to be removed.",
          fen: "r3r1k1/1pqnbppp/p3pn2/6B1/3P4/2PQN3/PP4PP/1B2RR1K w - - 0 1",
        },
        {
          text: "The bishop takes the knight, and the threat of Qxh7 forces Black to recapture with the other knight. Then the rook crashes into f6: gxf6 allows Qh7+ and Qh8 mate, so Black must take with the bishop. The queen takes on h7 with check. Instead of the hasty Qh8+ that lets the king out on e7, the knight goes to d5, hitting the queen and covering e7 at the same time. Black cannot save both.",
          fen: "r3r1k1/1pqnbppp/p3pn2/6B1/3P4/2PQN3/PP4PP/1B2RR1K w - - 0 1",
          moves: ["Bxf6","Nxf6","Rxf6","Bxf6","Qxh7+","Kf8","Nd5"],
        },
        {
          text: "From the defender's side the remedy is a knight on f8. It covers h7 and White cannot prise it away, so there is no mate. A passive knight is a small price for that.",
          fen: "r3r1k1/1pqnbppp/p3pn2/6B1/3P4/2PQN3/PP4PP/1B2RR1K b - - 0 1",
          moves: ["Nf8"],
        },
        {
          text: "The other side of the same idea. White's king is still on e1 and wants to castle out of the centre, and Black's light-squared bishop is shut in behind its own pawn on c4. Black to move.",
          fen: "r3r1k1/3q1ppp/b4n2/3p4/p1pP1B2/P3N3/2PQ1PPP/3RK2R b - - 0 1",
        },
        {
          text: "The pawn steps forward to c3. It costs a pawn, but it clears the a6 bishop's diagonal to the light squares around the king, and it hits the queen on d2 on the way.",
          fen: "r3r1k1/3q1ppp/b4n2/3p4/p1pP1B2/P3N3/2PQ1PPP/3RK2R b - - 0 1",
          moves: ["c3"],
        },
        {
          text: "White has to take, and now that diagonal is open. The queen swings to g4: it eyes g2, it threatens mate on e2 because the bishop covers that square, and White has no comfortable way to cover everything.",
          fen: "r3r1k1/3q1ppp/b4n2/3p4/p1pP1B2/P3N3/2PQ1PPP/3RK2R b - - 0 1",
          moves: ["c3","Qxc3","Qg4"],
        },
        {
          text: "The queen comes back to d2 to cover e2, but that leaves g2 loose. Qxg2 wins the pawn and attacks the rook on h1. Moving it to f1 looks safe and is not: the bishop on a6 covers f1, so Qxf1 is mate. By giving up a pawn Black kept the king in the centre, and White's passive pieces could not cope with the coordinated attack.",
          fen: "r3r1k1/3q1ppp/b4n2/3p4/p1pP1B2/P3N3/2PQ1PPP/3RK2R b - - 0 1",
          moves: ["c3","Qxc3","Qg4","Qd2","Qxg2","Rf1","Qxf1#"],
        },
        {
          text: "Now the defending side. White's king has little cover and Black is ready to mate on g2. Both pawn moves in front of the king look natural and both lose.",
          fen: "4rrk1/1bp3pp/pp4q1/2b5/8/1P2P3/PB1RBPPP/2Q2RK1 w - - 0 1",
        },
        {
          text: "f3 allows Bxe3+ forking king and rook, so g3 is the only pawn move, and it weakens the light squares. Black gives up a rook on e3: fxe3 Bxe3+ and two bishops, rook and queen swamp the defence. Rf2 meets Bxf2+, Kf1 walks into Bxg3+ discovering the rook's check. Blocking with the bishop only loses it to Rxf3+, and the king is dragged to d1 for Rf1 mate.",
          fen: "4rrk1/1bp3pp/pp4q1/2b5/8/1P2P3/PB1RBPPP/2Q2RK1 w - - 0 1",
          moves: ["g3","Rxe3","fxe3","Bxe3+","Rf2","Bxf2+","Kf1","Bxg3+","Bf3","Rxf3+","Ke2","Qe4+","Kd1","Rf1#"],
        },
        {
          text: "So the defence has to be active. White cannot play Bf3 because the g2 pawn is pinned, but the bishop can check on c4 and then sit on d5, offering the trade of light-squared bishops. Trade them and the king is far less exposed; later the bishop can return to c4 and hit the king side.",
          fen: "4rrk1/1bp3pp/pp4q1/2b5/8/1P2P3/PB1RBPPP/2Q2RK1 w - - 0 1",
          moves: ["Bc4+","Kh8","Bd5"],
        },
      ],
      question: {
        prompt: "Black's e7 pawn is defended only by the king. What does that tell White?",
        options: ["Attack that square: nothing else can hold it","Trade queens to take the pressure off","Push the h-pawn to open a file"],
        answer_index: 0,
        explain: "A pawn that only the king defends is a target. Rook to a7 piles on it, and every way of saving it leaves Black worse.",
      },
    },
    {
      id: "attacking-the-castled-king",
      title: "Attacking the Castled King",
      summary: "The Greek gift and the double bishop sacrifice: giving material to open the files in front of a castled king.",
      steps: [
        {
          text: "Castling is not a guarantee of safety. White's pawn on e5 has pushed the knight off f6, so the only piece guarding h7 is the king itself. That is the signal for the oldest attacking idea in the book.",
          fen: "r1bqrbk1/pp1n1ppp/2n1p3/3pP3/3P4/2NB1N2/PP3PPP/R1BQ1RK1 w - - 0 1",
        },
        {
          text: "Ng5 would pile a second attacker on h7, but ...g6 simply covers the square. The stronger move gives up a piece: the Greek gift, Bxh7+.",
          fen: "r1bqrbk1/pp1n1ppp/2n1p3/3pP3/3P4/2NB1N2/PP3PPP/R1BQ1RK1 w - - 0 1",
          moves: ["Bxh7+"],
        },
        {
          text: "If Black declines with Kh8, White has won a pawn for nothing and Ng5 follows, hitting f7 and the queen, with a discovered check waiting on the b1-h7 diagonal. Declining is not an answer.",
          fen: "r1bqrbk1/pp1n1ppp/2n1p3/3pP3/3P4/2NB1N2/PP3PPP/R1BQ1RK1 w - - 0 1",
          moves: ["Bxh7+","Kh8","Ng5"],
        },
        {
          text: "Black normally accepts: Kxh7. The knight comes in with check, and the attack has to keep moving because White is a piece down.",
          fen: "r1bqrbk1/pp1n1ppp/2n1p3/3pP3/3P4/2NB1N2/PP3PPP/R1BQ1RK1 w - - 0 1",
          moves: ["Bxh7+","Kxh7","Ng5+"],
        },
        {
          text: "The king steps out to g6 and the queen joins with check on d3. Black has to block with f5, and the pawn on e5 takes it en passant with check, ripping the position open again.",
          fen: "r1bqrbk1/pp1n1ppp/2n1p3/3pP3/3P4/2NB1N2/PP3PPP/R1BQ1RK1 w - - 0 1",
          moves: ["Bxh7+","Kxh7","Ng5+","Kg6","Qd3+","f5","exf6+"],
        },
        {
          text: "The king recaptures on f6, the queen checks on f3, and White keeps driving: Qf7+ Kh6, and now Nxe6 takes the last defender and uncovers the bishop's check along c1-h6. The knight also lands on a square where it hits the queen on d8, so the attack wins the queen.",
          fen: "r1bqrb2/pp1n2p1/2n1pPk1/3p2N1/3P4/2NQ4/PP3PPP/R1B2RK1 b - - 0 5",
          moves: ["Kxf6","Qf3+","Kg6","Qf7+","Kh6","Nxe6+"],
        },
        {
          text: "If the king hides on g8 instead, the queen comes to h5 with mate threatened on h7, and Black's only way out is to give the queen for the knight with Qxg5. That is how much the Greek gift is worth.",
          fen: "r1bqrbk1/pp1n1ppp/2n1p3/3pP3/3P4/2NB1N2/PP3PPP/R1BQ1RK1 w - - 0 1",
          moves: ["Bxh7+","Kxh7","Ng5+","Kg8","Qh5","Qxg5"],
        },
        {
          text: "The same sacrifice fails if Black's dark-squared bishop stands on e7 instead of f8. It goes in the same way, and after Kxh7 Ng5+ the bishop simply takes the knight. Qh5+ is met by Bh6, and Black is two pieces up with no attack left. One square decides the whole idea.",
          fen: "r1bq1rk1/pp1nbppp/2n1p3/3pP3/3P4/2NB1N2/PP3PPP/R1BQ1RK1 w - - 0 1",
          moves: ["Bxh7+","Kxh7","Ng5+","Bxg5","Qh5+","Bh6"],
        },
        {
          text: "A larger version of the same attack. Both of White's bishops point at the king side, and again only the king defends h7. This time White is ready to give up both bishops.",
          fen: "3r1rk1/1pq1bppp/p1n1p3/2P5/5P2/1P1B4/PB2Q1PP/2R2R1K w - - 0 1",
        },
        {
          text: "The first sacrifice opens the h-file: Bxh7+ Kxh7, queen to h5 with check, king back to g8. Now the second bishop goes to g7, tearing open the g-file and threatening mate on h8.",
          fen: "3r1rk1/1pq1bppp/p1n1p3/2P5/5P2/1P1B4/PB2Q1PP/2R2R1K w - - 0 1",
          moves: ["Bxh7+","Kxh7","Qh5+","Kg8","Bxg7"],
        },
        {
          text: "Black tries to make room with f5 and the queen steps to g6, threatening mate next move with Be5. Rf7 does not save it: Be5 anyway discovers the queen's check and wins the black queen.",
          fen: "3r1rk1/1pq1bppp/p1n1p3/2P5/5P2/1P1B4/PB2Q1PP/2R2R1K w - - 0 1",
          moves: ["Bxh7+","Kxh7","Qh5+","Kg8","Bxg7","f5","Qg6","Rf7","Be5"],
        },
        {
          text: "So Black takes the second bishop. The queen checks on g4 and the king is pushed to h7, cut off from its own army. With both files open the rook lift ends it: Rc3 and Rh3 is mate. Two pieces for two files.",
          fen: "3r1rk1/1pq1bppp/p1n1p3/2P5/5P2/1P1B4/PB2Q1PP/2R2R1K w - - 0 1",
          moves: ["Bxh7+","Kxh7","Qh5+","Kg8","Bxg7","Kxg7","Qg4+","Kh7","Rc3"],
        },
      ],
      question: {
        prompt: "Why does the Greek gift work in this position?",
        options: ["The knight has been driven off f6, so only the king guards h7","White is ahead in material, so the sacrifice costs nothing","Black's queen is badly placed on d8"],
        answer_index: 0,
        explain: "With no knight on f6 the king is the only defender of h7. Bxh7+ drags it out and the queen and knight follow with checks.",
      },
    },
    {
      id: "advanced-checkmate-patterns",
      title: "Advanced Checkmate Patterns",
      summary: "Eight named mates to recognise: Arabian, Boden's, epaulet, Morphy's, Anastasia's, Blackburne's and Damiano's.",
      steps: [
        {
          text: "Beyond the mates you already know there is a small family of named patterns, and every one of them is worth recognising on sight. The oldest is the Arabian mate: rook and knight working on the corner.",
          fen: "7k/R7/5N2/8/8/8/8/6K1 w - - 0 1",
        },
        {
          text: "The rook swings to h7. The king cannot take it, because the knight on f6 guards h7, and g8 is covered too. Mate.",
          fen: "7k/R7/5N2/8/8/8/8/6K1 w - - 0 1",
          moves: ["Rh7#"],
        },
        {
          text: "Here it is as a puzzle. White is a long way behind in material and Black is threatening mate on h2, so this has to be a mate in two. The knight goes to f6 with check and covers h7 for the rook.",
          fen: "1q3bk1/3R3p/6np/8/4N1P1/5P1P/2r5/5R1K w - - 0 1",
          moves: ["Nf6+","Kh8","Rxh7#"],
        },
        {
          text: "Boden's mate needs two bishops and a queen sacrifice. Black has just castled queenside and feels safe; the dark-squared bishop already covers the escape squares. The only thing in the way is the b7 pawn.",
          fen: "2kr4/pp1nqpp1/2p1pnp1/7r/1bBP1B2/2N2Q2/PPP2PPP/3RR1K1 w - - 0 1",
        },
        {
          text: "So the queen goes to c6 with check. Black has to take, and the b-pawn's departure opens the diagonal: Ba6 is mate, with the king boxed in by its own pieces.",
          fen: "2kr4/pp1nqpp1/2p1pnp1/7r/1bBP1B2/2N2Q2/PPP2PPP/3RR1K1 w - - 0 1",
          moves: ["Qxc6+","bxc6","Ba6#"],
        },
        {
          text: "When two of the king's own pieces stand next to it on the same rank, that is an epaulet mate. Morphy's version starts with a rook sacrifice to drag the defenders onto those squares.",
          fen: "r3q1kr/ppp5/3p2pQ/8/3PP1b1/5R2/PPP3P1/5RK1 w - - 0 1",
        },
        {
          text: "Rf8+ forces the queen to take, the second rook takes, and Black's last rook has to recapture. Both rooks now block the king's own escape, and the queen takes on g6: mate.",
          fen: "r3q1kr/ppp5/3p2pQ/8/3PP1b1/5R2/PPP3P1/5RK1 w - - 0 1",
          moves: ["Rf8+","Qxf8","Rxf8+","Rxf8","Qxg6#"],
        },
        {
          text: "Morphy's mate is a bishop and rook combination. The rook starts on the seventh, and the bishop behind it does the real work.",
          fen: "5rk1/5ppp/8/8/6R1/2B5/8/6K1 w - - 0 1",
        },
        {
          text: "Rxg7+ drives the king to h8, Rxf7+ brings it back to g8, Rg7+ pushes it to the corner again. Now the rook steps aside to g5 and the bishop's check is revealed. Black can only block with Rf6, and Bxf6 is mate.",
          fen: "5rk1/5ppp/8/8/6R1/2B5/8/6K1 w - - 0 1",
          moves: ["Rxg7+","Kh8","Rxf7+","Kg8","Rg7+","Kh8","Rg5","Rf6","Bxf6#"],
        },
        {
          text: "Anastasia's mate uses a knight to take the flight squares away from a king on the h-file. The knight checks on e7, the king goes to h8, and now the queen is thrown at h7.",
          fen: "5rk1/5ppp/pqp5/1p1p1N2/1PnP4/P1R5/2Q2PPP/6K1 w - - 0 1",
        },
        {
          text: "Qxh7+ forces Kxh7, and the knight on e7 means the king has no square on the g-file to run to. Rh3 is mate.",
          fen: "5rk1/5ppp/pqp5/1p1p1N2/1PnP4/P1R5/2Q2PPP/6K1 w - - 0 1",
          moves: ["Ne7+","Kh8","Qxh7+","Kxh7","Rh3#"],
        },
        {
          text: "Blackburne's mate is a team effort: dark-squared bishop on the long diagonal, light-squared bishop pointing at h7, knight on g5, queen ready. The queen sacrifice on h5 does two jobs at once, threatening mate on h7 with the knight and on h8 with the bishop.",
          fen: "r4rk1/pbq1bp2/1pn3p1/2p3Np/2P4Q/1P1B4/PB3PPP/R4RK1 w - - 0 1",
        },
        {
          text: "Black has to take, and Bxh7 is mate: the h7 pawn has gone, the knight on g5 covers h7 and the bishop delivers.",
          fen: "r4rk1/pbq1bp2/1pn3p1/2p3Np/2P4Q/1P1B4/PB3PPP/R4RK1 w - - 0 1",
          moves: ["Qxh5","gxh5","Bxh7#"],
        },
        {
          text: "Damiano's mate is the spectacular one: two rooks given up to drag the king out and open the h-file for the queen. Black is a long way behind on material and it does not matter.",
          fen: "1kqr3r/1p6/1P6/2P5/8/Q5p1/6P1/R4RK1 b - - 0 1",
        },
        {
          text: "Rh1+ forces Kxh1, the second rook checks on h8, and when the king goes back the rook goes back too, sacrificed the same way. Now the h-file belongs to the queen: Qh8+ Kg1 Qh2 mate.",
          fen: "1kqr3r/1p6/1P6/2P5/8/Q5p1/6P1/R4RK1 b - - 0 1",
          moves: ["Rh1+","Kxh1","Rh8+","Kg1","Rh1+","Kxh1","Qh8+","Kg1","Qh2#"],
        },
      ],
      question: {
        prompt: "What does the Arabian mate need?",
        options: ["A rook and a knight, with the knight covering the corner squares","Two bishops on opposite colours","A queen and a pawn on the seventh rank"],
        answer_index: 0,
        explain: "Rook and knight: the rook gives mate on the edge and the knight covers the escape squares next to the king.",
      },
    },
    {
      id: "mating-net-attack",
      title: "Mating Net",
      summary: "Taking the king's squares away before the final check: a net built with quiet moves as well as checks.",
      steps: [
        {
          text: "A mating net is what you build when the checks are not there yet: your pieces take away the king's escape squares first, so that the final check has nowhere to run. Here Black grabs the bishop on a4, and White ignores it, because Black's king is already short of squares.",
          fen: "2bn1r1k/6pp/1qp5/pp3pN1/5P2/1B6/PPP3PP/3Q1R1K b - - 0 1",
        },
        {
          text: "The bishop on b3 covers g8 along the long diagonal, so the king cannot step that way. The queen comes to h5 and mate on h7 is threatened.",
          fen: "2bn1r1k/6pp/1qp5/pp3pN1/5P2/1B6/PPP3PP/3Q1R1K b - - 0 1",
          moves: ["a4","Qh5"],
        },
        {
          text: "The only defence is h6, which stops the immediate mate but leaves g6 weak. That square is the whole point of the net.",
          fen: "2bn1r1k/6pp/1qp5/pp3pN1/5P2/1B6/PPP3PP/3Q1R1K b - - 0 1",
          moves: ["a4","Qh5","h6"],
        },
        {
          text: "Qg6 renews the threat on h7, and nothing defends it. The knight has to be taken, and once it is gone the queen drops back to h5: mate. The bishop never moved, and it was doing the work the whole time.",
          fen: "2bn1r1k/6pp/1qp5/pp3pN1/5P2/1B6/PPP3PP/3Q1R1K b - - 0 1",
          moves: ["a4","Qh5","h6","Qg6","hxg5","Qh5#"],
        },
        {
          text: "The net does not always start with a check either. Keres' knight jumps to e3, where it forks the queen on f1 and the rook on c2. It looks like a simple piece-winning tactic, and that is the trap.",
          fen: "3r1rk1/1p3ppp/3b4/pP1n3q/3Np3/P3PbPP/1BR1BP1K/2R2Q2 b - - 0 1",
        },
        {
          text: "White takes the knight, which is exactly what Keres wanted: the f-pawn has left f2, and the bishop on f3 takes on g3 with check, tearing the cover off the king.",
          fen: "3r1rk1/1p3ppp/3b4/pP1n3q/3Np3/P3PbPP/1BR1BP1K/2R2Q2 b - - 0 1",
          moves: ["Nxe3","fxe3","Bxg3+"],
        },
        {
          text: "Taking the bishop loses to Qg5+ and the queen keeps coming: Qe5+ and Qg3+, with mate on the next move. Refusing the bishop does not help either, because the queen reaches h4 or h2 with the same result. The sacrificed knight bought the net, not the material.",
          fen: "3r1rk1/1p3ppp/3b4/pP1n3q/3Np3/P3PbPP/1BR1BP1K/2R2Q2 b - - 0 1",
          moves: ["Nxe3","fxe3","Bxg3+","Kxg3","Qg5+","Kh2","Qe5+","Kg1","Qg3+"],
        },
        {
          text: "Petrosian's version starts with a queen sacrifice to drag the king up the board. The queen takes on f6 with check and the king has to take.",
          fen: "r1br4/1p2npkp/3Bpbp1/pqp5/2N1R3/1P1P1QP1/1PP2PBP/R5K1 w - - 0 1",
        },
        {
          text: "Then the bishop comes to e5 with check, and the king has to keep climbing. If it goes to f5, the net closes at once: Rf4+ Kg5, Bf6+ Kh6, and Rh4 is mate.",
          fen: "r1br4/1p2npkp/3Bpbp1/pqp5/2N1R3/1P1P1QP1/1PP2PBP/R5K1 w - - 0 1",
          moves: ["Qxf6+","Kxf6","Be5+","Kf5","Rf4+","Kg5","Bf6+","Kh6","Rh4#"],
        },
        {
          text: "Petrosian's opponent chose g5 instead, and here there is no forcing sequence left. So he played the quiet move that wins: Bg7. The king cannot go back, and h4+ is coming. Nothing can hold the position together, which is why Black resigned.",
          fen: "r1br4/1p2npkp/3Bpbp1/pqp5/2N1R3/1P1P1QP1/1PP2PBP/R5K1 w - - 0 1",
          moves: ["Qxf6+","Kxf6","Be5+","Kg5","Bg7"],
        },
      ],
      question: {
        prompt: "What is a mating net?",
        options: ["Pieces working together to take away the king's escape squares","A sequence of checks that never lets the king move","A pawn formation that traps an enemy piece"],
        answer_index: 0,
        explain: "The net is built first, often with quiet moves. The check at the end only finishes the job because every escape square is already covered.",
      },
    },
    {
      id: "provoking-weaknesses",
      title: "Provoking Weaknesses",
      summary: "Making weaknesses before the attack: pushing a pawn to open a diagonal, and provoking pawn moves in front of the king.",
      steps: [
        {
          text: "Attacks do not appear from nowhere: something has to be weak first. The three ways in are weak squares around the king, removing a key defender, and attacking squares the opponent cannot defend at all. This position is the first kind.",
          fen: "r2q1rk1/pp2ppbp/2n3p1/8/3PP1b1/4BN2/P3BPPP/R2Q1RK1 w - - 0 1",
        },
        {
          text: "White's d4 pawn is under pressure and Black is threatening Bxf3 followed by winning it. So White pushes it out of the way: d5 attacks the knight on c6 and grabs space. It looks like a blunder, because the long dark diagonal to a1 is suddenly open.",
          fen: "r2q1rk1/pp2ppbp/2n3p1/8/3PP1b1/4BN2/P3BPPP/R2Q1RK1 w - - 0 1",
          moves: ["d5"],
        },
        {
          text: "Black can take the exchange with Bxa1, and White recaptures with the queen. White is temporarily down material, but the bishop that went to a1 was the strongest defender of Black's king. Every dark square around it is now weak.",
          fen: "r2q1rk1/pp2ppbp/2n3p1/8/3PP1b1/4BN2/P3BPPP/R2Q1RK1 w - - 0 1",
          moves: ["d5","Bxa1","Qxa1"],
        },
        {
          text: "The knight has no good square, so it goes to a5, and Bh6 arrives with mate threatened on g7. Black has to give the material back and make another weakness in front of the king: f6.",
          fen: "r2q1rk1/pp2ppbp/2n3p1/8/3PP1b1/4BN2/P3BPPP/R2Q1RK1 w - - 0 1",
          moves: ["d5","Bxa1","Qxa1","Na5","Bh6","f6"],
        },
        {
          text: "Bxf8 wins the exchange back, and White has got exactly what the attack needed: the f-pawn has moved, the dark squares are holes, and the bishop on e2 is free to join in. Nothing was won by force - the weakness was provoked.",
          fen: "r2q1rk1/pp2ppbp/2n3p1/8/3PP1b1/4BN2/P3BPPP/R2Q1RK1 w - - 0 1",
          moves: ["d5","Bxa1","Qxa1","Na5","Bh6","f6","Bxf8"],
        },
        {
          text: "The second way to create a weakness is to overload a defender. Black's queen is staring at h2, and the only piece holding that square is the knight on f3.",
          fen: "r1b1kb1r/ppqp1ppp/2n1pn2/8/2B1P3/2N2N2/PP2QPPP/R1B2RK1 b - - 0 1",
        },
        {
          text: "Ng4 brings a second attacker to h2. The knight on f3 cannot move, because the moment it does, Qh2 is mate.",
          fen: "r1b1kb1r/ppqp1ppp/2n1pn2/8/2B1P3/2N2N2/PP2QPPP/R1B2RK1 b - - 0 1",
          moves: ["Ng4"],
        },
        {
          text: "h3 looks natural, shooing the knight away, and it loses on the spot: Nd4! hits the queen on e2 and the knight on f3 at the same time. Take the knight and Qh2 is mate; save the queen and the f3 knight falls with check. One piece was asked to do two jobs and could not.",
          fen: "r1b1kb1r/ppqp1ppp/2n1pn2/8/2B1P3/2N2N2/PP2QPPP/R1B2RK1 b - - 0 1",
          moves: ["Ng4","h3","Nd4","Nxd4","Qh2#"],
        },
        {
          text: "The third kind of weakness comes from opposite-coloured bishops. Black's light-squared bishop is the only piece that can fight for the light squares around the white king, and White's bishop on b2 cannot touch them. White has just played Rc1, attacking the queen, and thinks Black has to answer.",
          fen: "1k1r1r2/1bp5/1p5p/p1q5/P4p2/1P6/1B3PPP/1QR2RK1 b - - 0 1",
        },
        {
          text: "Black ignores the queen and plays Rg8, aiming at g2. If White takes the queen, the game ends: Rg2+ Kh1, Rg1+ and the king has to take, and Rg8+ follows with the long diagonal wide open. The queen was never the point.",
          fen: "1k1r1r2/1bp5/1p5p/p1q5/P4p2/1P6/1B3PPP/1QR2RK1 b - - 0 1",
          moves: ["Rg8","Rxc5","Rg2+","Kh1","Rg1+","Kxg1","Rg8+"],
        },
        {
          text: "So White defends with g3 instead, and that opens the diagonal too. Rxg3+ has to be taken because the f2 pawn is pinned, then Qh5 and mate on h1 is threatened. Blocking with f3 only invites Rd2, and the overworked rook on f2 cannot hold both: Bxf3, Rxd2, Qh1+ Kf2, Qg2+ Ke1, Qg1 mate.",
          fen: "1k1r1r2/1bp5/1p5p/p1q5/P4p2/1P6/1B3PPP/1QR2RK1 b - - 0 1",
          moves: ["Rg8","g3","Rxg3+","hxg3","Qh5","f3","Rd2","Rf2","Bxf3","Rxd2","Qh1+","Kf2","Qg2+","Ke1","Qg1#"],
        },
      ],
      question: {
        prompt: "Why was d5 worth giving up the exchange for?",
        options: ["It opened the long diagonal, so the bishop that defends the king had to leave","It won a pawn in the centre","It forced Black's knight to a bad square"],
        answer_index: 0,
        explain: "The point was not material: taking on a1 pulled Black's best king defender away, leaving the dark squares around the king full of holes.",
      },
    },
    {
      id: "pawn-storms",
      title: "Pawn Storms",
      summary: "Two or more pawns advancing together to rip open the lines in front of the enemy king, and what to do when it happens to you.",
      steps: [
        {
          text: "A pawn storm is two or more pawns marching up together to tear open the lines in front of the enemy king. It is the cheap way to attack: pawns are worth little, and every file they open is a road for the rooks and the queen. Tal has Black here, and both kings have castled on opposite wings, which is exactly when a storm is safest: you throw your pawns forward on the side where your own king is not standing.",
          fen: "r1r3k1/2q2p1p/3b2p1/3Pp3/ppb1B1P1/4R3/PPP3QP/1KBR4 b - - 0 1",
        },
        {
          text: "Tal starts with b3, and it hits two pawns at once: c2 and a2. Whatever White answers, one of those files is going to open. Notice the second half of the idea: the b4 pawn also leaves b4, so the pawn that was blocking Black's own play gets out of the way. You want your own pawns off the file, not only your opponent's.",
          fen: "r1r3k1/2q2p1p/3b2p1/3Pp3/ppb1B1P1/4R3/PPP3QP/1KBR4 b - - 0 1",
          moves: ["b3"],
        },
        {
          text: "White takes with the c-pawn, and the c-file opens in front of the white king. That is the first crack.",
          fen: "r1r3k1/2q2p1p/3b2p1/3Pp3/p1b1B1P1/1p2R3/PPP3QP/1KBR4 w - - 0 2",
          moves: ["cxb3"],
        },
        {
          text: "Black recaptures with the a-pawn, and now the a-file is open too.",
          fen: "r1r3k1/2q2p1p/3b2p1/3Pp3/p1b1B1P1/1P2R3/PP4QP/1KBR4 b - - 0 2",
          moves: ["axb3"],
        },
        {
          text: "This is the move the video calls the losing one. White takes back, and the a-file opens as well, right next to the king. When you are the one being stormed, every line you can keep shut buys time; here a3 kept the position closed and gave the king fewer doors for Black's pieces to come through.",
          fen: "r1r3k1/2q2p1p/3b2p1/3Pp3/2b1B1P1/1p2R3/PP4QP/1KBR4 w - - 0 3",
          moves: ["axb3"],
        },
        {
          text: "Now the quiet-looking killer: the bishop steps from c4 to e2. Nothing is captured, but the c4 square is empty, and the rook on c8 suddenly has the whole c-file. The bishop was the only piece standing in its own rook's way.",
          fen: "r1r3k1/2q2p1p/3b2p1/3Pp3/2b1B1P1/1P2R3/1P4QP/1KBR4 b - - 0 3",
          moves: ["Be2"],
        },
        {
          text: "White takes the bishop, and Black has given a piece for a file. That is the price of a pawn storm: material for lines.",
          fen: "r1r3k1/2q2p1p/3b2p1/3Pp3/4B1P1/1P2R3/1P2b1QP/1KBR4 w - - 1 4",
          moves: ["Qxe2"],
        },
        {
          text: "The queen comes to a5 with a mating threat, and the rook that now owns the c-file is what stops the white king from stepping out of it.",
          fen: "r1r3k1/2q2p1p/3b2p1/3Pp3/4B1P1/1P2R3/1P2Q2P/1KBR4 b - - 0 4",
          moves: ["Qa5"],
        },
        {
          text: "White blocks the c-file with the rook. It is the natural defence, and it loses to the next check.",
          fen: "r1r3k1/5p1p/3b2p1/q2Pp3/4B1P1/1P2R3/1P2Q2P/1KBR4 w - - 1 5",
          moves: ["Rc3"],
        },
        {
          text: "Qa2 is check, and the b2 pawn is pinned against its own king: it cannot take the queen.",
          fen: "r1r3k1/5p1p/3b2p1/q2Pp3/4B1P1/1PR5/1P2Q2P/1KBR4 b - - 2 5",
          moves: ["Qa2+"],
        },
        {
          text: "The king has to come up the board, away from the corner and into the open.",
          fen: "r1r3k1/5p1p/3b2p1/3Pp3/4B1P1/1PR5/qP2Q2P/1KBR4 w - - 3 6",
          moves: ["Kc2"],
        },
        {
          text: "The rook on c8 takes the blocker with check.",
          fen: "r1r3k1/5p1p/3b2p1/3Pp3/4B1P1/1PR5/qPK1Q2P/2BR4 b - - 4 6",
          moves: ["Rxc3+"],
        },
        {
          text: "The king recaptures, and it is dragged one square further from home.",
          fen: "r5k1/5p1p/3b2p1/3Pp3/4B1P1/1Pr5/qPK1Q2P/2BR4 w - - 0 7",
          moves: ["Kxc3"],
        },
        {
          text: "The second sacrifice: the bishop offers itself on b4 with check, and the point is the square it pulls the king onto.",
          fen: "r5k1/5p1p/3b2p1/3Pp3/4B1P1/1PK5/qP2Q2P/2BR4 b - - 0 7",
          moves: ["Bb4+"],
        },
        {
          text: "White accepts. The video also gives the refusal: Kc2 Rc8+ and after Kd3 the queen takes b3 with mate, so taking the bishop was the lesser evil.",
          fen: "r5k1/5p1p/6p1/3Pp3/1b2B1P1/1PK5/qP2Q2P/2BR4 w - - 1 8",
          moves: ["Kxb4"],
        },
        {
          text: "The queen comes back with check, and the king is pushed up the board again.",
          fen: "r5k1/5p1p/6p1/3Pp3/1K2B1P1/1P6/qP2Q2P/2BR4 b - - 0 8",
          moves: ["Qa5+"],
        },
        {
          text: "Forced. Every other square is covered.",
          fen: "r5k1/5p1p/6p1/q2Pp3/1K2B1P1/1P6/1P2Q2P/2BR4 w - - 1 9",
          moves: ["Kc4"],
        },
        {
          text: "The skewer: the queen checks on a6 and the rook on a8 is behind the king on the same file. White resigned here, because the rook falls and the attack goes on.",
          fen: "r5k1/5p1p/6p1/q2Pp3/2K1B1P1/1P6/1P2Q2P/2BR4 b - - 2 9",
          moves: ["Qa6+"],
        },
        {
          text: "The same theme from White's side. Both kings have castled on opposite wings, so it is a race, and White's whole pawn chain is already on the fifth rank: White gets there first.",
          fen: "1r1r2k1/4bppp/3p4/p2PpPPP/1pq5/4B3/PPP2Q2/1K1R3R w - - 0 1",
        },
        {
          text: "f6 is the opening blow of the storm. If Black takes and White recaptures, the g-file opens for the rooks, so Black has to decide whether to allow it.",
          fen: "1r1r2k1/4bppp/3p4/p2PpPPP/1pq5/4B3/PPP2Q2/1K1R3R w - - 0 1",
          moves: ["f6"],
        },
        {
          text: "Black refuses the invitation and keeps the g-file shut by dropping the bishop back.",
          fen: "1r1r2k1/4bppp/3p1P2/p2Pp1PP/1pq5/4B3/PPP2Q2/1K1R3R b - - 0 1",
          moves: ["Bf8"],
        },
        {
          text: "White is not satisfied with the f-file. g6 hits the h7 pawn and forces the issue on the kingside instead.",
          fen: "1r1r1bk1/5ppp/3p1P2/p2Pp1PP/1pq5/4B3/PPP2Q2/1K1R3R w - - 1 2",
          moves: ["g6"],
        },
        {
          text: "Black stays closed.",
          fen: "1r1r1bk1/5ppp/3p1PP1/p2Pp2P/1pq5/4B3/PPP2Q2/1K1R3R b - - 0 2",
          moves: ["h6"],
        },
        {
          text: "The storm breaks through with check: the g-pawn takes the f7 pawn and the king's shelter starts coming apart.",
          fen: "1r1r1bk1/5pp1/3p1PPp/p2Pp2P/1pq5/4B3/PPP2Q2/1K1R3R w - - 0 3",
          moves: ["gxf7+"],
        },
        {
          text: "The king steps into the corner.",
          fen: "1r1r1bk1/5Pp1/3p1P1p/p2Pp2P/1pq5/4B3/PPP2Q2/1K1R3R b - - 0 3",
          moves: ["Kh8"],
        },
        {
          text: "And the cover is gone. The pawns that were shielding the king have been traded off, the g-file is open and the h-file is half open. That is what a storm is for: it does not need to win material, it needs to remove the roof.",
          fen: "1r1r1b1k/5Pp1/3p1P1p/p2Pp2P/1pq5/4B3/PPP2Q2/1K1R3R w - - 1 4",
          moves: ["fxg7+"],
        },
        {
          text: "Once the storm has made the holes, the finish is a sacrifice. The bishop has already landed on h6, and Black has to take it.",
          fen: "1r1r1b1k/5Pp1/3p2PB/p2Pp3/1pq5/8/PPP2Q2/1K1R3R b - - 0 1",
        },
        {
          text: "Black takes, because leaving the bishop alone means it steps away with discovered check down the h-file.",
          fen: "1r1r1b1k/5Pp1/3p2PB/p2Pp3/1pq5/8/PPP2Q2/1K1R3R b - - 0 1",
          moves: ["gxh6"],
        },
        {
          text: "The queen arrives on f6 with check. The f-pawn is far away on f7, so the square was free for it.",
          fen: "1r1r1b1k/5P2/3p2Pp/p2Pp3/1pq5/8/PPP2Q2/1K1R3R w - - 0 2",
          moves: ["Qf6+"],
        },
        {
          text: "The only block: the bishop drops in front of the king.",
          fen: "1r1r1b1k/5P2/3p1QPp/p2Pp3/1pq5/8/PPP5/1K1R3R b - - 1 2",
          moves: ["Bg7"],
        },
        {
          text: "The rook takes on h6 and it is mate. The h-file is open, the bishop on g7 is pinned in front of its own king, and there is no square left for it.",
          fen: "1r1r3k/5Pb1/3p1QPp/p2Pp3/1pq5/8/PPP5/1K1R3R w - - 2 3",
          moves: ["Rxh6#"],
        },
        {
          text: "Now the other side of the question: what do you do when your opponent's storm is already rolling? The video's answer is not to hide in front of your king. White's pawns have marched up the kingside and left the centre behind them, and that is where Black strikes.",
          fen: "2r1r1k1/pbqnbppp/pp1ppn2/8/4PPP1/1NN1BB1P/PPP1Q3/R4RK1 b - - 0 1",
        },
        {
          text: "d5 hits the centre, and the point is the lines it opens for Black's own pieces: the e-file for the rook on e8 and the c-file behind the pawns.",
          fen: "2r1r1k1/pbqnbppp/pp1ppn2/8/4PPP1/1NN1BB1P/PPP1Q3/R4RK1 b - - 0 1",
          moves: ["d5"],
        },
        {
          text: "White takes the pawn.",
          fen: "2r1r1k1/pbqnbppp/pp2pn2/3p4/4PPP1/1NN1BB1P/PPP1Q3/R4RK1 w - - 0 2",
          moves: ["exd5"],
        },
        {
          text: "The knight recaptures in the centre.",
          fen: "2r1r1k1/pbqnbppp/pp2pn2/3P4/5PP1/1NN1BB1P/PPP1Q3/R4RK1 b - - 0 2",
          moves: ["Nxd5"],
        },
        {
          text: "White trades knights.",
          fen: "2r1r1k1/pbqnbppp/pp2p3/3n4/5PP1/1NN1BB1P/PPP1Q3/R4RK1 w - - 0 3",
          moves: ["Nxd5"],
        },
        {
          text: "Black recaptures with the e-pawn, and now look at the files: the c-file belongs to the rook on c8 and the queen on c7, with the c2 pawn as the target, and the e-file is open for the other rook.",
          fen: "2r1r1k1/pbqnbppp/pp2p3/3N4/5PP1/1N2BB1P/PPP1Q3/R4RK1 b - - 0 3",
          moves: ["exd5"],
        },
        {
          text: "White defends c2 and improves the knight at the same time.",
          fen: "2r1r1k1/pbqnbppp/pp6/3p4/5PP1/1N2BB1P/PPP1Q3/R4RK1 w - - 0 4",
          moves: ["Nd4"],
        },
        {
          text: "Bd6 hits the f4 pawn and clears the way for the rook on e8. Every black piece is working, while White's advanced pawns have turned into things that need defending.",
          fen: "2r1r1k1/pbqnbppp/pp6/3p4/3N1PP1/4BB1P/PPP1Q3/R4RK1 b - - 1 4",
          moves: ["Bd6"],
        },
        {
          text: "If White declines the pawn and pushes past instead, Black gets the centre anyway.",
          fen: "2r1r1k1/pbqnbppp/pp2pn2/3p4/4PPP1/1NN1BB1P/PPP1Q3/R4RK1 w - - 0 1",
        },
        {
          text: "White closes the centre and grabs space.",
          fen: "2r1r1k1/pbqnbppp/pp2pn2/3p4/4PPP1/1NN1BB1P/PPP1Q3/R4RK1 w - - 0 1",
          moves: ["e5"],
        },
        {
          text: "The knight jumps into the middle, and the advanced pawns become the problem: the f-pawn cannot move without leaving e5 undefended. Black is already looking at g3 for a fork and at c3 for a free pawn, both weaknesses the storm left behind.",
          fen: "2r1r1k1/pbqnbppp/pp2pn2/3pP3/5PP1/1NN1BB1P/PPP1Q3/R4RK1 b - - 0 1",
          moves: ["Ne4"],
        },
      ],
      question: {
        prompt: "What is the best answer when your opponent starts a pawn storm against your king?",
        options: ["Hit the centre and open lines for your own pieces","Push your own pawns forward to race","Trade queens and wait"],
        answer_index: 0,
        explain: "Keep the lines around your king as closed as you can, and counter in the centre. Opening lines for your own pieces is what turns the storm into a weakness, which is exactly what Black did with d5.",
      },
    },
    {
      id: "defending-the-king",
      title: "Defending the King",
      summary: "Saving a lost position, refuting an unsound attack, and defending actively instead of passively.",
      steps: [
        {
          text: "Defending is a skill worth having on its own: it saves lost games and it wins games when the attack turns out to be unsound. The habit that matters most is to keep looking for resources even when the position looks resignable. Here Black is in trouble: the pawn on h2 is one step from promoting, but the king on g8 is trapped on the back rank, and White is about to mate on it.",
          fen: "6k1/8/5KP1/5P2/8/7R/6rp/8 w - - 0 1",
        },
        {
          text: "The rook is already on the third rank, but on h3 it does nothing: the king can simply take it. So White swings it to the other end of the rank, a3. Now the mate is unavoidable: the king has no flight squares, because the white king covers f7 and g7 and the pawn on g6 covers h7.",
          fen: "6k1/8/5KP1/5P2/8/7R/6rp/8 w - - 0 1",
          moves: ["Ra3"],
        },
        {
          text: "The resource: Black throws the rook in with check. It looks like desperation, but look at what it does to the long diagonal from h1 to a8: the rook on g2 was the only thing standing on it.",
          fen: "6k1/8/5KP1/5P2/8/R7/6rp/8 b - - 1 1",
          moves: ["Rxg6+"],
        },
        {
          text: "White has to take, with the king or with the f-pawn. Either way the diagonal stays open.",
          fen: "6k1/8/5Kr1/5P2/8/R7/7p/8 w - - 0 2",
          moves: ["Kxg6"],
        },
        {
          text: "And the new queen covers a8, so Ra8+ is not mate any more. Black has not just survived: a queen against a rook is a winning game, and it only needed good technique from here.",
          fen: "6k1/8/6K1/5P2/8/R7/7p/8 b - - 0 2",
          moves: ["h1=Q"],
        },
        {
          text: "The second position is the Greek gift, and the lesson is about not trusting the attack just because the opponent is stronger. Black's knight has just been pushed back from f6 by e5, so the only guard of h7 is the king itself.",
          fen: "r1bqnrk1/p4ppp/1pn1p3/2p1P3/2P5/P1PB1N2/5PPP/R1BQK2R w - - 0 1",
        },
        {
          text: "The sacrifice arrives. It is the standard Greek gift, and it is dangerous: after Kxh7 the knight comes to g5 with check and the queen joins on h5.",
          fen: "r1bqnrk1/p4ppp/1pn1p3/2p1P3/2P5/P1PB1N2/5PPP/R1BQK2R w - - 0 1",
          moves: ["Bxh7+"],
        },
        {
          text: "In the game Black played Kh8, assuming a much higher-rated opponent had calculated everything, and lost without a fight. Taking the bishop is the move that has to be examined, and it turns out to be good.",
          fen: "r1bqnrk1/p4ppB/1pn1p3/2p1P3/2P5/P1P2N2/5PPP/R1BQK2R b - - 0 1",
          moves: ["Kxh7"],
        },
        {
          text: "The knight checks, and the king has to go back.",
          fen: "r1bqnr2/p4ppk/1pn1p3/2p1P3/2P5/P1P2N2/5PPP/R1BQK2R w - - 0 2",
          moves: ["Ng5+"],
        },
        {
          text: "Back to g8. White now brings the queen over, and it looks as if nothing stops mate on h7.",
          fen: "r1bqnr2/p4ppk/1pn1p3/2p1P1N1/2P5/P1P5/5PPP/R1BQK2R b - - 1 2",
          moves: ["Kg8"],
        },
        {
          text: "The threat is Qxh7 mate: the queen on h7 would be protected by the knight on g5, so the king could not take it.",
          fen: "r1bqnrk1/p4pp1/1pn1p3/2p1P1N1/2P5/P1P5/5PPP/R1BQK2R w - - 2 3",
          moves: ["Qh5"],
        },
        {
          text: "The saving move both players missed. The queen steps onto the diagonal that runs to h7, so h7 is guarded, and Qxh7+ simply loses the queen to Qxh7. Black is left a bishop up for a pawn, and the attack is refuted. Even against a strong player, the most active defence has to be checked before you believe the attack.",
          fen: "r1bqnrk1/p4pp1/1pn1p3/2p1P1NQ/2P5/P1P5/5PPP/R1B1K2R b - - 3 3",
          moves: ["Qd3"],
        },
        {
          text: "The third position is the harder kind of defence: the attack is sound and there is no tactic to refute it. White's pieces are all aimed at the king, and Black's queenside pawns are the only counterweight. The tempting move is to push them.",
          fen: "2r2bk1/8/2r3N1/4pP2/1p2P3/2p5/2P3K1/3R3R b - - 0 1",
        },
        {
          text: "So Black pushes. It is the natural idea: the queenside pawns are Black's strength, and b3 gains space and fixes the c2 pawn.",
          fen: "2r2bk1/8/2r3N1/4pP2/1p2P3/2p5/2P3K1/3R3R b - - 0 1",
          moves: ["b3"],
        },
        {
          text: "And it is too slow. White goes straight in with check.",
          fen: "2r2bk1/8/2r3N1/4pP2/4P3/1pp5/2P3K1/3R3R w - - 0 2",
          moves: ["Rh8+"],
        },
        {
          text: "The king has to come out.",
          fen: "2r2bkR/8/2r3N1/4pP2/4P3/1pp5/2P3K1/3R4 b - - 1 2",
          moves: ["Kf7"],
        },
        {
          text: "The second rook joins with check, and the black king is in serious trouble on the open board.",
          fen: "2r2b1R/5k2/2r3N1/4pP2/4P3/1pp5/2P3K1/3R4 w - - 2 3",
          moves: ["Rd7+"],
        },
        {
          text: "Trying to hide on the back rank and hit the rook on d7 does not help.",
          fen: "2r2b1R/3R1k2/2r3N1/4pP2/4P3/1pp5/2P3K1/8 b - - 3 3",
          moves: ["Ke8"],
        },
        {
          text: "The rook steps aside with check, and the bishop on f8 is pinned in front of its own king.",
          fen: "2r1kb1R/3R4/2r3N1/4pP2/4P3/1pp5/2P3K1/8 w - - 4 4",
          moves: ["Re7+"],
        },
        {
          text: "Forced.",
          fen: "2r1kb1R/4R3/2r3N1/4pP2/4P3/1pp5/2P3K1/8 b - - 5 4",
          moves: ["Kd8"],
        },
        {
          text: "The pinned bishop falls and the king is dragged out, so hiding on the back rank loses by force. Black's attack never got started.",
          fen: "2rk1b1R/4R3/2r3N1/4pP2/4P3/1pp5/2P3K1/8 w - - 6 5",
          moves: ["Rxf8+"],
        },
        {
          text: "The other try is the one the video calls forced: the king walks out to f6, and White simply takes the bishop with the knight. The knight now threatens Nh7 mate, and the black king is far too exposed for the queenside pawns to matter.",
          fen: "2r2b1R/3R1k2/2r3N1/4pP2/4P3/1pp5/2P3K1/8 b - - 3 3",
          moves: ["Kf6","Nxf8"],
        },
        {
          text: "So pushing the pawns first loses. The defence the video recommends is the opposite idea: give up material to take the pressure off. Rxg6+ sacrifices the exchange, and after fxg6 White's attack has lost its most dangerous piece.",
          fen: "2r2bk1/8/2r3N1/4pP2/1p2P3/2p5/2P3K1/3R3R b - - 0 1",
          moves: ["Rxg6+","fxg6"],
        },
        {
          text: "Now the pawns can move, and Black stays as active as possible. b3 asks White a question: leave it alone and b2 keeps a rook tied to the pawn for the rest of the game.",
          fen: "2r2bk1/8/2r3N1/4pP2/1p2P3/2p5/2P3K1/3R3R b - - 0 1",
          moves: ["Rxg6+","fxg6","b3"],
        },
        {
          text: "Taking the pawn also gives Black what he wants. After cxb3 the c-pawn runs to c2 and the bishop comes out to a3 to support it: a passed pawn on the second rank that White has to answer.",
          fen: "2r2bk1/8/2r3N1/4pP2/1p2P3/2p5/2P3K1/3R3R b - - 0 1",
          moves: ["Rxg6+","fxg6","b3","cxb3","c2","Ra1","Ba3"],
        },
        {
          text: "With the rook on a1, Black keeps creating problems: Bb4 threatens Bd2 and the bishop that was doing nothing is suddenly a piece in the attack. Careful defence combined with counterplay has turned a lost position into a playable one, and the more difficult choices you give your opponent, the better your chances of holding.",
          fen: "2r2bk1/8/2r3N1/4pP2/1p2P3/2p5/2P3K1/3R3R b - - 0 1",
          moves: ["Rxg6+","fxg6","b3","cxb3","c2","Ra1","Ba3"],
        },
      ],
      question: {
        prompt: "Your opponent has a dangerous attack. What should you check first?",
        options: ["The most active defence, even if it looks risky","Whether you can trade queens","Whether you can win a pawn elsewhere"],
        answer_index: 0,
        explain: "Look at the most active defence before you accept that the attack works. Taking the Greek gift bishop looked scary and was the best move, and the resource in the first position only appeared because Black kept looking.",
      },
    },
  ],
};

export default topic;
