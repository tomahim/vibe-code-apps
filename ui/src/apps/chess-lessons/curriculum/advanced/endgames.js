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
      "id": "philidor-position",
      "title": "Philidor Position",
      "summary": "The drawing method with a rook and pawn against a rook: the king in front of the pawn, the rook on the third rank, and the checks from the first rank once the pawn moves.",
      "steps": [
        {
          "text": "Defending a rook and pawn against a rook is hard, and this is the position that shows why. Black's king is doing its job, standing on the promotion square of the pawn, but the rook on g8 is doing nothing at all. It is Black to move and there is no way to save this.",
          "fen": "4k1r1/7R/3KP3/8/8/8/8/8 b - - 0 1"
        },
        {
          "text": "The natural try is to activate the rook, sending it to the first rank to start checking the white king.",
          "fen": "4k1r1/7R/3KP3/8/8/8/8/8 b - - 0 1",
          "moves": [
            "Rg1"
          ]
        },
        {
          "text": "It does not work: the white rook goes to the eighth rank with check. The black rook has to come straight back to block on g8, and White still has Ra7 with mate on the next move.",
          "fen": "4k3/7R/3KP3/8/8/8/8/6r1 w - - 1 2",
          "moves": [
            "Rh8+"
          ]
        },
        {
          "text": "The only legal move: the rook returns to g8 to block the check.",
          "fen": "4k2R/8/3KP3/8/8/8/8/6r1 b - - 2 2",
          "moves": [
            "Rg8"
          ]
        },
        {
          "text": "The rook is back where it started, but White has the move and Ra7 decides. A passive rook on the back rank is what loses this ending, and that is the whole point of the defence that follows.",
          "fen": "4k1r1/7R/3KP3/8/8/8/8/8 w - - 3 2"
        },
        {
          "text": "Now the same ending with the black rook playing properly. White is a pawn up, the rook is on the seventh rank and the king is active, yet this is a draw with the right defence. The first job is the same as in every rook ending: the king stays in front of the pawn. The second job is the move to find here. Where does the rook belong?",
          "fen": "4k1r1/7R/8/3KP3/8/8/8/8 b - - 0 1",
          "moves": [
            "Rg6"
          ]
        },
        {
          "text": "The third rank defence. The rook on g6 is active, it covers the squares in front of the white king, and it stops the king from advancing. The idea is to make White push the pawn, because then the white king can no longer get in front of it.",
          "fen": "4k3/7R/6r1/3KP3/8/8/8/8 w - - 1 2"
        },
        {
          "text": "White refuses to push the pawn and waits instead, with the rook on a7. The rule is simple: keep the rook on your third rank until the pawn moves.",
          "fen": "4k3/7R/6r1/3KP3/8/8/8/8 w - - 1 2",
          "moves": [
            "Ra7"
          ]
        },
        {
          "text": "So Black waits as well, moving the rook along the rank to h6.",
          "fen": "4k3/R7/6r1/3KP3/8/8/8/8 b - - 2 2",
          "moves": [
            "Rh6"
          ]
        },
        {
          "text": "White tries the king instead, stepping across to e4.",
          "fen": "4k3/R7/7r/3KP3/8/8/8/8 w - - 3 3",
          "moves": [
            "Ke4"
          ]
        },
        {
          "text": "The rook comes back to g6. It is the same third rank, and the white king still cannot pass.",
          "fen": "4k3/R7/7r/4P3/4K3/8/8/8 b - - 4 3",
          "moves": [
            "Rg6"
          ]
        },
        {
          "text": "The white king goes to f5, still hoping the rook will leave the sixth rank.",
          "fen": "4k3/R7/6r1/4P3/4K3/8/8/8 w - - 5 4",
          "moves": [
            "Kf5"
          ]
        },
        {
          "text": "It does not leave the rank: the rook slides along it to b6. Keeping the Philidor simple means staying on that rank.",
          "fen": "4k3/R7/6r1/4PK2/8/8/8/8 b - - 6 4",
          "moves": [
            "Rb6"
          ]
        },
        {
          "text": "Checking the black king is no help to White, because the black king always has e7 or e8 in front of the pawn. So White finally pushes the pawn to e6.",
          "fen": "4k3/R7/1r6/4PK2/8/8/8/8 w - - 7 5",
          "moves": [
            "e6"
          ]
        },
        {
          "text": "This is the moment Black has been waiting for, and the only moment the rook leaves the third rank: the pawn is now on the same rank as the rook, so the rook goes to the first rank.",
          "fen": "4k3/R7/1r2P3/5K2/8/8/8/8 b - - 0 5",
          "moves": [
            "Rb1"
          ]
        },
        {
          "text": "White brings the king up to f6, threatening mate on the move.",
          "fen": "4k3/R7/4P3/5K2/8/8/8/1r6 w - - 1 6",
          "moves": [
            "Kf6"
          ]
        },
        {
          "text": "The rook checks from the first rank, and now the white king cannot hide in front of its own pawn.",
          "fen": "4k3/R7/4PK2/8/8/8/8/1r6 b - - 2 6",
          "moves": [
            "Rf1+"
          ]
        },
        {
          "text": "The king steps aside.",
          "fen": "4k3/R7/4PK2/8/8/8/8/5r2 w - - 3 7",
          "moves": [
            "Ke5"
          ]
        },
        {
          "text": "The rook shadows it: another check, from the side.",
          "fen": "4k3/R7/4P3/4K3/8/8/8/5r2 b - - 4 7",
          "moves": [
            "Re1+"
          ]
        },
        {
          "text": "The king keeps walking.",
          "fen": "4k3/R7/4P3/4K3/8/8/8/4r3 w - - 5 8",
          "moves": [
            "Kd5"
          ]
        },
        {
          "text": "The rook follows the king down the file.",
          "fen": "4k3/R7/4P3/3K4/8/8/8/4r3 b - - 6 8",
          "moves": [
            "Rd1+"
          ]
        },
        {
          "text": "The king leaves the pawn altogether, which is the last thing White can try.",
          "fen": "4k3/R7/4P3/3K4/8/8/8/3r4 w - - 7 9",
          "moves": [
            "Kc6"
          ]
        },
        {
          "text": "The rook stops checking and simply attacks the pawn. If the white king comes back to protect it, the checks start again, and White cannot make any progress. This is the drawn Philidor position.",
          "fen": "4k3/R7/2K1P3/8/8/8/8/3r4 b - - 8 9",
          "moves": [
            "Re1"
          ]
        },
        {
          "text": "There is one more try for White: block the checks with the rook on the fourth rank. It fails the same way, because Black simply trades rooks, and after the kings take and Black plays Ke7 the king and pawn ending is a dead draw.",
          "fen": "4k3/R7/2K1P3/8/8/8/8/4r3 w - - 9 10"
        },
        {
          "text": "One more example. Black checked from b1 and the white king stepped to c6, and now look at the damage: the rook goes to the eighth rank and it is mate, because the black king cannot leave the c8 square in front of the pawn and every square on the eighth rank is covered.",
          "fen": "2k5/7R/2K5/2P5/8/8/8/1r6 w - - 2 2",
          "moves": [
            "Rh8#"
          ]
        },
        {
          "text": "Checking was the mistake. The right defence is the one already learned: the rook on the third rank, here g6, where it guards the squares in front of the white king and waits for the pawn.",
          "fen": "2k5/7R/8/2PK4/6r1/8/8/8 w - - 0 1"
        },
        {
          "text": "The pawn eventually goes to c6, level with the rook, and only then does the rook leave the rank for the first rank. From there it checks the white king, the king has nowhere to hide in front of the pawn, and the game is drawn.",
          "fen": "2k5/7R/2P5/1K6/6r1/8/8/8 b - - 0 1",
          "moves": [
            "Rg1"
          ]
        }
      ],
      "question": {
        "prompt": "When does the defending rook leave its third rank in the Philidor position?",
        "options": [
          "Only when the pawn advances to the same rank as the rook",
          "As soon as the attacking king approaches",
          "Every time the attacking rook attacks it"
        ],
        "answer_index": 0,
        "explain": "The rook stays on the third rank while the pawn is behind it, because there it stops the attacking king from advancing. Once the pawn steps onto that rank, the king can no longer hide in front of it, so the rook goes to the first rank and starts checking from behind. The video's own position at the end is the third example, where the same rule draws."
      }
    },
  ],
};

export default topic;
