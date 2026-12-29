const topic = {
  id: "advanced-endgames",
  title: "Advanced Endgames",
  subtitle: "Technique in the endings that decide games",
  lessons: [
    // LESSONS
    {
      id: "queen-vs-pawn",
      title: "Queen Against a Pawn",
      summary: "A queen beats a pawn on the seventh, with two exceptions.",
      steps: [
        {
          text: "A lone queen normally beats a pawn on the seventh. The queen checks from a distance, the attacking king walks closer, and the pawn is lost.",
          pieces: { h1: "K", d6: "Q", b2: "P", a1: "k" },
          highlight: ["b2"],
          note: "Black is one square from promoting, and still loses: the queen has room to check and the white king is coming.",
        },
        {
          text: "The exceptions are the rook pawn and the bishop pawn, when the defending king stands in front of its pawn. The queen has no way in without stalemate.",
          pieces: { h1: "K", c2: "Q", a1: "k", a2: "P" },
          arrows: [["c2", "a2"]],
          note: "Taking the a2 pawn is a draw: king and queen against a bare king is not a win once the queen is gone.",
        },
        {
          text: "Against other pawns the method is patience: check only to gain time, bring the king up, and force the defending king in front of its own pawn. Then the queen takes it.",
          pieces: { h1: "K", d6: "Q", b2: "P", a1: "k" },
          arrows: [["h1", "g2"], ["d6", "d1"]],
          note: "The king comes to g2, then the checks drive the black king to a1 and the pawn falls.",
        },
      ],
      question: {
        prompt: "Which pawns on the seventh are hardest for a lone queen to beat?",
        options: ["Centre pawns", "Rook and bishop pawns, with the defending king in front", "Knight pawns"],
        answer_index: 1,
        explain: "A rook pawn or bishop pawn with the king in front can hold a draw, because the stronger side has no way to make progress without stalemate.",
      },
    },
    {
      id: "trading-into-a-win",
      title: "Trading Into a Winning Endgame",
      summary: "Simplify when the ending is better, not just because you are ahead.",
      steps: [
        {
          text: "Every trade changes the ending. A queen trade usually helps the side that is ahead in material: the weaker side loses the piece that could create chances.",
          pieces: { a1: "K", d1: "Q", a8: "k", d8: "q", b5: "P" },
          highlight: ["d1", "d8"],
          note: "With the queens off, White is simply a pawn up in a quiet position.",
        },
        {
          text: "Rook trades work the same way. A pawn up with rooks on the board is harder to convert than the same pawn up in a king and pawn ending you can calculate.",
          pieces: { a1: "K", h1: "R", a8: "k", h8: "r", b4: "P" },
          highlight: ["h1", "h8"],
          note: "Trading rooks here leaves White a pawn up, and the pawn ending is a known win.",
        },
        {
          text: "But do not trade into a drawn ending by habit. A rook and pawn against a rook is not always won, and opposite-coloured bishops are usually drawn even two pawns down.",
          pieces: { a1: "K", c4: "B", a8: "k", f8: "B", b6: "P" },
          note: "The bishops can never attack each other's squares: a fortress for the defender.",
        },
      ],
      question: {
        prompt: "When is it right to trade pieces?",
        options: ["When the ending that results is better for you", "Whenever you are ahead in material", "Always, to reduce risk"],
        answer_index: 0,
        explain: "Count the ending first. Trades help the side whose remaining pieces and pawns are better, which is not always the side that is ahead.",
      },
    },
    {
      id: "rook-endgame-activity",
      title: "Rook Endgames: The Active Rook",
      summary: "In rook endings, where the rook stands matters more than a pawn.",
      steps: [
        {
          text: "Rook endings are the most common endings in chess, and most are decided by activity, not by a pawn. A rook that cuts the enemy king off or attacks pawns from behind is worth more than one that sits at home defending.",
          pieces: { e1: "K", h1: "R", e8: "k", e6: "p", h7: "p" },
          highlight: ["h1"],
          note: "This rook defends nothing. It is free to go where the play is.",
        },
        {
          text: "The classic job is to cut the king off. From the fifth rank the rook takes squares away from the black king and lets your own king walk forward.",
          pieces: { e1: "K", h5: "R", e8: "k", a7: "p", b7: "p" },
          arrows: [["h5", "e5"]],
          note: "While the rook sits on the fifth rank, the black king cannot cross it.",
        },
        {
          text: "A rook behind a passed pawn stays active for as long as the pawn lives: it pushes the pawn forward and checks the king from behind.",
          pieces: { g1: "K", a1: "R", a5: "P", h8: "k" },
          highlight: ["a1"],
          note: "Behind the pawn is the good square. In front of it, the rook blocks its own pawn.",
        },
      ],
      question: {
        prompt: "Which rook is better in a rook ending?",
        options: ["The one defending the pawns at home", "The one that is active: cutting the king off or attacking pawns", "They are always equal"],
        answer_index: 1,
        explain: "Rook endings are won by the active rook. Defence of a pawn matters far less than what the rook is doing.",
      },
    },
    {
      id: "lucena-position",
      title: "The Lucena Position",
      summary: "The standard win with a rook and a pawn on the seventh.",
      steps: [
        {
          text: "This is the Lucena position, the most important win in rook endings. White has a pawn on the seventh, but his own king stands on the queening square, so the pawn cannot move yet.",
          pieces: { b8: "K", b7: "P", c1: "R", d8: "k", a2: "r" },
          highlight: ["b8", "b7"],
          note: "White wins whoever moves. The black king is cut off from the pawn.",
        },
        {
          text: "The winning idea is the bridge. White puts the rook on the fourth rank, where it can block a check from the black rook later.",
          pieces: { b8: "K", b7: "P", c1: "R", d8: "k", a2: "r" },
          moves: ["Rc4"],
          note: "Rc4 starts the bridge. The rook is safe here and the black rook cannot stop it.",
        },
        {
          text: "Now the white king walks out towards the black rook. Every check it gives is answered by a step forward, and when the king reaches shelter the rook steps in front of the last check. The pawn then queens.",
          pieces: { b8: "K", b7: "P", c4: "R", d8: "k", a2: "r" },
          arrows: [["a2", "c4"]],
          note: "The black rook checks from the side or the back; the rook on c4 is the shield.",
        },
      ],
      question: {
        prompt: "What is the bridge in the Lucena position?",
        options: ["The rook on the fourth rank, ready to block a check", "A pawn sacrifice to open a file", "Walking the king to the eighth rank"],
        answer_index: 0,
        explain: "The rook goes to the fourth rank so that it can block the black rook's check, and the white king has a square to step to. Then the pawn promotes.",
      },
    },
    {
      id: "philidor-position",
      title: "The Philidor Position",
      summary: "The drawing setup against a rook and pawn.",
      steps: [
        {
          text: "The Philidor position is the defender's drawing method: the rook holds the third rank so the attacking king can never come forward to help the pawn.",
          pieces: { e1: "K", a3: "R", f4: "k", e4: "p", h2: "r" },
          turn: "b",
          highlight: ["a3"],
          note: "The white rook on the third rank keeps the black king off it.",
        },
        {
          text: "Without the king, the pawn alone cannot win. If Black checks from the side, White just steps the king back and forth in front of the pawn.",
          pieces: { e1: "K", a3: "R", f4: "k", e4: "p", h2: "r" },
          turn: "b",
          arrows: [["h2", "e2"]],
          note: "Checks from the side do not help Black: the white king stays in front of the pawn.",
        },
        {
          text: "When the pawn finally reaches the third rank, the defender changes plan: the rook goes to the first rank and checks from behind. The king shelters in front of its pawn and the checks run out.",
          pieces: { e1: "K", a3: "R", f4: "k", e3: "p", h2: "r" },
          moves: ["Ra1"],
          note: "Rook to the first rank: the defence switches from the third rank to checks from behind.",
        },
      ],
      question: {
        prompt: "What does the defender do in the Philidor position?",
        options: ["Hold the third rank, then check from behind when the pawn advances", "Attack the pawn from the side", "Keep the rook on the back rank the whole time"],
        answer_index: 0,
        explain: "The rook on the third rank stops the attacking king, and once the pawn reaches the third rank the rook drops back to check from behind. White draws.",
      },
    },
  ],
};

export default topic;
