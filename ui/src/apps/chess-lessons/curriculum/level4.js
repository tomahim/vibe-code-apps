import { START_FEN } from "./helpers.js";
import advancedTopics from "./advanced/index.js";
import { keyOpenings } from "./l4-openings.js";
import { choosingTheBestMove } from "./l4-choosing.js";
import { activatingPiecesA } from "./l4-activating-a.js";
import { activatingPiecesB } from "./l4-activating-b.js";
import { pawnsInMiddlegame } from "./l4-pawns-mid.js";

const level4 = {
  id: "level-4",
  kicker: "Level 4",
  title: "Advanced",
  subtitle: "Taking control: openings, plans, technique",
  topics: [
    {
      id: "key-openings",
      title: "Key Openings",
      subtitle: "What the main lines are trying to do",
      lessons: keyOpenings,
    },
    {
      id: "choosing-the-best-move",
      title: "Choosing the Best Move",
      subtitle: "Candidates, plans, and playing badly well",
      lessons: choosingTheBestMove,
    },
    {
      id: "activating-your-pieces",
      title: "Activating Your Pieces",
      subtitle: "Getting every piece into the game",
      lessons: [
{
            id: "breakthrough",
            title: "Breakthrough",
            summary: "A pawn sacrifice that opens the road for another pawn.",
            steps: [
              { text: "The breakthrough is the purest pawn idea in chess: when your pawns face a solid wall, you give one up to make a hole for the others. White has pawns on a5, b6 and c4 against the black pawns on a6, b7 and d6. Nothing can move.", fen: "6k1/1p4b1/pP1p1p2/P4Pp1/2P1P2p/8/6P1/5B1K w - - 0 1" },
              { text: "So White offers the c-pawn. If Black takes it, the d6 pawn leaves the sixth rank, and White's b-pawn has a path. If Black does not take, the pawn goes to c6 and breaks the wall from the side. That is the whole idea: a breakthrough works because the defender cannot answer both.", fen: "6k1/1p4b1/pP1p1p2/P4Pp1/2P1P2p/8/6P1/5B1K w - - 0 1", moves: ["c5"] },
      {
        text: "Black takes, which is the main line. Declining loses differently: the pawn marches to c6 and then either the c-pawn or the b-pawn breaks through, so the wall falls from the side instead.",
        fen: "6k1/1p4b1/pP1p1p2/P1P2Pp1/4P2p/8/6P1/5B1K b - - 0 1",
        moves: ["dxc5"],
      },
      {
        text: "And now the second sacrifice. The bishop gives itself up for the a6 pawn, which opens the way for the b-pawn and frees the a-file for the a5 pawn at the same time.",
        fen: "6k1/1p4b1/pP3p2/P1p2Pp1/4P2p/8/6P1/5B1K w - - 0 2",
        moves: ["Bxa6"],
      },
      {
        text: "Black has to take, because leaving the bishop alone loses the b7 pawn and lets the a-pawn run.",
        fen: "6k1/1p4b1/BP3p2/P1p2Pp1/4P2p/8/6P1/7K b - - 0 2",
        moves: ["bxa6"],
      },
      {
        text: "The b-pawn is through. Nothing on the board can catch it, so White promotes and wins: two pawn sacrifices bought a queen.",
        fen: "6k1/6b1/pP3p2/P1p2Pp1/4P2p/8/6P1/7K w - - 0 3",
        moves: ["b7"],
      },
              { text: "Once the wall is open, the pawns that are left are worth more than the pieces trying to stop them. The video plays it out to a winning endgame where White's extra pawns decide the game.", fen: "6k1/1p4b1/pP1p1p2/P1P2Pp1/4P2p/8/6P1/5B1K b - - 0 1" },
            ],
            question: {
              "prompt": "What does a breakthrough sacrifice buy?",
              "options": [
                "A path for another pawn through a blocked wall",
                "A piece",
                "An open file for the rooks"
              ],
              "answer_index": 0,
              "explain": "You give one pawn so another can get through. The defender cannot stop both, which is why the wall breaks."
            },
          },
        {
            id: "pawns-in-the-middlegame",
            title: "Pawns in the Middlegame",
            summary: "Pawn majorities and the minority attack: which side of the board to play on.",
            steps: [
              { text: "Pawns decide which side of the board you play on. Here White has three pawns on the queenside against Black's four, and the video's idea is the minority attack: attack where you are weaker in pawns, because every trade there leaves the defender with a weakness.", fen: "r1bqr1k1/p2nbppp/2p2n2/1p1p2B1/1P1P4/2NBPN2/P1Q2PPP/1R3RK1 w - - 0 1" },
              { text: "Black has blocked with b5, and this is the move that keeps the attack going. White hits the b5 pawn, and if Black takes, White gets a passed pawn on the b-file; if Black holds, the c6 pawn stays as the long-term target on the open c-file.", fen: "r1bqr1k1/p2nbppp/2p2n2/1p1p2B1/1P1P4/2NBPN2/P1Q2PPP/1R3RK1 w - - 0 1", moves: ["a4"] },
              { text: "That is the whole plan of the minority attack: you are not trying to win with the pawns you have on that side, you are trying to leave your opponent with a pawn that cannot be defended by another pawn. The video then follows the same idea in the other direction, where Black has the majority and pushes it to make a passed pawn.", fen: "r1bqr1k1/p2nbppp/2p2n2/1p1p2B1/PP1P4/2NBPN2/2Q2PPP/1R3RK1 b - a3 0 1" },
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
{
            id: "blockading-pawns",
            title: "Blockading Pawns",
            summary: "A piece in front of a pawn stops it for good.",
            steps: [
              { text: "A passed pawn on the sixth rank looks terrifying, and this is the position the video uses to show what to do about it. Black has a knight on g6 and a rook on e8; the pawn on d6 is two squares from promoting.", fen: "4r1k1/p5p1/3P1pnp/B1p1p3/2P1P3/5P2/6PP/3R2K1 w - - 0 1" },
              { text: "The pawn advances, and now it is one square away. This is the moment the blockade matters: a piece placed directly in front of the pawn stops it for the rest of the game, and no pawn can ever chase that piece away.", fen: "4r1k1/p5p1/3P1pnp/B1p1p3/2P1P3/5P2/6PP/3R2K1 w - - 0 1", moves: ["d7"] },
              { text: "So the knight belongs on d6 or the rook on d8, in front of the pawn, not on the side of it. A blockader is not just defending; it is a piece that has taken the pawn out of the game entirely. That is why blockading is worth a whole piece's activity.", fen: "4r1k1/p2P2p1/5pnp/B1p1p3/2P1P3/5P2/6PP/3R2K1 b - - 0 1" },
      { text: "The video's main position puts the blockade on the fifth rank: a white pawn on d5 stopped by a black rook on d6. A rook is the wrong piece for the job, because it can be attacked and because it has better squares to be on.", fen: "2n3k1/p5p1/1p1r1p1p/2pPp3/2P1P3/1P3P2/6PP/3RB1K1 w - - 0 1" },
      { text: "White attacks the base of the blockade: b4 hits the pawn on c5, the one thing holding the structure together.", fen: "2n3k1/p5p1/1p1r1p1p/2pPp3/2P1P3/1P3P2/6PP/3RB1K1 w - - 0 1", moves: ["b4"] },
      { text: "If Black takes, the bishop recaptures and the rook on d6 is under attack by a cheaper piece.", fen: "2n3k1/p5p1/1p1r1p1p/2pPp3/1PP1P3/5P2/6PP/3RB1K1 b - - 0 1", moves: ["cxb4", "Bxb4"] },
      { text: "The rook has to move, and the pawn breaks through: c5 threatens c6 and a second passed pawn.", fen: "2n3k1/p5p1/1p1r1p1p/3Pp3/1BP1P3/5P2/6PP/3R2K1 b - - 0 1", moves: ["Rd7", "c5"] },
      { text: "Black takes and White recaptures with the bishop. The position is open, the d5 pawn is still there, and a7 is now a target as well: the blockade has achieved nothing.", fen: "2n3k1/p2r2p1/1p3p1p/2PPp3/1B2P3/5P2/6PP/3R2K1 b - - 0 1", moves: ["bxc5", "Bxc5"] },
      { text: "Black can decline the pawn as well, stepping the rook aside to free d6 for the knight. It does not help: White takes on c5 anyway.", fen: "2n3k1/p5p1/1p1r1p1p/2pPp3/2P1P3/1P3P2/6PP/3RB1K1 w - - 0 1", moves: ["b4", "Rd7", "bxc5", "bxc5"] },
      { text: "The bishop swings to f2 and hits the c5 pawn. The rook has to cover it, the pawn walks to d6, and the bishop takes on c5 regardless: a blockade held by a rook collapses as soon as the other pieces are active.", fen: "2n3k1/p2r2p1/5p1p/2pPp3/2P1P3/5P2/6PP/3RB1K1 w - - 0 1", moves: ["Bf2", "Rc7", "d6", "Rd7", "Bxc5"] },
              { text: "A rook can hold a blockade, but a knight is the piece you actually want there. Here White's d5 pawn is passed and Black's rook could step to d6; instead the knight goes to e8 and heads for d6, and White prepares with Be2.", fen: "1r1r2k1/p4p2/1p3npp/2pPp3/2P1P3/P1P2B2/6PP/1R1R2K1 b - - 0 1", moves: ["Ne8", "Be2"] },
              { text: "The knight lands on d6. It blocks the pawn and at the same time hits c4 and e4, so it is doing two jobs at once, while a rook on d6 would only be doing one. The blockading knight also supports Black's own pawn breaks later on.", fen: "1r1rn1k1/p4p2/1p4pp/2pPp3/2P1P3/P1P5/4B1PP/1R1R2K1 b - - 2 2", moves: ["Nd6", "Bd3"] },
              { text: "Now the other side of the idea. Black is a pawn up, but White's knight blockades d5 and the rest of the board is closed. When you are the one fighting a blockade you have to force lines open, even at the price of a pawn, and b5 does exactly that.", fen: "r1r3k1/1p3b2/3b1p1p/p1p1p1p1/P1PpP1P1/1P1N1P1P/7B/3R1RK1 b - - 0 1", moves: ["b5"] },
              { text: "If White keeps the position closed with Nb2, Black takes on c4, White recaptures, and the rook arrives on the open b-file. The blockade is still standing, but it no longer matters.", fen: "r1r3k1/5b2/3b1p1p/ppp1p1p1/P1PpP1P1/1P1N1P1P/7B/3R1RK1 w - - 0 2", moves: ["Nb2", "bxc4", "bxc4", "Rcb8"] },
              { text: "If White takes with the c-pawn, the long diagonal opens for the bishop on f7: Bxb3 wins the pawn that was holding the queenside together, and c4 next breaks the blockade from the other side.", fen: "r1r3k1/5b2/3b1p1p/ppp1p1p1/P1PpP1P1/1P1N1P1P/7B/3R1RK1 w - - 0 2", moves: ["cxb5", "Bxb3"] },
              { text: "And if White takes with the a-pawn, a4 comes anyway, the b3 pawn goes next, and with it the last defender of c4. A blockade only holds for as long as the blockading side can keep the opponent's other pieces quiet.", fen: "r1r3k1/5b2/3b1p1p/ppp1p1p1/P1PpP1P1/1P1N1P1P/7B/3R1RK1 w - - 0 2", moves: ["axb5", "a4"] },
            ],
            question: {
              "prompt": "The knight is the best blockader here, but d6 is not available yet. How does it get there to stop the d5 pawn?",
              "fen": "1r1r2k1/p4p2/1p3npp/2pPp3/2P1P3/P1P2B2/6PP/1R1R2K1 b - - 0 1",
              "options": [
                "Ne8",
                "Nd7",
                "Nh5"
              ],
              "answer_index": 0,
              "explain": "Ne8 prepares Nd6, where the knight blocks the d5 pawn and also hits the c4 and e4 pawns. A rook on d6 blocks the pawn too, but a knight is the better blockader because it stays active."
            },
          },
{
            id: "isolated-and-hanging-pawns",
            title: "Isolated and Hanging Pawns",
            summary: "The pawn with no neighbour: a weakness in the endgame, a weapon in the middlegame.",
            steps: [
              { text: "White has an isolated pawn on d4: no pawn on c or e can ever defend it, so only pieces can. In an endgame that is a real weakness, and this is the position the video uses to show why. Black's pieces are more active, and the d4 pawn needs a guard at all times.", fen: "3r2k1/pp3pp1/1q2p2p/3r4/3P4/3R2P1/PP1Q1P1P/3R2K1 w - - 0 1" },
              { text: "So the queen has to drop back and defend. Every white piece ends up watching d4 while Black chooses where to attack, which is the whole problem with an isolated pawn once the position goes quiet.", fen: "3r2k1/pp3pp1/1q2p2p/3r4/3P4/3R2P1/PP1Q1P1P/3R2K1 w - - 0 1", moves: ["Qe2"] },
              { text: "The same pawn in the middlegame is a different animal. White has the isolated queen's pawn, and the video's advice is to keep the pieces on: the open c- and e-files belong to the rooks, and the pawn controls squares in Black's half.", fen: "r1bq1rk1/pp2bppp/2n1pn2/8/3P4/2N2N2/PPB2PPP/R1BQR1K1 w - - 0 1" },
              { text: "A useful little move first. It stops ...Nb4, which is exactly how Black would blockade the pawn from the front.", fen: "r1bq1rk1/pp2bppp/2n1pn2/8/3P4/2N2N2/PPB2PPP/R1BQR1K1 w - - 0 1", moves: ["a3"] },
              { text: "Black blockades anyway. The square in front of an isolated pawn is the square to occupy, because no pawn can attack a piece there and the pawn itself is stopped for good.", fen: "r1bq1rk1/pp2bppp/2n1pn2/8/3P4/P1N2N2/1PB2PPP/R1BQR1K1 b - - 0 1", moves: ["Nd5"] },
              { text: "White answers by aiming the queen at the kingside. That is the trade in these positions: Black blockades and trades pieces, White attacks with whatever is left.", fen: "r1bq1rk1/pp2bppp/2n1p3/3n4/3P4/P1N2N2/1PB2PPP/R1BQR1K1 w - - 1 2", moves: ["Qd3"] },
              { text: "The other structure in the video is hanging pawns: White's c4 and d4 pawns stand on neighbouring files with no pawns beside them. In an endgame that is two targets; in the middlegame it is a weapon, because they can advance and open lines. White starts with d5.", fen: "2rq1rk1/1b2bppp/ppn1p3/8/2PP4/3B1N2/PB2QPPP/3RR1K1 w - - 0 1", moves: ["d5"] },
              { text: "The pawn on d5 hits the knight on c6 and the pawn on e6, and it opens the long diagonal for the bishop on b2, which now points at Black's king. If Black takes with exd5, the e-file opens for the rook on e1.", fen: "2rq1rk1/1b2bppp/ppn1p3/8/2PP4/3B1N2/PB2QPPP/3RR1K1 w - - 0 1", moves: ["d5", "exd5"] },
              { text: "White's other hanging pawn recaptures with cxd5. The pawn that was supposed to be a weakness is now a passed pawn on d5, with the rooks behind it on open files, and Black is the one with problems.", fen: "2rq1rk1/1b2bppp/ppn1p3/8/2PP4/3B1N2/PB2QPPP/3RR1K1 w - - 0 1", moves: ["d5", "exd5", "cxd5"] },
              { text: "Black does not have to take. The knight can step back to b8, and White switches the queen to e4, where it looks straight at the kingside: mate is already threatened.", fen: "2rq1rk1/1b2bppp/ppn1p3/8/2PP4/3B1N2/PB2QPPP/3RR1K1 w - - 0 1", moves: ["d5", "Nb8", "Qe4"] },
              { text: "The ...Nb4 jump is no better: Bb1 stops the knight going anywhere useful, and after it retreats White simply carries on with the attack.", fen: "2rq1rk1/1b2bppp/ppn1p3/8/2PP4/3B1N2/PB2QPPP/3RR1K1 w - - 0 1", moves: ["d5", "Nb4", "Bb1"] },
              { text: "...g6 is forced to give the king a square, and it weakens the dark squares in front of it. White's queen swings across to d4, and the mate threat is back.", fen: "2rq1rk1/1b2bppp/ppn1p3/8/2PP4/3B1N2/PB2QPPP/3RR1K1 w - - 0 1", moves: ["d5", "Nb8", "Qe4", "g6", "Qd4"] },
              { text: "...f6 tries to hold the position together. Rxe6, and the rook crashes into it: the pawn falls, the defences are gone, and the hanging pawns have bought the whole army open lines to attack.", fen: "2rq1rk1/1b2bppp/ppn1p3/8/2PP4/3B1N2/PB2QPPP/3RR1K1 w - - 0 1", moves: ["d5", "Nb8", "Qe4", "g6", "Qd4", "f6", "Rxe6"] },
              { text: "Hanging pawns cut both ways. In the video's last position they are the weakness, because pieces have to hold them. Black threatens Nxd4, so White has to spend a move on Be3 to defend the pawn.", fen: "2rr2k1/pb1q1pbp/1pn1pnp1/8/2PP4/1QNB1N1P/P2B1PP1/1R2R1K1 w - - 0 1", moves: ["Be3"] },
              { text: "...Na5 and the pressure moves to the other pawn. The knight hits the queen on b3, the rook on c8 eyes c4, and the bishop on b7 is already attacking the f3 knight that holds d4 together. There are too many weaknesses to defend, and Black is better.", fen: "2rr2k1/pb1q1pbp/1pn1pnp1/8/2PP4/1QNB1N1P/P2B1PP1/1R2R1K1 w - - 0 1", moves: ["Be3", "Na5"] },
            ],
            question: {
              "prompt": "What is the best way to fight an isolated pawn?",
              "options": [
                "Block the square in front of it and trade pieces",
                "Attack it with pawns",
                "Ignore it and attack elsewhere"
              ],
              "answer_index": 0,
              "explain": "A piece on the square in front of the pawn stops it for good. Then every trade brings the endgame closer, and in the endgame the pawn is simply a weakness."
            },
          },
{
            id: "outposts",
            title: "Outposts",
            summary: "A square no enemy pawn can attack, and the piece that lives there.",
            steps: [
              { text: "An outpost is a square that no enemy pawn can ever attack. White's knight on e3 is looking at f5 and d5, and the video asks which one it should take.", fen: "2r1r1k1/3qbppp/p2p4/1p2p3/4P3/2PQN3/PP3PPP/R4RK1 w - - 0 1" },
              { text: "The knight goes to f5. Black cannot play ...g6 to chase it, because the pawn on h7 and the bishop on e7 leave no pawn free to do the job, and from f5 the knight hits d6, e7 and g7.", fen: "2r1r1k1/3qbppp/p2p4/1p2p3/4P3/2PQN3/PP3PPP/R4RK1 w - - 0 1", moves: ["Nf5"] },
              { text: "Black pushes it away anyway, and that is part of the point: the pawn move weakens the dark squares around it, so even a challenged outpost has cost the defender something.", fen: "2r1r1k1/3qbppp/p2p4/1p2pN2/4P3/2PQ4/PP3PPP/R4RK1 b - - 1 1", moves: ["g6"] },
              { text: "The other square, d5, is the better outpost of the two: the knight can reach it in one jump, and from there it controls even more of the board. A piece that can choose between two good squares is worth more than the pawns trying to chase it.", fen: "2r1r1k1/3qbp1p/p2p2p1/1p2pN2/4P3/2PQ4/PP3PPP/R4RK1 w - - 0 2" },
              { text: "The next position has the same idea with a trap in it. d5 is a wonderful square for White's knight, but Black's knight on f6 is watching it, and the bishop on e7 is watching White's bishop on g5 through that same knight.", fen: "r3r1k1/1p1qbppp/p2p1n2/4pPB1/4P3/2NQ4/PPP3PP/R4RK1 w - - 0 1" },
              { text: "Jumping in at once loses: the knight on f6 takes on d5, and on its way out it opens the bishop on e7 against the bishop on g5.", fen: "r3r1k1/1p1qbppp/p2p1n2/4pPB1/4P3/2NQ4/PPP3PP/R4RK1 w - - 0 1", moves: ["Nd5", "Nxd5"] },
              { text: "Trying to rescue the bishop does not work either: it takes on e7, and the knight takes back. A piece down for nothing.", fen: "r3r1k1/1p1qbppp/p2p4/3npPB1/4P3/3Q4/PPP3PP/R4RK1 w - - 0 2", moves: ["Bxe7", "Nxe7"] },
              { text: "So take the defender off first. Bxf6, Bxf6, and only then Nd5: the knight is posted in the middle of the board, it attacks the bishop that recaptured on f6, and it is looking at a fork on b6. Securing the square comes before occupying it.", fen: "r3r1k1/1p1qbppp/p2p1n2/4pPB1/4P3/2NQ4/PPP3PP/R4RK1 w - - 0 1", moves: ["Bxf6", "Bxf6", "Nd5"] },
              { text: "The third example turns it around: now Black owns the outpost, on f4, right in front of White's castled king. Nh5 heads for it, and moving the knight off f6 clears the f-file so the rook on f8 starts hitting f3.", fen: "3q1rk1/2p3bp/1p1p1np1/3Pp3/2P5/1BP2P2/3Q1P1P/3N1RK1 b - - 0 1", moves: ["Nh5", "Qe3"] },
              { text: "Qe3 defends the f3 pawn, but nothing stops the knight. Nf4 and Black is threatening Qg5 check and Qg2 mate, so White has to put the king in the corner.", fen: "3q1rk1/2p3bp/1p1p2p1/3Pp2n/2P5/1BP1QP2/5P1P/3N1RK1 b - - 2 2", moves: ["Nf4", "Kh1"] },
              { text: "The queen comes to h4 and the attack plays itself. The knight on f4 covers the escape squares, and the rook lift Rf5 then Rh5 threatens mate on h2. That is what an outpost is worth when it sits next to the enemy king.", fen: "3q1rk1/2p3bp/1p1p2p1/3Pp3/2P2n2/1BP1QP2/5P1P/3N1R1K b - - 4 3", moves: ["Qh4"] },
            ],
            question: {
              "prompt": "White's knight can go to d5 or f5. Which square should it choose?",
              "fen": "2r1r1k1/3qbppp/p2p4/1p2p3/4P3/2PQN3/PP3PPP/R4RK1 w - - 0 1",
              "options": [
                "Nd5",
                "Nf5",
                "Nc4"
              ],
              "answer_index": 0,
              "explain": "d5 is a real outpost: no black pawn can attack it, and from there the knight eyes b6. On f5 it is anchored by the e4 pawn, but ...g6 chases it straight back."
            },
          },
{
            id: "using-the-bishop-pair",
            title: "Using the Bishop Pair",
            summary: "Two bishops cover both colours, and the pawns push to open the diagonals.",
            steps: [
              { text: "White has both bishops and Black has a bishop and a knight. The two bishops cover every square on the board between them, and the video shows how to make that count: open the position and push the pawns that the bishops are aiming past.", fen: "3r1rk1/1b4qp/pp1p1np1/2pP4/P1P2P2/6PB/1B1Q3P/2R1R1K1 w - - 0 1" },
              { text: "The light-squared bishop comes to e6, where it hits f7 and d7 and cannot be challenged by a pawn. From here the pair is working on both colours at once.", fen: "3r1rk1/1b4qp/pp1p1np1/2pP4/P1P2P2/6PB/1B1Q3P/2R1R1K1 w - - 0 1", moves: ["Be6"] },
              { text: "Black steps out of the way.", fen: "3r1rk1/1b4qp/pp1pBnp1/2pP4/P1P2P2/6P1/1B1Q3P/2R1R1K1 b - - 1 1", moves: ["Kh8"] },
              { text: "Now the pawns start. White wants to open lines for the bishops, and the kingside pawns are the way to do it.", fen: "3r1r1k/1b4qp/pp1pBnp1/2pP4/P1P2P2/6P1/1B1Q3P/2R1R1K1 w - - 2 2", moves: ["g4"] },
              { text: "Black tries to stop g5.", fen: "3r1r1k/1b4qp/pp1pBnp1/2pP4/P1P2PP1/8/1B1Q3P/2R1R1K1 b - - 0 2", moves: ["h6"] },
              { text: "White plays it anyway.", fen: "3r1r1k/1b4q1/pp1pBnpp/2pP4/P1P2PP1/8/1B1Q3P/2R1R1K1 w - - 0 3", moves: ["g5"] },
              { text: "Black has to take.", fen: "3r1r1k/1b4q1/pp1pBnpp/2pP2P1/P1P2P2/8/1B1Q3P/2R1R1K1 b - - 0 3", moves: ["hxg5"] },
              { text: "And White recaptures with the f-pawn, opening the f-file for the rook and giving the bishops even more room. That is the bishop pair in practice: the pawns do the work of opening the diagonals.", fen: "3r1r1k/1b4q1/pp1pBnp1/2pP2p1/P1P2P2/8/1B1Q3P/2R1R1K1 w - - 0 4", moves: ["fxg5"] },
            ],
            question: {
              "prompt": "What do the two bishops need to be strong?",
              "options": [
                "Open diagonals, opened by the pawns",
                "A closed position",
                "The queen traded off"
              ],
              "answer_index": 0,
              "explain": "Bishops are long-range pieces, so they need lines. The pawns push to open diagonals, and then the pair covers every square on the board."
            },
          },
{
            id: "bishops-vs-knights",
            title: "Bishops vs Knights",
            summary: "Open positions favour the bishop, closed ones favour the knight.",
            steps: [
              { text: "This is the oldest argument in chess: bishop or knight. The rule the video gives is simple. Bishops love open positions, where they cross the board in one move. Knights love closed positions, where they can hop to a square no pawn can reach.", fen: "2b4k/1p5p/1Pp1p1p1/P3Pp2/2P2P2/6P1/3N2K1/8 w - - 0 1" },
              { text: "This position is closed, so White plays for the knight. The pawns go forward and take squares away from the bishop.", fen: "2b4k/1p5p/1Pp1p1p1/P3Pp2/2P2P2/6P1/3N2K1/8 w - - 0 1", moves: ["c5"] },
              { text: "Black waits.", fen: "2b4k/1p5p/1Pp1p1p1/P1P1Pp2/5P2/6P1/3N2K1/8 b - - 0 1", moves: ["h6"] },
              { text: "The knight heads for d6, a square no black pawn can ever attack.", fen: "2b4k/1p6/1Pp1p1pp/P1P1Pp2/5P2/6P1/3N2K1/8 w - - 0 2", moves: ["Nc4"] },
              { text: "Black tries to open the kingside.", fen: "2b4k/1p6/1Pp1p1pp/P1P1Pp2/2N2P2/6P1/6K1/8 b - - 1 2", moves: ["g5"] },
              { text: "The knight arrives, and it dominates: it attacks b7, c8, e8 and f5 at once.", fen: "2b4k/1p6/1Pp1p2p/P1P1Ppp1/2N2P2/6P1/6K1/8 w - - 0 3", moves: ["Nd6"] },
              { text: "Black has to defend.", fen: "2b4k/1p6/1PpNp2p/P1P1Ppp1/5P2/6P1/6K1/8 b - - 1 3", moves: ["Bd7"] },
              { text: "And the knight simply takes the pawn. In a closed position the knight is the better piece, and the video's point is that the pawn structure decides which piece you want, not the piece itself.", fen: "7k/1p1b4/1PpNp2p/P1P1Ppp1/5P2/6P1/6K1/8 w - - 2 4", moves: ["Nxb7"] },
              { text: "Now the bishop's side of it. Black's bishop has the long dark diagonal and White's knight is stuck on d1, so the move that wins the battle is Bd4: from there the bishop covers every square the knight can jump to - c3, b2, e3 and f2 - and takes it the moment it moves. With the knight paralysed, Black simply walks the king up and picks off the a5 and b6 pawns, which leaves two passed pawns on the queenside.", fen: "8/1p1k2b1/pP4p1/P4p1p/5P1P/5PP1/8/3N3K b - - 0 1", moves: ["Bd4"] },
              { text: "Open positions belong to the bishop, but only if the bishop is used. Here both sides have a passed pawn and Black moves first, so Black promotes first: a2, h7, a1=Q.", fen: "8/8/1p5P/6P1/b7/p1k5/5NK1/8 b - - 0 1", moves: ["a2", "h7", "a1=Q"] },
              { text: "It does not help. h8=Q+ checks the king on c3 and skewers the queen on a1 along the long diagonal: the king has to step off it, and the new queen is lost. Promoting first is not the same as winning.", fen: "8/8/1p5P/6P1/b7/p1k5/5NK1/8 b - - 0 1", moves: ["a2", "h7", "a1=Q", "h8=Q+"] },
              { text: "What Black should have played was Bc2. One move stops White's pawns from advancing and takes the knight's checking squares away, and then Black promotes at leisure. The bishop's advantage only counts when you use it.", fen: "8/8/1p5P/6P1/b7/p1k5/5NK1/8 b - - 0 1", moves: ["Bc2"] },
              { text: "When every pawn is on one side of the board, the knight is the better piece, because it only has to control one area. Black's c4 pawn is the target: a knight on d6 would fork the king on b5 and the pawn on c4 at the same time. The route to that square is Ne8.", fen: "8/8/5N2/1k1K4/2p5/1pPb4/1P6/8 w - - 0 1", moves: ["Ne8"] },
              { text: "Black tries Be2 first, and it changes nothing: Nd6+ forks the king and the pawn anyway.", fen: "8/8/5N2/1k1K4/2p5/1pPb4/1P6/8 w - - 0 1", moves: ["Ne8", "Be2", "Nd6+"] },
              { text: "The king has to step away, and Nxc4+ picks up the pawn with check. A passed pawn and a winning endgame, from one well-placed knight.", fen: "8/8/5N2/1k1K4/2p5/1pPb4/1P6/8 w - - 0 1", moves: ["Ne8", "Be2", "Nd6+", "Kb6", "Nxc4+"] },
              { text: "A knight wants an active post, and here White's knight on b4 is heading for d5. The defender's job is to take those squares away before it gets there: e6 does exactly that, and the knight has nowhere good to go.", fen: "2rr4/1k2p3/pp1p3p/4b1p1/1NP1Pp2/1P3P2/P5PP/1R3R1K b - - 0 1", moves: ["e6"] },
              { text: "Nd3 tries to trade the knight for the better piece, and Bd4 says no. The bishop steps onto a diagonal where it dominates the dark squares in White's half, and Black has the better game.", fen: "2rr4/1k2p3/pp1p3p/4b1p1/1NP1Pp2/1P3P2/P5PP/1R3R1K b - - 0 1", moves: ["e6", "Nd3", "Bd4"] },
              { text: "The same pieces with two differences: Black's pawn has gone to e5 and the bishop to g7. That is enough to swing the battle to White. The bishop on g7 is shut in behind its own pawns, and d5 is now a real outpost, so the knight heads for it with Nb4.", fen: "2rr4/1k4b1/pp1p3p/4p1p1/2P1Pp2/1P3P2/P1N3PP/1R3R1K w - - 0 1", moves: ["Nb4"] },
              { text: "Black's best try is ...h6 and ...g5, taking space and opening a dark square for the bishop. The mistake is ...a5: it pushes the knight to the square it wanted anyway, and b5 becomes a second outpost. Nd5, and the knight dominates the bishop.", fen: "2rr4/1k4b1/pp1p3p/4p1p1/2P1Pp2/1P3P2/P1N3PP/1R3R1K w - - 0 1", moves: ["Nb4", "a5", "Nd5"] },
            ],
            question: {
              "prompt": "White's knight is stuck on d1. Which bishop move paralyses it completely?",
              "fen": "8/1p1k2b1/pP4p1/P4p1p/5P1P/5PP1/8/3N3K b - - 0 1",
              "turn": "b",
              "options": [
                "Bd4",
                "Bf8",
                "Bc3"
              ],
              "answer_index": 0,
              "explain": "From d4 the bishop covers every square the knight can jump to - c3, b2, e3 and f2 - so the knight is taken the moment it moves. With it paralysed, Black walks the king up and wins the a5 and b6 pawns."
            },
          },
{
            id: "batteries",
            title: "Batteries",
            summary: "Two pieces on one line: where the battery goes, and which piece should lead it.",
            steps: [
              { text: "A battery is two or more pieces on the same line, aimed at the same point. White's bishop on c2 already stares at h7; the question is where the queen belongs on that diagonal.", fen: "2rq1rk1/pb1nbppp/1pn1p3/3p4/3P1B2/P1P2NN1/1PB2PPP/R2QR1K1 w - - 0 1" },
              { text: "Behind the bishop is the version that does not work. The threat is Bxh7+, and the answer is a knight to f6 and then h6. The queen on b1 does nothing on the long diagonal, and the rook on a1 is stuck behind her.", fen: "2rq1rk1/pb1nbppp/1pn1p3/3p4/3P1B2/P1P2NN1/1PB2PPP/R2QR1K1 w - - 0 1", moves: ["Qb1"] },
              { text: "Black develops and covers h7 at the same time. That is the move that takes the sting out of the battery.", fen: "2rq1rk1/pb1nbppp/1pn1p3/3p4/3P1B2/P1P2NN1/1PB2PPP/RQ2R1K1 b - - 1 1", moves: ["Nf6"] },
              { text: "White attacks the defender instead.", fen: "2rq1rk1/pb2bppp/1pn1pn2/3p4/3P1B2/P1P2NN1/1PB2PPP/RQ2R1K1 w - - 2 2", moves: ["Bg5"] },
              { text: "And Black just pushes the bishop back. A battery aimed at the king works when the leading piece can be given up to open the line; a queen leading it cannot be.", fen: "2rq1rk1/pb2bppp/1pn1pn2/3p2B1/3P4/P1P2NN1/1PB2PPP/RQ2R1K1 b - - 3 2", moves: ["h6"] },
              { text: "The same position with the other arrangement. Now the queen goes in front.", fen: "2rq1rk1/pb1nbppp/1pn1p3/3p4/3P1B2/P1P2NN1/1PB2PPP/R2QR1K1 w - - 0 1" },
              { text: "Qd3 puts the queen on the diagonal herself. She threatens mate on h7 at once, the rooks are connected, and the bishop behind her supports the attack instead of having to break through.", fen: "2rq1rk1/pb1nbppp/1pn1p3/3p4/3P1B2/P1P2NN1/1PB2PPP/R2QR1K1 w - - 0 1", moves: ["Qd3"] },
              { text: "Black has to defend the same way.", fen: "2rq1rk1/pb1nbppp/1pn1p3/3p4/3P1B2/P1PQ1NN1/1PB2PPP/R3R1K1 b - - 1 1", moves: ["Nf6"] },
              { text: "And now the pressure is real: the knight on f6 is pinned against the queen, and Black's best is the weakening ...g6. Same pieces, same squares, and the difference between the two batteries is the lesson.", fen: "2rq1rk1/pb2bppp/1pn1pn2/3p4/3P1B2/P1PQ1NN1/1PB2PPP/R3R1K1 w - - 2 2", moves: ["Bg5"] },
            ],
            question: {
              "prompt": "Which piece should lead a battery aimed at the enemy king?",
              "options": [
                "The cheaper one, so it can be sacrificed to open the line",
                "The queen, because she is the strongest",
                "Whichever one is already on the line"
              ],
              "answer_index": 0,
              "explain": "A battery usually has to break through by force, and that means giving up the leading piece. A rook or a bishop can be offered; a queen usually cannot."
            },
          },
{
            id: "pigs-on-the-seventh",
            title: "Pigs on the Seventh",
            summary: "Two rooks on the seventh rank: the most uncomfortable pair of pieces in chess.",
            steps: [
              { text: "One rook on the seventh is strong. Two of them, called pigs on the seventh, eat everything in their path. The black pawns on b7 and g7 have nowhere to hide.", fen: "r1r3k1/1p4pp/pP6/P1p5/2P5/7P/6P1/3R1RK1 w - - 0 1" },
              { text: "The first rook invades and attacks b7.", fen: "r1r3k1/1p4pp/pP6/P1p5/2P5/7P/6P1/3R1RK1 w - - 0 1", moves: ["Rd7"] },
              { text: "Black defends the pawn with a rook.", fen: "r1r3k1/1p1R2pp/pP6/P1p5/2P5/7P/6P1/5RK1 b - - 1 1", moves: ["Rb8"] },
              { text: "The second rook joins it. Now b7 and g7 are both attacked, and Black has one defender for two targets.", fen: "1rr3k1/1p1R2pp/pP6/P1p5/2P5/7P/6P1/5RK1 w - - 2 2", moves: ["Rf7"] },
              { text: "Black tries to trade one of the intruders off.", fen: "1rr3k1/1p3Rpp/pP6/P1p5/2P5/7P/6P1/5RK1 b - - 3 2", moves: ["Rf8"] },
              { text: "And the pigs start eating: the rook takes on g7 with check, and after the king moves the other rook takes on h7. Two pawns in two moves, and the king is left with nothing in front of it.", fen: "1r3rk1/1p3Rpp/pP6/P1p5/2P5/7P/6P1/5RK1 w - - 4 3", moves: ["Rxg7+"] },
            ],
            question: {
              "prompt": "Why are two rooks on the seventh rank so strong?",
              "options": [
                "They attack the pawns from behind, where no pawn can defend them",
                "They threaten the king directly",
                "They cut the board in half"
              ],
              "answer_index": 0,
              "explain": "Pawns cannot defend each other backwards. Rooks on the seventh attack them from behind, where the pawns themselves get in the way of their own defence."
            },
          },
{
            id: "windmill",
            title: "The Windmill",
            summary: "A discovered check that repeats: the rook turns, the bishop hits, and the material falls.",
            steps: [
              { text: "This is Torre's windmill against Lasker. White's bishop on g5 and rook on g3 both look at the black king, but the bishop is pinned to the queen on h5, so taking on f6 looks impossible.", fen: "r3rnk1/pb3pp1/3pp2p/1q4BQ/1P1P4/4N1R1/P4PPP/4R1K1 w - - 0 1" },
              { text: "White plays it anyway and gives the queen up. The bishop takes on f6, and if Black takes the queen, the bishop on f6 will hit the king every time the rook moves. That is the windmill: a discovered check that can be repeated.", fen: "r3rnk1/pb3pp1/3pp2p/1q4BQ/1P1P4/4N1R1/P4PPP/4R1K1 w - - 0 1", moves: ["Bf6"] },
              { text: "Black takes the queen, as expected.", fen: "r3rnk1/pb3pp1/3ppB1p/1q5Q/1P1P4/4N1R1/P4PPP/4R1K1 b - - 1 1", moves: ["Qxh5"] },
              { text: "The rook takes on g7 with check and the bishop on f6 is uncovered.", fen: "r3rnk1/pb3pp1/3ppB1p/7q/1P1P4/4N1R1/P4PPP/4R1K1 w - - 0 2", moves: ["Rxg7+"] },
              { text: "The king steps aside.", fen: "r3rnk1/pb3pR1/3ppB1p/7q/1P1P4/4N3/P4PPP/4R1K1 b - - 0 2", moves: ["Kh8"] },
              { text: "The rook swings to f7 and discovers the bishop again. Every turn of the windmill wins a pawn, and the rook comes back to g7 to do it again. Torre won his queen back and three pawns, and the game.", fen: "r3rn1k/pb3pR1/3ppB1p/7q/1P1P4/4N3/P4PPP/4R1K1 w - - 1 3", moves: ["Rxf7+"] },
              { text: "Black has one square for the king, and then the rook returns to g7 and checks again. The bishop on f6 watches h8 along the diagonal, the rook stands on g7 in the way, so every time the rook leaves that square the bishop is giving check.", fen: "r3rn1k/pb3R2/3ppB1p/7q/1P1P4/4N3/P4PPP/4R1K1 b - - 0 3", moves: ["Kg8", "Rg7+"] },
              { text: "Now the windmill starts to eat. The rook takes the bishop on b7, and the bishop on f6 checks the king on h8 again as soon as the rook leaves g7.", fen: "r3rnk1/pb4R1/3ppB1p/7q/1P1P4/4N3/P4PPP/4R1K1 b - - 2 4", moves: ["Kh8", "Rxb7+"] },
              { text: "The king goes back, the rook goes back, the check comes back.", fen: "r3rn1k/pR6/3ppB1p/7q/1P1P4/4N3/P4PPP/4R1K1 b - - 0 5", moves: ["Kg8", "Rg7+"] },
              { text: "White could take the a7 pawn too, but that would open the a-file for Black's rook. Instead the rook goes to g5, and the bishop checks again.", fen: "r3rnk1/p5R1/3ppB1p/7q/1P1P4/4N3/P4PPP/4R1K1 b - - 2 6", moves: ["Kh8", "Rg5+"] },
              { text: "And the queen finally comes back. The sacrifice has been repaid with interest.", fen: "r3rn1k/p7/3ppB1p/6Rq/1P1P4/4N3/P4PPP/4R1K1 b - - 4 7", moves: ["Kh7", "Rxh5"] },
              { text: "Black forks the rook and the bishop with the king, and the rook simply steps away.", fen: "r3rn2/p6k/3ppB1p/7R/1P1P4/4N3/P4PPP/4R1K1 b - - 5 8", moves: ["Kg6", "Rh3"] },
              { text: "The king takes the bishop, and the rook takes h6 with check. Torre gave up his queen and came out three pawns ahead: that is what one repeatable discovered check is worth.", fen: "r3rn2/p7/3ppBkp/8/1P1P4/4N2R/P4PPP/4R1K1 b - - 1 9", moves: ["Kxf6", "Rxh6+"] },
              { text: "The second example is the same tactic from the other side. Black is a pile of material down and White is threatening Bxg7 mate, but the bishop on b7 and the rook on g2 sit on the same diagonal as White's king on h1: the rook is in the bishop's way, and every time it steps off that diagonal the bishop gives check.", fen: "7k/1b4pp/p3B3/1pp5/6P1/6NP/PPB3r1/Q4N1K b - - 0 1", moves: ["Rg3+", "Kh2"] },
              { text: "The rook comes back to g2 and checks along the second rank, so the king has to return to h1.", fen: "7k/1b4pp/p3B3/1pp5/6P1/6rP/PPB4K/Q4N2 b - - 1 2", moves: ["Rg2+", "Kh1"] },
              { text: "Now the eating starts: the rook takes the g4 pawn and the bishop checks again.", fen: "7k/1b4pp/p3B3/1pp5/6P1/7P/PPB3r1/Q4N1K b - - 3 3", moves: ["Rxg4+", "Kh2"] },
              { text: "Back to g2, back to h1, and the windmill is turning.", fen: "7k/1b4pp/p3B3/1pp5/6r1/7P/PPB4K/Q4N2 b - - 1 4", moves: ["Rg2+", "Kh1"] },
              { text: "This time the rook takes the bishop on c2. The king has to go to g1, because the bishop on b7 still covers h1.", fen: "7k/1b4pp/p3B3/1pp5/8/7P/PPB3r1/Q4N1K b - - 3 5", moves: ["Rxc2+", "Kg1"] },
              { text: "Round again: g2, h1, and the rook takes the pawn on b2.", fen: "7k/1b4pp/p3B3/1pp5/8/7P/PPr5/Q4NK1 b - - 1 6", moves: ["Rg2+", "Kh1", "Rxb2+", "Kg1"] },
              { text: "And one last turn takes a2 and then the queen on a1. A position that looked hopeless has been turned into a winning one by one bishop and a rook that keeps coming back to the same square.", fen: "7k/1b4pp/p3B3/1pp5/8/7P/Pr6/Q4NK1 b - - 1 8", moves: ["Rg2+", "Kh1", "Rxa2+", "Kg1", "Rxa1"] },
              { text: "The third example starts with White a rook down, but the bishop on d4 and the rook on g1 both look at the g7 pawn in front of the king, and the only thing defending it is the queen on h6. So White gives the queen away to get rid of that defender.", fen: "r4rk1/1p1n1ppp/p1b4q/5P2/3BP3/1BP2Q2/P1P4P/1K4R1 w - - 0 1", moves: ["Qh3", "Qxh3"] },
              { text: "The rook takes on g7 with check. The bishop on d4 covers that square, so the rook is safe there and the king has to go to the corner.", fen: "r4rk1/1p1n1ppp/p1b5/5P2/3BP3/1BP4q/P1P4P/1K4R1 w - - 0 2", moves: ["Rg7+", "Kh8"] },
              { text: "The rook swings to f7, and now the bishop on d4 checks the king on h8 down the long diagonal.", fen: "r4r1k/1p1n1pRp/p1b5/5P2/3BP3/1BP4q/P1P4P/1K6 w - - 1 3", moves: ["Rxf7+", "Kg8"] },
              { text: "The windmill turns once more: back to g7, and the king back to h8.", fen: "r4rk1/1p1n1R1p/p1b5/5P2/3BP3/1BP4q/P1P4P/1K6 w - - 1 4", moves: ["Rg7+", "Kh8"] },
              { text: "This time White does not take anything. With the f7 pawn gone, the bishop on b3 points at g8, so the rook goes to g8 and both pieces check the king at once: double check, and mate. That is the difference between turning the windmill and knowing when to stop.", fen: "r4r1k/1p1n2Rp/p1b5/5P2/3BP3/1BP4q/P1P4P/1K6 w - - 3 5", moves: ["Rg8#"] },
            ],
            question: {
              "prompt": "The windmill has already won the f7 pawn. It is tempting to keep it turning with Rxd7+, but there is something stronger. What is it?",
              "fen": "r4r1k/1p1n2Rp/p1b5/5P2/3BP3/1BP4q/P1P4P/1K6 w - - 3 5",
              "options": [
                "Rg8#",
                "Rxd7+",
                "Rxh7+"
              ],
              "answer_index": 0,
              "explain": "With the f7 pawn gone, the bishop on b3 covers g8, so the rook ends the windmill there: discovered double check and mate. Keeping the windmill going with Rxd7+ wins material but misses the mate."
            },
          },
      ],
    },
    ...advancedTopics,
  ],
};

export default level4;
