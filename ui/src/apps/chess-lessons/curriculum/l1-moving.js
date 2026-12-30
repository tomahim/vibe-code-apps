import { START_FEN } from "./helpers.js";

// Level 1, topic 1 - "How to Move the Pieces".
// Every lesson here follows its course video: the same board positions, the same
// moves in the same order, the same teaching points. The wording is our own.
export const howToMove = [
  {
    id: "king-and-the-goal",
    title: "The King and the Goal",
    summary: "One square in any direction, and the whole game is about him.",
    steps: [
      {
        text: "Chess is played on 64 squares with 32 pieces, and all of it points at one thing: checkmating the enemy king. Once the king is checkmated, the game is over.",
        fen: START_FEN,
      },
      {
        text: "The king is the most important piece on the board, but not the strongest. He moves one square at a time, in any direction.",
        pieces: { e4: "K" },
        show: "e4",
      },
      {
        text: "One square diagonally.",
        pieces: { e4: "K" },
        moves: ["Kd5"],
      },
      {
        text: "One square sideways.",
        pieces: { d5: "K" },
        moves: ["Ke5"],
      },
      {
        text: "Or one square diagonally the other way. Never two, and never a jump.",
        pieces: { e5: "K" },
        moves: ["Kf6"],
      },
      {
        text: "Both players start with the same army, king included: you have one, your opponent has one. You take turns, one move each, until the game ends.",
        pieces: { f6: "K", f8: "k" },
      },
    ],
    question: {
      prompt: "How far can a king move in one turn?",
      options: ["One square, in any direction", "Two squares straight ahead", "Anywhere on the board"],
      answer_index: 0,
      explain: "One square, in any direction. He is slow, which is why you spend the opening keeping him safe.",
    },
  },
  {
    id: "the-queen",
    title: "The Queen",
    summary: "Any distance, any direction, but never over a piece.",
    steps: [
      {
        text: "The king may be the most important piece, but the queen is the strongest. She moves any number of squares in any direction: forward, back, sideways, diagonal.",
        pieces: { e4: "Q" },
        show: "e4",
      },
      {
        text: "Up the long diagonal, as far as the board allows.",
        pieces: { e4: "Q" },
        moves: ["Qa8"],
      },
      {
        text: "Then right across the board.",
        pieces: { a8: "Q" },
        moves: ["Qh8"],
      },
      {
        text: "And all the way back down. One move each time.",
        pieces: { h8: "Q" },
        moves: ["Qh1"],
      },
      {
        text: "She does not have to go far: short moves count just as much.",
        pieces: { h1: "Q" },
        moves: ["Qg2"],
      },
      {
        text: "The one thing she cannot do is jump. Here the queen on a4 would like to reach a1, but the king on a2 is in the way.",
        pieces: { a4: "Q", a2: "K" },
        show: "a4",
        note: "The a-file is closed by the king, so a1 is out of reach for now.",
      },
      {
        text: "So she goes round: to d1 first.",
        pieces: { a4: "Q", a2: "K" },
        moves: ["Qd1"],
      },
      {
        text: "And only on the next turn down to a1.",
        pieces: { d1: "Q", a2: "K" },
        moves: ["Qa1"],
      },
    ],
    question: {
      prompt: "What is the one thing the queen cannot do?",
      options: ["Jump over another piece", "Move diagonally", "Move backwards"],
      answer_index: 0,
      explain: "She cannot jump. Any piece in her path stops her, which is why the king on a2 keeps her off a1.",
    },
  },
  {
    id: "the-rook",
    title: "The Rook",
    summary: "Any distance in straight lines: files and ranks only.",
    steps: [
      {
        text: "After the queen, the rook is the second most powerful piece. He moves up, down and to the sides as far as he likes, but only in straight lines.",
        pieces: { e4: "R" },
        show: "e4",
      },
      {
        text: "Like the queen, he cannot jump. Put a piece on e5 and the e-file above the rook is closed.",
        pieces: { e4: "R", e5: "q" },
        show: "e4",
        note: "The rook can take the piece on e5, but he cannot pass it.",
      },
      {
        text: "Straight up the file.",
        pieces: { e4: "R" },
        moves: ["Re8"],
      },
      {
        text: "Across to the corner.",
        pieces: { e8: "R" },
        moves: ["Rh8"],
      },
      {
        text: "All the way down the side.",
        pieces: { h8: "R" },
        moves: ["Rh1"],
      },
      {
        text: "And shorter moves are just as useful: one square, then one more.",
        pieces: { h1: "R" },
        moves: ["Rh2"],
      },
      {
        text: "One more.",
        pieces: { h2: "R" },
        moves: ["Rg2"],
      },
    ],
    question: {
      prompt: "Which squares can a rook reach in one move?",
      options: ["Any square in a straight line, as far as the edge", "Any square on a diagonal", "Any square one step away"],
      answer_index: 0,
      explain: "Straight lines only: along its file and along its rank, as far as the first piece in the way.",
    },
  },
  {
    id: "the-bishop",
    title: "The Bishop",
    summary: "Diagonals only, so he never changes colour.",
    steps: [
      {
        text: "The bishop moves as far as he wants, but only on diagonals, and he cannot jump. That means he stays on the colour he starts on for the whole game.",
        pieces: { d4: "B" },
        show: "d4",
        arrows: [
          ["d4", "a1"],
          ["d4", "h8"],
          ["d4", "a7"],
          ["d4", "h1"],
        ],
      },
      {
        text: "One move takes him from d4 to the far corner.",
        pieces: { d4: "B" },
        moves: ["Bh8"],
      },
      {
        text: "You get two bishops, one for each colour: the light-squared bishop travels only on light squares, the dark-squared bishop only on dark ones.",
        pieces: { b2: "B", f1: "B" },
        show: "b2",
      },
      {
        text: "The dark-squared bishop steps onto the longest dark diagonal on the board.",
        pieces: { b2: "B", f1: "B" },
        moves: ["Bh8"],
      },
      {
        text: "The light-squared bishop does the same on his own colour.",
        pieces: { f1: "B" },
        moves: ["Ba6"],
      },
      {
        text: "Notice that they never cross paths and never block each other: they are on opposite colours, so they make a good team.",
        pieces: { d4: "B", e4: "B" },
      },
    ],
    question: {
      prompt: "A bishop standing on a light square can reach…",
      options: ["only light squares, for the whole game", "any square on the board", "only the four corners"],
      answer_index: 0,
      explain: "Only light squares. A bishop never changes colour, which is why the pair covers both.",
    },
  },
  {
    id: "the-knight",
    title: "The Knight",
    summary: "Two squares and one to the side, and nothing gets in his way.",
    steps: [
      {
        text: "The knight is the only piece that does not move in a straight line. He goes two squares in one direction, then one square to the side: an L.",
        pieces: { d5: "N" },
        show: "d5",
      },
      {
        text: "Down two and one across.",
        pieces: { d5: "N" },
        moves: ["Ne3"],
      },
      {
        text: "And the same shape back.",
        pieces: { e3: "N" },
        moves: ["Nd5"],
      },
      {
        text: "Up two and one across.",
        pieces: { d5: "N" },
        moves: ["Ne7"],
      },
      {
        text: "Every move is that same L, and every move changes the colour of the square he stands on: light to dark, dark to light.",
        pieces: { e7: "N" },
        moves: ["Ng6"],
      },
      {
        text: "Two to the side, one down.",
        pieces: { g6: "N" },
        moves: ["Nf4"],
      },
      {
        text: "He is also the only piece that can jump. Nothing in his way stops him, not even his own king.",
        pieces: { d5: "N", d4: "K" },
        moves: ["Ne3"],
      },
    ],
    question: {
      fen: "8/8/8/3N4/8/8/8/8 w - - 0 1",
      prompt: "This is the board the video finishes on: one white knight on d5. How many squares can it reach from there?",
      options: ["Eight", "Six", "Four", "Two"],
      answer_index: 0,
      hint: "Count the squares two across and one up or down, then two up or down and one across.",
      explain: "Eight: b4, b6, c3, c7, e3, e7, f4 and f6. In the middle of the board a knight reaches its maximum.",
    },
  },
  {
    id: "the-pawn",
    title: "The Pawn",
    summary: "Forward only, two on the first move, and it captures diagonally.",
    steps: [
      {
        text: "Pawns are the humblest pieces and one of the most powerful: working together they are the soul of chess. They move straight forward, one square at a time, and never backwards.",
        pieces: { e2: "P" },
        show: "e2",
      },
      {
        text: "On their first move they may go two squares, as long as nothing is in the way.",
        pieces: { e2: "P" },
        moves: ["e4"],
        note: "Two squares is a choice, not an obligation.",
      },
      {
        text: "Pawns cannot jump, and they cannot capture straight ahead: once two pawns face each other like this, both are stuck.",
        pieces: { e4: "P", e5: "p" },
        show: "e4",
      },
      {
        text: "Pawns capture one square diagonally forward, and only one square, even on their first move. Nothing can stand in the way of that: a piece on either diagonal is fair game.",
        pieces: { e4: "P", d5: "n", f5: "r" },
        show: "e4",
        note: "The pawn on e4 can take either piece, but it cannot move forward.",
      },
      {
        text: "How many of these white pawns can move? The one on f2 is blocked straight away; the one on d2 can go one square but not two.",
        pieces: { d2: "P", f2: "P", d4: "p", f3: "p" },
        show: "d2",
      },
      {
        text: "So the answer is one pawn, one square.",
        pieces: { d2: "P", f2: "P", d4: "p", f3: "p" },
        moves: ["d3"],
      },
    ],
    question: {
      fen: "8/8/8/8/3p4/5p2/3P1P2/8 w - - 0 1",
      prompt: "This is the position at the end of the video. Only one of White's pawns has a move, and it has only one square to go to. Play it.",
      answer: "d3",
      hint: "Check each pawn: is the square in front of it free, and is the square two ahead free as well?",
      explain: "d3. The pawn on f2 is blocked by the black pawn on f3, and d2 can only go one square because the black pawn on d4 stops it going two.",
    },
  },
  {
    id: "pawn-promotion",
    title: "Pawn Promotion",
    summary: "Reach the last rank and the pawn becomes another piece.",
    steps: [
      {
        text: "Pawns are the only pieces that cannot move backwards, so what happens when one reaches the far side? It is promoted: you trade it for another piece.",
        pieces: { a7: "P" },
        show: "a7",
      },
      {
        text: "A knight, a bishop, a rook or the queen. It cannot stay a pawn and it cannot become a king. Nearly always you take the queen.",
        pieces: { a7: "P" },
        moves: ["a8=Q"],
      },
      {
        text: "The new piece does not have to be one that was already captured: every pawn can become a queen, so you can end up with two.",
        pieces: { e7: "P", d1: "Q" },
        moves: ["e8=Q"],
        note: "Two queens on the board is an enormous amount of force.",
      },
      {
        text: "Black promotes in the same way, and here too the queen is the piece you want.",
        pieces: { c7: "P", e2: "p" },
        turn: "b",
        moves: ["e1=Q"],
      },
    ],
    question: {
      prompt: "What can a pawn NOT become when it promotes?",
      options: ["A king", "A queen", "A knight"],
      answer_index: 0,
      explain: "Never a king. Queen, rook, bishop or knight: those are the four choices.",
    },
  },
  {
    id: "setting-up-the-board",
    title: "Setting Up the Board",
    summary: "Light square on the right, queen on her own colour.",
    steps: [
      {
        text: "Before a single piece goes on, turn the board so that a light square sits in the bottom right-hand corner: white on the right.",
        pieces: {},
        highlight: ["h1"],
      },
      {
        text: "Start with the pawns, all eight on the second rank. Rank is the word for row.",
        pieces: { a2: "P", b2: "P", c2: "P", d2: "P", e2: "P", f2: "P", g2: "P", h2: "P" },
      },
      {
        text: "And the same eight for your opponent, on the other side of the board.",
        pieces: {
          a2: "P", b2: "P", c2: "P", d2: "P", e2: "P", f2: "P", g2: "P", h2: "P",
          a7: "p", b7: "p", c7: "p", d7: "p", e7: "p", f7: "p", g7: "p", h7: "p",
        },
      },
      {
        text: "Rooks go in the corners.",
        pieces: {
          a2: "P", b2: "P", c2: "P", d2: "P", e2: "P", f2: "P", g2: "P", h2: "P",
          a7: "p", b7: "p", c7: "p", d7: "p", e7: "p", f7: "p", g7: "p", h7: "p",
          a1: "R", h1: "R", a8: "r", h8: "r",
        },
        highlight: ["a1", "h1", "a8", "h8"],
      },
      {
        text: "Knights next to the rooks: they stand on the b and g files. File is the word for column.",
        pieces: {
          a2: "P", b2: "P", c2: "P", d2: "P", e2: "P", f2: "P", g2: "P", h2: "P",
          a7: "p", b7: "p", c7: "p", d7: "p", e7: "p", f7: "p", g7: "p", h7: "p",
          a1: "R", h1: "R", a8: "r", h8: "r",
          b1: "N", g1: "N", b8: "n", g8: "n",
        },
      },
      {
        text: "Bishops next to the knights.",
        pieces: {
          a2: "P", b2: "P", c2: "P", d2: "P", e2: "P", f2: "P", g2: "P", h2: "P",
          a7: "p", b7: "p", c7: "p", d7: "p", e7: "p", f7: "p", g7: "p", h7: "p",
          a1: "R", h1: "R", a8: "r", h8: "r",
          b1: "N", g1: "N", b8: "n", g8: "n",
          c1: "B", f1: "B", c8: "b", f8: "b",
        },
      },
      {
        text: "Now the king and queen. It matters where they go: the queen always starts on her own colour, so the white queen takes the light square and the black queen the dark one.",
        pieces: {
          a2: "P", b2: "P", c2: "P", d2: "P", e2: "P", f2: "P", g2: "P", h2: "P",
          a7: "p", b7: "p", c7: "p", d7: "p", e7: "p", f7: "p", g7: "p", h7: "p",
          a1: "R", h1: "R", a8: "r", h8: "r",
          b1: "N", g1: "N", b8: "n", g8: "n",
          c1: "B", f1: "B", c8: "b", f8: "b",
          d1: "Q", d8: "q",
        },
        highlight: ["d1", "d8"],
      },
      {
        text: "The kings take the last two squares. The board is set, and by tradition White moves first.",
        fen: START_FEN,
        highlight: ["e1", "e8"],
      },
    ],
    question: {
      prompt: "Where does the white queen start?",
      options: ["d1, a light square", "e1, next to the king", "c1, a dark square"],
      answer_index: 0,
      explain: "d1, on her own colour. The queen always starts on the colour she plays on.",
    },
  },
];
