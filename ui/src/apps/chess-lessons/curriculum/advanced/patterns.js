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
