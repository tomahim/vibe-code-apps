// Level 2, topic 5 - "Intro to Book Openings".
// Follows the course videos: same lines, same moves, same order.
export const bookOpenings = [
  {
    id: "e4-openings-white",
    title: "1.e4 Openings for Beginners (White)",
    summary: "The Italian Game, the Ruy Lopez and the Scotch, in the order the video plays them.",
    question: {
          "prompt": "After 1.e4 e5 2.Nf3 Nc6 3.Bb5 a6, why is 4.Bxc6 a bad idea?",
          "options": [
                "Black recaptures with the d-pawn and answers Nxe5 with Qd4",
                "It loses the bishop for nothing",
                "It allows an immediate checkmate"
          ],
          "answer_index": 0,
          "explain": "After dxc6 Nxe5, Qd4 hits the knight and the e4 pawn, and Black ends up a pawn up with the better game."
    },
    steps: [
      {
        text: "1.e4 puts a pawn in the center and opens lines for the queen and the light-squared bishop.",
        fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        moves: ["e4"],
      },
      {
        text: "Black's most solid answer: an equal share of the center, ready to meet d4 with a capture.",
        fen: "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1",
        moves: ["e5"],
      },
      {
        text: "White develops with a threat to e5.",
        fen: "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq e6 0 2",
        moves: ["Nf3"],
      },
      {
        text: "Black defends e5 and develops. From here White has three popular ways to continue.",
        fen: "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2",
        moves: ["Nc6"],
      },
      {
        text: "The Italian Game, the old name is Giuoco Piano, the quiet game. The bishop takes the a2-g8 diagonal and points at f7, the square only the king defends.",
        fen: "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
        moves: ["Bc4"],
      },
      {
        text: "Black copies the idea. Both sides are ready to castle, and the play is solid rather than sharp.",
        fen: "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",
        moves: ["Bc5"],
      },
      {
        text: "The Ruy Lopez. The bishop presses the knight on c6, the defender of e5, so the pressure on the pawn is indirect.",
        fen: "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
        moves: ["Bb5"],
      },
      {
        text: "The most popular answer. Black asks the bishop a question and gets ready for b5.",
        fen: "r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",
        moves: ["a6"],
      },
      {
        text: "The tempting reply: take the defender and then take the pawn. The video follows it to show why it does not work.",
        fen: "r1bqkbnr/1ppp1ppp/p1n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 4",
        moves: ["Bxc6"],
      },
      {
        text: "Black recaptures with the d-pawn. The light-squared bishop gets a diagonal, the queen gets the d-file, and White has won nothing at all.",
        fen: "r1bqkbnr/1ppp1ppp/p1B5/4p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 0 4",
        moves: ["dxc6"],
      },
      {
        text: "White takes the pawn anyway, and now comes the point.",
        fen: "r1bqkbnr/1pp2ppp/p1p5/4p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 5",
        moves: ["Nxe5"],
      },
      {
        text: "The queen hits the knight on e5 and the pawn on e4 at the same time.",
        fen: "r1bqkbnr/1pp2ppp/p1p5/4N3/4P3/8/PPPP1PPP/RNBQK2R b KQkq - 0 5",
        moves: ["Qd4"],
      },
      {
        text: "The knight has to come back.",
        fen: "r1b1kbnr/1pp2ppp/p1p5/4N3/3qP3/8/PPPP1PPP/RNBQK2R w KQkq - 1 6",
        moves: ["Nf3"],
      },
      {
        text: "The queen takes the pawn with check, and Black has the better game. That is why the bishop does not take on c6.",
        fen: "r1b1kbnr/1pp2ppp/p1p5/8/3qP3/5N2/PPPP1PPP/RNBQK2R b KQkq - 2 6",
        moves: ["Qxe4+"],
      },
      {
        text: "So the bishop steps back on the same line and keeps the pressure.",
        fen: "r1bqkbnr/1ppp1ppp/p1n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 4",
        moves: ["Ba4"],
      },
      {
        text: "Black pushes it again.",
        fen: "r1bqkbnr/1ppp1ppp/p1n5/4p3/B3P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 1 4",
        moves: ["b5"],
      },
      {
        text: "The bishop returns to the a2-g8 diagonal, aimed at f7, which was the idea all along.",
        fen: "r1bqkbnr/2pp1ppp/p1n5/1p2p3/B3P3/5N2/PPPP1PPP/RNBQK2R w KQkq b6 0 5",
        moves: ["Bb3"],
      },
      {
        text: "The Scotch. White challenges e5 at once.",
        fen: "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
        moves: ["d4"],
      },
      {
        text: "Black can also hold the center with d6 instead of taking.",
        fen: "r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq d3 0 3",
        moves: ["d6"],
      },
      {
        text: "White opens the d-file.",
        fen: "r1bqkbnr/ppp2ppp/2np4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R w KQkq - 0 4",
        moves: ["dxe5"],
      },
      {
        text: "The knight recaptures.",
        fen: "r1bqkbnr/ppp2ppp/2np4/4P3/4P3/5N2/PPP2PPP/RNBQKB1R b KQkq - 0 4",
        moves: ["Nxe5"],
      },
      {
        text: "White takes the knight.",
        fen: "r1bqkbnr/ppp2ppp/3p4/4n3/4P3/5N2/PPP2PPP/RNBQKB1R w KQkq - 0 5",
        moves: ["Nxe5"],
      },
      {
        text: "And the d-pawn recaptures, so the d-file is open.",
        fen: "r1bqkbnr/ppp2ppp/3p4/4N3/4P3/8/PPP2PPP/RNBQKB1R b KQkq - 0 5",
        moves: ["dxe5"],
      },
      {
        text: "The queens come off, with check.",
        fen: "r1bqkbnr/ppp2ppp/8/4p3/4P3/8/PPP2PPP/RNBQKB1R w KQkq - 0 6",
        moves: ["Qxd8+"],
      },
      {
        text: "Black has to take with the king and loses the right to castle. The king sits in the middle on an open file, which is exactly what White wanted. Taking with the knight instead keeps the right to castle, but then the pawn on e5 hangs, so Black loses something either way. That is why Black should take on d4.",
        fen: "r1bQkbnr/ppp2ppp/8/4p3/4P3/8/PPP2PPP/RNB1KB1R b KQkq - 0 6",
        moves: ["Kxd8"],
      },
      {
        text: "Back to the Scotch, played the normal way.",
        fen: "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
        moves: ["d4"],
      },
      {
        text: "Black takes the pawn. This is the move the video recommends.",
        fen: "r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq d3 0 3",
        moves: ["exd4"],
      },
      {
        text: "White recaptures, and both sides have an open file: d for White, e for Black.",
        fen: "r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq - 0 4",
        moves: ["Nxd4"],
      },
      {
        text: "Black develops and adds a second attacker to the knight on d4.",
        fen: "r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq - 0 4",
        moves: ["Bc5"],
      },
      {
        text: "White develops and defends it a second time. Both sides will finish development and castle, and the middlegame will be sharp.",
        fen: "r1bqk1nr/pppp1ppp/2n5/2b5/3NP3/8/PPP2PPP/RNBQKB1R w KQkq - 1 5",
        moves: ["Be3"],
      },
  ],
  },
  {
    id: "e4-defences-e5-c5",
    title: "Intro to 1.e4 Defenses (1...e5 and 1...c5)",
    summary: "The Philidor, the Petrov, the safe answer to the Italian, and the Sicilian.",
    question: {
      fen: "r1bqkbnr/pp1ppppp/2n5/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq d3 0 3",
      prompt: "This is the position the video ends on: White has just played d4. Play Black's reply in the Sicilian.",
      answer: "cxd4",
      hint: "The pawn on c5 is attacked. In the Sicilian Black takes it and gives up the centre pawn to get the open c-file.",
      explain: "cxd4: Black swaps the c-pawn for the d-pawn. The usual follow-up is ...Nf6 and ...d5, hitting back in the centre.",
    },
    steps: [
      {
        text: "White moves first, but Black also decides what kind of game this is. The job after 1.e4 is to fight for the center and put the pieces on good squares.",
        fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        moves: ["e4"],
      },
      {
        text: "The most solid reply: an equal share of the center, and Black is ready to take on d4 if White pushes there.",
        fen: "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1",
        moves: ["e5"],
      },
      {
        text: "White develops and attacks e5. Black has several reasonable moves here.",
        fen: "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq e6 0 2",
        moves: ["Nf3"],
      },
      {
        text: "The Philidor Defence. Solid, but passive: the pawn on d6 stands in front of Black's own dark-squared bishop, which will not reach c5 where it belongs.",
        fen: "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2",
        moves: ["d6"],
      },
      {
        text: "So White takes more space and hits e5 again.",
        fen: "rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 3",
        moves: ["d4"],
      },
      {
        text: "Black takes.",
        fen: "rnbqkbnr/ppp2ppp/3p4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq d3 0 3",
        moves: ["exd4"],
      },
      {
        text: "Black would like Bc5 to hit this knight, but the pawn on d6 blocks the way. That is the price of the Philidor: a solid position with less room to develop.",
        fen: "rnbqkbnr/ppp2ppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq - 0 4",
        moves: ["Nxd4"],
      },
      {
        text: "The Petrov, or Russian Defence. Black ignores the threat to e5 and counterattacks e4 instead.",
        fen: "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2",
        moves: ["Nf6"],
      },
      {
        text: "White takes the pawn.",
        fen: "rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
        moves: ["Nxe5"],
      },
      {
        text: "This move has to come now: it attacks the knight and sends it back. Grabbing on e4 first is a serious mistake, because Qe2 hits the knight, and after d5 and d3 it has to move again: Nc6+ then uncovers check from the queen and Black loses the queen.",
        fen: "rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq - 0 3",
        moves: ["d6"],
      },
      {
        text: "The knight retreats.",
        fen: "rnbqkb1r/ppp2ppp/3p1n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R w KQkq - 0 4",
        moves: ["Nf3"],
      },
      {
        text: "Now Black takes the pawn back with a good game, planning d5, the development of the dark-squared bishop and castling. If White tries Qe2 again, Black has Qe7 to unpin.",
        fen: "rnbqkb1r/ppp2ppp/3p1n2/8/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 4",
        moves: ["Nxe4"],
      },
      {
        text: "The Italian Game. Black has two main answers.",
        fen: "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
        moves: ["Bc4"],
      },
      {
        text: "This is the safe one. Nf6 allows Ng5, which joins the bishop against f7 and leads to complications where one bad move loses. With the bishop on c5 the queen on d8 covers g5, so Ng5 is simply not on, and Black castles next move with a solid position.",
        fen: "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",
        moves: ["Bc5"],
      },
      {
        text: "The Sicilian Defence. Black does not copy White in the center. Instead Black accepts an unbalanced pawn structure from move one.",
        fen: "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1",
        moves: ["c5"],
      },
      {
        text: "White develops.",
        fen: "rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq c6 0 2",
        moves: ["Nf3"],
      },
      {
        text: "Black develops.",
        fen: "rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2",
        moves: ["Nc6"],
      },
      {
        text: "The Open Sicilian: White opens the position while the pawns are still in the middle.",
        fen: "r1bqkbnr/pp1ppppp/2n5/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
        moves: ["d4"],
      },
      {
        text: "A wing pawn takes a center pawn. Black now has two pawns, d7 and e7, that can move into the center, while White has only e4. The cost is development: nothing has been done for the black kingside, so White usually gets to the attack first. That is the deal the Sicilian makes.",
        fen: "r1bqkbnr/pp1ppppp/2n5/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq d3 0 3",
        moves: ["cxd4"],
      },
  ],
  },
  {
    id: "e4-defences-e6-c6-d5",
    title: "Intro to 1.e4 Defenses (1...e6, 1...c6, 1...d5)",
    summary: "The Scandinavian, the French and the Caro-Kann: three ways to hit e4.",
    question: {
      fen: "rnbqkbnr/pp2pppp/2p5/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3",
      prompt: "This is the position the video ends on, the advance variation of the Caro-Kann. Play Black's move.",
      answer: "Bf5",
      hint: "The problem piece in the Caro-Kann is the light-squared bishop. It belongs outside the pawn chain.",
      explain: "Bf5 develops the bishop to an active square in front of the pawn chain, where it is not shut in by ...e6.",
    },
    steps: [
      {
        text: "If Black does not want e5 or c5, the usual plan is to attack the pawn on e4 directly.",
        fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        moves: ["e4"],
      },
      {
        text: "The Scandinavian. The pawn hits e4 at once, but it is defended only by the queen, and the queen is a poor defender this early.",
        fen: "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1",
        moves: ["d5"],
      },
      {
        text: "White takes.",
        fen: "rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq d6 0 2",
        moves: ["exd5"],
      },
      {
        text: "The queen recaptures and is out on move two.",
        fen: "rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq - 0 2",
        moves: ["Qxd5"],
      },
      {
        text: "White develops and attacks the queen, so Black has to spend another move moving it again. That lost time is why an early queen sortie is a habit worth breaking.",
        fen: "rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq - 0 3",
        moves: ["Nc3"],
      },
      {
        text: "The French Defence. Black prepares d5 with a pawn, so the queen can stay home.",
        fen: "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1",
        moves: ["e6"],
      },
      {
        text: "White builds a big center.",
        fen: "rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",
        moves: ["d4"],
      },
      {
        text: "Black hits the base of it.",
        fen: "rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq d3 0 2",
        moves: ["d5"],
      },
      {
        text: "The usual move: the pawn steps out of the way and takes space in Black's half. Trading on d5 only helps Black, who recaptures with the e-pawn and keeps a healthy center.",
        fen: "rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq d6 0 3",
        moves: ["e5"],
      },
      {
        text: "Black attacks the head of the pawn chain. The whole French is this fight: White has the space, Black attacks it. The cost of e6 is the bishop on c8, which has no square yet, and finding one is Black's hardest job.",
        fen: "rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3",
        moves: ["c5"],
      },
      {
        text: "The Caro-Kann, a close relative of the French.",
        fen: "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1",
        moves: ["c6"],
      },
      {
        text: "White takes the center.",
        fen: "rnbqkbnr/pp1ppppp/2p5/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",
        moves: ["d4"],
      },
      {
        text: "Black attacks it, just as in the French.",
        fen: "rnbqkbnr/pp1ppppp/2p5/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq d3 0 2",
        moves: ["d5"],
      },
      {
        text: "The same common reply.",
        fen: "rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq d6 0 3",
        moves: ["e5"],
      },
      {
        text: "And here the difference: the bishop comes out before e6 is played, so it is not shut in. Solid, but slower, because Black has still done nothing about the kingside.",
        fen: "rnbqkbnr/pp2pppp/2p5/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3",
        moves: ["Bf5"],
      },
  ],
  },
  {
    id: "d4-openings-white",
    title: "1.d4 Openings for Beginners (White)",
    summary: "The Queen's Gambit, accepted and declined, and the Slav.",
    question: {
          "prompt": "In the Queen's Gambit Accepted, why does White often play e4 instead of taking the c4 pawn back at once?",
          "options": [
                "Two pawns in the center and fast development are worth more",
                "White cannot take the pawn back",
                "Taking would lose the queen"
          ],
          "answer_index": 0,
          "explain": "Qa4+ regains the pawn anyway, so White can spend the move on the center."
    },
    steps: [
      {
        text: "When White does not start with e4, the most popular alternative is d4. It controls the center and opens lines for the queen and the dark-squared bishop. It is a slower, more positional start, because the kingside pieces take longer to come out.",
        fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        moves: ["d4"],
      },
      {
        text: "Black answers in kind: equal space in the center, and no second white pawn can land there easily.",
        fen: "rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq d3 0 1",
        moves: ["d5"],
      },
      {
        text: "The Queen's Gambit. White offers a wing pawn to drag the d5 pawn away from the middle. A gambit means giving up material for an attack or another advantage.",
        fen: "rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq d6 0 2",
        moves: ["c4"],
      },
      {
        text: "The Queen's Gambit Accepted. Black takes the pawn, and the name is confusing, because Black does not get to keep it comfortably.",
        fen: "rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq c3 0 2",
        moves: ["dxc4"],
      },
      {
        text: "White does not rush to win the pawn back. Two pawns in the center and quick development matter more, and now the bishop on f1 hits c4. Qa4+ would also regain the pawn at once, with check and a threat to c4.",
        fen: "rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 3",
        moves: ["e4"],
      },
      {
        text: "Taking and holding on c4 is risky, so Black usually defends d5 with a pawn instead. e6 makes this the Queen's Gambit Declined.",
        fen: "rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq c3 0 2",
        moves: ["e6"],
      },
      {
        text: "White develops and adds pressure to d5.",
        fen: "rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 3",
        moves: ["Nc3"],
      },
      {
        text: "Black develops and defends the center.",
        fen: "rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq - 1 3",
        moves: ["Nf6"],
      },
      {
        text: "The bishop pins the knight on f6, which is one of the defenders of d5.",
        fen: "rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq - 2 4",
        moves: ["Bg5"],
      },
      {
        text: "Black develops and unpins in one move, and is ready to castle. White will finish the kingside, castle too, and both sides keep piling up on d5.",
        fen: "rnbqkb1r/ppp2ppp/4pn2/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR b KQkq - 3 4",
        moves: ["Be7"],
      },
  ],
  },
  {
    id: "d4-openings-black",
    title: "1.d4 Openings for Beginners (Black)",
    summary: "How Black meets 1.d4: the Queen's Gambit Declined, the Slav, and one common mistake.",
    question: {
          "prompt": "Why is 1.d4 d5 2.c4 Nf6 a mistake for Black?",
          "options": [
                "After cxd5 Nxd5, e4 comes with tempo and Black loses the center",
                "It allows an immediate checkmate",
                "It loses the queen"
          ],
          "answer_index": 0,
          "explain": "d5 has to be defended by a pawn, with e6 or c6."
    },
    steps: [
      {
        text: "White opens with the queen pawn. Black's most common plan is to stop e4 from being played comfortably.",
        fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
        moves: ["d4"],
      },
      {
        text: "d5 takes equal space in the center and covers e4, so White cannot easily push there.",
        fen: "rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq d3 0 1",
        moves: ["d5"],
      },
      {
        text: "The Queen's Gambit. White hopes Black will take on c4, so that White can take the center with e4.",
        fen: "rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq d6 0 2",
        moves: ["c4"],
      },
      {
        text: "The Queen's Gambit Declined, Black's most reliable answer. A pawn defends d5, so if White takes there, a pawn recaptures and Black keeps the center. The price is the bishop on c8, which may take a while to find an active square.",
        fen: "rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq c3 0 2",
        moves: ["e6"],
      },
      {
        text: "White develops and presses d5.",
        fen: "rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 3",
        moves: ["Nc3"],
      },
      {
        text: "Black develops and defends the center.",
        fen: "rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq - 1 3",
        moves: ["Nf6"],
      },
      {
        text: "The bishop pins the knight, which is one of the defenders of d5.",
        fen: "rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq - 2 4",
        moves: ["Bg5"],
      },
      {
        text: "Black unpins at once and castles next. Then the queenside pieces get their turn.",
        fen: "rnbqkb1r/ppp2ppp/4pn2/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR b KQkq - 3 4",
        moves: ["Be7"],
      },
      {
        text: "A common mistake. The knight does defend d5, but it is not a pawn, and that matters.",
        fen: "rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq c3 0 2",
        moves: ["Nf6"],
      },
      {
        text: "White takes.",
        fen: "rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq - 1 3",
        moves: ["cxd5"],
      },
      {
        text: "The knight recaptures.",
        fen: "rnbqkb1r/ppp1pppp/5n2/3P4/3P4/8/PP2PPPP/RNBQKBNR b KQkq - 0 3",
        moves: ["Nxd5"],
      },
      {
        text: "And now e4 comes with tempo: the knight is hit and Black has lost control of e4 and time as well. This is why the central pawn should be defended by another pawn.",
        fen: "rnbqkb1r/ppp1pppp/8/3n4/3P4/8/PP2PPPP/RNBQKBNR w KQkq - 0 4",
        moves: ["e4"],
      },
      {
        text: "The Slav Defence. d5 is defended by a pawn again, but the diagonal for the bishop on c8 stays open, so Black can develop it before playing e6.",
        fen: "rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq c3 0 2",
        moves: ["c6"],
      },
      {
        text: "White keeps the pressure on d5.",
        fen: "rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 3",
        moves: ["Nc3"],
      },
      {
        text: "Black develops.",
        fen: "rnbqkbnr/pp2pppp/2p5/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq - 1 3",
        moves: ["Nf6"],
      },
      {
        text: "White is in no hurry. Like the Queen's Gambit Declined, the Slav is solid: control space, develop toward the center, and castle.",
        fen: "rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq - 2 4",
        moves: ["e3"],
      },
  ],
  },
];

