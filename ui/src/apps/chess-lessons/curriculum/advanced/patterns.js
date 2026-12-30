const topic = {
  id: "endgame-patterns",
  title: "Endgame Patterns",
  subtitle: "Positions to recognise on sight",
  lessons: [
{
      id: "triangulation",
      title: "Triangulation",
      summary: "Sometimes you have to take two steps back to take one step forward: the king walks a triangle to lose a move and hand the turn to your opponent.",
      steps: [
        {
          text: "White would love it if Black had the move here. If Black had to move, something would have to give: Kc5 to guard the c4 pawn lets White play e6 and then f5, and two connected passed pawns win easily, while Ke6 to block the e5 pawn simply drops the c4 pawn. But it is White to move, so White has to find a way to hand the move over.",
          fen: "8/8/8/3kP3/2p2P2/2K5/8/8 w - - 0 1",
          highlight: ["c5", "e6", "f5"],
        },
        {
          text: "The way is a king manoeuvre called triangulation. The king walks a small triangle, three moves that bring it back where it started, and loses one tempo doing it. White starts with Kc2, the first corner of the triangle c3-c2-d2.",
          fen: "8/8/8/3kP3/2p2P2/2K5/8/8 w - - 0 1",
          moves: ["Kc2"],
          note: "Two steps back to take one step forward.",
        },
        {
          text: "If Black guards the c4 pawn with Kc5, White pushes e6 and then f5. The connected passed pawns decide the game and Black loses the c4 pawn anyway.",
          fen: "8/8/8/3kP3/2p2P2/8/2K5/8 b - - 1 1",
          moves: ["Kc5", "e6"],
        },
        {
          text: "Coming forward with Kd4 does not help either: e6 and the passed pawn runs, and the black king cannot catch it.",
          fen: "8/8/8/3kP3/2p2P2/8/2K5/8 b - - 1 1",
          moves: ["Kd4", "e6"],
        },
        {
          text: "So Black's only real try is Ke6, staying in front of the pawn. This is the position White wants to hand back to Black, one move later.",
          fen: "8/8/8/3kP3/2p2P2/8/2K5/8 b - - 1 1",
          moves: ["Ke6"],
        },
        {
          text: "White does not go straight back to c3, because that would just repeat the position. The second corner of the triangle is Kd2, a pure waiting move.",
          fen: "8/8/4k3/4P3/2p2P2/8/2K5/8 w - - 2 2",
          moves: ["Kd2"],
        },
        {
          text: "Black has to come back to d5 to keep the c4 pawn protected, since the king cannot afford to let it go.",
          fen: "8/8/4k3/4P3/2p2P2/8/3K4/8 b - - 3 2",
          moves: ["Kd5"],
        },
        {
          text: "And Kc3 closes the triangle. Every piece stands exactly where it stood at the start, except that it is now Black to move.",
          fen: "8/8/8/3kP3/2p2P2/8/3K4/8 w - - 4 3",
          moves: ["Kc3"],
        },
        {
          text: "That is the whole idea: the same position with the other side to move. Black has been put in zugzwang, every move weakens something, and White's king reaches a key square or the pawns decide. Taking two steps back was the only way to make progress.",
          fen: "8/8/8/3kP3/2p2P2/2K5/8/8 b - - 5 3",
        },
        {
          text: "The second position is a famous one. White has just played Kd1, and before Korchnoi, playing the black pieces, had even moved, White resigned. White had seen that Black wins by triangulating, and this is how.",
          fen: "8/8/5p2/8/3k2P1/4p1P1/8/3K4 b - - 0 1",
        },
        {
          text: "The direct approach first, to see why it fails. Black rushes in with Kd3, White steps to e1, and Black throws in e2. It looks as though the white king is about to be driven away from the promotion square and everything wins by itself.",
          fen: "8/8/5p2/8/3k2P1/4p1P1/8/3K4 b - - 0 1",
          moves: ["Kd3", "Ke1", "e2"],
        },
        {
          text: "But White has a drawing resource: g5. If Black takes, g4 follows and it is Black who has to be careful about the pawns.",
          fen: "8/8/5p2/8/6P1/3k2P1/4p3/4K3 w - - 0 3",
          moves: ["g5", "fxg5", "g4"],
        },
        {
          text: "To avoid stalemate Black has to give up the e2 pawn, and then the white king comes out: Ke4, Kxe2, Kf4, Kf2, Kxg4, Kg2. White has the opposition and the game is drawn. Pushing straight ahead throws away the win.",
          fen: "8/8/8/6p1/6P1/3k4/4p3/4K3 b - - 0 4",
          moves: ["Ke4", "Kxe2", "Kf4", "Kf2", "Kxg4", "Kg2"],
        },
        {
          text: "So Black has to lose a move instead, using the triangle d4-d5-e5. It starts with Kd5.",
          fen: "8/8/5p2/8/3k2P1/4p1P1/8/3K4 b - - 0 1",
          moves: ["Kd5"],
        },
        {
          text: "White goes to e1, and now Black must not go back to d4, because Kd1 would simply repeat the position. The waiting move is Ke5, the second corner of the triangle.",
          fen: "8/8/5p2/3k4/6P1/4p1P1/8/3K4 w - - 1 2",
          moves: ["Ke1", "Ke5"],
        },
        {
          text: "White has to return to d1, and Kd4 closes the triangle: the same position as the diagram, with the same pieces on the same squares, but now it is White to move.",
          fen: "8/8/5p2/4k3/6P1/4p1P1/8/4K3 w - - 3 3",
          moves: ["Kd1", "Kd4"],
        },
        {
          text: "That one extra move is all Black needed. Ke1, Kd3, Kd1, e2 with check, Ke1, Ke3, and the black king reaches the square it could not reach before.",
          fen: "8/8/5p2/8/3k2P1/4p1P1/8/3K4 w - - 5 4",
          moves: ["Ke1", "Kd3", "Kd1", "e2", "Ke1", "Ke3"],
        },
        {
          text: "This is the critical position. The white king has no legal move at all, so White has to push a pawn.",
          fen: "8/8/5p2/8/6P1/4k1P1/4p3/4K3 w - - 2 7",
        },
        {
          text: "g5, fxg5, g4, and now Kf3. The white king is forced to d2, Kf2 follows, and Black wins the pawns and the game. Same position as the start, one tempo later: that is what triangulation is worth.",
          fen: "8/8/5p2/8/6P1/4k1P1/4p3/4K3 w - - 0 1",
          moves: ["g5", "fxg5", "g4", "Kf3", "Kd2", "Kf2"],
        },
      ],
      question: {
        prompt: "What does triangulation actually do?",
        options: ["It loses a move, so the opponent has to move in the same position", "It wins a pawn on the other wing", "It forces the kings into direct opposition immediately"],
        answer_index: 0,
        explain: "The king walks a triangle of three squares and comes back to where it started, but the opponent is now the side to move in a position they were happy to defend. In king and pawn endings that lost tempo is often the whole game.",
      },
    },
{
      id: "pieces-and-pawns",
      title: "Pieces and Pawns",
      summary: "Pawns get traded off without a thought, but pawns on the march together can outpower a rook, a knight, or a queen.",
      steps: [
        {
          text: "Pawns are the pieces nobody respects. They get captured, they get in the way, and a rook is worth five of them. But pawns that advance together are a different animal. Here White's b5 and c6 pawns are far up the board and the rook on b7 is attacked, so the natural move is Ra7 to save it. The position deserves a second look.",
          fen: "2rn4/1Rp3k1/1pPp3p/1P1Pp3/4P2P/4B3/8/6K1 w - - 0 1",
          highlight: ["b7", "b5", "c6"],
        },
        {
          text: "White gives the rook up instead: Rxc7+ opens a path for the pawns and drags the black rook off the eighth rank.",
          fen: "2rn4/1Rp3k1/1pPp3p/1P1Pp3/4P2P/4B3/8/6K1 w - - 0 1",
          moves: ["Rxc7+"],
        },
        {
          text: "Black has to take, and the rook that was defending is the one that recaptures.",
          fen: "2rn4/2R3k1/1pPp3p/1P1Pp3/4P2P/4B3/8/6K1 b - - 0 1",
          moves: ["Rxc7"],
        },
        {
          text: "And Bxb6. White has given away an entire rook and is completely winning, because the b and c pawns are connected passed pawns and the bishop and king are all they need.",
          fen: "3n4/2r3k1/1pPp3p/1P1Pp3/4P2P/4B3/8/6K1 w - - 0 2",
          moves: ["Bxb6"],
        },
        {
          text: "If Black tucks the rook away with Rc8, the bishop takes the knight on d8, the rook takes back, and b6. Two connected passed pawns against a rook: the rook cannot stop both of them, and one of them promotes.",
          fen: "3n4/2r3k1/1BPp3p/1P1Pp3/4P2P/8/8/6K1 b - - 0 2",
          moves: ["Rc8", "Bxd8", "Rxd8", "b6"],
        },
        {
          text: "In the game Black tried Ne6, and resigned after Bxc7. Even if the knight takes the bishop with Nxc7, the pawns simply overwhelm it on the way to promotion.",
          fen: "3n4/2r3k1/1BPp3p/1P1Pp3/4P2P/8/8/6K1 b - - 0 2",
          moves: ["Ne6", "Bxc7"],
        },
        {
          text: "Now the other side of the argument: pawns fighting pieces. Labourdonnais, playing black, has three passed pawns planted in White's position, on d3, e4 and f2. White has a queen and two rooks, and none of it helps.",
          fen: "2b2r1k/2P3pp/8/p7/1Q2p3/2Rpq3/PP3pPP/5R1K b - - 0 1",
          highlight: ["d3", "e4", "f2"],
        },
        {
          text: "The move that breaks White's position is Qe1: the queen drops in behind the f2 pawn and dares White to take her.",
          fen: "2b2r1k/2P3pp/8/p7/1Q2p3/2Rpq3/PP3pPP/5R1K b - - 0 1",
          moves: ["Qe1"],
        },
        {
          text: "Taking the queen loses on the spot: the f2 pawn promotes with check and the white king does not survive. So McDonnell plays Rc1, hitting the queen along the first rank.",
          fen: "2b2r1k/2P3pp/8/p7/1Q2p3/2Rp4/PP3pPP/4qR1K w - - 1 2",
          moves: ["Rc1"],
        },
        {
          text: "Black simply supports her with d2. Now two pawns hold the queen on e1, both of them one square from promoting, and the queen is untouchable.",
          fen: "2b2r1k/2P3pp/8/p7/1Q2p3/3p4/PP3pPP/2R1qR1K b - - 2 2",
          moves: ["d2"],
        },
        {
          text: "White tries to create counterplay with Qc5, attacking the rook on f8.",
          fen: "2b2r1k/2P3pp/8/p7/1Q2p3/8/PP1p1pPP/2R1qR1K w - - 0 3",
          moves: ["Qc5"],
        },
        {
          text: "Black ignores it and moves the rook out of the way to g8.",
          fen: "2b2r1k/2P3pp/8/p1Q5/4p3/8/PP1p1pPP/2R1qR1K b - - 1 3",
          moves: ["Rg8"],
        },
        {
          text: "White brings the other rook across to d1, and Black marches another pawn: e3.",
          fen: "2b3rk/2P3pp/8/p1Q5/4p3/8/PP1p1pPP/2R1qR1K w - - 2 4",
          moves: ["Rd1", "e3"],
        },
        {
          text: "Qc3, and Black's pawns simply overwhelm the defence.",
          fen: "2b3rk/2P3pp/8/p1Q5/8/4p3/PP1p1pPP/3RqR1K w - - 0 5",
          moves: ["Qc3"],
        },
        {
          text: "The queen goes: Qxd1. White takes back with Rxd1, and e2.",
          fen: "2b3rk/2P3pp/8/p7/8/2Q1p3/PP1p1pPP/3RqR1K b - - 1 5",
          moves: ["Qxd1", "Rxd1", "e2"],
        },
        {
          text: "White resigned. A queen and two rooks could not handle three pawns: the pawns are stronger than the pieces that were supposed to be worth more than them.",
          fen: "2b3rk/2P3pp/8/p7/8/2Q5/PP1pppPP/3R3K w - - 0 7",
        },
        {
          text: "The last example is the Halloween Gambit in the Four Knights. White plays Nxe5, giving up a whole piece for a pawn centre and a lead in development. This is the position after the sacrifice, with Black to move.",
          fen: "r1bqkb1r/pppp1ppp/2n2n2/4N3/4P3/2N5/PPPP1PPP/R1BQKB1R b - - 0 1",
          highlight: ["e5"],
        },
        {
          text: "Black takes the knight, and then the pawns start to push: d4 chases the knight, d5 chases it again, f4 a third time, e5 a fourth. Look at where the black knights end up, on g6 and f6, while White's pawns take over the centre.",
          fen: "r1bqkb1r/pppp1ppp/2n2n2/4N3/4P3/2N5/PPPP1PPP/R1BQKB1R b - - 0 1",
          moves: ["Nxe5", "d4", "Nc6", "d5", "Ne5", "f4", "Ng6", "e5"],
        },
        {
          text: "Black can keep the piece with Ng8, but this is a sharp position and it has to be handled exactly. The solid way is to develop: Bc5 and then Bb4, gaining time and a lead in development.",
          fen: "r1bqkb1r/pppp1ppp/5nn1/3PP3/5P2/2N5/PPP3PP/R1BQKB1R b - - 0 6",
          moves: ["Bb4"],
        },
        {
          text: "White regains the piece with exf6 and Qxf6, but by then the pawn attack has been broken up, Black has targets on c3 and f4, and Black castles next while White has to defend the holes all those pawn moves left behind. That is the other side of pawns against pieces: it only works if the pieces know where to go.Black can keep the piece with Ng8, but this is a sharp position and it has to be handled exactly. The solid way is to develop with tempo: the bishop comes out to b4 in one move, hitting the knight on c3 and gaining time while the pawns are still loose.",
          fen: "r1bqkb1r/pppp1ppp/5nn1/3PP3/5P2/2N5/PPP3PP/R1BQKB1R b - - 0 6",
          moves: ["Bb4", "exf6", "Qxf6"],
        },
      ],
      question: {
        prompt: "Why can pawns beat a rook or a queen?",
        options: ["Connected passed pawns cannot both be stopped by one piece", "Pawns are worth more than pieces in the endgame", "A promoted pawn is worth more than a queen"],
        answer_index: 0,
        explain: "Two pawns side by side and far advanced cover each other and head for two different promotion squares. A rook or a queen can only deal with one of them, and that is why a whole rook can be a fair price for a pair of connected passers.",
      },
    },
    {
      id: "queen-vs-pawn",
      title: "Queen vs Pawn",
      summary: "Queen against a pawn on the seventh is a win, but only if the queen knows the dance: check, force the king in front of its own pawn, and gain a tempo each time. Rook pawns and bishop pawns can still draw by stalemate, unless the queen's king is close.",
      steps: [
        {
          text: "A queen normally beats a lone pawn with ease, and the further the pawn has gone the more careful the queen has to be. The simplest cure is to stop the pawn on the square it wants to reach: a pawn that cannot move is not a threat. Here the black pawn is still on the third rank, so the queen can get to f1 in time. Can you see how?",
          fen: "8/7K/7Q/8/8/3k1p2/8/8 w - - 0 1",
        },
        {
          text: "The check comes down the long diagonal and the black king has to step off it. The queen is on its way to the promotion square.",
          fen: "8/7K/7Q/8/8/3k1p2/8/8 w - - 0 1",
          moves: ["Qa6+"],
          highlight: ["a6","f1"],
        },
        {
          text: "The king stays beside its pawn, which is all it can do.",
          fen: "8/7K/Q7/8/8/3k1p2/8/8 b - - 1 1",
          moves: ["Ke3"],
        },
        {
          text: "The queen takes the promotion square and the pawn is frozen for good. From here the white king simply walks up and takes the pawn.",
          fen: "8/7K/Q7/8/8/4kp2/8/8 w - - 2 2",
          moves: ["Qf1"],
          highlight: ["f1"],
          note: "Blockade first, then bring the king.",
        },
        {
          text: "This is the position the whole ending turns on: the black pawn is one move from queening and the white queen is nowhere near the promotion square. White still wins, but every move has to be right. The first job is to force the black king in front of its own pawn, which buys a tempo for the white king.",
          fen: "8/5K2/8/2Q5/8/8/3p4/4k3 w - - 0 1",
          highlight: ["e3","d1"],
        },
        {
          text: "The queen checks the king and hits the pawn at the same time. The king has to block the promotion square with Kd1.",
          fen: "8/5K2/8/2Q5/8/8/3p4/4k3 w - - 0 1",
          moves: ["Qe3+"],
        },
        {
          text: "The pawn cannot move while its own king stands on d1, so for a moment there is no promotion threat.",
          fen: "8/5K2/8/8/8/4Q3/3p4/4k3 b - - 1 1",
          moves: ["Kd1"],
        },
        {
          text: "The white king uses the tempo to come closer. Going to c1 would be no help to Black: there the queen's diagonal pins the pawn and it could never advance, so the only way to keep the threat alive is Kc2.",
          fen: "8/5K2/8/8/8/4Q3/3p4/3k4 w - - 2 2",
          moves: ["Ke6"],
        },
        {
          text: "Black keeps the pawn free to move, and the white king keeps walking.",
          fen: "8/8/4K3/8/8/4Q3/3p4/3k4 b - - 3 2",
          moves: ["Kc2"],
        },
        {
          text: "The queen takes the second rank and pins the pawn to the king. The pawn cannot move without exposing the king behind it.",
          fen: "8/8/4K3/8/8/4Q3/2kp4/8 w - - 4 3",
          moves: ["Qe2"],
        },
        {
          text: "Kc3 would lose on the spot to Qd1, which simply sits on the promotion square, so c1 is the only real try.",
          fen: "8/8/4K3/8/8/8/2kpQ3/8 b - - 5 3",
          moves: ["Kc1"],
        },
        {
          text: "Repeating Qe3 and Kc2 would get nowhere, so the queen changes file and checks the king from the side.",
          fen: "8/8/4K3/8/8/8/3pQ3/2k5 w - - 6 4",
          moves: ["Qc4+"],
        },
        {
          text: "Black can block with Kd1 or step away with Kb1. Stepping away keeps the king clear of the pawn.",
          fen: "8/8/4K3/8/2Q5/8/3p4/2k5 b - - 7 4",
          moves: ["Kb1"],
        },
        {
          text: "A double attack: the check on the diagonal also hits the pawn, which the king had been guarding.",
          fen: "8/8/4K3/8/2Q5/8/3p4/1k6 w - - 8 5",
          moves: ["Qd3+"],
        },
        {
          text: "The king has to come back to defend the pawn.",
          fen: "8/8/4K3/8/8/3Q4/3p4/1k6 b - - 9 5",
          moves: ["Kc1"],
        },
        {
          text: "Once again the king is pushed in front of its own pawn.",
          fen: "8/8/4K3/8/8/3Q4/3p4/2k5 w - - 10 6",
          moves: ["Qc3+"],
        },
        {
          text: "The king steps back in front of the pawn.",
          fen: "8/8/4K3/8/8/2Q5/3p4/2k5 b - - 11 6",
          moves: ["Kd1"],
        },
        {
          text: "Another tempo for the white king, which is now close enough to matter.",
          fen: "8/8/4K3/8/8/2Q5/3p4/3k4 w - - 12 7",
          moves: ["Kd5"],
        },
        {
          text: "Black steps away from the pawn, which is its best practical try.",
          fen: "8/8/8/3K4/8/2Q5/3p4/3k4 b - - 13 7",
          moves: ["Ke2"],
        },
        {
          text: "King and pawn now share the second rank, so the queen pins the pawn from c2: it cannot move without exposing the king.",
          fen: "8/8/8/3K4/8/2Q5/3pk3/8 w - - 14 8",
          moves: ["Qc2"],
        },
        {
          text: "The king has to get off the pin.",
          fen: "8/8/8/3K4/8/8/2Qpk3/8 b - - 15 8",
          moves: ["Ke1"],
        },
        {
          text: "The move worth remembering: the check makes Black choose between blocking its own pawn and giving up the pawn's protection.",
          fen: "8/8/8/3K4/8/8/2Qp4/4k3 w - - 16 9",
          moves: ["Qe4+"],
          highlight: ["e4"],
        },
        {
          text: "Black keeps the king safe and leaves the pawn, because blocking with the king only helps White.",
          fen: "8/8/8/3K4/4Q3/8/3p4/4k3 b - - 17 9",
          moves: ["Kf2"],
        },
        {
          text: "The queen stops the pawn and attacks it, so the king has to come back to hold it.",
          fen: "8/8/8/3K4/4Q3/8/3p1k2/8 w - - 18 10",
          moves: ["Qd3"],
        },
        {
          text: "The king returns to hold the pawn.",
          fen: "8/8/8/3K4/8/3Q4/3p1k2/8 b - - 19 10",
          moves: ["Ke1"],
        },
        {
          text: "The same process starts again, one square closer.",
          fen: "8/8/8/3K4/8/3Q4/3p4/4k3 w - - 20 11",
          moves: ["Qe3+"],
        },
        {
          text: "In front of the pawn again.",
          fen: "8/8/8/3K4/8/4Q3/3p4/4k3 b - - 21 11",
          moves: ["Kd1"],
        },
        {
          text: "The white king keeps gaining ground.",
          fen: "8/8/8/3K4/8/4Q3/3p4/3k4 w - - 22 12",
          moves: ["Kd4"],
        },
        {
          text: "The king stays with the pawn.",
          fen: "8/8/8/8/3K4/4Q3/3p4/3k4 b - - 23 12",
          moves: ["Kc2"],
        },
        {
          text: "This time the white king guards the queen, so the black king cannot take it and has to go back in front of the pawn.",
          fen: "8/8/8/8/3K4/4Q3/2kp4/8 w - - 24 13",
          moves: ["Qc3+"],
        },
        {
          text: "Back in front of the pawn.",
          fen: "8/8/8/8/3K4/2Q5/2kp4/8 b - - 25 13",
          moves: ["Kd1"],
        },
        {
          text: "The king joins the queen and the pawn is lost.",
          fen: "8/8/8/8/3K4/2Q5/3p4/3k4 w - - 26 14",
          moves: ["Ke3"],
        },
        {
          text: "The only legal move.",
          fen: "8/8/8/8/8/2Q1K3/3p4/3k4 b - - 27 14",
          moves: ["Ke1"],
        },
        {
          text: "The pawn falls with check.",
          fen: "8/8/8/8/8/2Q1K3/3p4/4k3 w - - 28 15",
          moves: ["Qxd2+"],
        },
        {
          text: "The king runs to the corner, but the mate is there.",
          fen: "8/8/8/8/8/4K3/3Q4/4k3 b - - 0 15",
          moves: ["Kf1"],
        },
        {
          text: "Mate, and the ending is over: the queen wins once the king is close enough to help.",
          fen: "8/8/8/8/8/4K3/3Q4/5k2 w - - 1 16",
          moves: ["Qf2#"],
        },
        {
          text: "A rook pawn changes everything. When the pawn is on the a or h file and the queen is not already on the promotion square, the defender can usually hold, and the reason is stalemate. Here Black's king has just been checked on b3 and has one square to go to.",
          fen: "8/8/8/8/8/1Q6/p5K1/1k6 b - - 0 1",
        },
        {
          text: "The king blocks the promotion square. The white king cannot come any closer, because then Black would have no legal move and the game would be a draw by stalemate.",
          fen: "8/8/8/8/8/1Q6/p5K1/1k6 b - - 0 1",
          moves: ["Ka1"],
          highlight: ["a1"],
        },
        {
          text: "White tries the checks from the first rank.",
          fen: "8/8/8/8/8/1Q6/p5K1/k7 w - - 1 2",
          moves: ["Qd1+"],
        },
        {
          text: "The king steps up.",
          fen: "8/8/8/8/8/8/p5K1/k2Q4 b - - 2 2",
          moves: ["Kb2"],
        },
        {
          text: "And from the second.",
          fen: "8/8/8/8/8/8/pk4K1/3Q4 w - - 3 3",
          moves: ["Qd2+"],
        },
        {
          text: "Black is back where it started and White has made no progress at all. Black either promotes the pawn or has no move, and the position is a draw.",
          fen: "8/8/8/8/8/8/pk1Q2K1/8 b - - 4 3",
          moves: ["Kb1"],
        },
        {
          text: "A bishop pawn is no better. Same idea, slightly different point: the black king is on b1, the pawn on c2, and the queen checks from b3.",
          fen: "8/8/8/8/8/1Q6/2p3K1/1k6 b - - 0 1",
        },
        {
          text: "Black simply abandons the pawn and goes to the corner. Taking the pawn would be stalemate, so the draw is there either way.",
          fen: "8/8/8/8/8/1Q6/2p3K1/1k6 b - - 0 1",
          moves: ["Ka1"],
          highlight: ["a1","c2"],
        },
        {
          text: "The queen takes the pawn and Black has no legal move, but is not in check: stalemate. Threatening to promote or having no move at all is how a lone pawn holds a queen.",
          fen: "8/8/8/8/8/1Q6/2p3K1/k7 w - - 1 2",
          moves: ["Qxc2"],
          note: "Stalemate.",
        },
        {
          text: "There is one exception. If the queen's king is close enough to help, the stalemate trick fails. Black tries it here, giving up the pawn to reach the corner.",
          fen: "8/8/8/8/7K/4Q3/5p2/6k1 b - - 0 1",
        },
        {
          text: "The stalemate try: the king goes to the corner and offers the pawn.",
          fen: "8/8/8/8/7K/4Q3/5p2/6k1 b - - 0 1",
          moves: ["Kh1"],
        },
        {
          text: "The check drives the king back in front of the pawn.",
          fen: "8/8/8/8/7K/4Q3/5p2/7k w - - 1 2",
          moves: ["Qf3+"],
          highlight: ["f3","h1"],
        },
        {
          text: "The king is forced back in front of the pawn.",
          fen: "8/8/8/8/7K/5Q2/5p2/7k b - - 2 2",
          moves: ["Kg1"],
        },
        {
          text: "White lets the pawn promote. The mate that follows is worth more than the pawn.",
          fen: "8/8/8/8/7K/5Q2/5p2/6k1 w - - 3 3",
          moves: ["Kg3"],
        },
        {
          text: "Black queens, and the new queen cannot save the king.",
          fen: "8/8/8/8/8/5QK1/5p2/6k1 b - - 4 3",
          moves: ["f1=Q"],
        },
        {
          text: "The check comes through the square the pawn has just left, and the black queen cannot block it safely.",
          fen: "8/8/8/8/8/5QK1/8/5qk1 w - - 0 4",
          moves: ["Qe3+"],
          highlight: ["e3","f2"],
        },
        {
          text: "The only square.",
          fen: "8/8/8/8/8/4Q1K1/8/5qk1 b - - 1 4",
          moves: ["Kh1"],
        },
        {
          text: "The queen swings over to the h file.",
          fen: "8/8/8/8/8/4Q1K1/8/5q1k w - - 2 5",
          moves: ["Qh6+"],
        },
        {
          text: "Forced: h2 is covered.",
          fen: "8/8/7Q/8/8/6K1/8/5q1k b - - 3 5",
          moves: ["Kg1"],
        },
        {
          text: "Mate. The king was close enough, and the rook pawn draw is gone.",
          fen: "8/8/7Q/8/8/6K1/8/5qk1 w - - 4 6",
          moves: ["Qh2#"],
        },
      ],
      question: {
        prompt: "A black pawn on the third rank is heading for the promotion square, and the white queen is not there yet. How does the queen get there by force?",
        options: ["Qa6+, checking the king on the long diagonal first","Qf1 at once, blockading before anything else","Qd2, cutting the king off from the pawn"],
        answer_index: 0,
        explain: "The check comes first: it drives the king off the diagonal the queen needs, and only then does the queen land on f1. Blockading without the check lets the black king come and fight for the square.",
      },
    },
{
      id: "distant-opposition",
      title: "Distant Opposition",
      summary: "Kings far apart can still be in opposition: the side that has to move gives way, and in a pawn ending that is the whole game.",
      steps: [
        {
          text: "King and pawn against king is decided by three squares: the ones two ranks in front of the pawn. Here they are c6, d6 and e6. If the white king reaches any of them the win plays itself, and the kings are already facing each other with one square between them.",
          fen: "8/3k4/8/3K4/3P4/8/8/8 w - - 0 1",
          highlight: ["c6", "d6", "e6"],
          note: "One square between the kings, and White is the side that has to move.",
        },
        {
          text: "So White has to step aside. That is the whole of opposition: the side that does not have to move owns it.",
          fen: "8/3k4/8/3K4/3P4/8/8/8 w - - 0 1",
          moves: ["Kc5"],
        },
        {
          text: "Black follows on c7 and keeps it. White has to give way again, the black king stays in front of the pawn, and the white king never reaches a key square.",
          fen: "8/3k4/8/2K5/3P4/8/8/8 b - - 1 1",
          moves: ["Kc7"],
        },
        {
          text: "Turn it round and the same position is won for White. With Black to move it is White who holds the opposition: Black steps aside to e7, and the white king walks onto c6, a key square, with the pawn ready to follow.",
          fen: "8/3k4/8/3K4/3P4/8/8/8 b - - 0 1",
          moves: ["Ke7", "Kc6"],
        },
        {
          text: "Now the same ending with the kings further apart, which is where distant opposition comes in. White has just played Ke2, so the key squares have moved up with the pawn: c4, d4 and e4. It is Black to move, and there are two ways to try to hold the position.",
          fen: "8/8/3k4/8/8/8/3PK3/8 b - - 0 1",
          highlight: ["c4", "d4", "e4"],
        },
        {
          text: "The first try is to stand in front of the pawn. From d5 the black king covers all three key squares at once, and nothing looks wrong.",
          fen: "8/8/3k4/8/8/8/3PK3/8 b - - 0 1",
          moves: ["Kd5"],
        },
        {
          text: "But White takes the direct opposition with Kd3 and Black has to move first. One of the key squares goes, the white king gets two ranks in front of the pawn, and the ending is winning. Covering the squares is not enough on its own.",
          fen: "8/8/8/3k4/8/8/3PK3/8 w - - 1 2",
          moves: ["Kd3"],
        },
        {
          text: "The move that draws is the one that keeps the kings' distance instead: Ke6, with three squares between them. That is distant opposition, the same idea as the direct one, just at long range.",
          fen: "8/8/3k4/8/8/8/3PK3/8 b - - 0 1",
          moves: ["Ke6"],
        },
        {
          text: "White's only way to make progress is to walk the king forward.",
          fen: "8/8/4k3/8/8/8/3PK3/8 w - - 1 2",
          moves: ["Ke3"],
        },
        {
          text: "And Black simply takes the direct opposition on e5. The white king can never get two ranks in front of the pawn, so White makes no progress at all: the game is drawn.",
          fen: "8/8/4k3/8/8/4K3/3P4/8 b - - 2 2",
          moves: ["Ke5"],
        },
        {
          text: "One more, and this time White is the side that wants the distant opposition. The pawn is on c2 and the kings stand on b3 and b7 with three squares between them, so it is Black who has to give way first.",
          fen: "8/1k6/8/8/8/1K6/2P5/8 b - - 0 1",
        },
        {
          text: "Black keeps the king in front of the pawn and steps down to b6.",
          fen: "8/1k6/8/8/8/1K6/2P5/8 b - - 0 1",
          moves: ["Kb6"],
        },
        {
          text: "White answers Kb4 and now holds the opposition himself: Black is the one who must move.",
          fen: "8/8/1k6/8/8/1K6/2P5/8 w - - 1 2",
          moves: ["Kb4"],
        },
        {
          text: "Black sidesteps to c6, still in front of the pawn.",
          fen: "8/8/1k6/8/1K6/8/2P5/8 b - - 2 2",
          moves: ["Kc6"],
        },
        {
          text: "White follows to c4. The white king is now two ranks in front of the pawn, which is exactly where it wants to be.",
          fen: "8/8/2k5/8/1K6/8/2P5/8 w - - 3 3",
          moves: ["Kc4"],
        },
        {
          text: "Black steps back to c7, waiting for the chance to take the opposition again.",
          fen: "8/8/2k5/8/2K5/8/2P5/8 b - - 4 3",
          moves: ["Kc7"],
        },
        {
          text: "This is the point of being two ranks in front. When Black takes the opposition, White pushes the pawn with c3, keeps the opposition, and the black king has to give way again. The pawn walks up the board behind its king.",
          fen: "8/2k5/8/8/2K5/8/2P5/8 w - - 5 4",
          moves: ["c3"],
        },
        {
          text: "The last position is a defence. White is a pawn down, the black king is over on the queenside, and the pawns are far apart. There is nothing to win here, only a draw to find, and the distance between the kings decides whether White can find it.",
          fen: "8/8/8/3p1p2/8/4P3/6K1/1k6 w - - 0 1",
        },
        {
          text: "Going hunting is the natural try and it loses. Kf3 heads for the f5 pawn, and while the white king is away the black king comes across the board.",
          fen: "8/8/8/3p1p2/8/4P3/6K1/1k6 w - - 0 1",
          moves: ["Kf3"],
        },
        {
          text: "By the time the white king takes on f5, the black king has reached e2. White's own pawn on e3 falls, the d-pawn runs, and Black wins.",
          fen: "8/8/8/3p1K2/8/4P3/4k3/8 w - - 0 1",
        },
        {
          text: "So White defends instead of attacking: Kg1 drops the king to the back rank, where it can copy every move the black king makes. White's only job in this ending is to shadow.",
          fen: "8/8/8/3p1p2/8/4P3/6K1/1k6 w - - 0 1",
          moves: ["Kg1"],
        },
        {
          text: "Black comes across to c2, and White matches it.",
          fen: "8/8/8/3p1p2/8/4P3/8/1k4K1 b - - 1 1",
          moves: ["Kc2"],
        },
        {
          text: "Kg2 keeps the same distance: three squares between the kings, distant opposition again, and it is Black who has to move.",
          fen: "8/8/8/3p1p2/8/4P3/2k5/6K1 w - - 2 2",
          moves: ["Kg2"],
        },
        {
          text: "Black steps up to c3 and White shadows with Kg3. Whatever Black tries, the gap stays the same and nothing can be forced.",
          fen: "8/8/8/3p1p2/8/4P3/2k3K1/8 b - - 3 2",
          moves: ["Kc3", "Kg3"],
        },
        {
          text: "Sooner or later Black tries to attack the pawn with Kd3, and that is White's moment.",
          fen: "8/8/8/3p1p2/8/2k1P1K1/8/8 b - - 5 3",
          moves: ["Kd3"],
        },
        {
          text: "Kf3 takes the direct opposition. The pawn on e3 is defended, and Black has nothing better than to go back.",
          fen: "8/8/8/3p1p2/8/3kP1K1/8/8 w - - 6 4",
          moves: ["Kf3"],
        },
        {
          text: "Black retreats to c2, and this is the last trap in the position. What should White play?",
          fen: "8/8/8/3p1p2/8/3kPK2/8/8 b - - 7 4",
          moves: ["Kc2"],
        },
        {
          text: "Ke2 looks natural and it loses. After Kc3 the white king cannot take the opposition on e3, because its own pawn is standing there, and Black's king walks in on the other side. From there it is the winning ending we looked at earlier in the video.",
          fen: "8/8/8/3p1p2/8/4PK2/2k5/8 w - - 8 5",
          moves: ["Ke2"],
        },
        {
          text: "The move that saves the game is Kg2: distant opposition again, shadowing the black king for as long as it takes. Black can make no progress, and White holds the draw.",
          fen: "8/8/8/3p1p2/8/4PK2/2k5/8 w - - 8 5",
          moves: ["Kg2"],
        },
      ],
      question: {
        prompt: "Why does White keep the distant opposition instead of taking the pawn?",
        options: ["It keeps the black king from making progress", "It wins the pawn back", "It sets up a mate"],
        answer_index: 0,
        explain: "In the last position the extra pawn is on the other wing, so there is nothing to win. Shadowing the black king with the same gap between the kings means Black always has to move first, and no square can ever be forced.",
      },
    },
    {
      id: "two-bishop-checkmate",
      title: "Two Bishop Checkmate",
      summary: "Two bishops and a king always beat a lone king, but only by driving it to the corner step by step. The bishops cut the board into smaller and smaller boxes, the king takes the squares they leave, and the last mate is delivered by the bishop the other one does not need.",
      steps: [
        {
          text: "The two bishops cover the light squares and the dark squares between them, and a lone king has nowhere to go: every diagonal it needs is closed. What they cannot do by themselves is mate. That last step needs their own king.",
          fen: "8/3k4/8/8/3BB3/8/8/6K1 b - - 0 1",
        },
        {
          text: "Here the white king has already come up to h6 and one bishop checks along the long diagonal. The black king has a single square left.",
          fen: "6k1/8/4B2K/2B5/8/8/8/8 b - - 0 1",
          moves: ["Kh8"],
          highlight: ["g8","h8"],
        },
        {
          text: "The second bishop takes the diagonal the first one leaves open, and the king has nothing: the white king covers h7, the checking bishop covers g7, and the other bishop covers g8. Mate with two bishops and a king.",
          fen: "7k/8/4B2K/2B5/8/8/8/8 w - - 1 2",
          moves: ["Bd4#"],
          highlight: ["d4","h8"],
          note: "Two bishops and a king can always force this.",
        },
        {
          text: "Now the real thing: bishops and king on their starting squares against a king in the middle of the board. The bishops cross the board in one move, so the slow part is the king, and bringing it up first is the right plan.",
          fen: "8/8/8/8/3k4/8/8/2B1KB2 w - - 0 1",
        },
        {
          text: "The king starts walking. Black's best plan is to stay in the middle for as long as it can.",
          fen: "8/8/8/8/3k4/8/8/2B1KB2 w - - 0 1",
          moves: ["Ke2"],
        },
        {
          text: "Black takes the centre, which is exactly what the method has to break.",
          fen: "8/8/8/8/3k4/8/4K3/2B2B2 b - - 1 1",
          moves: ["Ke4"],
        },
        {
          text: "The bishop takes the fourth rank away, so the king cannot shuffle back and forth along it. It has to give ground.",
          fen: "8/8/8/8/4k3/8/4K3/2B2B2 w - - 2 2",
          moves: ["Be3"],
        },
        {
          text: "The king has to give ground.",
          fen: "8/8/8/8/4k3/4B3/4K3/5B2 b - - 3 2",
          moves: ["Ke5"],
        },
        {
          text: "The white king follows and covers the squares the bishop does not.",
          fen: "8/8/8/4k3/8/4B3/4K3/5B2 w - - 4 3",
          moves: ["Kd3"],
        },
        {
          text: "Black stays in the middle as long as possible.",
          fen: "8/8/8/4k3/8/3KB3/8/5B2 b - - 5 3",
          moves: ["Kd5"],
        },
        {
          text: "How does White force the king out of the centre? With the other bishop. On d4 it takes the diagonal that matters, and the king is pushed back a rank.",
          fen: "8/8/8/3k4/8/3KB3/8/5B2 w - - 6 4",
          moves: ["Bd4"],
        },
        {
          text: "The king retreats.",
          fen: "8/8/8/3k4/3B4/3K4/8/5B2 b - - 7 4",
          moves: ["Kd6"],
        },
        {
          text: "White gains space, and the move opens a diagonal for the light-squared bishop at the same time.",
          fen: "8/8/3k4/8/3B4/3K4/8/5B2 w - - 8 5",
          moves: ["Ke4"],
        },
        {
          text: "Black tries to hold the sixth rank.",
          fen: "8/8/3k4/8/3BK3/8/8/5B2 b - - 9 5",
          moves: ["Ke6"],
        },
        {
          text: "The light-squared bishop joins in with a check, and the king has to step back to d6.",
          fen: "8/8/4k3/8/3BK3/8/8/5B2 w - - 10 6",
          moves: ["Bc4+"],
        },
        {
          text: "The check has done its work.",
          fen: "8/8/4k3/8/2BBK3/8/8/8 b - - 11 6",
          moves: ["Kd6"],
        },
        {
          text: "The same idea again, one rank further back: the bishop takes the squares the king needs, and the retreat continues.",
          fen: "8/8/3k4/8/2BBK3/8/8/8 w - - 12 7",
          moves: ["Bd5"],
        },
        {
          text: "Another rank back.",
          fen: "8/8/3k4/3B4/3BK3/8/8/8 b - - 13 7",
          moves: ["Kd7"],
        },
        {
          text: "The white king marches forward and takes more space.",
          fen: "8/3k4/8/3B4/3BK3/8/8/8 w - - 14 8",
          moves: ["Ke5"],
        },
        {
          text: "Black steps aside.",
          fen: "8/3k4/8/3BK3/3B4/8/8/8 b - - 15 8",
          moves: ["Kc7"],
        },
        {
          text: "The dark-squared bishop improves, and the two bishops now stand side by side. Between them the black king has almost nothing left.",
          fen: "8/2k5/8/3BK3/3B4/8/8/8 w - - 16 9",
          moves: ["Bc5"],
        },
        {
          text: "The king comes back to d7.",
          fen: "8/2k5/8/2BBK3/8/8/8/8 b - - 17 9",
          moves: ["Kd7"],
        },
        {
          text: "The king is driven back to the back rank.",
          fen: "8/3k4/8/2BBK3/8/8/8/8 w - - 18 10",
          moves: ["Bd6"],
        },
        {
          text: "Onto the back rank.",
          fen: "8/3k4/3B4/3BK3/8/8/8/8 b - - 19 10",
          moves: ["Kd8"],
        },
        {
          text: "The bishop keeps the king on the back rank and takes c8 away from it at the same time.",
          fen: "3k4/8/3B4/3BK3/8/8/8/8 w - - 20 11",
          moves: ["Be6"],
        },
        {
          text: "e8 is the only square.",
          fen: "3k4/8/3BB3/4K3/8/8/8/8 b - - 21 11",
          moves: ["Ke8"],
        },
        {
          text: "The tempting Bc7 would let the king out through e7, so the white king goes first and covers that square itself.",
          fen: "4k3/8/3BB3/4K3/8/8/8/8 w - - 22 12",
          moves: ["Kf6"],
        },
        {
          text: "The king shuffles along the back rank.",
          fen: "4k3/8/3BBK2/8/8/8/8/8 b - - 23 12",
          moves: ["Kd8"],
        },
        {
          text: "A waiting move, and the point of the whole technique: with the bishops in place the black king has to hand the move back. It returns to e8, and now the bishops can start pushing it toward the h8 corner.",
          fen: "3k4/8/3BBK2/8/8/8/8/8 w - - 24 13",
          moves: ["Be5"],
        },
        {
          text: "Forced: there is nothing else.",
          fen: "3k4/8/4BK2/4B3/8/8/8/8 b - - 25 13",
          moves: ["Ke8"],
        },
        {
          text: "Now d8 is covered, the king cannot come forward, and the long push to h8 begins.",
          fen: "4k3/8/4BK2/4B3/8/8/8/8 w - - 26 14",
          moves: ["Bc7"],
        },
        {
          text: "Toward the corner.",
          fen: "4k3/2B5/4BK2/8/8/8/8/8 b - - 27 14",
          moves: ["Kf8"],
        },
        {
          text: "Bf7 would be stalemate, so the bishop takes e8 away instead and the king is squeezed further along the back rank.",
          fen: "5k2/2B5/4BK2/8/8/8/8/8 w - - 28 15",
          moves: ["Bd7"],
        },
        {
          text: "The last files.",
          fen: "5k2/2BB4/5K2/8/8/8/8/8 b - - 29 15",
          moves: ["Kg8"],
        },
        {
          text: "The white king comes up to keep the black king on the back rank: h7 is taken away, and the only squares left are f8 and h8.",
          fen: "6k1/2BB4/5K2/8/8/8/8/8 w - - 30 16",
          moves: ["Kg6"],
        },
        {
          text: "Black tries to escape through e7, and a check stops it.",
          fen: "6k1/2BB4/6K1/8/8/8/8/8 b - - 31 16",
          moves: ["Kf8"],
        },
        {
          text: "The bishop checks, and the king is pushed toward the corner.",
          fen: "5k2/2BB4/6K1/8/8/8/8/8 w - - 32 17",
          moves: ["Bd6+"],
          highlight: ["d6","f8"],
        },
        {
          text: "Pushed toward the corner.",
          fen: "5k2/3B4/3B2K1/8/8/8/8/8 b - - 33 17",
          moves: ["Kg8"],
        },
        {
          text: "One more check, and the corner is the only square left.",
          fen: "6k1/3B4/3B2K1/8/8/8/8/8 w - - 34 18",
          moves: ["Be6+"],
        },
        {
          text: "The corner.",
          fen: "6k1/8/3BB1K1/8/8/8/8/8 b - - 35 18",
          moves: ["Kh8"],
        },
        {
          text: "Mate. One bishop takes the diagonal into the corner, the other covers g8, and the white king covers h7.",
          fen: "7k/8/3BB1K1/8/8/8/8/8 w - - 36 19",
          moves: ["Be5#"],
        },
        {
          text: "Black can also run straight to the corner. This is the trap worth remembering: Be6 here would be stalemate, because the king on h8 would have no legal move and would not be in check.",
          fen: "6k1/2BB4/6K1/8/8/8/8/8 b - - 31 16",
          moves: ["Kh8"],
        },
        {
          text: "So White takes the corner squares away first, and the king has to come back out.",
          fen: "7k/2BB4/6K1/8/8/8/8/8 w - - 32 17",
          moves: ["Bd6"],
        },
        {
          text: "Back out of the corner.",
          fen: "7k/3B4/3B2K1/8/8/8/8/8 b - - 33 17",
          moves: ["Kg8"],
        },
        {
          text: "Now the check is safe: the king still has h8.",
          fen: "6k1/3B4/3B2K1/8/8/8/8/8 w - - 34 18",
          moves: ["Be6+"],
        },
        {
          text: "Forced.",
          fen: "6k1/8/3BB1K1/8/8/8/8/8 b - - 35 18",
          moves: ["Kh8"],
        },
        {
          text: "Same mate, one move later. The waiting move and the careful order are the whole technique.",
          fen: "7k/8/3BB1K1/8/8/8/8/8 w - - 36 19",
          moves: ["Be5#"],
        },
      ],
      question: {
        prompt: "The black king is on the back rank and White is squeezing it toward the corner. Which move keeps it there without throwing the win away?",
        options: ["Bd7, taking e8 away and staying patient","Bf7, checking the king at once","Be6, hitting the corner straight away"],
        answer_index: 0,
        explain: "Bf7 and Be6 both leave the king with no legal move and no check, which is stalemate. Bd7 keeps it on the back rank and keeps the win.",
      },
    },
    ],
};

export default topic;
