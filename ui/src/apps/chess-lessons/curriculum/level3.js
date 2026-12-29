import { START_FEN } from "./helpers.js";

const level3 = {
  id: "level-3",
  kicker: "Level 3",
  title: "Intermediate",
  subtitle: "Key concepts: pieces, endgames, tactics",
  topics: [
    {
      id: "make-the-most-of-pieces",
      title: "Make the Most of Your Pieces",
      subtitle: "Where each piece belongs",
      lessons: [
        {
          id: "using-your-knights",
          title: "Using Your Knights",
          summary: "Centralise, find an outpost, and keep off the rim.",
          steps: [
            {
              text: "A knight wants a square in the centre where nothing can chase it. d5 and e5 for White, d4 and e4 for Black, are the squares worth fighting for.",
              pieces: { d5: "N", a1: "K", h8: "k", c7: "p", e7: "p" },
              highlight: ["d5"],
              note: "From d5 the knight covers eight squares, several of them in Black's half.",
            },
            {
              text: "An outpost is a square the enemy pawns can no longer attack. A knight there is a permanent guest.",
              pieces: { d5: "N", c6: "p", e6: "p", a1: "K", h8: "k" },
              highlight: ["d5"],
              note: "Black's c-pawn and e-pawn have already gone past d5: no pawn can ever hit this knight.",
            },
            {
              text: "Knights are slow, so they need targets that do not move: a pawn chain, a blocked position, a king in the corner. In open positions bishops are usually better.",
              pieces: { f5: "N", e4: "p", d5: "p", a1: "K", h8: "k", c8: "B" },
              highlight: ["f5", "c8"],
            },
          ],
          question: {
            prompt: "What is a knight outpost?",
            options: ["A square the enemy pawns can no longer attack", "The corner of the board", "A square defended by the queen"],
            answer_index: 0,
            explain: "An outpost is safe from pawns, so a knight there cannot be chased away.",
          },
        },
        {
          id: "using-your-bishops",
          title: "Using Your Bishops",
          summary: "Long diagonals, open positions, and the bishop pair.",
          steps: [
            {
              text: "A bishop is only as good as its diagonal. Give it a clear line and it works from the other end of the board.",
              pieces: { b2: "B", a1: "K", h8: "k", d4: "p", f6: "p" },
              highlight: ["d4", "f6"],
              note: "The long diagonal cuts through the centre and reaches both wings.",
            },
            {
              text: "A bishop behind its own pawns is a bad bishop: it defends pawns it cannot help and attacks nothing.",
              pieces: { c1: "B", b2: "P", d2: "P", e3: "P", a1: "K", h8: "k" },
              highlight: ["c1"],
              note: "Three of its own pawns stand on its colour. Move them, or move the bishop.",
            },
            {
              text: "Two bishops together are worth more than a bishop and a knight in an open position: they cover both colours and work on both wings.",
              pieces: { c1: "B", f1: "B", a1: "K", h8: "k" },
              highlight: ["c1", "f1"],
            },
          ],
          question: {
            prompt: "What makes a bishop bad?",
            options: ["Being on the edge", "Being blocked by its own pawns", "Being traded early"],
            answer_index: 1,
            explain: "A bishop needs open diagonals. Pawns on its own colour leave it with nothing to do.",
          },
        },
        {
          id: "using-your-rooks",
          title: "Using Your Rooks",
          summary: "Open files, the seventh rank, and doubled rooks.",
          steps: [
            {
              text: "Rooks belong on open files, where nothing blocks them. A rook on a closed file is a spectator.",
              pieces: { d1: "R", d2: "P", a1: "K", h8: "k" },
              highlight: ["d1"],
              note: "One square: the rook is behind its own pawn.",
            },
            {
              text: "The seventh rank is the rook's favourite: it attacks pawns that have not moved and traps the king on the back rank.",
              pieces: { d7: "R", a1: "K", h8: "k", f7: "p", g7: "p" },
              highlight: ["f7", "g7"],
              note: "Two pawns attacked at once, and the black king is cut off on the eighth rank.",
            },
            {
              text: "Doubled rooks on one file are stronger than the same rooks on two files: the second one supports the first and they double the pressure.",
              pieces: { d1: "R", d2: "R", a1: "K", h8: "k" },
              highlight: ["d1", "d2"],
            },
          ],
          question: {
            prompt: "Where do rooks want to be?",
            options: ["On open files and the seventh rank", "In the corner", "In front of their own pawns"],
            answer_index: 0,
            explain: "Open files and the seventh rank. That is where they attack pawns and cut the king off.",
          },
        },
        {
          id: "using-your-queen",
          title: "Using Your Queen",
          summary: "Strong everywhere, safe nowhere: bring her out late.",
          steps: [
            {
              text: "The queen is the strongest piece and the easiest to attack. Every enemy piece that touches her gains a tempo, so she belongs behind the army, not in front of it.",
              fen: "rnbqkbnr/pppp1ppp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR b KQkq - 1 2",
              note: "The queen on h5 is already being attacked by g6 or Nf6, and both moves help Black develop.",
            },
            {
              text: "She is at her best on a line with a target: a diagonal toward the enemy king, a file toward a weak pawn.",
              pieces: { h5: "Q", a8: "k", f7: "p", g7: "p", a1: "K" },
              arrows: [["h5", "f7"]],
            },
            {
              text: "Queen and rook on the same file or rank is a battery: the queen leads and the rook supports, or the other way round.",
              pieces: { d1: "Q", d2: "R", a1: "K", h8: "k" },
              highlight: ["d1", "d2"],
            },
          ],
          question: {
            prompt: "Why is bringing the queen out early a problem?",
            options: ["She is slow", "Every attack on her helps your opponent develop", "She cannot capture pawns"],
            answer_index: 1,
            explain: "She is easy to attack, so your opponent develops with tempo while she runs.",
          },
        },
        {
          id: "using-your-king",
          title: "Using Your King",
          summary: "Shelter in the middlegame, a fighter in the endgame.",
          steps: [
            {
              text: "In the middlegame the king is a liability: he needs pawns in front of him and pieces around him, which is what castling gives him.",
              fen: "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 1",
              moves: ["O-O"],
            },
            {
              text: "In the endgame he becomes a piece: he attacks pawns, defends his own, and blocks the enemy pawns from promoting.",
              pieces: { e1: "K", e4: "P", d5: "p", e8: "k" },
              highlight: ["e4", "d5"],
              note: "The white king on e1 is doing nothing. He should be walking toward the pawns.",
            },
            {
              text: "The king also fights for the opposition: two kings face to face with one square between them, and whoever has to move loses ground.",
              pieces: { e4: "K", e6: "k", e5: "P" },
              highlight: ["e4", "e6"],
              note: "White to move would have to give way; Black to move must step aside and let the pawn through.",
            },
          ],
          question: {
            prompt: "What changes about the king in the endgame?",
            options: ["He becomes a strong attacking piece", "He must stay in the corner", "He can move two squares"],
            answer_index: 0,
            explain: "With few pieces left, the king is safe in the open and becomes one of your best pieces.",
          },
        },
        {
          id: "using-your-pawns",
          title: "Using Your Pawns",
          summary: "They cannot go back, so every push is a promise.",
          steps: [
            {
              text: "Pawns are the skeleton of the position. Their structure decides where your pieces can go and which squares are weak forever.",
              pieces: { d4: "P", e4: "P", d5: "p", e5: "p", a1: "K", e8: "k" },
              highlight: ["d4", "e4", "d5", "e5"],
              note: "A locked pawn chain: both sides will now play on the wings, where the pawns can still move.",
            },
            {
              text: "A passed pawn has no enemy pawn in front of it on its file or the neighbouring ones. It is worth a piece in the endgame, because it must be stopped.",
              pieces: { d5: "P", a1: "K", e8: "k", h7: "p" },
              highlight: ["d5"],
            },
            {
              text: "Every pawn move leaves a square behind it that can never be defended by a pawn again. Check what you are giving away before you push.",
              pieces: { e4: "P", f7: "p", g7: "p", h7: "p", a1: "K", e8: "k" },
              moves: ["e5"],
              highlight: ["d5", "f5"],
              note: "e5 gains space but gives up control of d5 and f5 for good.",
            },
          ],
          question: {
            prompt: "What is a passed pawn?",
            options: ["A pawn with no enemy pawn in front of it", "A pawn that has not moved", "A pawn on the seventh rank"],
            answer_index: 0,
            explain: "No enemy pawn on its file or the two next to it can stop it, so it has to be stopped by pieces.",
          },
        },
        {
          id: "pieces-working-together",
          title: "Pieces Working Together",
          summary: "Two coordinated pieces beat two good ones.",
          steps: [
            {
              text: "Coordination means your pieces cover each other and aim at the same target. A queen alone is a target; a queen with a bishop behind her is an attack.",
              pieces: { b2: "B", h5: "Q", g8: "k", f7: "p", g7: "p", h7: "p", a1: "K" },
              arrows: [["b2", "h8"], ["h5", "f7"]],
              note: "Bishop on the long diagonal, queen on the h-file: both point at the king's shelter.",
            },
            {
              text: "Look for pairs that multiply: rook and rook on a file, bishop and queen on a diagonal, knight and pawn covering the same squares.",
              pieces: { d1: "R", d2: "R", a1: "K", e8: "k", d7: "p" },
              highlight: ["d7"],
            },
            {
              text: "The test of a move is not whether the piece is active but whether it helps the others. A well-placed piece that does not fit the plan is still a problem.",
              fen: "r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 0 1",
              highlight: ["c4", "f3"],
            },
          ],
          question: {
            prompt: "What does coordination mean?",
            options: ["Pieces covering each other and aiming at the same target", "Having more pieces than your opponent", "Keeping all your pieces at home"],
            answer_index: 0,
            explain: "Pieces that support each other multiply their strength. Isolated stars usually lose to a coordinated team.",
          },
        },
      ],
    },
    {
      id: "understanding-endgames",
      title: "Understanding Endgames",
      subtitle: "Pawns, kings and the race to promote",
      lessons: [
        {
          id: "passed-pawns",
          title: "Passed Pawns",
          summary: "No enemy pawn can stop it: a future queen.",
          steps: [
            {
              text: "A passed pawn has no enemy pawn in front of it on its file or on the two files beside it. Nothing but a piece can stop it.",
              pieces: { d5: "P", a1: "K", e8: "k", f7: "p" },
              highlight: ["d5"],
              note: "No black pawn on the c, d or e file ahead of it: this pawn is passed.",
            },
            {
              text: "In the endgame a passed pawn is worth more than a piece, because it forces your opponent to defend instead of playing.",
              pieces: { d5: "P", a1: "K", e8: "k", d8: "r" },
              highlight: ["d5"],
              note: "The rook is stuck on the d-file, doing nothing but watching the pawn.",
            },
            {
              text: "The standard way to stop one is the blockade: a piece sits on the square in front of the pawn and never moves.",
              pieces: { d5: "P", d6: "n", a1: "K", e8: "k" },
              highlight: ["d6"],
            },
          ],
          question: {
            prompt: "How do you stop a passed pawn most cheaply?",
            options: ["Blockade it with a piece", "Trade all the pieces", "Put your king in front of it"],
            answer_index: 0,
            explain: "A piece on the square in front of the pawn stops it for good. The king works too, but it is needed elsewhere.",
          },
        },
        {
          id: "escort-the-pawn",
          title: "Escort the Pawn",
          summary: "The king walks in front; the rook pushes from behind.",
          steps: [
            {
              text: "A passed pawn needs a bodyguard. In king and pawn endgames the king goes in front of the pawn, taking the squares the pawn will need.",
              pieces: { e4: "P", e5: "K", e8: "k" },
              highlight: ["e4", "e5"],
              note: "The king leads, the pawn follows.",
            },
            {
              text: "With a rook, the rook belongs behind the pawn, yours or theirs. From behind it pushes the pawn forward; in front it just blocks it.",
              pieces: { d4: "P", d1: "R", a1: "K", h8: "k", d8: "r" },
              highlight: ["d1", "d8"],
              note: "Both rooks want the square behind the pawn.",
            },
            {
              text: "Do not push the pawn too early. Every square it advances can make it harder for your own king to support it.",
              pieces: { d4: "P", e4: "K", e8: "k" },
              highlight: ["d5"],
            },
          ],
          question: {
            prompt: "Where does a rook belong relative to a passed pawn?",
            options: ["Behind it", "In front of it", "On the other side of the board"],
            answer_index: 0,
            explain: "Behind the pawn, where it supports the advance instead of blocking it.",
          },
        },
        {
          id: "sacrificing-to-promote",
          title: "Sacrificing to Promote",
          summary: "A rook given for a queen is a bargain.",
          steps: [
            {
              text: "When a pawn is one square from promoting, the defender will block it with a piece. Sometimes the answer is to give material to clear the square.",
              pieces: { b7: "P", a8: "r", e8: "k", a1: "K" },
              highlight: ["a8", "b8"],
              note: "The rook on a8 covers the promotion square. It has to go.",
            },
            {
              text: "Give the piece, take the blocker, and promote. Material that is about to become a queen is worth more than a rook.",
              pieces: { b7: "P", a8: "r", e8: "k", a1: "R", h1: "K" },
              moves: ["Rxa8"],
              note: "The rook trade clears a8 and the pawn promotes next move.",
            },
            {
              text: "The same logic works with a knight or a bishop: a piece given to remove the last defender of the promotion square is usually a good trade.",
              pieces: { b7: "P", c8: "b", e8: "k", a1: "K", f5: "B" },
              arrows: [["f5", "c8"]],
            },
          ],
          question: {
            prompt: "When is sacrificing material to promote worth it?",
            options: ["When the new queen is worth more than what you gave", "Never", "Only with a rook"],
            answer_index: 0,
            explain: "A queen is worth nine. Giving a rook or a piece to make one is almost always a profit.",
          },
        },
        {
          id: "pawn-breakthrough",
          title: "3 v 3 Pawn Breakthrough",
          summary: "One push opens the way for a queen.",
          steps: [
            {
              text: "Three pawns against three, all blocked, looks drawn. One move breaks it open.",
              pieces: { a5: "P", b5: "P", c5: "P", a7: "p", b7: "p", c7: "p", e1: "K", e8: "k" },
              highlight: ["b6"],
              note: "b6 offers a pawn to open the b-file and the a-pawn's path.",
            },
            {
              text: "If Black takes with the c-pawn, the a-pawn takes back, Black recaptures, and the c-pawn runs.",
              pieces: { a5: "P", b5: "P", c5: "P", a7: "p", b7: "p", c7: "p", e1: "K", e8: "k" },
              moves: ["b6", "cxb6", "axb6", "axb6", "c6"],
              note: "Five moves and the c-pawn is passed and free.",
            },
            {
              text: "The pawn reaches the eighth rank and becomes a queen. That is why pawn structure decides so many endgames.",
              pieces: { c6: "P", b6: "p", e1: "K", e8: "k" },
              highlight: ["c6"],
            },
          ],
          question: {
            prompt: "What is the point of a pawn breakthrough?",
            options: ["To create a passed pawn by force", "To trade all the pawns", "To open a file for the king"],
            answer_index: 0,
            explain: "A sacrifice of one pawn opens the road for another, and a passed pawn decides the game.",
          },
        },
        {
          id: "exchanging-down-to-a-win",
          title: "Exchanging Down to a Win",
          summary: "Trade into the endgame you know how to win.",
          steps: [
            {
              text: "An extra pawn is easiest to convert when few pieces are left. Trading is not a way to be safe: it is a way to reach a position you can win.",
              pieces: { d4: "P", a1: "K", e7: "k", a8: "R", h8: "r", h1: "R" },
              highlight: ["a8", "h8"],
              note: "Trade the rooks and the extra pawn becomes the whole game.",
            },
            {
              text: "Trade pieces, not pawns. Every pawn you keep is a future queen, and every pawn you trade brings the draw closer.",
              pieces: { d4: "P", e5: "p", a1: "K", e7: "k", a8: "R", h8: "r" },
              highlight: ["d4", "e5"],
            },
            {
              text: "Know the endings you are trading into: king and pawn against king is a win only if the king gets in front of the pawn.",
              pieces: { e4: "P", e5: "K", e8: "k" },
              highlight: ["e5"],
            },
          ],
          question: {
            prompt: "When you are a pawn up, what should you trade?",
            options: ["Pieces, and keep the pawns", "Pawns, and keep the pieces", "Everything"],
            answer_index: 0,
            explain: "Trade pieces so the extra pawn matters more, and keep pawns so you still have something to promote.",
          },
        },
        {
          id: "rule-of-the-square",
          title: "Rule of the Square",
          summary: "A quick way to know if the king catches the pawn.",
          steps: [
            {
              text: "Draw a square from the pawn to its promotion square. If the enemy king can step inside that square, it catches the pawn.",
              pieces: { a5: "P", e5: "k", h1: "K" },
              highlight: ["a8", "e8", "e5", "a5"],
              note: "The square is a5-a8-e8-e5. The black king stands on its corner, so it catches the pawn.",
            },
            {
              text: "One square outside and the pawn runs. This is a counting tool, not a guess: count the king's moves against the pawn's.",
              pieces: { a5: "P", f5: "k", h1: "K" },
              highlight: ["a8", "e8"],
              note: "The king on f5 is outside the square: it cannot catch the a-pawn.",
            },
            {
              text: "The rule ignores pieces and pawns in the way, so use it on a clear board or when nothing can interfere.",
              pieces: { a4: "P", e4: "k", h1: "K" },
              highlight: ["a8", "e8", "e4", "a4"],
            },
          ],
          question: {
            prompt: "A pawn is on a5 and the enemy king on e5, nothing else on the board. Who wins the race?",
            options: ["The king catches the pawn", "The pawn promotes", "It is a draw"],
            answer_index: 0,
            explain: "The king is on the corner of the square a5-a8-e8-e5, so it catches the pawn.",
          },
        },
        {
          id: "creating-a-passed-pawn",
          title: "Creating a Passed Pawn",
          summary: "A pawn majority is a plan, not a fact.",
          steps: [
            {
              text: "A pawn majority on one wing means a spare pawn. Push the candidate, the pawn with no enemy pawn in front of it, to force a trade that leaves a passer.",
              pieces: { b4: "P", c4: "P", a6: "p", b6: "p", e1: "K", e8: "k" },
              highlight: ["c4"],
              note: "The c-pawn is the candidate: it has no black pawn directly in front of it.",
            },
            {
              text: "Push it. If Black trades, the b-pawn becomes passed; if Black does not, the c-pawn advances.",
              pieces: { b4: "P", c4: "P", a6: "p", b6: "p", e1: "K", e8: "k" },
              moves: ["c5", "bxc5", "bxc5"],
              note: "Now the c5 pawn is passed.",
            },
            {
              text: "The king then escorts it. A passed pawn plus an active king wins most pawn endings.",
              pieces: { c5: "P", a6: "p", e1: "K", e8: "k" },
              highlight: ["c5"],
            },
          ],
          question: {
            prompt: "What is a pawn majority for?",
            options: ["Creating a passed pawn", "Defending the king", "Winning the bishop pair"],
            answer_index: 0,
            explain: "The spare pawn is the raw material for a passed pawn, which is what wins endgames.",
          },
        },
      ],
    },
    {
      id: "winning-with-tactics",
      title: "Winning with Tactics",
      subtitle: "The patterns behind most wins",
      lessons: [
        {
          id: "sacrificing-to-win",
          title: "Sacrificing to Win",
          summary: "Give material to get something better.",
          steps: [
            {
              text: "A sacrifice is material given for something that is not material: a mate, a fork, a promotion. It is a calculation, not a gamble.",
              pieces: { d1: "Q", h5: "k", g6: "p", h7: "p", a1: "K", e1: "R" },
              moves: ["Qd5+"],
              note: "The queen check forces the king to h6, where the rook and queen can finish the job.",
            },
            {
              text: "The commonest sacrifice in club chess is the exchange sacrifice: a rook given for a knight that is holding the position together.",
              pieces: { e1: "R", e7: "n", e8: "k", a1: "K" },
              moves: ["Rxe7"],
              note: "Five for three in points, but the black king is now open.",
            },
            {
              text: "Before you sacrifice, count the forcing moves. If every reply is forced, you can see the end. If not, it is a guess.",
              pieces: { d5: "Q", h8: "k", g8: "r", f7: "p", a1: "K" },
              arrows: [["d5", "h5"]],
            },
          ],
          question: {
            prompt: "What makes a sacrifice sound?",
            options: ["A forced line you can calculate", "Being behind in material", "Doing it quickly"],
            answer_index: 0,
            explain: "Sacrifices work when the replies are forced and the line ends in something better than the material given.",
          },
        },
        {
          id: "trapped-piece",
          title: "Trapped Piece",
          summary: "A piece with no squares is a piece you can win.",
          steps: [
            {
              text: "Pieces get trapped on the edge and in corners. A bishop on a1 with pawns around it is a prisoner.",
              pieces: { a1: "b", b2: "P", a2: "P", e1: "K", e8: "k" },
              highlight: ["a1"],
              note: "The bishop has two squares and both are taken by white pawns.",
            },
            {
              text: "A knight in the corner is the classic: it has two moves, and both can be covered by one pawn.",
              pieces: { a8: "n", b6: "P", e1: "K", e8: "k" },
              highlight: ["a8"],
            },
            {
              text: "When you see a trapped piece, do not rush to take it. Take the squares first, and the piece falls by itself.",
              pieces: { a8: "n", b6: "P", a7: "P", e1: "K", e8: "k" },
              highlight: ["a7"],
              note: "a7 takes the last flight square: the knight is lost.",
            },
          ],
          question: {
            prompt: "How do you win a trapped piece?",
            options: ["Take away its last squares", "Trade queens first", "Check the king"],
            answer_index: 0,
            explain: "Cover the escape squares. Once it has nowhere to go, it falls without a fight.",
          },
        },
        {
          id: "discovered-attack",
          title: "Discovered Attack",
          summary: "Move one piece and another attacks.",
          steps: [
            {
              text: "A discovered attack happens when moving a piece uncovers an attack from the piece behind it. Two threats from one move.",
              pieces: { e1: "K", e8: "k", e5: "N", b2: "B", d7: "q" },
              highlight: ["d7"],
              note: "Move the knight and the bishop on b2 attacks along the long diagonal.",
            },
            {
              text: "The moving piece can do damage of its own while the piece behind it attacks something else.",
              pieces: { e1: "K", e8: "k", e5: "N", b2: "B", d7: "q" },
              moves: ["Nxd7"],
              note: "The knight takes the queen and the bishop is now free to attack.",
            },
            {
              text: "Look for it whenever two of your pieces stand on the same line. The front piece is a spring.",
              pieces: { e1: "K", a8: "k", e4: "R", e2: "B", h4: "q" },
              highlight: ["e4", "e2"],
            },
          ],
          question: {
            prompt: "What is a discovered attack?",
            options: ["Moving one piece uncovers an attack from another", "Attacking the same square twice", "A sacrifice"],
            answer_index: 0,
            explain: "The moving piece steps aside and the piece behind it attacks. Often the mover attacks too.",
          },
        },
        {
          id: "discovered-check",
          title: "Discovered Check",
          summary: "A check that arrives without the checking piece moving.",
          steps: [
            {
              text: "When the piece you move uncovers a check from a bishop, rook or queen behind it, the moving piece is free to do something else.",
              pieces: { e1: "K", e8: "k", c6: "N", b5: "B", e7: "p" },
              highlight: ["e7"],
              note: "Moving the knight uncovers the bishop's line to e8.",
            },
            {
              text: "That freedom is the point: the knight can take a pawn or a piece while the king is busy answering the check.",
              pieces: { e1: "K", e8: "k", c6: "N", b5: "B", e7: "p" },
              moves: ["Nxe7+"],
              note: "Check from the bishop, and a pawn won by the knight.",
            },
            {
              text: "Discovered checks are among the strongest moves in chess, because the opponent has to answer the check and cannot stop the other threat.",
              pieces: { e1: "K", e8: "k", d5: "N", c4: "B", f6: "q" },
              arrows: [["c4", "e6"]],
            },
          ],
          question: {
            prompt: "Why is a discovered check so strong?",
            options: ["The moving piece gets a free move while the king must answer", "It is always mate", "It wins the queen"],
            answer_index: 0,
            explain: "The check must be answered, so the piece that moved can do damage unopposed.",
          },
        },
        {
          id: "double-check",
          title: "Double Check",
          summary: "Two pieces checking: only the king can move.",
          steps: [
            {
              text: "A double check is a check from two pieces at once. Blocking or capturing one does not help, so the king must move.",
              pieces: { e1: "K", e8: "k", a4: "B", d7: "N" },
              moves: ["Nf6+"],
              note: "The knight checks on e8 and uncovers the bishop's check. Both at once.",
            },
            {
              text: "Because only a king move answers a double check, it is the perfect moment for a mating attack.",
              pieces: { e1: "K", e8: "k", a4: "B", f6: "N" },
              turn: "b",
              highlight: ["d8", "f8"],
            },
            {
              text: "Double checks are rare and decisive. If you can create one, look at every king move before you choose.",
              pieces: { e1: "K", e8: "k", d5: "N", c4: "B" },
              arrows: [["c4", "e6"], ["d5", "f6"]],
            },
          ],
          question: {
            prompt: "How do you answer a double check?",
            options: ["Move the king", "Block one of the checks", "Capture one of the pieces"],
            answer_index: 0,
            explain: "Only a king move works. Blocking or capturing one checker leaves the other check standing.",
          },
        },
        {
          id: "remove-the-defender",
          title: "Remove the Defender",
          summary: "Take the guard, then take the prize.",
          steps: [
            {
              text: "If a piece is defended by one other piece, the tactic is often to remove the defender first.",
              pieces: { e1: "K", e8: "k", d5: "r", d8: "q", d3: "Q", d1: "R" },
              highlight: ["d5"],
              note: "The rook on d5 is defended by the queen on d8.",
            },
            {
              text: "Trade or capture the defender, even at a cost, and the piece behind it falls.",
              pieces: { e1: "K", e8: "k", d5: "r", d8: "q", d3: "Q", d1: "R" },
              moves: ["Qxd5"],
              note: "Take the rook, let the queen recapture, then take the queen: a rook for nothing.",
            },
            {
              text: "Look for it when two enemy pieces stand on the same line, or when one piece is doing two jobs at once.",
              pieces: { e1: "K", e8: "k", h8: "q", h2: "r", h1: "R" },
              highlight: ["h2", "h8"],
            },
          ],
          question: {
            prompt: "What does removing the defender mean?",
            options: ["Eliminating the piece that guards your target", "Trading your own defenders", "Attacking the king"],
            answer_index: 0,
            explain: "Take away the guard, and whatever it was defending becomes loose.",
          },
        },
        {
          id: "smothered-mate",
          title: "Smothered Mate",
          summary: "A knight mates a king buried by his own pieces.",
          steps: [
            {
              text: "A king with no empty squares around him can be mated by a knight, which no pawn or piece can block.",
              pieces: { h8: "k", g8: "r", g7: "p", h7: "p", f7: "N", a1: "K" },
              turn: "b",
              note: "Mate. The rook on g8 and the pawns on g7 and h7 are the walls of the cell.",
            },
            {
              text: "The pattern usually starts with a queen sacrifice to force the rook onto g8, where it blocks its own king.",
              pieces: { h8: "k", f8: "r", g7: "p", h7: "p", b3: "Q", h6: "N", a1: "K" },
              moves: ["Qg8+"],
              note: "The rook must take: Rxg8 is forced.",
            },
            {
              text: "Then the knight arrives on f7 and it is over. The sacrifice bought exactly one move, and that was enough.",
              pieces: { h8: "k", g8: "r", g7: "p", h7: "p", f7: "N", a1: "K" },
              turn: "b",
            },
          ],
          question: {
            prompt: "Which piece delivers a smothered mate?",
            options: ["The knight", "The queen", "The bishop"],
            answer_index: 0,
            explain: "Only the knight can mate a king that is surrounded by its own pieces.",
          },
        },
        {
          id: "deflection",
          title: "Deflection",
          summary: "Lure a defender away from its job.",
          steps: [
            {
              text: "A piece that defends something important can be deflected: attacked or sacrificed against, so it has to leave its post.",
              pieces: { e1: "K", e8: "k", d8: "q", e7: "r", e2: "Q" },
              highlight: ["e7"],
              note: "The rook on e7 defends the eighth rank. The queen on e2 attacks it.",
            },
            {
              text: "Once the defender moves, the thing it was guarding falls.",
              pieces: { e1: "K", e8: "k", d8: "q", e7: "r", e2: "Q" },
              moves: ["Qxe7"],
              note: "The rook leaves the eighth rank and the queen lands on the back rank.",
            },
            {
              text: "Deflection is often a queen sacrifice on a square the defender cannot refuse.",
              pieces: { e1: "K", h8: "k", g8: "r", f7: "p", g7: "p", h7: "p", d5: "Q" },
              arrows: [["d5", "g8"]],
            },
          ],
          question: {
            prompt: "What does deflection do?",
            options: ["Pulls a defender away from what it guards", "Blocks a check", "Wins a pawn"],
            answer_index: 0,
            explain: "It makes the defender move, and whatever it was guarding is then undefended.",
          },
        },
        {
          id: "decoy",
          title: "Decoy",
          summary: "Lure a piece onto a square where it gets in the way.",
          steps: [
            {
              text: "A decoy forces a piece onto a square where it blocks its own defence. The classic version drags a rook in front of its own king.",
              pieces: { h8: "k", f8: "r", g7: "p", h7: "p", b3: "Q", h6: "N", a1: "K" },
              highlight: ["g8"],
              note: "The queen is ready to land on g8, where the knight on h6 protects her.",
            },
            {
              text: "The queen goes to g8. The king cannot take her because the knight defends the square, so the rook has to.",
              pieces: { h8: "k", f8: "r", g7: "p", h7: "p", b3: "Q", h6: "N", a1: "K" },
              moves: ["Qg8+"],
              note: "Rxg8 is forced. The rook is decoyed onto the square that blocks its own king.",
            },
            {
              text: "And now the knight mates the king that its own pieces have smothered.",
              pieces: { h8: "k", g8: "r", g7: "p", h7: "p", f7: "N", a1: "K" },
              turn: "b",
            },
          ],
          question: {
            prompt: "What is a decoy?",
            options: ["Forcing a piece onto a square where it is vulnerable", "Luring a defender away", "Trading equal pieces"],
            answer_index: 0,
            explain: "A decoy brings a piece to a bad square. Deflection sends one away from a good one.",
          },
        },
        {
          id: "desperado-and-zwischenzug",
          title: "Desperado and Zwischenzug",
          summary: "A doomed piece takes something with it; a move in between changes the order.",
          steps: [
            {
              text: "A desperado is a piece that is lost anyway. Before it goes, it takes as much as it can.",
              pieces: { e1: "K", e8: "k", d5: "Q", d8: "q", a1: "R" },
              moves: ["Qxd8+"],
              note: "The queen is attacked and will be taken, so she takes the black queen on the way out.",
            },
            {
              text: "A zwischenzug is an in-between move: instead of recapturing at once, you play something forcing first, then recapture.",
              pieces: { a1: "K", e8: "k", d1: "R", d8: "r", h4: "Q" },
              highlight: ["h4"],
              note: "Instead of Rxd8, the queen check on h5 comes first, and the rook recaptures afterwards.",
            },
            {
              text: "Both ideas rely on the same habit: before you recapture, ask whether there is something more forcing to do first.",
              pieces: { a1: "K", e8: "k", d1: "R", d8: "r", h4: "Q" },
              moves: ["Qh5+"],
            },
          ],
          question: {
            prompt: "What is a zwischenzug?",
            options: ["A forcing move played before the expected recapture", "A piece that cannot be saved", "A double attack"],
            answer_index: 0,
            explain: "An in-between move. You insert a threat first, and recapture on the next move.",
          },
        },
      ],
    },
    {
      id: "forcing-moves",
      title: "Forcing Moves",
      subtitle: "Checks, captures and threats",
      lessons: [
        {
          id: "powerful-moves",
          title: "Powerful Moves",
          summary: "The three forcing moves: check, capture, threat.",
          steps: [
            {
              text: "A check forces an answer. It is the most forcing move there is, because the opponent has no choice about replying.",
              pieces: { a1: "K", h8: "k", h1: "Q", h7: "p" },
              moves: ["Qxh7+"],
              note: "The queen takes the pawn and checks. Black must answer now.",
            },
            {
              text: "A capture forces less, but it still changes the material and demands attention.",
              pieces: { a1: "K", e8: "k", d1: "Q", d8: "q" },
              moves: ["Qxd8+"],
              note: "A capture that is also a check is the strongest of all.",
            },
            {
              text: "A threat is the weakest forcing move: it does something next move unless it is stopped. Still, a mate threat must be answered.",
              pieces: { a1: "K", g8: "k", f7: "p", g7: "p", h7: "p", e1: "R" },
              highlight: ["e8"],
              note: "The rook on e1 threatens Re8 mate: the black king cannot leave the back rank.",
            },
          ],
          question: {
            prompt: "Which is the most forcing move?",
            options: ["A check", "A threat", "A quiet developing move"],
            answer_index: 0,
            explain: "A check leaves no choice. That is why you calculate checks first.",
          },
        },
        {
          id: "combinations",
          title: "Combinations",
          summary: "A chain of forcing moves that ends in a win.",
          steps: [
            {
              text: "A combination is a short sequence where every move is forcing, so the opponent has no time to do anything else.",
              pieces: { a1: "K", e8: "k", c7: "r", e7: "r", c3: "N" },
              highlight: ["d5"],
              note: "The knight on c3 can jump to d5, where it attacks both rooks.",
            },
            {
              text: "The fork is the forcing move: whichever rook moves, the other is taken.",
              pieces: { a1: "K", e8: "k", c7: "r", e7: "r", c3: "N" },
              moves: ["Nd5"],
              highlight: ["c7", "e7"],
            },
            {
              text: "A combination does not have to be long. Three or four forcing moves is usually enough to win a piece or a pawn.",
              pieces: { a1: "K", e8: "k", e7: "r", d5: "N" },
              moves: ["Nxe7"],
            },
          ],
          question: {
            prompt: "What makes a combination work?",
            options: ["Every move is forcing", "It is long", "It uses the queen"],
            answer_index: 0,
            explain: "Forcing moves leave the opponent no time. That is what makes a combination a calculation rather than a hope.",
          },
        },
        {
          id: "checkmate-in-three",
          title: "Checkmate in 3 Moves",
          summary: "Sacrifice, forced recapture, mate.",
          steps: [
            {
              text: "A three-move mate usually starts with a sacrifice that forces the reply. Here the queen can go to g8, protected by the knight on h6.",
              pieces: { a1: "K", h8: "k", f8: "r", g7: "p", h7: "p", b3: "Q", h6: "N" },
              highlight: ["g8"],
              note: "The king cannot take the queen because the knight defends g8.",
            },
            {
              text: "The rook has to take, and it lands on the square where it blocks its own king.",
              pieces: { a1: "K", h8: "k", f8: "r", g7: "p", h7: "p", b3: "Q", h6: "N" },
              moves: ["Qg8+", "Rxg8"],
            },
            {
              text: "The knight mates the king that its own pieces have surrounded. Three moves, all forced.",
              pieces: { a1: "K", h8: "k", g8: "r", g7: "p", h7: "p", f7: "N" },
              turn: "b",
            },
          ],
          question: {
            prompt: "What does the first move of a forced mate usually do?",
            options: ["Forces the reply, often with a sacrifice", "Improves the worst piece", "Trades queens"],
            answer_index: 0,
            explain: "A forced mate starts with a move the opponent cannot refuse.",
          },
        },
        {
          id: "queen-sacrifices",
          title: "Queen Sacrifices",
          summary: "Give the strongest piece for a forced mate.",
          steps: [
            {
              text: "A queen sacrifice is the most dramatic move in chess, and it is only sound when the follow-up is forced.",
              pieces: { a1: "K", g8: "k", f7: "p", g7: "p", h7: "p", h5: "Q", e1: "R", b2: "B" },
              arrows: [["b2", "h8"], ["h5", "f7"]],
              note: "The bishop and queen both point at the black king's shelter.",
            },
            {
              text: "The queen goes to the square where she must be taken, and the piece behind her does the work.",
              pieces: { a1: "K", h8: "k", f8: "r", g7: "p", h7: "p", b3: "Q", h6: "N" },
              moves: ["Qg8+", "Rxg8"],
            },
            {
              text: "Then the knight mates. The queen bought exactly one move, and that was the whole point.",
              pieces: { a1: "K", h8: "k", g8: "r", g7: "p", h7: "p", f7: "N" },
              turn: "b",
            },
          ],
          question: {
            prompt: "When is a queen sacrifice sound?",
            options: ["When the follow-up is forced", "When you are losing anyway", "When the queen is attacked"],
            answer_index: 0,
            explain: "It is sound when the replies are forced and the line ends in mate or a bigger win.",
          },
        },
        {
          id: "saving-draws",
          title: "Saving Draws",
          summary: "When you are lost, look for a draw.",
          steps: [
            {
              text: "A lost position can often be saved by a perpetual check: check the king forever and the game is drawn by repetition.",
              pieces: { a1: "K", h8: "k", h5: "Q", g7: "p" },
              moves: ["Qe8+", "Kh7", "Qh5+"],
              note: "The queen keeps checking. If the king has no shelter, the checks never end.",
            },
            {
              text: "The other rescue is stalemate: if your only pieces are taken away and you have no legal move, the game is a draw.",
              pieces: { a1: "k", c2: "Q", b3: "K" },
              turn: "b",
              note: "Black is not in check and has no legal move: stalemate, a draw.",
            },
            {
              text: "Both ideas need the same habit: when you are losing, stop looking for a win and start looking for a rule that saves you.",
              pieces: { a1: "k", c2: "Q", b3: "K" },
              turn: "b",
              highlight: ["c2", "b3"],
            },
          ],
          question: {
            prompt: "What is a perpetual check?",
            options: ["Checking forever so the position repeats and the game is drawn", "A check that wins the queen", "Checking with two pieces at once"],
            answer_index: 0,
            explain: "If the checks cannot be escaped, the same position repeats three times and the game is drawn.",
          },
        },
      ],
    },
    {
      id: "reading-the-board",
      title: "Reading the Board",
      subtitle: "Structure, space and when to trade",
      lessons: [
        {
          id: "pawn-structures",
          title: "Pawn Structures",
          summary: "Doubled, isolated, backward, passed.",
          steps: [
            {
              text: "Doubled pawns cannot defend each other and block their own file. They are a weakness, though the open file can be compensation.",
              pieces: { c4: "P", c5: "P", d5: "p", a1: "K", e8: "k" },
              highlight: ["c4", "c5"],
            },
            {
              text: "An isolated pawn has no friendly pawn on the files beside it. It cannot be defended by a pawn, so pieces have to look after it.",
              pieces: { d4: "P", a1: "K", e8: "k", e5: "p", c5: "p" },
              highlight: ["d4"],
            },
            {
              text: "A backward pawn is behind its neighbours on a half-open file, and the square in front of it is a hole for enemy pieces.",
              pieces: { d3: "P", c4: "P", e4: "P", d5: "p", a1: "K", e8: "k" },
              highlight: ["d4"],
              note: "The d4 square is a hole: no pawn can ever defend it.",
            },
          ],
          question: {
            prompt: "What is an isolated pawn?",
            options: ["A pawn with no friendly pawns on the files beside it", "A pawn on the edge", "A pawn that cannot move"],
            answer_index: 0,
            explain: "It cannot be defended by a pawn, so it needs piece protection and often becomes a target.",
          },
        },
        {
          id: "pawn-chains",
          title: "Pawn Chains",
          summary: "Attack the base, not the head.",
          steps: [
            {
              text: "A pawn chain is a diagonal line of pawns defending each other. The pawn at the front is the head, the one at the back is the base.",
              pieces: { d4: "P", e5: "P", c3: "P", e6: "p", d5: "p", f7: "p", a1: "K", h8: "k" },
              highlight: ["c3", "d4", "e5"],
              note: "White's chain c3-d4-e5: the base is c3.",
            },
            {
              text: "The head is protected by everything behind it. The base is protected by nothing, so that is where you attack.",
              pieces: { c3: "P", d4: "P", e5: "P", b4: "p", a1: "K", h8: "k" },
              arrows: [["b4", "c3"]],
            },
            {
              text: "This is why the French and the King's Indian revolve around the base of a chain. Break the base and the whole line falls.",
              fen: "rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR w KQkq - 0 4",
              highlight: ["d4", "e5"],
            },
          ],
          question: {
            prompt: "Where do you attack a pawn chain?",
            options: ["At its base", "At its head", "In the middle"],
            answer_index: 0,
            explain: "The base is the only pawn in the chain that nothing defends.",
          },
        },
        {
          id: "space",
          title: "Space",
          summary: "More room means more squares for your pieces.",
          steps: [
            {
              text: "Space is how many squares your pawns and pieces control on the other side of the board. More space means your pieces move freely and theirs do not.",
              pieces: { d5: "P", e4: "P", c4: "P", a1: "K", e8: "k", d6: "p", e6: "p" },
              highlight: ["d5", "e4", "c4"],
            },
            {
              text: "With more space, avoid trades: every trade gives the cramped side relief. Play on the side where you have more room.",
              pieces: { d5: "P", e4: "P", c4: "P", a1: "K", e8: "k", d6: "p", e6: "p" },
              highlight: ["a2", "b2", "a3", "b3"],
            },
            {
              text: "With less space, trade pieces and find a break. A cramped position that never opens is a slow loss.",
              pieces: { d6: "p", e6: "p", a1: "K", e8: "k", d5: "P", e4: "P" },
              highlight: ["c7", "f7"],
            },
          ],
          question: {
            prompt: "You have more space. What should you avoid?",
            options: ["Trading pieces", "Advancing pawns", "Castling"],
            answer_index: 0,
            explain: "Trades relieve the cramped side. Keep the pieces on and squeeze.",
          },
        },
        {
          id: "open-closed-semi-open",
          title: "Open, Closed, Semi-open Games",
          summary: "What the pawn structure asks of your pieces.",
          steps: [
            {
              text: "An open game has few pawns in the centre and open lines. Bishops shine, and speed matters.",
              fen: "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 1",
              highlight: ["c4", "c5"],
            },
            {
              text: "A closed game has locked pawn chains. Knights are better than bishops, and play happens on the wings.",
              pieces: { d4: "P", e5: "P", d5: "p", e6: "p", a1: "K", h8: "k", c1: "B", f1: "B" },
              highlight: ["d4", "e5", "d5", "e6"],
            },
            {
              text: "Semi-open means one side has no pawn in the centre. The side with the pawn gets space; the other gets open lines for the rooks.",
              fen: "rnbqkb1r/pp2pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq - 0 4",
              highlight: ["d4"],
            },
          ],
          question: {
            prompt: "In a closed position, which piece is usually better?",
            options: ["A knight", "A bishop", "A rook"],
            answer_index: 0,
            explain: "Bishops need open diagonals. When pawns lock the centre, knights find squares bishops cannot.",
          },
        },
        {
          id: "push-capture-or-ignore",
          title: "Push, Capture, or Ignore",
          summary: "Deciding what to do with a pawn tension.",
          steps: [
            {
              text: "When two pawns face each other, you have three choices: push past, capture, or leave the tension and play elsewhere.",
              pieces: { e4: "P", d5: "p", a1: "K", e8: "k" },
              highlight: ["e4", "d5"],
            },
            {
              text: "Push when it gains space or opens a line for a piece. Capture when it improves your structure or wins material.",
              pieces: { e4: "P", d5: "p", a1: "K", e8: "k" },
              moves: ["exd5"],
              note: "Taking here leaves White with a pawn on d5 and a half-open e-file.",
            },
            {
              text: "Ignoring the tension keeps your options open. The pawns stay fixed, and both sides wait for a better moment.",
              pieces: { e4: "P", d5: "p", a1: "K", e8: "k" },
              note: "Nothing has to be decided yet. That is often the strongest choice.",
            },
          ],
          question: {
            prompt: "When is leaving a pawn tension alone the best move?",
            options: ["When you have no better reason to commit", "Never, always capture", "When you are losing"],
            answer_index: 0,
            explain: "Keeping the tension keeps your options. Commit only when the push or the capture gains something concrete.",
          },
        },
        {
          id: "when-to-trade-pieces",
          title: "When to Trade Pieces",
          summary: "Trade when it helps your position, not to be safe.",
          steps: [
            {
              text: "Trade when you are ahead in material: fewer pieces means your extra material decides the game.",
              pieces: { a1: "K", e7: "k", d4: "P", a8: "R", h8: "r", h1: "R" },
              highlight: ["a8", "h8"],
            },
            {
              text: "Trade when your opponent's piece is better than yours. Taking the strong bishop for your passive knight is a win even at equal value.",
              pieces: { c4: "B", f6: "n", a1: "K", e8: "k" },
              highlight: ["c4", "f6"],
            },
            {
              text: "Do not trade when you are attacking. Every attacker you trade is one fewer piece around the enemy king.",
              pieces: { h5: "Q", g5: "B", f3: "N", h8: "k", g7: "p", h7: "p", a1: "K" },
              highlight: ["h5", "g5", "f3"],
            },
          ],
          question: {
            prompt: "You are attacking the king. Should you trade pieces?",
            options: ["No, keep the attackers", "Yes, to simplify", "Only trade pawns"],
            answer_index: 0,
            explain: "Attacks need pieces. Trading them helps the defender, not you.",
          },
        },
        {
          id: "advanced-notation",
          title: "Advanced Chess Notation",
          summary: "Reading a score with all its symbols.",
          steps: [
            {
              text: "A move is the piece letter plus the square: Nf3. A capture adds x: Nxf3. A check adds +, mate adds #.",
              fen: "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
              moves: ["Bc4"],
              note: "Bc4: bishop to c4. If it captured something, it would be Bxc4.",
            },
            {
              text: "When two identical pieces can reach the same square, the file or rank is added: Nbd2 means the knight from the b-file, R1e2 the rook from the first rank.",
              pieces: { b1: "N", f1: "N", d2: "P", a1: "K", e8: "k" },
              note: "Both knights could reach d2 if it were empty, so Nbd2 or Nfd2 names which one.",
            },
            {
              text: "The rest of the shorthand: O-O is castling kingside, O-O-O queenside, e8=Q is a promotion, and e.p. means en passant.",
              fen: "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
              moves: ["O-O"],
              note: "In a score, the result at the end is 1-0 for White, 0-1 for Black, 1/2-1/2 for a draw.",
            },
          ],
          question: {
            prompt: "What does Nbd2 mean?",
            options: ["The knight from the b-file goes to d2", "A knight captures on d2", "Two knights go to d2"],
            answer_index: 0,
            explain: "When two knights could reach d2, the file of the moving one is added to say which.",
          },
        },
      ],
    },
  ],
};

export default level3;
