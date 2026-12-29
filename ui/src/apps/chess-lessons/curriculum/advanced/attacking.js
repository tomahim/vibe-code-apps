import { START_FEN } from "../helpers.js";

const topic = {
  id: "attacking-the-king",
  title: "Attacking the King",
  subtitle: "Bringing pieces to the king and breaking through",
  lessons: [
    // LESSONS
    {
      id: "attacking-the-uncastled-king",
      title: "Attacking the Uncastled King",
      summary: "A king in the centre is a target: open lines and get there first.",
      steps: [
        {
          text: "A king still on its starting square is a target. The pieces around it block each other, and the centre is where your pieces already are.",
          fen: START_FEN,
          moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5"],
          note: "Both sides are developed, neither king has castled. The next few moves decide who gets to attack.",
        },
        {
          text: "The fastest way in is a pawn break in the centre. Every pawn you trade opens a line, and the black king is standing on one of them.",
          fen: START_FEN,
          moves: ["e4", "e5", "Nf3", "Nc6", "d4", "exd4", "Nxd4"],
          note: "The Scotch opens the centre while the black king is still on e8.",
        },
        {
          text: "A piece pinned to the king cannot defend. Attack the pinned piece again with a pawn, and it falls or the position falls apart.",
          pieces: { e1: "R", e8: "k", e4: "n", c1: "K" },
          highlight: ["e4"],
          note: "The knight on e4 cannot move: behind it stands the king. A pawn to f3 or d3 wins it.",
        },
      ],
      question: {
        prompt: "What is the fastest way to punish a king that stays in the centre?",
        options: ["Trade queens early", "Open the centre and attack with your pieces", "Push the h-pawn"],
        answer_index: 1,
        explain: "Open lines are what an uncastled king cannot survive. Pawn breaks in the centre turn those lines into roads to the king.",
      },
    },
    {
      id: "the-greek-gift",
      title: "The Greek Gift",
      summary: "Bxh7+: the bishop sacrifice that drags the king out.",
      steps: [
        {
          text: "The Greek gift is the most common bishop sacrifice: the bishop takes h7, and the king is dragged out of its shelter.",
          pieces: { g1: "K", d3: "B", f3: "N", d1: "Q", g8: "k", f7: "p", g7: "p", h7: "p", f8: "r" },
          moves: ["Bxh7+"],
          note: "The bishop on d3 and the knight on f3 are the two pieces the sacrifice needs.",
        },
        {
          text: "The king has to take, and then the knight arrives on g5 with check. That check is the point: it buys the time to bring the queen to the attack.",
          pieces: { g1: "K", d3: "B", f3: "N", d1: "Q", g8: "k", f7: "p", g7: "p", h7: "p", f8: "r" },
          moves: ["Bxh7+", "Kxh7", "Ng5+"],
          note: "Bxh7+ Kxh7 Ng5+ and the king must move again.",
        },
        {
          text: "Next comes the queen on the h-file. Once the queen and knight are working together, the defenders usually cannot get back in time.",
          pieces: { g1: "K", h5: "Q", g5: "N", g8: "k", f7: "p", g7: "p", f8: "r" },
          highlight: ["h5", "g5"],
          note: "Queen on h5 and knight on g5: the king has no shelter and no defenders nearby.",
        },
      ],
      question: {
        prompt: "What makes the Greek gift work?",
        options: ["The queen attacks h7 by itself", "The sacrifice drags the king out and the knight arrives with check", "The rook lift on the third rank"],
        answer_index: 1,
        explain: "The bishop sacrifice is only the door. The check on g5 is what gives White the time to bring the queen to the h-file.",
      },
    },
    {
      id: "h-file-attack",
      title: "The h-file Attack",
      summary: "Open the file in front of the castled king and put the rooks on it.",
      steps: [
        {
          text: "A castled king on the kingside lives behind the h-pawn. Push the h-pawn and the file in front of the king becomes a road for your rooks.",
          pieces: { g1: "K", h5: "P", g8: "k", f7: "p", g7: "p", h7: "p" },
          highlight: ["h5"],
          note: "h4-h5 first: the pawn takes space and prepares hxg6 or h5-h6.",
        },
        {
          text: "With the file open, the rook comes to h1 and the queen to h5 or h6. Each piece you add is worth more than the pawn you spent.",
          pieces: { g1: "K", h1: "R", h5: "Q", g8: "k", f7: "p", g7: "p", h7: "p" },
          highlight: ["h1", "h5"],
          note: "Rook and queen on the h-file: the black king is the only piece holding the file.",
        },
        {
          text: "The last defender is usually the knight on f6, which covers h5 and g4. Trade it off or drive it away with e4-e5, and the file is yours.",
          pieces: { g1: "K", h1: "R", h5: "Q", g8: "k", f6: "n", g7: "p", h7: "p", e4: "P" },
          arrows: [["e4", "e5"]],
          note: "e4-e5 attacks the knight and opens the long diagonal at the same time.",
        },
      ],
      question: {
        prompt: "Why push the h-pawn at a castled king?",
        options: ["To open the h-file for the rooks and queen", "To win the h7 pawn", "To make room to castle queenside"],
        answer_index: 0,
        explain: "The pawn is not the point. The open file is: rooks and the queen on the h-file attack the squares around the king.",
      },
    },
    {
      id: "pawn-storms",
      title: "Pawn Storms",
      summary: "Opposite-side castling: the pawns lead the attack.",
      steps: [
        {
          text: "When the kings are castled on opposite sides, both sides attack with pawns. Each side pushes at the other king, and speed matters more than material.",
          pieces: { g1: "K", c8: "k", f2: "P", g2: "P", h2: "P", a7: "p", b7: "p", c7: "p" },
          highlight: ["f2", "g2", "h2"],
          note: "White attacks on the kingside, Black on the queenside. Both storms are coming.",
        },
        {
          text: "Push the pawn in front of the enemy king first: h4 and g4, then h5 and g5. Every trade opens a file for a rook.",
          pieces: { g1: "K", c8: "k", g4: "P", h4: "P", g7: "p", h7: "p", b7: "p" },
          arrows: [["h4", "h5"], ["g4", "g5"]],
          note: "Two pawns marching at the castled king: h5 and g5 come next.",
        },
        {
          text: "Do not stop to win a pawn on the other wing. Those moves are tempi the defender uses to bring his own pieces to the attack.",
          pieces: { g1: "K", c8: "k", h5: "P", g5: "P", g7: "p", h7: "p", a2: "P", b2: "P", a7: "p" },
          note: "The pawn on a7 can wait. The file in front of the black king cannot.",
        },
      ],
      question: {
        prompt: "What matters most when the kings are on opposite wings?",
        options: ["Winning material on the other wing", "Speed: opening a file for your rooks before the opponent does", "Trading queens"],
        answer_index: 1,
        explain: "In opposite-side castling positions the attacks are races. The side that opens a file first usually gets there first.",
      },
    },
  ],
};

export default topic;
