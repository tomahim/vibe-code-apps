const topic = {
  id: "advanced-endgames",
  title: "Advanced Endgames",
  subtitle: "Technique in the endings that decide games",
  lessons: [
    {
      "id": "lucena-position",
      "title": "Lucena Position",
      "summary": "The rook and pawn ending every player has to know: the rook goes to the fourth rank, the king walks out, and the bridge takes the checks.",
      "steps": [
        {
          "text": "White is a pawn away from winning, but the white king is standing on the promotion square, so the pawn cannot move yet. The black king sits in front of the pawn and the black rook waits behind it. The first thing to try is the check on the seventh rank, to see whether it gets anywhere.",
          "fen": "3K4/3P1k2/8/8/8/8/2r5/4R3 w - - 0 1",
          "moves": [
            "Re7+"
          ]
        },
        {
          "text": "The black king simply steps to f8, back in front of the pawn. The check bought nothing: the white rook has to move again and the king returns.",
          "fen": "3K4/3PRk2/8/8/8/8/2r5/8 b - - 1 1",
          "moves": [
            "Kf8"
          ]
        },
        {
          "text": "Nothing has changed, so White starts the same position again, this time with the check that pushes the black king off the f-file.",
          "fen": "3K4/3P1k2/8/8/8/8/2r5/4R3 w - - 0 1",
          "moves": [
            "Rf1+"
          ]
        },
        {
          "text": "Now the black king has a real choice, and both options are bad. Stepping to the sixth rank lets the white king go to e8 and the pawn promotes behind it, so the king has to give up the f-file.",
          "fen": "3K4/3P1k2/8/8/8/8/2r5/5R2 b - - 1 1",
          "moves": [
            "Kg7"
          ]
        },
        {
          "text": "With the black king on g7, the move that makes the whole position work: the rook goes to the fourth rank.",
          "fen": "3K4/3P2k1/8/8/8/8/2r5/5R2 w - - 2 2",
          "moves": [
            "Rf4"
          ]
        },
        {
          "text": "This is the bridge. The rook is on the rank the white king will need when the checks start, and it is far enough from the black king to be safe. Black has nothing better than to go behind the pawn.",
          "fen": "3K4/3P2k1/8/8/5R2/8/2r5/8 b - - 3 2",
          "moves": [
            "Rc1"
          ]
        },
        {
          "text": "The black rook goes to c1. The white king now steps out from in front of its pawn, which is the only way the pawn will ever move.",
          "fen": "3K4/3P2k1/8/8/5R2/8/8/2r5 w - - 4 3",
          "moves": [
            "Ke7"
          ]
        },
        {
          "text": "The moment the king leaves the pawn, the black rook checks it from the side. This is why the white rook had to go to the fourth rank first.",
          "fen": "8/3PK1k1/8/8/5R2/8/8/2r5 b - - 5 3",
          "moves": [
            "Re1+"
          ]
        },
        {
          "text": "The king walks down the board, staying next to the pawn so that it is never left alone.",
          "fen": "8/3PK1k1/8/8/5R2/8/8/4r3 w - - 6 4",
          "moves": [
            "Kd6"
          ]
        },
        {
          "text": "Another check from behind. The black rook follows the king down the file.",
          "fen": "8/3P2k1/3K4/8/5R2/8/8/4r3 b - - 7 4",
          "moves": [
            "Rd1+"
          ]
        },
        {
          "text": "The king comes back in front of the pawn, where it is protected and where the pawn is still guarded.",
          "fen": "8/3P2k1/3K4/8/5R2/8/8/3r4 w - - 8 5",
          "moves": [
            "Ke6"
          ]
        },
        {
          "text": "The checks continue, and each one only helps the white king down the board.",
          "fen": "8/3P2k1/4K3/8/5R2/8/8/3r4 b - - 9 5",
          "moves": [
            "Re1+"
          ]
        },
        {
          "text": "The king steps to d5, and now the rook on f4 is exactly where it needs to be.",
          "fen": "8/3P2k1/4K3/8/5R2/8/8/4r3 w - - 10 6",
          "moves": [
            "Kd5"
          ]
        },
        {
          "text": "One more check down the d-file.",
          "fen": "8/3P2k1/8/3K4/5R2/8/8/4r3 b - - 11 6",
          "moves": [
            "Rd1+"
          ]
        },
        {
          "text": "The rook steps in front of the king and takes the check itself. That is the bridge: the white king is shielded, the pawn is still guarded, and on the next move it promotes.",
          "fen": "8/3P2k1/8/3K4/5R2/8/8/3r4 w - - 12 7",
          "moves": [
            "Rd4"
          ]
        },
        {
          "text": "The pawn on d7 is protected by the rook on d4 and the black rook has no way to stop it. This is the Lucena position: once the bridge is built, the pawn wins the game.",
          "fen": "8/3P2k1/8/3K4/3R4/8/8/3r4 b - - 13 7"
        },
        {
          "text": "Back to the position after the rook check, to see the other side of the story. If the black king goes to g6 instead, it is heading for g5 to attack the rook on the fourth rank.",
          "fen": "3K4/3P1k2/8/8/8/8/2r5/5R2 b - - 1 1",
          "moves": [
            "Kg6"
          ]
        },
        {
          "text": "The king is no longer on f7, so the eighth rank is free. The white rook goes there, and the black king cannot get back in front of the pawn without allowing the white king to e8.",
          "fen": "3K4/3P4/6k1/8/8/8/2r5/5R2 w - - 2 2",
          "moves": [
            "Rf8"
          ]
        },
        {
          "text": "Black has to return, and White plays the same bridge move anyway: the rook comes back to the fourth rank and the winning method is the one already shown.",
          "fen": "3K1R2/3P4/6k1/8/8/8/2r5/8 b - - 3 2",
          "moves": [
            "Kg7"
          ]
        },
        {
          "text": "The bridge is in place and the black king is back where it started. Whatever Black tries from here, the white king walks out, the checks come, and the rook on the fourth rank shields it.",
          "fen": "3K1R2/3P2k1/8/8/8/8/2r5/8 w - - 4 3",
          "moves": [
            "Rf4"
          ]
        }
      ],
      "question": {
        "prompt": "What is the point of putting the rook on the fourth rank in the Lucena position?",
        "options": [
          "It shields the white king from the checks once the king leaves the pawn",
          "It attacks the black king from behind",
          "It stops the black rook from reaching the eighth rank"
        ],
        "answer_index": 0,
        "explain": "The rook on the fourth rank is the bridge: the king walks out from in front of the pawn, the black rook checks from behind, and the white rook steps between them on the fourth rank. With the king shielded and the pawn guarded, the pawn promotes."
      }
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
