// Level 4, topic 4 - "Endgame Essentials".
// Positions and moves taken from the course videos board frames.
const lessons = [
  {
    id: "endgame-principles",
    title: "Endgame Principles",
    summary: "Don't rush, activate the king, and put your rooks behind passed pawns.",
    steps: [
      { text: "Endgames have their own rules. The first one the video gives is the simplest: do not rush. White is winning here, with pawns on a6 and b5 and a bishop against a bishop, and the temptation is to push a pawn at once.", fen: "kb6/8/P7/1P6/1B1K4/8/8/8 w - - 0 1" },
      { text: "And this is what happens when you do. The pawn goes to b6, and Black has a resource that turns a win into a draw: the bishop comes to a7 and offers itself for the b-pawn. If White takes, the a-pawn falls and the position is a dead draw with the wrong bishop and a rook pawn.", fen: "kb6/8/P7/1P6/1B1K4/8/8/8 w - - 0 1", moves: ["b6"] },
      { text: "The video's advice is to improve everything first: bring the king up, put the bishop on a better diagonal, and only push the pawn when the opponent has no counterplay left. A winning endgame is won by not allowing the one trick that saves the game.", fen: "kb6/8/PP6/8/1B1K4/8/8/8 b - - 0 1" },
      {
        text: "Black's resource is Ba7. The bishop blockades the pawn from the side and attacks it at the same time, the white king is too far away to defend b6, and the win is gone: this is the position the video shows as a draw.",
        fen: "kb6/8/PP6/8/1B1K4/8/8/8 b - - 0 1",
        moves: ["Ba7"],
      },
      {
        text: "So White improves first. The king walks towards the corner and the bishop does not move at all: the pawn break is only worth playing when the king is there to support it.",
        fen: "kb6/8/P7/1P6/1B1K4/8/8/8 w - - 0 1",
        moves: ["Kd5"],
      },
      {
        text: "The black bishop has to keep an eye on the b-pawn, and there is nothing better for it than to swing round the back.",
        fen: "kb6/8/P7/1P1K4/1B6/8/8/8 b - - 1 1",
        moves: ["Bg3"],
      },
      {
        text: "The king reaches c6, where it covers b6 and b7 both.",
        fen: "k7/8/P7/1P1K4/1B6/6b1/8/8 w - - 2 2",
        moves: ["Kc6"],
      },
      {
        text: "The bishop tries the other diagonal.",
        fen: "k7/8/P1K5/1P6/1B6/6b1/8/8 b - - 3 2",
        moves: ["Bf2"],
      },
      {
        text: "One move still has to come first. The bishop goes to c5 and offers the trade, because if Black ever gets to take on b6 the ending is the same dead draw as before. Black declines with Bg3, and only now does b6 work: the king on c6 defends the pawn the bishop was attacking. Same move as at the start, one king move and one bishop move later, and this time it wins.",
        fen: "k7/8/P1K5/1P6/1B6/8/5b2/8 w - - 4 3",
        moves: ["Bc5", "Bg3", "b6"],
      },
      {
        text: "The second position has connected passed pawns on both sides, so it looks like a straight race. Before pushing anything, the question to ask is what the opponent wants to do. Black would like to play a4, or bring the knight to c6 or d7, and all three of those moves end up on the same diagonal, the one running from a4 to e8.",
        fen: "1n4k1/8/1p6/p7/6P1/7P/7K/5B2 w - - 0 1",
      },
      {
        text: "So White takes that diagonal away with Bb5. Black's counterplay never happens, and now the plan of walking the king up in front of the pawns is the only plan on the board. Stopping the opponent's idea first makes your own idea stronger.",
        fen: "1n4k1/8/1p6/p7/6P1/7P/7K/5B2 w - - 0 1",
        moves: ["Bb5"],
      },
      {
        text: "The third position looks fine for White: the bishop on c5 is active and Black's knight has no good square. But the endgame rule that decides it is that the king is a piece. White's king is still tucked in the corner and the a3 pawn has nothing defending it, while the black king has a clear road to it.",
        fen: "6k1/7p/p1n3p1/1pB2p2/1P3P2/P7/6PP/7K b - - 0 1",
      },
      {
        text: "Black starts the march. The king is not needed on the kingside any more, so it walks towards the only weakness on the board.",
        fen: "6k1/7p/p1n3p1/1pB2p2/1P3P2/P7/6PP/7K b - - 0 1",
        moves: ["Kf7"],
      },
      {
        text: "White tries to bring the king over to help, but it is a race White cannot win: the black king is four moves from the pawn and the white king is five.",
        fen: "6k1/7p/p1n3p1/1pB2p2/1P3P2/P7/6PP/7K b - - 0 1",
        moves: ["Kf7", "Kg1", "Ke6", "Kf2", "Kd5"],
      },
      {
        text: "The king arrives, the a3 pawn falls, and with it the game. That is what an active king is worth in an endgame.",
        fen: "6k1/7p/p1n3p1/1pB2p2/1P3P2/P7/6PP/7K b - - 0 1",
        moves: ["Kf7", "Kg1", "Ke6", "Kf2", "Kd5", "Ke3", "Kc4", "Kd2", "Kb3"],
      },
      {
        text: "White's other try is to defend the pawn with the bishop. It holds for a while, but the black king simply keeps coming: it attacks the bishop, forces it to a worse square, and then takes the pawn anyway, and it also covers c1 so the bishop cannot come back to defend.",
        fen: "6k1/7p/p1n3p1/1pB2p2/1P3P2/P7/6PP/7K b - - 0 1",
        moves: ["Kf7", "Kg1", "Ke6", "Kf2", "Kd5", "Be3", "Kc4", "Bc1", "Kb3", "Ke2", "Kc2", "Bd2", "Kb2"],
      },
      {
        text: "The fourth position is the classic rook-and-pawn shape. White's pawn is one square from promoting, and the rook is sitting in front of it. That is the wrong place for it: the rook blocks its own pawn, has almost no squares, and has to spend the rest of the game defending it.",
        fen: "6R1/1k4P1/8/r7/8/7K/8/8 b - - 0 1",
      },
      {
        text: "Black's first move is the idea the whole example is about: the rook goes behind the pawn, to g5. Now the white rook cannot step aside to let the pawn through, because the pawn would be hanging.",
        fen: "6R1/1k4P1/8/r7/8/7K/8/8 b - - 0 1",
        moves: ["Rg5"],
      },
      {
        text: "The king comes up to escort the pawn, and the rook goes as far away from it as it can on the same file, to g1. Distance is what gives the rook room to check later.",
        fen: "6R1/1k4P1/8/r7/8/7K/8/8 b - - 0 1",
        moves: ["Rg5", "Kh4", "Rg1"],
      },
      {
        text: "Now Black waits. This is the part that is easy to get wrong: the rook shuffles between g1 and g2, and the king stays on b7 or a7. Bringing the king towards the pawn with Kc7 would lose on the spot, because Ra8 wins: the pawn promotes next move, and if the rook takes on g7 the skewer Ra7+ wins the rook.",
        fen: "6R1/1k4P1/8/r7/8/7K/8/8 b - - 0 1",
        moves: ["Rg5", "Kh4", "Rg1", "Kh5", "Rg2"],
      },
      {
        text: "Once the king goes to h6 to protect the pawn, the checks begin: Rh2+, and after the king steps to g6, Rg2+ drives it further. The rook shadows the king along the f-file, and the moment the king leaves the pawn, the rook returns to g2. The white rook can never leave the promotion square, so nothing can progress: a draw, with a rook that is a whole rank behind the pawn.",
        fen: "6R1/1k4P1/8/r7/8/7K/8/8 b - - 0 1",
        moves: ["Rg5", "Kh4", "Rg1", "Kh5", "Rg2", "Kh6", "Rh2+", "Kg6", "Rg2+", "Kf7", "Rf2+", "Ke7", "Rg2"],
      },
      {
        text: "The last position is the same ending with one difference that decides it: now the defending rook is in front of the pawn and the attacking rook is behind it. The rook in front has no room. It has to stay in contact with the pawn, which means it has almost no squares, and the king has to look after it.",
        fen: "4k3/6r1/6P1/7K/8/8/6R1/8 w - - 0 1",
      },
      {
        text: "White simply brings the king up to h6. The pawn is protected, the rook is free behind it, and Black has to find something for the rook to do.",
        fen: "4k3/6r1/6P1/7K/8/8/6R1/8 w - - 0 1",
        moves: ["Kh6"],
      },
      {
        text: "If Black tries to hold the rook with the king, Rf2+ wins: the king has to stay next to its rook, so it goes to g8, and then Ra2 threatens mate on a8 with nothing to stop it.",
        fen: "4k3/6r1/6P1/7K/8/8/6R1/8 w - - 0 1",
        moves: ["Kh6", "Kf8", "Rf2+", "Kg8", "Ra2"],
      },
      {
        text: "If the rook retreats instead, the king walks forward and the rook simply runs out of squares to defend the pawn from.",
        fen: "4k3/6r1/6P1/7K/8/8/6R1/8 w - - 0 1",
        moves: ["Kh6", "Rg8", "Kh7"],
      },
      {
        text: "And shuffling the rook to g8 and then f8 does not save it either: the king walks to h7 and the simplest move of all finishes the job, the pawn stepping to g7. A rook in front of a passed pawn is a rook with nowhere to go, which is why both sides want theirs behind it.",
        fen: "4k3/6r1/6P1/7K/8/8/6R1/8 w - - 0 1",
        moves: ["Kh6", "Rg8", "Kh7", "Rf8", "g7"],
      },
    ],
    question: {
      "prompt": "What is the first rule of a winning endgame?",
      "options": [
        "Do not rush: improve everything before you commit",
        "Push the passed pawn at once",
        "Trade every piece you can"
      ],
      "answer_index": 0,
      "explain": "Rushing gives the defender the one resource that saves the game. Improve the king and the pieces first, then push."
    },
  },
  {
    id: "common-rook-endgames",
    title: "Common Rook Endgames",
    summary: "Rook against a pawn: cut the king off, or get behind the pawn.",
    steps: [
      { text: "Rook against a pawn is the most common ending in chess, and the result usually depends on one idea: the rook has to attack the pawn from behind, and the king has to be cut off from it.", fen: "8/8/8/6P1/8/5K2/8/2r5 w - - 0 1" },
      { text: "White brings the king up to escort the pawn. The king and the pawn have to travel together; a pawn that runs ahead of its king is lost.", fen: "8/8/8/6P1/8/5K2/8/2r5 w - - 0 1", moves: ["Kf4"] },
      { text: "Black cuts the king off along the fifth rank. This is the drawing method: keep the rook in front of the pawn, and keep the king away from it.", fen: "8/8/8/6P1/5K2/8/8/2r5 b - - 1 1", moves: ["Rc5"] },
      { text: "White pushes.", fen: "8/8/8/2r3P1/5K2/8/8/8 w - - 2 2", moves: ["g6"] },
      { text: "Black keeps the rook in front of the pawn, one rank at a time.", fen: "8/8/6P1/2r5/5K2/8/8/8 b - - 0 2", moves: ["Rc6"] },
      { text: "White pushes again.", fen: "8/8/2r3P1/8/5K2/8/8/8 w - - 1 3", moves: ["g7"] },
      { text: "And the rook comes back with check, which is the point of the method. The king has to move, the pawn is left alone, and the rook takes it. That is why rook endings are drawn so often: the defender only needs this one idea.", fen: "8/6P1/2r5/8/5K2/8/8/8 b - - 0 3", moves: ["Rf6+"] },
    ],
    question: {
      "prompt": "How does the rook draw against a lone pawn?",
      "options": [
        "Stay in front of the pawn and cut the king off",
        "Attack the king",
        "Trade itself for the pawn at once"
      ],
      "answer_index": 0,
      "explain": "The rook stays in front of the pawn and checks the king from behind it. The king can never escort the pawn, and the pawn falls."
    },
  },
  {
    id: "king-opposition",
    title: "King Opposition",
    summary: "Two kings facing each other with one square between them: whoever must move, loses ground.",
    steps: [
      { text: "Opposition is the whole theory of king and pawn endings. The kings face each other with one square between them, and the side that has to move must give way. Here White has the pawn and wants to reach one of the three key squares in front of it.", fen: "8/3k4/8/3K4/3P4/8/8/8 w - - 0 1" },
      { text: "White takes the opposition. Black has to move, so Black must step aside, and White's king gets to a key square.", fen: "8/3k4/8/3K4/3P4/8/8/8 w - - 0 1", moves: ["Ke5"] },
      { text: "Black retreats, keeping in front of the pawn for as long as possible.", fen: "8/3k4/8/4K3/3P4/8/8/8 b - - 1 1", moves: ["Ke7"] },
      { text: "And White pushes the pawn with the king in front of it. That is the winning method: the king leads, the pawn follows, and the opposition decides who gets to the key square first.", fen: "8/4k3/8/4K3/3P4/8/8/8 w - - 2 2", moves: ["d5"] },
    ],
    question: {
      "prompt": "Who benefits from the opposition?",
      "options": [
        "The side that does not have to move",
        "The side with the pawn",
        "The side with more space"
      ],
      "answer_index": 0,
      "explain": "The kings face each other, so the side that must move has to give ground. Having the opposition means your opponent has to move."
    },
  },
  {
    id: "zugzwang",
    title: "Zugzwang",
    summary: "When every move makes the position worse, and you still have to move.",
    steps: [
      { text: "Zugzwang is the strange situation where you would be fine if you could pass, but you have to move. Here the kings and pawns are locked together, and whoever has to move must give something up.", fen: "8/8/8/5Kp1/6Pk/8/8/8 w - - 0 1" },
      { text: "White steps back, and that is the losing move: the king can no longer defend the g4 pawn.", fen: "8/8/8/5Kp1/6Pk/8/8/8 w - - 0 1", moves: ["Ke4"] },
      { text: "Black takes it, and the pawn ending is won for Black. The lesson is not this move but the idea: in an endgame, the obligation to move is itself a weakness, and you can win by taking every square away from your opponent.", fen: "8/8/8/6p1/4K1Pk/8/8/8 b - - 1 1", moves: ["Kxg4"] },
      { text: "The second position is the pure version. Black's king is stuck in the corner, White's king and pawn are on the sixth and seventh, and Black has one pawn move left on the queenside.", fen: "7k/8/1p4KP/p7/P7/8/8/8 w - - 0 1" },
      { text: "White plays the waiting move. Black's king cannot move, and Black's pawn move loses the pawn race, so Black is in zugzwang: every legal move loses.", fen: "7k/8/1p4KP/p7/P7/8/8/8 w - - 0 1", moves: ["h7"] },
    ],
    question: {
      "prompt": "What is zugzwang?",
      "options": [
        "Being forced to move when every move is bad",
        "Being a pawn down",
        "Having no legal moves at all"
      ],
      "answer_index": 0,
      "explain": "Zugzwang is having to move when any move makes things worse. Having no legal move at all is stalemate, which is a draw."
    },
  },
  {
    id: "opposite-coloured-bishops",
    title: "Opposite-Coloured Bishops",
    summary: "Bishops that never meet: draws that should be lost, and mates that come from nowhere.",
    steps: [
      { text: "When the bishops are on opposite colours they can never attack each other, and that changes everything. Endgames that look lost become drawn, and attacks that look impossible become mating attacks. Here White is winning, but only with the right idea.", fen: "k1K5/p7/P2p4/1PbPp3/5p2/6p1/8/5B2 w - - 0 1" },
      { text: "The bishop takes the long light-squared diagonal. Notice what it does: it watches the black pawn on g3 and it points at the a8 corner where the black king lives.", fen: "k1K5/p7/P2p4/1PbPp3/5p2/6p1/8/5B2 w - - 0 1", moves: ["Bh3"] },
      { text: "Black pushes the pawn, threatening to promote.", fen: "k1K5/p7/P2p4/1PbPp3/5p2/6pB/8/8 b - - 1 1", moves: ["g2"] },
      { text: "And White ignores it. The bishop goes to d7, and the threat is Bc6 mate, because the dark-squared bishop on c5 cannot defend a single light square.", fen: "k1K5/p7/P2p4/1PbPp3/5p2/7B/6p1/8 w - - 0 2", moves: ["Bd7"] },
      { text: "Black promotes, a move too late.", fen: "k1K5/p2B4/P2p4/1PbPp3/5p2/8/6p1/8 b - - 1 2", moves: ["g1=Q"] },
      { text: "And White mates anyway. A new queen on the board and it does not matter, because the dark-squared bishop was never able to cover the light squares around its own king.", fen: "k1K5/p2B4/P2p4/1PbPp3/5p2/8/8/6q1 w - - 0 3", moves: ["Bc6#"] },
    ],
    question: {
      "prompt": "Why are opposite-coloured bishops so drawish in endgames?",
      "options": [
        "Each bishop can never defend the squares the other attacks",
        "They are weaker than same-coloured bishops",
        "They cannot be traded"
      ],
      "answer_index": 0,
      "explain": "One bishop covers only light squares and the other only dark ones, so a defender can hold positions that would be lost with the bishops on the same colour."
    },
  },
];

const topic = {
  id: "endgame-essentials",
  title: "Endgame Essentials",
  subtitle: "Technique you need before the endgame arrives",
  lessons,
};

export default topic;
