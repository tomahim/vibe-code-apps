# Chess Lessons

An installable chess course in the gallery: `/apps/chess-lessons`.

136 short lessons in four levels, from moving the king to Lucena and Philidor.
Every lesson is a few steps on a board you can play with, then a question.
Lessons open in any order and progress is saved in the browser's local storage.

## Files

- `ChessLessons.jsx` – landing page, lesson player, progress wiring.
- `Board.jsx`, `Piece.jsx`, `pieces.json` – the board and the piece set, drawn for this app.
- `engine.js` – a small chess rules engine (move generation, check, SAN parsing) so a step can be written as `moves: ["e4", "e5"]`.
- `curriculum/` – the lessons. `index.js` flattens the four level files into one list.
- `validate.mjs` – checks the lesson data: legal move sequences, no illegal positions, answerable questions.
- `progress.js`, `pwa.js` – local storage and the service worker/manifest registration.
- `public/apps/chess-lessons/` – manifest, service worker and icons.

## Adding a lesson

Lessons are data. Add an object to a topic's `lessons` array in the matching
`curriculum/levelN.js` file, then run the checker:

```sh
node src/apps/chess-lessons/validate.mjs
```

A lesson looks like this:

```js
{
  id: "knight-fork-basics",          // unique, used in the URL
  title: "Knight Forks",
  summary: "One move, two targets.",
  steps: [
    {
      text: "The knight attacks both pieces at once.",
      pieces: { e1: "K", e8: "k", c3: "N", a4: "r", e4: "r" }, // or fen: "..."
      show: "c3",                    // highlight every legal move of this piece
      // moves: ["Nf3"], highlight: ["d5"], arrows: [["c3", "d5"]], badges: { d5: "1" }
    },
  ],
  question: {
    prompt: "Play the fork.",
    pieces: { e1: "K", e8: "k", c3: "N", a4: "r", e4: "r" },
    answer: "Nd5",                   // a board question: the learner must play it
    explain: "Nd5 hits both rooks.",
  },
}
```

`question.options` with `answer_index` gives a multiple-choice question instead
of a board question. A step without `pieces` or `fen` continues from the
previous step, so a sequence can be split across steps with one move each.

## Where the content comes from

The lesson list follows the structure of a commercial chess course, but every
sentence, position and question here was written for this app. No video, text
or artwork from that course is included, and the pieces are drawn here
(`pieces.json`), not taken from another set.
