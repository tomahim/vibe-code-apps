import pieceData from "./pieces.json";

const NAMES = { p: "pawn", r: "rook", n: "knight", b: "bishop", q: "queen", k: "king" };

const LIGHT = { fill: "#f7f5ee", stroke: "#33352f" };
const DARK = { fill: "#3a3c36", stroke: "#eceae2" };

function Shape({ el, palette }) {
  const common = { fill: palette.fill, stroke: palette.stroke, strokeWidth: 1.2, strokeLinejoin: "round" };
  if (el.role === "detail") {
    if (el.stroke) {
      return <path d={el.d} fill="none" stroke={palette.stroke} strokeWidth={1.1} strokeLinecap="round" />;
    }
    return <circle cx={el.cx} cy={el.cy} r={el.r} fill={palette.stroke} />;
  }
  if (el.t === "circle") return <circle cx={el.cx} cy={el.cy} r={el.r} {...common} />;
  if (el.t === "rect") return <rect x={el.x} y={el.y} width={el.width} height={el.height} rx={el.rx} {...common} />;
  return <path d={el.d} {...common} />;
}

// Draws one piece in the board's 45x45 piece space. The caller scales it to a square.
export default function Piece({ piece }) {
  const isWhite = piece === piece.toUpperCase();
  const kind = NAMES[piece.toLowerCase()];
  const shapes = pieceData[kind];
  if (!shapes) return null;
  const palette = isWhite ? LIGHT : DARK;
  return (
    <g>
      {shapes.map((el, index) => <Shape key={index} el={el} palette={palette} />)}
      <Shape el={{ t: "path", d: pieceData.base, role: "fill" }} palette={palette} />
    </g>
  );
}
