import { useEffect, useMemo, useRef, useState } from "react";
import Board from "./Board.jsx";
import { applyMove, checkSquare, indexToSquare, movesFrom, parseFen, parseSan, squareToIndex, START_FEN } from "./engine.js";
import { LEVELS, LESSONS, LESSON_COUNT, LESSON_BY_ID } from "./curriculum/index.js";
import { pos } from "./curriculum/helpers.js";
import { loadProgress, markDone, resetProgress, saveProgress } from "./progress.js";
import { canInstall, setupPwa } from "./pwa.js";
import "./chess-lessons.css";

function buildBase(step) {
  if (step.pieces) return pos(step.pieces, step.turn || "w", step.castling, step.ep);
  if (step.fen) return parseFen(step.fen);
  return null;
}

function resolveSteps(lesson) {
  const resolved = [];
  let previous = null;
  for (const step of lesson.steps) {
    let position = buildBase(step) || previous || parseFen(START_FEN);
    let lastMove = null;
    for (const san of step.moves || []) {
      const move = parseSan(position, san);
      if (!move) break;
      lastMove = move;
      position = applyMove(position, move);
    }
    const highlight = new Set(step.highlight || []);
    if (step.show) {
      for (const move of movesFrom(position, step.show)) highlight.add(indexToSquare(move.to));
    }
    resolved.push({
      ...step,
      position,
      lastMove,
      highlight: [...highlight],
      arrows: (step.arrows || []).map((arrow) => ({ from: arrow[0], to: arrow[1] })),
    });
    previous = position;
  }
  return resolved;
}

function ProgressRing({ done, total, size = 44 }) {
  const ratio = total ? done / total : 0;
  const radius = size / 2 - 3;
  const circumference = 2 * Math.PI * radius;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="chess-ring" aria-hidden="true">
      <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="rgba(47,74,52,0.16)" strokeWidth="4" />
      {ratio > 0 && <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="#3f7a4a"
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray={`${circumference * ratio} ${circumference}`}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />}
    </svg>
  );
}

function LessonRow({ lesson, done, onOpen }) {
  return (
    <button type="button" className={`chess-lesson-row${done ? " is-done" : ""}`} onClick={() => onOpen(lesson.id)}>
      <span className="chess-lesson-mark" aria-hidden="true">{done ? "✓" : ""}</span>
      <span className="chess-lesson-name">{lesson.title}</span>
      <span className="chess-lesson-chevron" aria-hidden="true">›</span>
    </button>
  );
}

function Landing({ progress, onOpen, onHome }) {
  const doneCount = LESSONS.filter((lesson) => progress[lesson.id]?.done).length;
  const next = LESSONS.find((lesson) => !progress[lesson.id]?.done) || LESSONS[0];
  const [installEvent, setInstallEvent] = useState(null);

  useEffect(() => {
    const handler = (event) => {
      event.preventDefault();
      setInstallEvent(event);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  async function install() {
    if (installEvent) {
      installEvent.prompt();
      setInstallEvent(null);
    }
  }

  return (
    <main className="chess-page">
      <header className="chess-topbar">
        <button type="button" className="chess-back" onClick={onHome} aria-label="Back to the gallery">‹ Gallery</button>
        <span className="chess-brand">Chess Lessons</span>
        {installEvent ? (
          <button type="button" className="chess-install" onClick={install}>Install</button>
        ) : (
          <span className="chess-topbar-spacer" />
        )}
      </header>

      <section className="chess-hero">
        <div className="chess-hero-copy">
          <p className="chess-eyebrow">A complete course, one board at a time</p>
          <h1>Learn chess by playing it.</h1>
          <p className="chess-lede">
            {LESSON_COUNT} short lessons across {LEVELS.length} levels, from {LEVELS[0].title.toLowerCase()} to {LEVELS[LEVELS.length - 1].title.toLowerCase()}.
            Open any lesson in any order. Each one puts a position in front of you and lets you play.
          </p>
          <div className="chess-hero-actions">
            <button type="button" className="chess-primary" onClick={() => onOpen(next.id)}>
              {doneCount ? "Continue" : "Start"}: {next.title}
            </button>
            <span className="chess-progress-note">
              <ProgressRing done={doneCount} total={LESSON_COUNT} />
              <span>{doneCount} of {LESSON_COUNT} lessons done</span>
            </span>
          </div>
        </div>
        <div className="chess-hero-board" aria-hidden="true">
          <Board
            position={parseFen("r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 1")}
            highlight={["f7"]}
            arrows={[{ from: "c4", to: "f7" }]}
            showCoords={false}
          />
        </div>
      </section>

      <div className="chess-levels">
        {LEVELS.map((level) => {
          const levelLessons = LESSONS.filter((lesson) => lesson.levelId === level.id);
          const levelDone = levelLessons.filter((lesson) => progress[lesson.id]?.done).length;
          return (
            <section key={level.id} className="chess-level">
              <header className="chess-level-head">
                <div>
                  <p className="chess-eyebrow">{level.kicker}</p>
                  <h2>{level.title}</h2>
                  <p className="chess-level-sub">{level.subtitle}</p>
                </div>
                <span className="chess-level-count">{levelDone}/{levelLessons.length}</span>
              </header>
              <div className="chess-topics">
                {level.topics.map((topic) => {
                  const topicLessons = levelLessons.filter((lesson) => lesson.topicId === topic.id);
                  return (
                    <article key={topic.id} className="chess-topic">
                      <h3>{topic.title}</h3>
                      <p className="chess-topic-sub">{topic.subtitle}</p>
                      <div className="chess-topic-lessons">
                        {topicLessons.map((lesson) => (
                          <LessonRow
                            key={lesson.id}
                            lesson={lesson}
                            done={Boolean(progress[lesson.id]?.done)}
                            onOpen={onOpen}
                          />
                        ))}
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      <footer className="chess-footer">
        <p>Lessons written for this app. Progress is saved in this browser.</p>
        {canInstall() ? <p>Install it from your browser menu to keep it on your home screen.</p> : null}
        <button
          type="button"
          className="chess-reset"
          onClick={() => {
            resetProgress();
            window.location.reload();
          }}
        >
          Reset progress
        </button>
      </footer>
    </main>
  );
}

function QuestionBlock({ question, onSolved }) {
  const [choice, setChoice] = useState(null);
  const [boardPosition, setBoardPosition] = useState(() => buildBase(question) || parseFen(START_FEN));
  const [selected, setSelected] = useState(null);
  const [wrong, setWrong] = useState(false);
  const [solved, setSolved] = useState(false);
  const expected = question.answer ? parseSan(buildBase(question) || parseFen(START_FEN), question.answer) : null;

  function handleSquare(square) {
    if (solved || !question.answer) return;
    const piece = boardPosition.board[squareToIndex(square)];
    if (selected) {
      const move = movesFrom(boardPosition, selected).find((candidate) => candidate.to === squareToIndex(square));
      if (move) {
        if (expected && move.from === expected.from && move.to === expected.to) {
          setBoardPosition(applyMove(boardPosition, move));
          setSolved(true);
          setWrong(false);
          onSolved?.();
        } else {
          setWrong(true);
          setSelected(null);
        }
        return;
      }
      if (piece && piece === piece.toUpperCase()) setSelected(square);
      else setSelected(null);
      return;
    }
    if (piece && piece === piece.toUpperCase()) setSelected(square);
  }

  if (question.options) {
    const optionBoard = question.fen || question.pieces ? buildBase(question) : null;
    return (
      <div className="chess-question">
        <p className="chess-question-prompt">{question.prompt}</p>
        {optionBoard && (
          <div className="chess-question-board">
            <Board position={optionBoard} orientation={question.turn === "b" ? "b" : "w"} />
          </div>
        )}
        <div className="chess-options">
          {question.options.map((option, index) => {
            const isPicked = choice === index;
            const isRight = index === question.answer_index;
            return (
              <button
                key={option}
                type="button"
                className={`chess-option${isPicked ? (isRight ? " is-right" : " is-wrong") : ""}${choice !== null && isRight ? " is-right" : ""}`}
                onClick={() => {
                  setChoice(index);
                  if (isRight) onSolved?.();
                }}
              >
                {option}
              </button>
            );
          })}
        </div>
        {choice !== null && (
          <p className={`chess-feedback ${choice === question.answer_index ? "is-good" : "is-bad"}`}>
            {choice === question.answer_index ? question.explain : (question.hint || "Not quite. Try again.")}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="chess-question">
      <p className="chess-question-prompt">{question.prompt}</p>
      <div className="chess-question-board">
        <Board
          position={boardPosition}
          selected={selected}
          showTargets={Boolean(selected)}
          checkSquare={checkSquare(boardPosition)}
          onSquare={handleSquare}
          orientation={question.turn === "b" ? "b" : "w"}
        />
      </div>
      {solved ? (
        <p className="chess-feedback is-good">{question.explain}</p>
      ) : wrong ? (
        <p className="chess-feedback is-bad">{question.hint || "That is not it. Look again."}</p>
      ) : null}
    </div>
  );
}

function LessonView({ lesson, progress, onDone, onHome, onOpen }) {
  const steps = useMemo(() => resolveSteps(lesson), [lesson]);
  const [index, setIndex] = useState(0);
  const [questionSolved, setQuestionSolved] = useState(false);
  const [selected, setSelected] = useState(null);
  const [boardPosition, setBoardPosition] = useState(steps[0].position);
  const topRef = useRef(null);
  const done = Boolean(progress[lesson.id]?.done);

  useEffect(() => {
    if (index < steps.length) setBoardPosition(steps[index].position);
    setSelected(null);
    topRef.current?.scrollIntoView({ block: "start", behavior: "smooth" });
  }, [index, steps]);

  const step = steps[index];
  const total = steps.length + 1;
  const onQuestion = index === steps.length;
  const nextLesson = LESSONS[LESSONS.findIndex((entry) => entry.id === lesson.id) + 1];

  function handleSquare(square) {
    if (onQuestion) return;
    const piece = boardPosition.board[squareToIndex(square)];
    if (selected) {
      const move = movesFrom(boardPosition, selected).find((candidate) => candidate.to === squareToIndex(square));
      if (move) {
        setBoardPosition(applyMove(boardPosition, move));
        setSelected(null);
        return;
      }
    }
    if (piece) setSelected(square);
    else setSelected(null);
  }

  function finish() {
    onDone(lesson.id);
  }

  return (
    <main className="chess-page chess-lesson-page">
      <header className="chess-topbar" ref={topRef}>
        <button type="button" className="chess-back" onClick={onHome} aria-label="Back to all lessons">‹ All lessons</button>
        <span className="chess-crumb">{lesson.levelTitle} · {lesson.topicTitle}</span>
        <span className="chess-topbar-spacer" />
      </header>

      <div className="chess-lesson-layout">
        <div className="chess-board-column">
          <div className="chess-board-wrap">
            <Board
              position={onQuestion ? undefined : boardPosition}
              highlight={onQuestion ? [] : step.highlight}
              lastMove={onQuestion ? null : step.lastMove}
              arrows={onQuestion ? [] : step.arrows}
              badges={onQuestion ? {} : (step.badges || {})}
              selected={selected}
              showTargets={Boolean(selected)}
              checkSquare={checkSquare(boardPosition)}
              onSquare={handleSquare}
            />
          </div>
          <div className="chess-step-dots" role="tablist" aria-label="Lesson steps">
            {Array.from({ length: total }).map((_, dotIndex) => (
              <button
                key={dotIndex}
                type="button"
                role="tab"
                aria-selected={dotIndex === index}
                aria-label={dotIndex === steps.length ? "Question" : `Step ${dotIndex + 1}`}
                className={`chess-dot${dotIndex === index ? " is-current" : ""}${dotIndex < index ? " is-past" : ""}`}
                onClick={() => setIndex(dotIndex)}
              />
            ))}
          </div>
        </div>

        <section className="chess-panel">
          <p className="chess-eyebrow">{lesson.topicTitle}</p>
          <h1>{lesson.title}</h1>
          {onQuestion ? (
            <>
              <QuestionBlock question={lesson.question} onSolved={() => setQuestionSolved(true)} />
              {questionSolved && (
                <div className="chess-next">
                  <button type="button" className="chess-primary" onClick={finish}>
                    {done ? "Lesson complete" : "Finish lesson"}
                  </button>
                  {nextLesson && (
                    <button type="button" className="chess-secondary" onClick={() => onOpen(nextLesson.id)}>
                      Next: {nextLesson.title}
                    </button>
                  )}
                </div>
              )}
            </>
          ) : (
            <>
              <p className="chess-step-text">{step.text}</p>
              {step.note ? <p className="chess-note">{step.note}</p> : null}
              <div className="chess-step-nav">
                <button type="button" className="chess-secondary" disabled={index === 0} onClick={() => setIndex(index - 1)}>Back</button>
                <span className="chess-step-count">Step {index + 1} of {steps.length}</span>
                <button type="button" className="chess-primary" onClick={() => setIndex(index + 1)}>
                  {index === steps.length - 1 ? "Question" : "Next"}
                </button>
              </div>
            </>
          )}
        </section>
      </div>
    </main>
  );
}

export default function ChessLessons({ path, onHome, onNavigate }) {
  const [progress, setProgress] = useState(loadProgress);
  const lessonId = path?.startsWith("/apps/chess-lessons/") ? decodeURIComponent(path.split("/")[3] || "") : "";
  const lesson = lessonId ? LESSON_BY_ID.get(lessonId) : null;

  useEffect(() => {
    setupPwa();
  }, []);

  function openLesson(id) {
    onNavigate?.(`/apps/chess-lessons/${encodeURIComponent(id)}`);
  }

  function handleDone(id) {
    const next = markDone(progress, id);
    setProgress(next);
    saveProgress(next);
  }

  if (lesson) {
    return (
      <LessonView
        key={lesson.id}
        lesson={lesson}
        progress={progress}
        onDone={handleDone}
        onHome={() => onNavigate?.("/apps/chess-lessons")}
        onOpen={openLesson}
      />
    );
  }

  return <Landing progress={progress} onOpen={openLesson} onHome={onHome} />;
}
