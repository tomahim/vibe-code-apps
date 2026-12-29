const topic = {
  id: "endgame-patterns",
  title: "Endgame Patterns",
  subtitle: "Positions to recognise on sight",
  lessons: [
{
      id: "wrong-bishop",
      title: "The Wrong Bishop",
      summary: "A bishop that cannot control the promotion square wins nothing.",
      steps: [
        {
          text: "A bishop and a rook pawn win only if the bishop controls the promotion square. If it does not, the position is a draw, whatever the material says.",
          pieces: { a6: "K", a7: "P", c3: "B", a8: "k" },
          highlight: ["a8", "c3"],
          note: "The bishop on c3 is dark-squared and a8 is a light square: the bishop can never control it.",
        },
        {
          text: "The defender just keeps the king in front of the pawn. There is no way to force it out, and the pawn can never promote.",
          pieces: { a6: "K", a7: "P", c3: "B", a8: "k" },
          highlight: ["a8"],
          note: "The black king stays on a8 and White has nothing to attack it with.",
        },
        {
          text: "With the bishop on the right colour the same position is won: now the bishop covers the promotion square and the king can be driven away.",
          pieces: { a6: "K", a7: "P", b5: "B", a8: "k" },
          highlight: ["b5", "a8"],
          note: "The bishop on b5 is on the a8 colour and controls the queening square.",
        },
      ],
      question: {
        prompt: "When is a bishop and rook pawn only a draw?",
        options: ["When the bishop does not control the promotion square", "When the pawn is on the seventh", "When the defender has a knight"],
        answer_index: 0,
        explain: "The wrong bishop cannot attack the promotion square or drive the king off it. Know this one before you trade into it.",
      },
    },
{
      id: "rook-behind-the-pawn",
      title: "Rook Behind the Pawn",
      summary: "The one square a rook wants in a pawn ending.",
      steps: [
        {
          text: "Put your rook behind a passed pawn. Behind your own, it pushes the pawn forward and keeps the whole file under control.",
          pieces: { g1: "K", a1: "R", a5: "P", h8: "k" },
          highlight: ["a1"],
          note: "The rook is behind the pawn it is helping.",
        },
        {
          text: "The defender's rook belongs behind the pawn too: there it attacks the pawn from the rear and has room to check the attacking king.",
          pieces: { g1: "K", a5: "P", a7: "r", h8: "k" },
          highlight: ["a7"],
          note: "The black rook sits behind White's passed pawn and never gets in its own way.",
        },
        {
          text: "In front of the pawn a rook has nothing to attack and blocks its own file. Behind is the only square that works.",
          pieces: { g1: "K", a8: "R", a5: "P", h7: "k" },
          highlight: ["a8"],
          note: "The rook on a8 is in front of the pawn: it has no target and the pawn cannot advance.",
        },
      ],
      question: {
        prompt: "Where does a rook belong in a pawn ending?",
        options: ["Behind the passed pawn", "In front of the passed pawn", "On the back rank"],
        answer_index: 0,
        explain: "Behind the pawn the rook is active: it pushes the pawn, attacks it from behind, and checks the king. In front, it only gets in the way.",
      },
    },
{
      id: "key-squares",
      title: "Key Squares",
      summary: "The pawn does not need the king behind it. It needs it in front.",
      steps: [
        {
          text: "In a king and pawn ending the pawn needs the king in front of it, not behind it. The squares two ranks ahead of the pawn are the key squares.",
          pieces: { e6: "K", e5: "P", e8: "k" },
          highlight: ["d7", "e7", "f7"],
          note: "White's king is in front of the pawn: d7, e7 and f7 are the key squares.",
        },
        {
          text: "Take one of them and the pawn cannot be stopped, whatever the defender does.",
          pieces: { d7: "K", e5: "P", f7: "k" },
          highlight: ["d7"],
          note: "The king on a key square: the pawn queens by force.",
        },
        {
          text: "Without the king in front, a lone pawn is only a draw. The defender puts its king in front and nothing can be done.",
          pieces: { e4: "P", e5: "K", e7: "k" },
          highlight: ["e7"],
          note: "The black king is in front of the pawn, so White cannot make progress.",
        },
      ],
      question: {
        prompt: "What does a passed pawn need to win?",
        options: ["Its king in front of it, on a key square", "Its king behind it", "Another pawn beside it"],
        answer_index: 0,
        explain: "The king in front clears the way. A pawn with its king behind it can be blocked forever by the defending king.",
      },
    },
{
      id: "distant-opposition",
      title: "Distant Opposition",
      summary: "Kings three or five squares apart: whoever moves gives way.",
      steps: [
        {
          text: "Opposition is the kings facing each other with an odd number of squares between them. Whoever has to move must give way.",
          pieces: { e1: "K", e5: "k" },
          turn: "w",
          highlight: ["e3", "e2"],
          note: "Three squares between the kings, and White to move: White must step aside.",
        },
        {
          text: "Distant opposition is the same idea at long range. It matters in pawn endings because the side that gives way loses the square it needed.",
          pieces: { e1: "K", e8: "k" },
          turn: "w",
          note: "Five squares between the kings: still opposition, and White still has to give way.",
        },
        {
          text: "Counting the squares between the kings before you trade into a king and pawn ending tells you who wins it.",
          pieces: { e3: "K", e5: "k" },
          turn: "b",
          highlight: ["e4"],
          note: "Black to move, one square between the kings: Black loses the square e4.",
        },
      ],
      question: {
        prompt: "Who is better off when the kings stand in opposition?",
        options: ["The side that does not have to move", "The side with the move", "Neither: it is always a draw"],
        answer_index: 0,
        explain: "The side to move has to give way. That is why opposition, near or distant, decides so many king and pawn endings.",
      },
    },
{
      id: "the-fortress",
      title: "The Fortress",
      summary: "Some positions cannot be broken down at all.",
      steps: [
        {
          text: "A fortress is a position where the weaker side cannot be broken down, even with a big material advantage. The defender covers every entry square and never has to move a pawn.",
          pieces: { a1: "K", a2: "P", c2: "k" },
          highlight: ["a1", "a2"],
          note: "White's king is in the corner behind a rook pawn, and Black's king cannot force it out.",
        },
        {
          text: "The defender's job is to keep the entry squares covered. A fortress usually breaks only when the defender is forced to move a pawn.",
          pieces: { g1: "K", g2: "P", h2: "P", e4: "k", e7: "r" },
          turn: "b",
          highlight: ["g2", "h2"],
          note: "King and two pawns on the kingside: there is no square for the black king to break through.",
        },
        {
          text: "This is why extra material is not enough. Before you believe you are winning, count the entry squares and check that the defender has a move to spare.",
          pieces: { g1: "K", g2: "P", h2: "P", e4: "k", e7: "r" },
          turn: "b",
          note: "Two entry squares, both covered. The extra rook changes nothing.",
        },
      ],
      question: {
        prompt: "What holds a fortress together?",
        options: ["Covering the entry squares, with a move in hand", "Trading every piece", "An extra pawn"],
        answer_index: 0,
        explain: "A fortress is a position where the stronger side has no way in. The defender keeps the entry squares covered and avoids running out of moves.",
      },
    },
    ],
};

export default topic;
