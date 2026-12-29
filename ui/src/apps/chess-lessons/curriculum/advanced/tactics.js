const topic = {
  id: "advanced-tactics",
  title: "Advanced Tactics",
  subtitle: "Combinations that need more than one idea",
  lessons: [
    // LESSONS
    {
      id: "overloaded-defender",
      title: "The Overloaded Defender",
      summary: "One piece, two jobs: attack one of them.",
      steps: [
        {
          text: "A defender with two jobs does neither well. Look for the piece guarding both a pawn or piece and a square near the king.",
          pieces: { g1: "K", h5: "Q", e1: "R", g8: "k", f8: "r", f7: "p", g7: "p", h7: "p" },
          highlight: ["f8", "f7"],
          note: "The black rook has to watch the f7 pawn and the back rank at the same time.",
        },
        {
          text: "Re8 puts the question to it. The rook is attacked on f8, and it cannot leave the eighth rank without exposing the king behind it.",
          pieces: { g1: "K", h5: "Q", e1: "R", g8: "k", f8: "r", f7: "p", g7: "p", h7: "p" },
          moves: ["Re8"],
          note: "The black king is shielded from the check by its own rook: one defender, two jobs.",
        },
        {
          text: "Whichever job the piece does, the other one fails. That is the whole point of attacking an overloaded defender.",
          pieces: { g1: "K", h5: "Q", e8: "R", g8: "k", f7: "p", g7: "p", h7: "p" },
          turn: "b",
          highlight: ["e8"],
          note: "With the rook gone from f8, the eighth rank belongs to White.",
        },
      ],
      question: {
        prompt: "How do you exploit an overloaded defender?",
        options: ["Attack one of its two jobs, so it cannot cover both", "Trade it off at once", "Ignore it and attack on the other wing"],
        answer_index: 0,
        explain: "The defender can only answer one threat. Make two, and one of them works.",
      },
    },
    {
      id: "mating-net",
      title: "Building a Mating Net",
      summary: "Cover the escape squares first, check last.",
      steps: [
        {
          text: "Not every mate starts with a check. A mating net is built move by move: take away the squares the king could run to, then mate when it has nowhere to go.",
          pieces: { h1: "K", a7: "R", b1: "R", h8: "k" },
          highlight: ["g7", "h7"],
          note: "The rook on a7 has already cut off the seventh rank: the black king is stuck on the eighth.",
        },
        {
          text: "With one rook holding the rank behind the king, the other delivers mate along the edge. This is the ladder, and it is the simplest mating net there is.",
          pieces: { h1: "K", a7: "R", b1: "R", h8: "k" },
          moves: ["Rb8"],
          note: "Rb8 is mate: g8 is covered by the rook on b8, and g7 and h7 by the rook on a7.",
        },
        {
          text: "Before you look for a check, look at the escape squares. If they are already covered, the check is mate; if they are not, the quiet move that covers them is the strongest move on the board.",
          pieces: { h1: "K", a7: "R", b1: "R", h8: "k" },
          highlight: ["g8", "g7", "h7"],
          note: "Three escape squares, three squares covered. That is a net.",
        },
      ],
      question: {
        prompt: "What is a mating net?",
        options: ["A series of checks", "A position where every escape square is covered before the mate arrives", "A sacrifice to open a file"],
        answer_index: 1,
        explain: "The net is the coverage, not the check. Once the escape squares are gone, any check is mate.",
      },
    },
    {
      id: "x-ray-attacks",
      title: "X-ray Attacks",
      summary: "Attack through a piece to the one behind it.",
      steps: [
        {
          text: "An x-ray attack works through a piece: the piece in front cannot move, and the real target is the one behind it.",
          pieces: { g1: "K", d1: "R", d5: "n", d8: "q", g8: "k" },
          highlight: ["d8"],
          note: "The rook cannot reach the queen yet, but the knight in between cannot move without losing it.",
        },
        {
          text: "This is why a pinned piece is a bad defender. It cannot move, so whatever it was supposed to guard is not really guarded.",
          pieces: { g1: "K", g5: "B", f6: "n", e7: "k" },
          highlight: ["f6"],
          note: "The knight on f6 is pinned to the king on e7. Everything it defends is defended by a piece that cannot leave.",
        },
        {
          text: "The way to use it: attack the pinned piece with a pawn. It cannot run, and the squares it was covering fall with it.",
          pieces: { g1: "K", g5: "B", f6: "n", e7: "k", e4: "P" },
          arrows: [["e4", "e5"]],
          note: "e4-e5 attacks the pinned knight. It has to be defended by another piece, or it is lost.",
        },
      ],
      question: {
        prompt: "What is an x-ray attack?",
        options: ["An attack through a piece to the piece behind it", "Two pieces attacking the same square", "An attack that only works along a rank"],
        answer_index: 0,
        explain: "The front piece blocks the line but cannot hold it: when it moves or falls, the attack arrives on the piece behind.",
      },
    },
  ],
};

export default topic;
