import { useMemo } from "react";
import Piece from "./Piece.jsx";
import { indexToSquare, movesFrom, squareToIndex } from "./engine.js";

const LIGHT = "#efebd8";
const DARK = "#7c9c58";
const MOVE_HIGHLIGHT = "#3d9ad9";
const LAST_MOVE = "#f2f06a";

const FILES = "abcdefgh";

export default function Board({
  position,
  orientation = "w",
  highlight = [],
  lastMove = null,
  selected = null,
  showTargets = false,
  checkSquare = null,
  arrows = [],
  badges = {},
  onSquare = null,
  showCoords = true,
}) {
  const files = orientation === "w" ? [...FILES] : [...FILES].reverse();
  const ranks = orientation === "w" ? [8, 7, 6, 5, 4, 3, 2, 1] : [1, 2, 3, 4, 5, 6, 7, 8];

  const targets = useMemo(() => {
    if (!showTargets || !selected || !position) return [];
    return movesFrom(position, selected).map((move) => move.to);
  }, [position, selected, showTargets]);

  const highlighted = new Set(highlight);

  return (
    <svg className="chess-board" viewBox="0 0 8 8" role="img" aria-label="Chess board">
      <defs>
        <marker id="arrow-head" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="3.2" markerHeight="3.2" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="#e8a33d" />
        </marker>
      </defs>
      {ranks.map((rank, row) =>
        files.map((file, col) => {
          const square = `${file}${rank}`;
          const isLight = (col + row) % 2 === 0;
          const piece = position?.board[squareToIndex(square)] || "";
          const isLast = lastMove && (lastMove.from === square || lastMove.to === square);
          return (
            <g key={square} onClick={onSquare ? () => onSquare(square) : undefined} className={onSquare ? "chess-square" : undefined}>
              <rect x={col} y={row} width={1} height={1} fill={isLight ? LIGHT : DARK} />
              {isLast && <rect x={col} y={row} width={1} height={1} fill={LAST_MOVE} opacity="0.55" />}
              {highlighted.has(square) && <rect x={col} y={row} width={1} height={1} fill={MOVE_HIGHLIGHT} opacity="0.72" />}
              {checkSquare === square && <rect x={col} y={row} width={1} height={1} fill="#d64545" opacity="0.72" />}
              {selected === square && <rect x={col} y={row} width={1} height={1} fill="#f4e07a" opacity="0.55" />}
              {showCoords && col === 0 && (
                <text x={col + 0.06} y={row + 0.24} fontSize="0.19" fontWeight="700" fill={isLight ? DARK : LIGHT} opacity="0.85">{rank}</text>
              )}
              {showCoords && row === 7 && (
                <text x={col + 0.94} y={row + 0.96} fontSize="0.19" fontWeight="700" textAnchor="end" fill={isLight ? DARK : LIGHT} opacity="0.85">{file}</text>
              )}
              {piece && (
                <g transform={`translate(${col} ${row}) scale(${1 / 45})`}>
                  <Piece piece={piece} />
                </g>
              )}
              {targets.includes(squareToIndex(square)) && !piece && (
                <circle cx={col + 0.5} cy={row + 0.5} r="0.13" fill="#1d3b2a" opacity="0.42" />
              )}
              {targets.includes(squareToIndex(square)) && piece && (
                <circle cx={col + 0.5} cy={row + 0.5} r="0.44" fill="none" stroke="#1d3b2a" strokeWidth="0.07" opacity="0.42" />
              )}
              {badges[square] && (
                <>
                  <circle cx={col + 0.82} cy={row + 0.18} r="0.16" fill="#1f2a24" />
                  <text x={col + 0.82} y={row + 0.24} fontSize="0.2" textAnchor="middle" fill="#f6f4ec" fontWeight="700">{badges[square]}</text>
                </>
              )}
            </g>
          );
        })
      )}
      {arrows.map((arrow, index) => {
        const from = squareToIndex(arrow.from);
        const to = squareToIndex(arrow.to);
        const fromCol = files.indexOf(indexToSquare(from)[0]);
        const fromRow = ranks.indexOf(Number(indexToSquare(from)[1]));
        const toCol = files.indexOf(indexToSquare(to)[0]);
        const toRow = ranks.indexOf(Number(indexToSquare(to)[1]));
        return (
          <line
            key={`${arrow.from}-${arrow.to}-${index}`}
            x1={fromCol + 0.5}
            y1={fromRow + 0.5}
            x2={toCol + 0.5}
            y2={toRow + 0.5}
            stroke="#e8a33d"
            strokeWidth="0.09"
            strokeLinecap="round"
            opacity="0.9"
            markerEnd="url(#arrow-head)"
          />
        );
      })}
    </svg>
  );
}
