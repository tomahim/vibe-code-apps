import { START_FEN } from "./helpers.js";
import advancedTopics from "./advanced/index.js";
import { keyOpenings } from "./l4-openings.js";
import { choosingTheBestMove } from "./l4-choosing.js";
import { activatingPiecesA } from "./l4-activating-a.js";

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
          summary: "Open a second front where you are stronger.",
          steps: [
            {
              text: "A breakthrough is a pawn sacrifice that opens a file or creates a passed pawn. You give a pawn to change the structure for good.",
              pieces: { b5: "P", c5: "P", b7: "p", c7: "p", a1: "K", e8: "k" },
              highlight: ["b6"],
            },
            {
              text: "It works when you have more force on that wing than your opponent. Count the pawns before you push.",
              pieces: { b5: "P", c5: "P", b7: "p", c7: "p", a1: "K", e8: "k" },
              moves: ["b6", "cxb6", "c6"],
              note: "Two pawns break one, and the c-pawn becomes passed.",
            },
            {
              text: "The same idea works with pieces: a sacrifice on a key square that opens the position for your rooks.",
              pieces: { e1: "K", g8: "k", f7: "p", g7: "p", h7: "p", d5: "Q", h1: "R" },
              arrows: [["d5", "f7"]],
            },
          ],
          question: {
            prompt: "When does a pawn breakthrough work?",
            options: ["When you have more force on that wing", "When you are behind in material", "Only in the endgame"],
            answer_index: 0,
            explain: "You need the advantage where you break through, otherwise the sacrifice just loses a pawn.",
          },
        },
{
          id: "pawns-in-the-middlegame",
          title: "Pawns in the Middlegame",
          summary: "Pawn moves make squares for pieces.",
          steps: [
            {
              text: "Pawns are not just material: they create the squares your pieces use. A pawn on e5 gives a knight on f3 the d4 square.",
              pieces: { e5: "P", f3: "N", a1: "K", h8: "k" },
              highlight: ["d4"],
            },
            {
              text: "A pawn break is a push that challenges the enemy structure. It is usually the moment the middlegame plan starts.",
              pieces: { e4: "P", d5: "p", a1: "K", h8: "k" },
              moves: ["e5"],
              note: "e5 gains space and takes d6 and f6 away from the black knight.",
            },
            {
              text: "Every push weakens something behind it. Push when the squares you gain are worth more than the ones you leave.",
              pieces: { g2: "P", g3: "P", h2: "P", a1: "K", g8: "k", f7: "p", g7: "p", h7: "p" },
              highlight: ["f3", "h3"],
            },
          ],
          question: {
            prompt: "What does a pawn move give your pieces?",
            options: ["Squares", "Extra moves", "Protection from checks"],
            answer_index: 0,
            explain: "Pawns make the map. Their moves decide which squares your pieces can use.",
          },
        },
{
          id: "blockading-pawns",
          title: "Blockading Pawns",
          summary: "A knight on the square in front of a pawn.",
          steps: [
            {
              text: "The best blockader of a passed pawn is a knight: it sits in front of the pawn and still attacks in every direction.",
              pieces: { d5: "P", d6: "n", a1: "K", h8: "k" },
              highlight: ["d6"],
            },
            {
              text: "A bishop is a worse blockader because it defends the pawn from a distance but loses its diagonals doing it.",
              pieces: { d5: "P", d6: "b", a1: "K", h8: "k" },
              highlight: ["d6"],
            },
            {
              text: "Blockade first, then attack the pawn. The piece in front stops it for good, and the rest of your army can take their time.",
              pieces: { d5: "P", d6: "n", c6: "p", a1: "K", h8: "k" },
              highlight: ["c6"],
            },
          ],
          question: {
            prompt: "Which piece blockades a passed pawn best?",
            options: ["A knight", "A bishop", "A rook"],
            answer_index: 0,
            explain: "The knight stops the pawn and keeps its full range. A bishop or rook on that square is doing much less.",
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
            ],
            question: {
              "prompt": "What makes a square a good outpost?",
              "options": [
                "No enemy pawn can attack it",
                "It is in the centre",
                "It is near your own king"
              ],
              "answer_index": 0,
              "explain": "An outpost is a square no enemy pawn can attack. A knight there is safe from the one piece that can always chase a knight away."
            },
          },
{
          id: "using-the-bishop-pair",
          title: "Using the Bishop Pair",
          summary: "Two bishops want an open board.",
          steps: [
            {
              text: "The bishop pair is an advantage when the position is open: two bishops cover both colours and reach both wings.",
              pieces: { c1: "B", f1: "B", a1: "K", h8: "k" },
              highlight: ["c1", "f1"],
            },
            {
              text: "With the pair, open the position. Trade pawns, avoid locking the centre, and let the bishops work.",
              pieces: { d4: "P", e4: "P", d5: "p", e5: "p", c1: "B", f1: "B", a1: "K", h8: "k" },
              highlight: ["d4", "e4"],
            },
            {
              text: "Against the pair, keep the position closed and give your knight a good square. A blocked board is worth a piece.",
              pieces: { d5: "n", d4: "P", e5: "P", a1: "K", h8: "k" },
              highlight: ["d5"],
            },
          ],
          question: {
            prompt: "When is the bishop pair strongest?",
            options: ["In an open position", "In a locked position", "When the queens are off"],
            answer_index: 0,
            explain: "Open lines are what bishops need. In a closed position a knight can be just as good.",
          },
        },
{
          id: "bishops-vs-knights",
          title: "Bishops vs Knights",
          summary: "Open board: bishops. Locked board: knights.",
          steps: [
            {
              text: "The rule of thumb: bishops prefer open positions with pawns on both wings; knights prefer closed positions with a fixed structure.",
              pieces: { c4: "B", f4: "n", a1: "K", h8: "k" },
              highlight: ["c4", "f4"],
            },
            {
              text: "A knight needs an outpost. Without one it drifts; with one it can be the best piece on the board.",
              pieces: { d5: "N", c6: "p", e6: "p", a1: "K", h8: "k" },
              highlight: ["d5"],
            },
            {
              text: "When you have a bishop against a knight, put your pawns on the opposite colour to your bishop and open the position.",
              pieces: { b2: "B", d4: "P", e4: "P", a1: "K", h8: "k", f6: "n" },
              highlight: ["d4", "e4"],
            },
          ],
          question: {
            prompt: "You have a bishop, your opponent a knight. What do you want?",
            options: ["An open position with pawns on both wings", "A locked centre", "Fewer pawns"],
            answer_index: 0,
            explain: "Bishops need lines. Open the position and give the bishop long diagonals.",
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
            ],
            question: {
              "prompt": "What makes a windmill work?",
              "options": [
                "A discovered check the rook can repeat on different squares",
                "A queen sacrifice",
                "Two rooks on the seventh rank"
              ],
              "answer_index": 0,
              "explain": "The bishop gives the check, so the rook is free to take something on every turn of the wheel. Each move wins material and comes back with check again."
            },
          },
      ],
    },
    ...advancedTopics,
  ],
};

export default level4;
