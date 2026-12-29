// Level 4, topic 2 - "Choosing the Best Move".
// Lessons how-to-choose-a-move, good-and-bad-pieces, when-youre-losing, winning-the-won-game
// and overcoming-your-emotions are rebuilt from the course videos (positions and moves from
// the board frames). The other three are still the earlier versions.
export const choosingTheBestMove = [
    {
        id: "how-to-choose-a-move",
        title: "How to Choose a Move",
        summary: "Look for the tactic, then ask what changed after every move.",
        steps: [
          { text: "White is much better here: the rooks are doubled on the f-file and the black king is the weaker one. The tactic looks obvious, and it is real: the rook takes on f7 with check.", fen: "q1r3r1/p2n1pkp/1p2p3/2p1P3/2P2R2/P3Q3/1P1N2PP/5R1K w - - 0 1", moves: ["Rxf7+"] },
          { text: "Black steps into the corner.", fen: "q1r3r1/p2n1Rkp/1p2p3/2p1P3/2P5/P3Q3/1P1N2PP/5R1K b - - 0 1", moves: ["Kh8"] },
          { text: "And this is the mistake the lesson is built around. White has just calculated that the knight on d7 can be won, so he takes it. But he never asked what changed on the board after his last move.", fen: "q1r3rk/p2n1R1p/1p2p3/2p1P3/2P5/P3Q3/1P1N2PP/5R1K w - - 1 2", moves: ["Rxd7"] },
          { text: "The black queen drops onto g2 with check, and White has no answer. The lesson is simple and it applies to every move you make: after the tactic lands, stop and ask what your opponent can do now.", fen: "q1r3rk/p2R3p/1p2p3/2p1P3/2P5/P3Q3/1P1N2PP/5R1K b - - 0 2", moves: ["Qxg2+"] },
        ],
        question: {
          "prompt": "What did White forget before playing Rxd7?",
          "options": [
            "To ask what had changed for Black",
            "To count the material",
            "To move his king"
          ],
          "answer_index": 0,
          "explain": "The tactic was good; the follow-up was not checked. Every move changes the position, and the new threats are the ones that decide games."
        },
      },
    {
              id: "making-a-plan",
              title: "Making a Plan",
              summary: "A plan comes from the position, not from taste.",
              steps: [
                {
                  text: "A plan answers one question: where is my play? It comes from the pawn structure, not from which piece you like.",
                  pieces: { d4: "P", e5: "P", d5: "p", e6: "p", a1: "K", h8: "k" },
                  highlight: ["f2", "f3", "f4"],
                  note: "The centre is locked, so play happens on the wings: White pushes f4-f5 on the kingside.",
                },
                {
                  text: "When you have a space advantage on one side, that is where the plan lives. When you are cramped, your plan is to trade and free your position.",
                  pieces: { c4: "P", d5: "P", e4: "P", c7: "p", e7: "p", a1: "K", h8: "k" },
                  highlight: ["b2", "b3", "b4"],
                },
                {
                  text: "A plan does not need to be deep. 'Put my rook on the open file and my knight on the outpost' is a plan.",
                  pieces: { d1: "R", d4: "N", a1: "K", e8: "k", d7: "p" },
                  highlight: ["d1", "d4"],
                },
              ],
              question: {
                prompt: "Where does a plan come from?",
                options: ["The pawn structure and the position's features", "The piece you like best", "The opening you played"],
                answer_index: 0,
                explain: "Structure decides where the play is. Pieces follow the plan, not the other way round.",
              },
            },
    {
              id: "positional-play",
              title: "Positional Play",
              summary: "Small improvements, one move at a time.",
              steps: [
                {
                  text: "Positional play is improving your position without a tactical idea: better squares, safer king, worse pawns for the opponent.",
                  fen: "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 1",
                  moves: ["d3"],
                  note: "One small move: it protects e4, prepares Be3, and does not commit anything.",
                },
                {
                  text: "The most useful positional question is: which of my pieces is worst placed? Fix that piece.",
                  pieces: { c1: "B", d2: "P", e3: "P", a1: "K", e8: "k", c8: "b" },
                  highlight: ["c1"],
                },
                {
                  text: "Prophylaxis is the other half: stop your opponent's plan before you start yours.",
                  pieces: { g8: "k", f7: "p", g7: "p", h7: "p", a1: "K", e1: "R", h4: "Q" },
                  turn: "b",
                  moves: ["h6"],
                  note: "h6 stops Qh5 and gives the king a square: one move that answers two threats.",
                },
              ],
              question: {
                prompt: "What is prophylaxis?",
                options: ["Stopping your opponent's plan before playing yours", "Attacking first", "Trading pieces"],
                answer_index: 0,
                explain: "It means taking away their idea. Often the strongest move is the one that stops theirs.",
              },
            },
    {
        id: "good-and-bad-pieces",
        title: "Good and Bad Pieces",
        summary: "The same piece can be worth a lot or almost nothing, depending on the square.",
        steps: [
          { text: "Material is level here, and the two rooks are the whole story. White's rook on d1 sits on the only open file and looks straight into Black's camp. Black's rook on e8 defends its own pawns and attacks nothing.", fen: "4r1k1/p1p3p1/Pp3p1p/1P2p2P/2P3P1/4P3/5P2/3R2K1 w - - 0 1" },
          { text: "White puts the rook on the seventh rank. Now it hits c7 and g7 at the same time, and Black has to defend both.", fen: "4r1k1/p1p3p1/Pp3p1p/1P2p2P/2P3P1/4P3/5P2/3R2K1 w - - 0 1", moves: ["Rd7"] },
          { text: "So the black rook is pushed back to the passive job of guarding c7. That is a good piece against a bad one: the white rook does two jobs, the black rook does one, and Black has no way to change it.", fen: "4r1k1/p1pR2p1/Pp3p1p/1P2p2P/2P3P1/4P3/5P2/6K1 b - - 1 1", moves: ["Rc8"] },
          { text: "This is the same idea in an endgame. White has a knight that can go anywhere; Black has a bishop with almost no squares, because its own pawns are all on the colour of the bishop.", fen: "2b4k/1p4p1/pPp1p3/2P2p1p/2NP3P/4P1P1/3K1P2/8 w - - 0 1" },
          { text: "The knight steps to d6, where it attacks the b7 pawn and the c8 bishop at the same time. A bishop with no squares cannot do anything about a knight in the middle of its own camp.", fen: "2b4k/1p4p1/pPp1p3/2P2p1p/2NP3P/4P1P1/3K1P2/8 w - - 0 1", moves: ["Nd6"] },
        ],
        question: {
          "prompt": "What makes a piece bad?",
          "options": [
            "It controls few useful squares and has little room",
            "It is worth less material",
            "It is far from its own king"
          ],
          "answer_index": 0,
          "explain": "A bad piece is passive: few squares, no targets, and no way to join the game. Good pieces are active and attack something that matters."
        },
      },
    {
              id: "playing-a-bad-position",
              title: "Playing a Bad Position",
              summary: "Defend with small moves and no new weaknesses.",
              steps: [
                {
                  text: "In a bad position, do not try to solve everything at once. Make the position solid and wait for a chance.",
                  pieces: { e1: "K", f2: "P", g2: "P", h2: "P", e8: "k", d5: "q", h5: "r" },
                  highlight: ["f2", "g2", "h2"],
                  note: "Keep the pawns together and the king covered. No new holes.",
                },
                {
                  text: "Trade what you can. Every piece off the board is one fewer attacker against your king.",
                  pieces: { e1: "K", d1: "R", e8: "k", d8: "r", h5: "q" },
                  highlight: ["d1", "d8"],
                },
                {
                  text: "Defence is a skill of its own: look for the move that keeps you in the game, not the move that wins it.",
                  pieces: { g8: "k", f7: "p", g7: "p", h7: "p", a1: "K", e1: "R" },
                  turn: "b",
                  moves: ["h6"],
                },
              ],
              question: {
                prompt: "What is the right approach in a bad position?",
                options: ["Stay solid, trade, and wait for a chance", "Attack immediately", "Resign"],
                answer_index: 0,
                explain: "Defend without creating new weaknesses. Bad positions are often saved by patience, not brilliance.",
              },
            },
    {
        id: "when-youre-losing",
        title: "When You're Losing",
        summary: "Keep the game complicated, look for checks, and never hand over a draw for free.",
        steps: [
          { text: "Black is a bishop up, so the game is Black's to lose. Two rules for the side that is winning: offer trades, and check every check your opponent can give.", fen: "6k1/4qpp1/3pb3/pp6/1n1Q1N2/1P4PP/P1r1PP1K/R7 b - - 0 1" },
          { text: "Black offers the queen trade and skewers the white queen against the rook on a1. That is the right idea.", fen: "6k1/4qpp1/3pb3/pp6/1n1Q1N2/1P4PP/P1r1PP1K/R7 b - - 0 1", moves: ["Qf6"] },
          { text: "But the losing side should not cooperate. White refuses the trade, grabs a pawn and offers the rook instead: anything to keep the position messy.", fen: "6k1/5pp1/3pbq2/pp6/1n1Q1N2/1P4PP/P1r1PP1K/R7 w - - 1 2", moves: ["Qxd6"] },
          { text: "Black takes the rook, which looks crushing.", fen: "6k1/5pp1/3Qbq2/pp6/1n3N2/1P4PP/P1r1PP1K/R7 b - - 0 2", moves: ["Qxa1"] },
          { text: "And here is what Black missed: the queen on d8 checks, and after Kh7 there is Qh4+, then Qd8+ again. The checks never stop and the game is a draw. A winning position is not won until you have looked at the checks.", fen: "6k1/5pp1/3Qb3/pp6/1n3N2/1P4PP/P1r1PP1K/q7 w - - 0 3", moves: ["Qd8+"] },
        ],
        question: {
          "prompt": "What should the losing side try to do?",
          "options": [
            "Keep pieces on and look for checks",
            "Trade everything and hope",
            "Defend passively and wait"
          ],
          "answer_index": 0,
          "explain": "The defender wants complications, especially checks. The winning side wants trades and a simple position."
        },
      },
    {
        id: "winning-the-won-game",
        title: "Winning the Won Game",
        summary: "Lasker's own game: how the won game slips away, and how to finish one.",
        steps: [
          { text: "White is a queen up in waiting: the pawn on h7 promotes next move. The only question is how to get the king out of the rook checks without allowing a trick.", fen: "5k2/1p4pP/p7/1p1p4/8/8/2r2KPP/8 w - - 0 1" },
          { text: "The simple way. Keep the king near the pawn, take the checks, and promote. In the game Lasker chose something else, and that is the point of the lesson.", fen: "5k2/1p4pP/p7/1p1p4/8/8/2r2KPP/8 w - - 0 1", moves: ["Kf1"] },
          { text: "Black checks.", fen: "5k2/1p4pP/p7/1p1p4/8/8/2r3PP/5K2 b - - 1 1", moves: ["Rc1+"] },
          { text: "The king walks up the board, staying in touch with the pawn.", fen: "5k2/1p4pP/p7/1p1p4/8/8/6PP/2r2K2 w - - 2 2", moves: ["Ke2"] },
          { text: "Another check.", fen: "5k2/1p4pP/p7/1p1p4/8/8/4K1PP/2r5 b - - 3 2", moves: ["Rc2+"] },
          { text: "And the checks run out: the king covers the promotion square. This is how a won game is won, with the simplest move that keeps everything defended.", fen: "5k2/1p4pP/p7/1p1p4/8/8/2r1K1PP/8 w - - 4 3", moves: ["Kd3"] },
          { text: "This is what Lasker actually played: the king went forward to g3 and then g4, hunting the rook instead of escorting the pawn.", fen: "5k2/1p4pP/p7/1p1p4/8/8/2r2KPP/8 w - - 0 1", moves: ["Kg3"] },
          { text: "The check comes anyway.", fen: "5k2/1p4pP/p7/1p1p4/8/6K1/2r3PP/8 b - - 1 1", moves: ["Rc3+"] },
          { text: "And the king keeps walking into the open board.", fen: "5k2/1p4pP/p7/1p1p4/8/2r3K1/6PP/8 w - - 2 2", moves: ["Kg4"] },
          { text: "One more check, and now the black rook has a target in mind.", fen: "5k2/1p4pP/p7/1p1p4/6K1/2r5/6PP/8 b - - 3 2", moves: ["Rc4+"] },
          { text: "The king goes on. From here the black rook plays Rh4, and if the king takes it, g5 opens the way for the black king to catch the h-pawn. The won game is gone. Marching the king toward the enemy pieces is the classic way to throw one away.", fen: "5k2/1p4pP/p7/1p1p4/2r3K1/8/6PP/8 w - - 4 3", moves: ["Kg5"] },
        ],
        question: {
          "prompt": "What is the safest way to win a won endgame?",
          "options": [
            "Keep the king with the pawn and take the simplest route",
            "Walk the king up the board to attack",
            "Push the pawn at once"
          ],
          "answer_index": 0,
          "explain": "Lasker lost his way by walking the king forward. The simplest continuation, keeping the king near the pawn, wins without any tactics for the opponent."
        },
      },
    {
        id: "overcoming-your-emotions",
        title: "Overcoming Your Emotions",
        summary: "Playing a much higher-rated opponent: look at the position, not the rating.",
        steps: [
          { text: "This is a game from the course author's own tournament, as a 1791 player against a 2394. The position is an isolated queen's pawn for White. The rule for that pawn: keep pieces on, use the open files, and attack.", fen: "r1bq1rk1/pp1nbppp/4pn2/6B1/2BP4/2N2N2/PP3PPP/R2Q1R2 b - - 0 1" },
          { text: "Black hits the bishop on c4, gaining a tempo.", fen: "r1bq1rk1/pp1nbppp/4pn2/6B1/2BP4/2N2N2/PP3PPP/R2Q1R2 b - - 0 1", moves: ["Nb6"] },
          { text: "White steps back and keeps the bishop pointed at the kingside.", fen: "r1bq1rk1/pp2bppp/1n2pn2/6B1/2BP4/2N2N2/PP3PPP/R2Q1R2 w - - 1 2", moves: ["Bd3"] },
          { text: "Black blockades the pawn, which is the correct plan against an isolated pawn: stop it moving and trade pieces.", fen: "r1bq1rk1/pp2bppp/1n2pn2/6B1/3P4/2NB1N2/PP3PPP/R2Q1R2 b - - 2 2", moves: ["Nd5"] },
          { text: "White takes the knight on f6, offering the trade of pieces to ease the pressure on the d4 pawn. That is the standard plan for the side with the isolated pawn: trade the pieces that can blockade it.", fen: "r1bq1rk1/pp2bppp/4pn2/3n2B1/3P4/2NB1N2/PP3PPP/R2Q1R2 w - - 3 3", moves: ["Bxf6"] },
          { text: "Black recaptures with the other knight. The lesson here is not the moves but the state of mind: White kept asking what the position needed while being afraid of the rating, and the position was equal all along.", fen: "r1bq1rk1/pp2bppp/4pB2/3n4/3P4/2NB1N2/PP3PPP/R2Q1R2 b - - 0 3", moves: ["Nxf6"] },
        ],
        question: {
          "prompt": "What is the right way to face a much higher-rated opponent?",
          "options": [
            "Judge each move on the position, not the rating",
            "Play only for tricks",
            "Trade everything to draw"
          ],
          "answer_index": 0,
          "explain": "A rating is not a threat. Look at the position, take your time on each move, and the game is the same game it would be against anyone."
        },
      },
];
