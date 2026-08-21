import { useState, useEffect, useRef, useCallback } from "react";

// ─── Chess Constants ────────────────────────────────────────────────────────
const PIECES = {
  wK: "wK",
  wQ: "wQ",
  wR: "wR",
  wB: "wB",
  wN: "wN",
  wP: "wP",
  bK: "bK",
  bQ: "bQ",
  bR: "bR",
  bB: "bB",
  bN: "bN",
  bP: "bP",
};
const FILES = ["a", "b", "c", "d", "e", "f", "g", "h"];
const RANKS = ["8", "7", "6", "5", "4", "3", "2", "1"];

const INIT_BOARD = {
  a8: "bR",
  b8: "bN",
  c8: "bB",
  d8: "bQ",
  e8: "bK",
  f8: "bB",
  g8: "bN",
  h8: "bR",
  a7: "bP",
  b7: "bP",
  c7: "bP",
  d7: "bP",
  e7: "bP",
  f7: "bP",
  g7: "bP",
  h7: "bP",
  a2: "wP",
  b2: "wP",
  c2: "wP",
  d2: "wP",
  e2: "wP",
  f2: "wP",
  g2: "wP",
  h2: "wP",
  a1: "wR",
  b1: "wN",
  c1: "wB",
  d1: "wQ",
  e1: "wK",
  f1: "wB",
  g1: "wN",
  h1: "wR",
};

const INIT_CASTLING = { wK: true, wQ: true, bK: true, bQ: true };

// ─── SVG Piece Components ───────────────────────────────────────────────────
const PieceSVG = ({ piece, size = 52 }) => {
  const isWhite = piece[0] === "w";
  const type = piece[1];
  const fill = isWhite ? "#F0D9B5" : "#2C1810";
  const stroke = isWhite ? "#8B6914" : "#8B6914";
  const sw = 1.5;

  const shapes = {
    K: (
      <g>
        <circle
          cx="26"
          cy="8"
          r="4"
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
        />
        <rect
          x="22"
          y="5"
          width="8"
          height="3"
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
        />
        <rect
          x="24"
          y="2"
          width="4"
          height="7"
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
        />
        <polygon
          points="14,44 38,44 34,20 26,16 18,20"
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
        />
        <rect
          x="12"
          y="44"
          width="28"
          height="5"
          rx="2"
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
        />
      </g>
    ),
    Q: (
      <g>
        <circle
          cx="26"
          cy="7"
          r="3.5"
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
        />
        <circle
          cx="14"
          cy="12"
          r="3"
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
        />
        <circle
          cx="38"
          cy="12"
          r="3"
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
        />
        <polygon
          points="11,42 41,42 38,14 26,22 14,14"
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
        />
        <rect
          x="10"
          y="42"
          width="32"
          height="5"
          rx="2"
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
        />
      </g>
    ),
    R: (
      <g>
        <rect
          x="14"
          y="4"
          width="24"
          height="8"
          rx="1"
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
        />
        <rect
          x="14"
          y="4"
          width="5"
          height="6"
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
        />
        <rect
          x="23"
          y="4"
          width="5"
          height="6"
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
        />
        <rect
          x="33"
          y="4"
          width="5"
          height="6"
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
        />
        <rect
          x="17"
          y="12"
          width="18"
          height="28"
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
        />
        <rect
          x="12"
          y="40"
          width="28"
          height="5"
          rx="2"
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
        />
      </g>
    ),
    B: (
      <g>
        <circle
          cx="26"
          cy="8"
          r="4"
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
        />
        <ellipse
          cx="26"
          cy="30"
          rx="10"
          ry="18"
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
        />
        <rect
          x="12"
          y="44"
          width="28"
          height="5"
          rx="2"
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
        />
        <line
          x1="26"
          y1="12"
          x2="26"
          y2="42"
          stroke={stroke}
          strokeWidth={sw}
        />
      </g>
    ),
    N: (
      <g>
        <path
          d="M20 44 Q14 30 16 18 Q18 8 26 5 Q34 3 36 10 Q32 12 30 18 Q38 22 36 34 L34 44Z"
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
        />
        <circle cx="23" cy="13" r="2" fill={stroke} />
        <rect
          x="12"
          y="44"
          width="28"
          height="5"
          rx="2"
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
        />
      </g>
    ),
    P: (
      <g>
        <circle
          cx="26"
          cy="12"
          r="7"
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
        />
        <ellipse
          cx="26"
          cy="34"
          rx="8"
          ry="14"
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
        />
        <rect
          x="14"
          y="44"
          width="24"
          height="4"
          rx="2"
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
        />
      </g>
    ),
  };
  return (
    <svg width={size} height={size} viewBox="0 0 52 52">
      {shapes[type]}
    </svg>
  );
};

// ─── Chess Logic Helpers ────────────────────────────────────────────────────
const sq = (f, r) => `${f}${r}`;
const fileIdx = (s) => FILES.indexOf(s[0]);
const rankIdx = (s) => parseInt(s[1]) - 1;
const fileChr = (i) => FILES[i];

function getColor(piece) {
  return piece ? piece[0] : null;
}
function opponent(color) {
  return color === "w" ? "b" : "w";
}

function isInBounds(fi, ri) {
  return fi >= 0 && fi < 8 && ri >= 0 && ri < 8;
}

function slidingMoves(board, from, dirs) {
  const moves = [];
  const color = getColor(board[from]);
  const fi = fileIdx(from),
    ri = rankIdx(from);
  for (const [df, dr] of dirs) {
    let nf = fi + df,
      nr = ri + dr;
    while (isInBounds(nf, nr)) {
      const target = sq(
        fileChr(nf),
        nf === fi + df ? nr + 1 - 1 + 1 - 1 + 1 - 1 + 1 - 1 + 1 : nr
      );
      const tsq = sq(fileChr(nf), nr + 1);
      if (board[tsq]) {
        if (getColor(board[tsq]) !== color) moves.push(tsq);
        break;
      }
      moves.push(tsq);
      nf += df;
      nr += dr;
    }
  }
  return moves;
}

function rawMoves(board, from, enPassant, castling) {
  const piece = board[from];
  if (!piece) return [];
  const color = piece[0],
    type = piece[1];
  const fi = fileIdx(from),
    ri = rankIdx(from);
  const moves = [];

  if (type === "P") {
    const dir = color === "w" ? 1 : -1;
    const startRank = color === "w" ? 1 : 6;
    const fwd = sq(fileChr(fi), ri + dir + 1);
    if (!board[fwd]) {
      moves.push(fwd);
      if (ri === startRank) {
        const fwd2 = sq(fileChr(fi), ri + 2 * dir + 1);
        if (!board[fwd2]) moves.push(fwd2);
      }
    }
    for (const df of [-1, 1]) {
      const nf = fi + df,
        nr = ri + dir;
      if (!isInBounds(nf, nr)) continue;
      const cap = sq(fileChr(nf), nr + 1);
      if (board[cap] && getColor(board[cap]) !== color) moves.push(cap);
      if (cap === enPassant) moves.push(cap);
    }
  } else if (type === "N") {
    for (const [df, dr] of [
      [-2, -1],
      [-2, 1],
      [-1, -2],
      [-1, 2],
      [1, -2],
      [1, 2],
      [2, -1],
      [2, 1],
    ]) {
      const nf = fi + df,
        nr = ri + dr;
      if (!isInBounds(nf, nr)) continue;
      const target = sq(fileChr(nf), nr + 1);
      if (getColor(board[target]) !== color) moves.push(target);
    }
  } else if (type === "B") {
    const dirs = [
      [-1, -1],
      [-1, 1],
      [1, -1],
      [1, 1],
    ];
    const c = getColor(board[from]);
    for (const [df, dr] of dirs) {
      let nf = fi + df,
        nr = ri + dr;
      while (isInBounds(nf, nr)) {
        const t = sq(fileChr(nf), nr + 1);
        if (board[t]) {
          if (getColor(board[t]) !== c) moves.push(t);
          break;
        }
        moves.push(t);
        nf += df;
        nr += dr;
      }
    }
  } else if (type === "R") {
    const dirs = [
      [-1, 0],
      [1, 0],
      [0, -1],
      [0, 1],
    ];
    const c = getColor(board[from]);
    for (const [df, dr] of dirs) {
      let nf = fi + df,
        nr = ri + dr;
      while (isInBounds(nf, nr)) {
        const t = sq(fileChr(nf), nr + 1);
        if (board[t]) {
          if (getColor(board[t]) !== c) moves.push(t);
          break;
        }
        moves.push(t);
        nf += df;
        nr += dr;
      }
    }
  } else if (type === "Q") {
    const dirs = [
      [-1, 0],
      [1, 0],
      [0, -1],
      [0, 1],
      [-1, -1],
      [-1, 1],
      [1, -1],
      [1, 1],
    ];
    const c = getColor(board[from]);
    for (const [df, dr] of dirs) {
      let nf = fi + df,
        nr = ri + dr;
      while (isInBounds(nf, nr)) {
        const t = sq(fileChr(nf), nr + 1);
        if (board[t]) {
          if (getColor(board[t]) !== c) moves.push(t);
          break;
        }
        moves.push(t);
        nf += df;
        nr += dr;
      }
    }
  } else if (type === "K") {
    for (const [df, dr] of [
      [-1, -1],
      [-1, 0],
      [-1, 1],
      [0, -1],
      [0, 1],
      [1, -1],
      [1, 0],
      [1, 1],
    ]) {
      const nf = fi + df,
        nr = ri + dr;
      if (!isInBounds(nf, nr)) continue;
      const target = sq(fileChr(nf), nr + 1);
      if (getColor(board[target]) !== color) moves.push(target);
    }
    const backRank = color === "w" ? "1" : "8";
    if (
      castling[`${color}K`] &&
      !board[`f${backRank}`] &&
      !board[`g${backRank}`]
    )
      moves.push(`g${backRank}`);
    if (
      castling[`${color}Q`] &&
      !board[`d${backRank}`] &&
      !board[`c${backRank}`] &&
      !board[`b${backRank}`]
    )
      moves.push(`c${backRank}`);
  }
  return moves;
}

function applyMove(board, from, to, enPassant, castling, promoChoice) {
  const newBoard = { ...board };
  const piece = newBoard[from];
  const color = piece[0],
    type = piece[1];
  const newCastling = { ...castling };
  let newEnPassant = null;

  delete newBoard[from];

  if (type === "P") {
    const ri = rankIdx(from),
      rj = rankIdx(to);
    if (Math.abs(rj - ri) === 2)
      newEnPassant = sq(fileChr(fileIdx(to)), (ri + rj) / 2 + 1);
    if (to === enPassant) {
      const capRank = color === "w" ? rankIdx(to) : rankIdx(to) + 2;
      delete newBoard[
        sq(fileChr(fileIdx(to)), color === "w" ? rankIdx(to) : rankIdx(to) + 2)
      ];
      const capSq = sq(
        fileChr(fileIdx(to)),
        color === "w" ? rankIdx(to) : rankIdx(to)
      );
      if (color === "w") delete newBoard[sq(fileChr(fileIdx(to)), rankIdx(to))];
      else delete newBoard[sq(fileChr(fileIdx(to)), rankIdx(to) + 2)];
    }
    const promRank = color === "w" ? "8" : "1";
    if (to[1] === promRank) {
      newBoard[to] = `${color}${promoChoice || "Q"}`;
    } else {
      newBoard[to] = piece;
    }
  } else if (type === "K") {
    newCastling[`${color}K`] = false;
    newCastling[`${color}Q`] = false;
    const backRank = color === "w" ? "1" : "8";
    if (from === `e${backRank}` && to === `g${backRank}`) {
      newBoard[to] = piece;
      newBoard[`f${backRank}`] = `${color}R`;
      delete newBoard[`h${backRank}`];
    } else if (from === `e${backRank}` && to === `c${backRank}`) {
      newBoard[to] = piece;
      newBoard[`d${backRank}`] = `${color}R`;
      delete newBoard[`a${backRank}`];
    } else {
      newBoard[to] = piece;
    }
  } else {
    newBoard[to] = piece;
  }

  if (type === "R") {
    if (from === "a1") newCastling.wQ = false;
    if (from === "h1") newCastling.wK = false;
    if (from === "a8") newCastling.bQ = false;
    if (from === "h8") newCastling.bK = false;
  }
  if (board[to] && board[to][1] === "R") {
    if (to === "a1") newCastling.wQ = false;
    if (to === "h1") newCastling.wK = false;
    if (to === "a8") newCastling.bQ = false;
    if (to === "h8") newCastling.bK = false;
  }

  return { board: newBoard, enPassant: newEnPassant, castling: newCastling };
}

// Fix enPassant capture
function applyMoveFix(board, from, to, enPassant, castling, promoChoice) {
  const newBoard = { ...board };
  const piece = newBoard[from];
  const color = piece[0],
    type = piece[1];
  const newCastling = { ...castling };
  let newEnPassant = null;

  delete newBoard[from];

  if (type === "P") {
    const ri = rankIdx(from),
      rj = rankIdx(to);
    if (Math.abs(rj - ri) === 2) {
      newEnPassant = sq(fileChr(fileIdx(to)), Math.min(ri, rj) + 2);
    }
    if (to === enPassant) {
      const capRank = color === "w" ? parseInt(to[1]) - 1 : parseInt(to[1]) + 1;
      delete newBoard[`${to[0]}${capRank}`];
    }
    const promRank = color === "w" ? "8" : "1";
    if (to[1] === promRank) {
      newBoard[to] = `${color}${promoChoice || "Q"}`;
    } else {
      newBoard[to] = piece;
    }
  } else if (type === "K") {
    newCastling[`${color}K`] = false;
    newCastling[`${color}Q`] = false;
    const backRank = color === "w" ? "1" : "8";
    if (from === `e${backRank}` && to === `g${backRank}`) {
      newBoard[to] = piece;
      newBoard[`f${backRank}`] = `${color}R`;
      delete newBoard[`h${backRank}`];
    } else if (from === `e${backRank}` && to === `c${backRank}`) {
      newBoard[to] = piece;
      newBoard[`d${backRank}`] = `${color}R`;
      delete newBoard[`a${backRank}`];
    } else {
      newBoard[to] = piece;
    }
  } else {
    newBoard[to] = piece;
  }

  if (type === "R") {
    if (from === "a1") newCastling.wQ = false;
    if (from === "h1") newCastling.wK = false;
    if (from === "a8") newCastling.bQ = false;
    if (from === "h8") newCastling.bK = false;
  }

  return { board: newBoard, enPassant: newEnPassant, castling: newCastling };
}

function findKing(board, color) {
  return Object.keys(board).find((s) => board[s] === `${color}K`);
}

function isSquareAttacked(board, sq, byColor, ep, castling) {
  for (const from of Object.keys(board)) {
    if (getColor(board[from]) !== byColor) continue;
    const moves = rawMoves(board, from, ep, castling);
    if (moves.includes(sq)) return true;
  }
  return false;
}

function legalMoves(board, from, enPassant, castling) {
  const color = getColor(board[from]);
  const raw = rawMoves(board, from, enPassant, castling);
  return raw.filter((to) => {
    const { board: nb, enPassant: ne } = applyMoveFix(
      board,
      from,
      to,
      enPassant,
      castling,
      "Q"
    );
    const kingPos = findKing(nb, color);
    if (!kingPos) return false;
    return !isSquareAttacked(nb, kingPos, opponent(color), ne, castling);
  });
}

function allLegalMoves(board, color, enPassant, castling) {
  const result = [];
  for (const from of Object.keys(board)) {
    if (getColor(board[from]) !== color) continue;
    const moves = legalMoves(board, from, enPassant, castling);
    for (const to of moves) result.push({ from, to });
  }
  return result;
}

function isInCheck(board, color, enPassant, castling) {
  const kingPos = findKing(board, color);
  if (!kingPos) return false;
  return isSquareAttacked(board, kingPos, opponent(color), enPassant, castling);
}

// ─── Algebraic Notation ─────────────────────────────────────────────────────
function toAlgebraic(board, from, to, enPassant, castling, promoChoice) {
  const piece = board[from];
  const color = piece[0],
    type = piece[1];
  const backRank = color === "w" ? "1" : "8";
  const isCapture = !!board[to] || to === enPassant;

  if (type === "K" && from === `e${backRank}`) {
    if (to === `g${backRank}`) return "O-O";
    if (to === `c${backRank}`) return "O-O-O";
  }

  const {
    board: nb,
    enPassant: ne,
    castling: nc,
  } = applyMoveFix(board, from, to, enPassant, castling, promoChoice || "Q");
  const opp = opponent(color);
  const check = isInCheck(nb, opp, ne, nc);
  const checkmate = check && allLegalMoves(nb, opp, ne, nc).length === 0;
  const suffix = checkmate ? "#" : check ? "+" : "";

  let notation = "";
  if (type === "P") {
    if (isCapture) notation = `${from[0]}x${to}`;
    else notation = to;
    if (promoChoice && to[1] === (color === "w" ? "8" : "1"))
      notation += `=${promoChoice}`;
  } else {
    const sameTypePieces = Object.keys(board).filter(
      (s) =>
        s !== from &&
        board[s] === piece &&
        legalMoves(board, s, enPassant, castling).includes(to)
    );
    let disambig = "";
    if (sameTypePieces.length > 0) {
      const sameFile = sameTypePieces.some((s) => s[0] === from[0]);
      const sameRank = sameTypePieces.some((s) => s[1] === from[1]);
      if (!sameFile) disambig = from[0];
      else if (!sameRank) disambig = from[1];
      else disambig = from;
    }
    notation = `${type}${disambig}${isCapture ? "x" : ""}${to}`;
  }
  return notation + suffix;
}

// ─── Speak Helper ────────────────────────────────────────────────────────────
function speakText(text, rate = 1.0, pitch = 1.0) {
  if (!window.speechSynthesis || !text) return;

  window.speechSynthesis.cancel();

  const utt = new SpeechSynthesisUtterance(text);

  utt.rate = rate;
  utt.pitch = pitch;
  utt.lang = "en-US";

  window.speechSynthesis.speak(utt);
}

function notationToSpeech(notation) {
  if (!notation) return "";
  if (notation === "O-O") return "Castles kingside";
  if (notation === "O-O-O") return "Castles queenside";
  let s = notation;
  s = s.replace(
    /([KQRBN])/g,
    (m) =>
      ({ K: "King", Q: "Queen", R: "Rook", B: "Bishop", N: "Knight" }[m] || m)
  );
  s = s.replace(/x/g, " takes ");
  s = s.replace(/\+$/g, ". Check!");
  s = s.replace(/#$/g, ". Checkmate!");
  s = s.replace(
    /=([QRBN])/g,
    (_, p) =>
      ` promotes to ${
        { Q: "Queen", R: "Rook", B: "Bishop", N: "Knight" }[p] || p
      }`
  );
  s = s.replace(/([a-h])([1-8])/g, (_, f, r) => `${f.toUpperCase()} ${r}`);
  return s;
}

// ─── AI: Piece-Square Tables (Minimax Fallback) ──────────────────────────────
const PST = {
  P: [
    0, 0, 0, 0, 0, 0, 0, 0, 50, 50, 50, 50, 50, 50, 50, 50, 10, 10, 20, 30, 30,
    20, 10, 10, 5, 5, 10, 25, 25, 10, 5, 5, 0, 0, 0, 20, 20, 0, 0, 0, 5, -5,
    -10, 0, 0, -10, -5, 5, 5, 10, 10, -20, -20, 10, 10, 5, 0, 0, 0, 0, 0, 0, 0,
    0,
  ],
  N: [
    -50, -40, -30, -30, -30, -30, -40, -50, -40, -20, 0, 0, 0, 0, -20, -40, -30,
    0, 10, 15, 15, 10, 0, -30, -30, 5, 15, 20, 20, 15, 5, -30, -30, 0, 15, 20,
    20, 15, 0, -30, -30, 5, 10, 15, 15, 10, 5, -30, -40, -20, 0, 5, 5, 0, -20,
    -40, -50, -40, -30, -30, -30, -30, -40, -50,
  ],
  B: [
    -20, -10, -10, -10, -10, -10, -10, -20, -10, 0, 0, 0, 0, 0, 0, -10, -10, 0,
    5, 10, 10, 5, 0, -10, -10, 5, 5, 10, 10, 5, 5, -10, -10, 0, 10, 10, 10, 10,
    0, -10, -10, 10, 10, 10, 10, 10, 10, -10, -10, 5, 0, 0, 0, 0, 5, -10, -20,
    -10, -10, -10, -10, -10, -10, -20,
  ],
  R: [
    0, 0, 0, 0, 0, 0, 0, 0, 5, 10, 10, 10, 10, 10, 10, 5, -5, 0, 0, 0, 0, 0, 0,
    -5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0,
    0, -5, -5, 0, 0, 0, 0, 0, 0, -5, 0, 0, 0, 5, 5, 0, 0, 0,
  ],
  Q: [
    -20, -10, -10, -5, -5, -10, -10, -20, -10, 0, 0, 0, 0, 0, 0, -10, -10, 0, 5,
    5, 5, 5, 0, -10, -5, 0, 5, 5, 5, 5, 0, -5, 0, 0, 5, 5, 5, 5, 0, -5, -10, 5,
    5, 5, 5, 5, 0, -10, -10, 0, 5, 0, 0, 0, 0, -10, -20, -10, -10, -5, -5, -10,
    -10, -20,
  ],
  K: [
    -30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40,
    -30, -30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40,
    -40, -30, -20, -30, -30, -40, -40, -30, -30, -20, -10, -20, -20, -20, -20,
    -20, -20, -10, 20, 20, 0, 0, 0, 0, 20, 20, 20, 30, 10, 0, 0, 10, 30, 20,
  ],
};

const PIECE_VALUES = { P: 100, N: 320, B: 330, R: 500, Q: 900, K: 20000 };

function pstScore(board, color) {
  let score = 0;
  for (const sq of Object.keys(board)) {
    const p = board[sq];
    if (!p) continue;
    const c = p[0],
      t = p[1];
    const fi = fileIdx(sq),
      ri = rankIdx(sq);
    const idx = c === "w" ? (7 - ri) * 8 + fi : ri * 8 + fi;
    const val = PIECE_VALUES[t] + (PST[t] ? PST[t][idx] : 0);
    score += c === color ? val : -val;
  }
  return score;
}

function minimax(board, depth, alpha, beta, maximizing, color, ep, castling) {
  const moves = allLegalMoves(
    board,
    maximizing ? color : opponent(color),
    ep,
    castling
  );
  if (depth === 0 || moves.length === 0)
    return { score: pstScore(board, color) };
  let best = maximizing ? -Infinity : Infinity;
  let bestMove = null;
  const shuffled = [...moves].sort(() => Math.random() - 0.5);
  for (const { from, to } of shuffled) {
    const {
      board: nb,
      enPassant: ne,
      castling: nc,
    } = applyMoveFix(board, from, to, ep, castling, "Q");
    const { score } = minimax(
      nb,
      depth - 1,
      alpha,
      beta,
      !maximizing,
      color,
      ne,
      nc
    );
    if (maximizing ? score > best : score < best) {
      best = score;
      bestMove = { from, to };
    }
    if (maximizing) alpha = Math.max(alpha, best);
    else beta = Math.min(beta, best);
    if (beta <= alpha) break;
  }
  return { score: best, move: bestMove };
}

function getAIMove(board, color, ep, castling, elo, randomness) {
  const depth =
    elo < 600
      ? 1
      : elo < 1000
      ? 1
      : elo < 1400
      ? 2
      : elo < 1800
      ? 2
      : elo < 2200
      ? 3
      : elo < 2600
      ? 4
      : 5;
  const moves = allLegalMoves(board, color, ep, castling);
  if (!moves.length) return null;
  if (Math.random() < randomness)
    return moves[Math.floor(Math.random() * moves.length)];
  const { move } = minimax(
    board,
    depth,
    -Infinity,
    Infinity,
    true,
    color,
    ep,
    castling
  );
  return move || moves[0];
}

function eloToParams(elo) {
  if (elo < 400) return { randomness: 0.95, depth: 1 };
  if (elo < 800) return { randomness: 0.75, depth: 1 };
  if (elo < 1200) return { randomness: 0.5, depth: 2 };
  if (elo < 1600) return { randomness: 0.3, depth: 2 };
  if (elo < 2000) return { randomness: 0.15, depth: 3 };
  if (elo < 2400) return { randomness: 0.05, depth: 4 };
  return { randomness: 0.01, depth: 5 };
}

// ─── Voice Input Helper ──────────────────────────────────────────────────────
function parseVoiceMove(transcript, board, color, ep, castling) {
  let t = transcript
    .toLowerCase()
    .trim()
    .replace(/[.,!?;:]/g, " ")
    .replace(/\s+/g, " ");

  const checkQuery = t.match(
    /^(?:is|can|could|would)\s+(.+?)\s+(?:possible|legal|valid|allowed)(?:\s+move)?$/
  );

  const isQuery = !!checkQuery;
  let moveStr = checkQuery ? checkQuery[1] : t;

  // ─────────────────────────────────────────────────────────────
  // Voice recognition often hears:
  //
  // c6      -> c6
  // c six   -> c6
  // see six -> c6
  // sea six -> c6
  // e four  -> e4
  // knight  -> knight
  // night   -> knight
  // ─────────────────────────────────────────────────────────────

  const numberWords = {
    zero: "0",
    oh: "0",
    one: "1",
    won: "1",
    two: "2",
    to: "2",
    too: "2",
    three: "3",
    four: "4",
    for: "4",
    five: "5",
    six: "6",
    seven: "7",
    eight: "8",
    ate: "8",
  };

  const fileWords = {
    a: "a",
    ay: "a",
    b: "b",
    bee: "b",
    c: "c",
    see: "c",
    sea: "c",
    d: "d",
    dee: "d",
    e: "e",
    ee: "e",
    f: "f",
    ef: "f",
    g: "g",
    gee: "g",
    h: "h",
    aitch: "h",
  };

  // Piece recognition aliases.
  const pieceAliases = {
    king: "K",
    queen: "Q",
    rook: "R",
    bishop: "B",
    knight: "N",

    // Common SpeechRecognition mistakes
    night: "N",
    nights: "N",
    nite: "N",
    horse: "N",

    pawn: "P",
    pawns: "P",
  };

  // Normalize spoken numbers.
  Object.entries(numberWords).forEach(([word, number]) => {
    moveStr = moveStr.replace(new RegExp(`\\b${word}\\b`, "g"), number);
  });

  // Normalize spoken files.
  Object.entries(fileWords).forEach(([word, file]) => {
    moveStr = moveStr.replace(new RegExp(`\\b${word}\\b`, "g"), file);
  });

  // Normalize piece names.
  Object.entries(pieceAliases).forEach(([word, piece]) => {
    moveStr = moveStr.replace(new RegExp(`\\b${word}\\b`, "g"), piece);
  });

  // Remove filler words.
  moveStr = moveStr
    .replace(/\b(move|moves|play|plays|please|to|the|a|an)\b/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  // Convert things such as:
  //
  // "c 6" -> "c6"
  // "e 4" -> "e4"
  // "g 8" -> "g8"
  //
  moveStr = moveStr.replace(/\b([a-h])\s+([1-8])\b/g, "$1$2");

  // Also support accidental spaces inside coordinates.
  moveStr = moveStr.replace(/([a-h])\s*([1-8])/g, "$1$2");

  // ─────────────────────────────────────────────────────────────
  // Castling
  // ─────────────────────────────────────────────────────────────

  if (
    moveStr.includes("castle") ||
    moveStr.includes("castling") ||
    moveStr.includes("castl")
  ) {
    const side =
      moveStr.includes("queen") || moveStr.includes("long") ? "Q" : "K";

    const backRank = color === "w" ? "1" : "8";
    const from = `e${backRank}`;
    const to = side === "K" ? `g${backRank}` : `c${backRank}`;

    if (board[from] !== `${color}K`) {
      return {
        error: "There is no king available to castle.",
      };
    }

    const legal = legalMoves(board, from, ep, castling);

    const ok = legal.includes(to);

    return {
      from,
      to,
      isQuery,
      possible: ok,
      label: side === "K" ? "O-O" : "O-O-O",
    };
  }

  // ─────────────────────────────────────────────────────────────
  // Find chess coordinates
  // ─────────────────────────────────────────────────────────────

  const sqReg = /\b([a-h][1-8])\b/g;
  const sqs = [...moveStr.matchAll(sqReg)].map((m) => m[1]);

  // Example:
  //
  // "e2 e4"
  // "e2 to e4"
  // "move e2 e4"
  //
  if (sqs.length >= 2) {
    const from = sqs[0];
    const to = sqs[1];

    if (!board[from] || getColor(board[from]) !== color) {
      return {
        error: `There is no ${
          color === "w" ? "white" : "black"
        } piece on ${from}.`,
      };
    }

    const legal = legalMoves(board, from, ep, castling);

    const ok = legal.includes(to);

    const label = ok
      ? toAlgebraic(board, from, to, ep, castling, "Q")
      : `${from} to ${to}`;

    return {
      from,
      to,
      isQuery,
      possible: ok,
      label,
    };
  }

  // ─────────────────────────────────────────────────────────────
  // Piece + destination
  //
  // knight to c6
  // night to c6
  // knight c6
  // N c6
  // ─────────────────────────────────────────────────────────────

  let pieceType = null;

  for (const [name, type] of Object.entries(pieceAliases)) {
    if (new RegExp(`\\b${name}\\b`, "i").test(t)) {
      pieceType = type;
      break;
    }
  }

  // Also support normalized single-letter notation.
  if (!pieceType) {
    const letterMatch = moveStr.match(/\b([KQRBNP])\b/i);
    if (letterMatch) {
      pieceType = letterMatch[1].toUpperCase();
    }
  }

  if (pieceType && sqs.length >= 1) {
    const to = sqs[sqs.length - 1];

    const candidates = Object.keys(board).filter(
      (s) =>
        board[s] === `${color}${pieceType}` &&
        legalMoves(board, s, ep, castling).includes(to)
    );

    if (!candidates.length) {
      const pieceNames = {
        K: "king",
        Q: "queen",
        R: "rook",
        B: "bishop",
        N: "knight",
        P: "pawn",
      };

      return {
        error: `No ${pieceNames[pieceType]} can legally move to ${to}.`,
        possible: false,
      };
    }

    // If multiple pieces can reach the same square,
    // try to use a spoken starting square if available.
    let from = candidates[0];

    if (sqs.length >= 2) {
      const possibleFrom = sqs.find(
        (s) =>
          board[s] === `${color}${pieceType}` &&
          legalMoves(board, s, ep, castling).includes(to)
      );

      if (possibleFrom) {
        from = possibleFrom;
      }
    }

    const label = toAlgebraic(board, from, to, ep, castling, "Q");

    return {
      from,
      to,
      isQuery,
      possible: true,
      label,
    };
  }

  // ─────────────────────────────────────────────────────────────
  // Destination only
  //
  // "e4"
  // "e four"
  // "c6"
  // ─────────────────────────────────────────────────────────────

  if (sqs.length === 1) {
    const to = sqs[0];

    const pawns = Object.keys(board).filter(
      (s) =>
        board[s] === `${color}P` &&
        legalMoves(board, s, ep, castling).includes(to)
    );

    if (pawns.length) {
      const from = pawns[0];

      return {
        from,
        to,
        isQuery,
        possible: true,
        label: toAlgebraic(board, from, to, ep, castling, "Q"),
      };
    }

    return {
      error: `I heard ${to}, but could not find a legal move to that square.`,
      possible: false,
    };
  }

  return {
    error: `I could not understand "${transcript}".`,
  };
}

// ─── ELO Levels ─────────────────────────────────────────────────────────────
function eloLabel(elo) {
  if (elo < 400) return "Absolute Beginner";
  if (elo < 700) return "Beginner";
  if (elo < 1000) return "Casual";
  if (elo < 1200) return "Intermediate";
  if (elo < 1500) return "Club Player";
  if (elo < 1800) return "Advanced";
  if (elo < 2000) return "Expert";
  if (elo < 2200) return "Candidate Master";
  if (elo < 2400) return "International Master";
  if (elo < 2600) return "Grandmaster";
  return "Super Grandmaster";
}

// ─── Main Component ──────────────────────────────────────────────────────────
export default function ChessGame() {
  const [phase, setPhase] = useState("setup");
  const [playerColor, setPlayerColor] = useState("w");
  const [elo, setElo] = useState(1200);
  const [eloInput, setEloInput] = useState("1200");

  const [board, setBoard] = useState(INIT_BOARD);
  const [turn, setTurn] = useState("w");
  const [selected, setSelected] = useState(null);
  const [legalSqs, setLegalSqs] = useState([]);
  const [enPassant, setEnPassant] = useState(null);
  const [castling, setCastling] = useState(INIT_CASTLING);
  const [lastMove, setLastMove] = useState(null);
  const [status, setStatus] = useState("");
  const [moves, setMoves] = useState([]);
  const [gameOver, setGameOver] = useState(false);

  const [promoModal, setPromoModal] = useState(null);
  const [pendingMove, setPendingMove] = useState(null);

  const [aiThinking, setAiThinking] = useState(false);
  const [stockfishReady, setStockfishReady] = useState(false);
  const [sfError, setSfError] = useState(false);

  const [soundEnabled, setSoundEnabled] = useState(true);
  const [listening, setListening] = useState(false);
  const [voiceStatus, setVoiceStatus] = useState("");
  const [pendingVoice, setPendingVoice] = useState(null);

  const sfRef = useRef(null);
  const sfCallbackRef = useRef(null);
  const sfTimeoutRef = useRef(null);
  const recogRef = useRef(null);
  const movesEndRef = useRef(null);
  const boardRef = useRef({ board, enPassant, castling });

  useEffect(() => {
    boardRef.current = { board, enPassant, castling };
  }, [board, enPassant, castling]);

  // Scroll moves to bottom
  useEffect(() => {
    movesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [moves]);

  // ── Stockfish Init ─────────────────────────────────────────────────────────
  useEffect(() => {
    if (phase !== "game") return;
    try {
      const sf = new Worker(
        "https://cdn.jsdelivr.net/npm/stockfish@16.0.0/src/stockfish.js"
      );
      sf.onmessage = (e) => {
        const line = e.data;
        if (line === "uciok") {
          sf.postMessage("setoption name UCI_LimitStrength value true");
          sf.postMessage(
            `setoption name UCI_Elo value ${Math.max(
              1320,
              Math.min(3190, elo)
            )}`
          );
          sf.postMessage("isready");
        }
        if (line === "readyok") setStockfishReady(true);
        if (line.startsWith("bestmove") && sfCallbackRef.current) {
          clearTimeout(sfTimeoutRef.current);
          const parts = line.split(" ");
          const mv = parts[1];
          if (mv && mv !== "(none)") sfCallbackRef.current(mv);
          sfCallbackRef.current = null;
        }
      };
      sf.onerror = () => setSfError(true);
      sf.postMessage("uci");
      sfRef.current = sf;
    } catch {
      setSfError(true);
    }
    return () => {
      sfRef.current?.terminate();
      sfRef.current = null;
    };
  }, [phase]);

  // ── Board to FEN ───────────────────────────────────────────────────────────
  const boardToFen = useCallback((b, t, ep, cas) => {
    let fen = "";
    for (let r = 7; r >= 0; r--) {
      let empty = 0;
      for (let f = 0; f < 8; f++) {
        const s = sq(fileChr(f), r + 1);
        const p = b[s];
        if (!p) {
          empty++;
        } else {
          if (empty) {
            fen += empty;
            empty = 0;
          }
          const c = p[0] === "w" ? p[1].toUpperCase() : p[1].toLowerCase();
          fen += c;
        }
      }
      if (empty) fen += empty;
      if (r > 0) fen += "/";
    }
    const ct = t === "w" ? "w" : "b";
    let castle = "";
    if (cas.wK) castle += "K";
    if (cas.wQ) castle += "Q";
    if (cas.bK) castle += "k";
    if (cas.bQ) castle += "q";
    if (!castle) castle = "-";
    fen += ` ${ct} ${castle} ${ep || "-"} 0 1`;
    return fen;
  }, []);

  // ── Make Move ─────────────────────────────────────────────────────────────
  const executeMove = useCallback(
    (b, from, to, ep, cas, promo, isAI = false) => {
      const notation = toAlgebraic(b, from, to, ep, cas, promo || "Q");
      const {
        board: nb,
        enPassant: ne,
        castling: nc,
      } = applyMoveFix(b, from, to, ep, cas, promo || "Q");
      const nextTurn = b[from][0] === "w" ? "b" : "w";
      const allMoves = allLegalMoves(nb, nextTurn, ne, nc);
      const inCheck = isInCheck(nb, nextTurn, ne, nc);

      setBoard(nb);
      setEnPassant(ne);
      setCastling(nc);
      setTurn(nextTurn);
      setLastMove({ from, to });
      setSelected(null);
      setLegalSqs([]);
      setMoves((prev) => [...prev, notation]);

      if (isAI && soundEnabled) {
        setTimeout(() => speakText(notationToSpeech(notation), 1.0, 1.1), 300);
      }

      if (!allMoves.length) {
        const result = inCheck
          ? `Checkmate! ${b[from][0] === "w" ? "White" : "Black"} wins!`
          : "Stalemate! Draw.";
        setStatus(result);
        setGameOver(true);
        if (soundEnabled) setTimeout(() => speakText(result), 800);
      } else {
        setStatus(
          inCheck ? `${nextTurn === "w" ? "White" : "Black"} is in check!` : ""
        );
        setAiThinking(false);
      }

      return { nb, ne, nc, nextTurn };
    },
    [soundEnabled]
  );

  // ── Stockfish Move ────────────────────────────────────────────────────────
  const triggerAI = useCallback(
    (b, t, ep, cas) => {
      if (gameOver) return;
      setAiThinking(true);
      const params = eloToParams(elo);

      if (stockfishReady && sfRef.current && !sfError) {
        const fen = boardToFen(b, t, ep, cas);
        sfRef.current.postMessage(`position fen ${fen}`);
        sfRef.current.postMessage(
          `go movetime ${elo < 800 ? 200 : elo < 1600 ? 500 : 1200}`
        );
        sfCallbackRef.current = (mv) => {
          const from = mv.slice(0, 2);
          const to = mv.slice(2, 4);
          const promo = mv[4] ? mv[4].toUpperCase() : "Q";
          setAiThinking(false);
          executeMove(b, from, to, ep, cas, promo, true);
        };
        sfTimeoutRef.current = setTimeout(() => {
          if (sfCallbackRef.current) {
            sfCallbackRef.current = null;
            const m = getAIMove(b, t, ep, cas, elo, params.randomness);
            if (m) executeMove(b, m.from, m.to, ep, cas, "Q", true);
            setAiThinking(false);
          }
        }, 5000);
      } else {
        setTimeout(() => {
          const m = getAIMove(b, t, ep, cas, elo, params.randomness);
          if (m) executeMove(b, m.from, m.to, ep, cas, "Q", true);
          setAiThinking(false);
        }, 300 + Math.random() * 400);
      }
    },
    [stockfishReady, sfError, elo, boardToFen, executeMove, gameOver]
  );

  // ── Click Handler ─────────────────────────────────────────────────────────
  const handleSquareClick = useCallback(
    (sqName) => {
      if (turn !== playerColor || gameOver || aiThinking || listening) return;
      if (pendingVoice) {
        setPendingVoice(null);
        setVoiceStatus("");
      }

      const piece = board[sqName];
      if (selected) {
        if (legalSqs.includes(sqName)) {
          const prom =
            board[selected]?.[1] === "P" &&
            (sqName[1] === "8" || sqName[1] === "1");
          if (prom) {
            setPromoModal(sqName);
            setPendingMove({ from: selected, to: sqName });
            return;
          }
          const { nb, ne, nc, nextTurn } = executeMove(
            board,
            selected,
            sqName,
            enPassant,
            castling,
            "Q"
          );
          if (nextTurn !== playerColor && !gameOver) {
            setTimeout(() => triggerAI(nb, nextTurn, ne, nc), 100);
          }
          return;
        }
        if (piece && getColor(piece) === playerColor) {
          setSelected(sqName);
          setLegalSqs(legalMoves(board, sqName, enPassant, castling));
          return;
        }
        setSelected(null);
        setLegalSqs([]);
        return;
      }
      if (piece && getColor(piece) === playerColor) {
        setSelected(sqName);
        setLegalSqs(legalMoves(board, sqName, enPassant, castling));
      }
    },
    [
      board,
      selected,
      legalSqs,
      turn,
      playerColor,
      gameOver,
      aiThinking,
      enPassant,
      castling,
      executeMove,
      triggerAI,
      listening,
      pendingVoice,
    ]
  );

  // ── Promotion ─────────────────────────────────────────────────────────────
  const handlePromo = (piece) => {
    if (!pendingMove) return;
    const { from, to } = pendingMove;
    const { nb, ne, nc, nextTurn } = executeMove(
      board,
      from,
      to,
      enPassant,
      castling,
      piece
    );
    setPromoModal(null);
    setPendingMove(null);
    if (nextTurn !== playerColor)
      setTimeout(() => triggerAI(nb, nextTurn, ne, nc), 100);
  };

  // ── Voice Input ───────────────────────────────────────────────────────────
  const executeParsedVoiceMove = useCallback(
    (parsed, b, ep, cas) => {
      const { from, to, label } = parsed;

      setPendingVoice(null);
      setVoiceStatus("");

      if (soundEnabled) {
        speakText(notationToSpeech(label));
      }

      const prom = b[from]?.[1] === "P" && (to[1] === "8" || to[1] === "1");

      if (prom) {
        setPromoModal(to);
        setPendingMove({ from, to });
        return;
      }

      const { nb, ne, nc, nextTurn } = executeMove(b, from, to, ep, cas, "Q");

      if (nextTurn !== playerColor) {
        setTimeout(() => triggerAI(nb, nextTurn, ne, nc), 100);
      }
    },
    [executeMove, playerColor, soundEnabled, triggerAI]
  );

  const startListening = useCallback(() => {
    if (turn !== playerColor || gameOver || aiThinking) return;

    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SR) {
      setVoiceStatus("Voice recognition is not supported in this browser.");
      return;
    }

    // If already listening, stop it.
    if (recogRef.current) {
      try {
        recogRef.current.stop();
      } catch {}
      recogRef.current = null;
    }

    // Stop TTS before listening so the microphone
    // doesn't hear the computer talking.
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }

    const recog = new SR();

    recog.lang = "en-US";

    // IMPORTANT:
    // We want the whole sentence, not just one tiny piece.
    recog.continuous = false;
    recog.interimResults = false;
    recog.maxAlternatives = 5;

    recog.onstart = () => {
      setListening(true);
      setVoiceStatus('Listening... Say for example "knight to c6".');
    };

    recog.onresult = (e) => {
      let transcript = "";

      // Combine all final results.
      for (let i = e.resultIndex; i < e.results.length; i++) {
        transcript += e.results[i][0].transcript + " ";
      }

      transcript = transcript.trim();

      if (!transcript) return;

      setVoiceStatus(`Heard: "${transcript}"`);

      const { board: b, enPassant: ep, castling: cas } = boardRef.current;

      const parsed = parseVoiceMove(transcript, b, playerColor, ep, cas);

      if (parsed.error) {
        setVoiceStatus(`Could not understand: ${parsed.error}`);

        if (soundEnabled) {
          speakText(parsed.error);
        }

        return;
      }

      if (parsed.isQuery) {
        const msg = parsed.possible
          ? `Yes, ${notationToSpeech(
              parsed.label
            )} is a legal move. Do you want to play it?`
          : `No, ${notationToSpeech(parsed.label)} is not a legal move.`;

        setVoiceStatus(msg);

        if (soundEnabled) {
          speakText(msg);
        }

        if (parsed.possible) {
          setPendingVoice(parsed);
        }

        return;
      }

      if (!parsed.possible) {
        const msg = "That move is not legal.";

        setVoiceStatus(msg);

        if (soundEnabled) {
          speakText(msg);
        }

        return;
      }

      executeParsedVoiceMove(parsed, b, ep, cas);
    };

    recog.onerror = (e) => {
      console.warn("Speech recognition error:", e);

      setListening(false);
      recogRef.current = null;

      if (e.error === "no-speech") {
        setVoiceStatus("I didn't hear anything. Try again.");
      } else if (e.error === "not-allowed") {
        setVoiceStatus("Microphone permission was denied.");
      } else {
        setVoiceStatus(`Voice error: ${e.error}`);
      }
    };

    recog.onend = () => {
      setListening(false);
      recogRef.current = null;
    };

    try {
      recog.start();
      recogRef.current = recog;
      setListening(true);
    } catch (err) {
      console.error(err);
      setListening(false);
      recogRef.current = null;
    }
  }, [
    turn,
    playerColor,
    gameOver,
    aiThinking,
    soundEnabled,
    executeParsedVoiceMove,
  ]);

  const stopListening = useCallback(() => {
    if (recogRef.current) {
      try {
        recogRef.current.stop();
      } catch {}

      recogRef.current = null;
    }

    setListening(false);
  }, []);

  const confirmVoiceMove = useCallback(() => {
    if (!pendingVoice) return;

    const { board: b, enPassant: ep, castling: cas } = boardRef.current;

    executeParsedVoiceMove(pendingVoice, b, ep, cas);
  }, [pendingVoice, executeParsedVoiceMove]);

  // ── Read All Moves ────────────────────────────────────────────────────────
  const readAllMoves = useCallback(() => {
    if (!moves.length) {
      speakText("No moves yet.");
      return;
    }
    const text = moves
      .map((m, i) => {
        const n = Math.floor(i / 2) + 1;
        if (i % 2 === 0) return `${n}. White plays ${notationToSpeech(m)}`;
        return `Black plays ${notationToSpeech(m)}`;
      })
      .join(". ");
    speakText(text, 0.9);
  }, [moves]);

  // ── Start Game ────────────────────────────────────────────────────────────
  const startGame = () => {
    setBoard(INIT_BOARD);
    setTurn("w");
    setSelected(null);
    setLegalSqs([]);
    setEnPassant(null);
    setCastling(INIT_CASTLING);
    setLastMove(null);
    setStatus("");
    setMoves([]);
    setGameOver(false);
    setAiThinking(false);
    setStockfishReady(false);
    setSfError(false);
    setVoiceStatus("");
    setPendingVoice(null);
    setPhase("game");
    if (playerColor === "b") {
      setTimeout(() => {
        const m = getAIMove(
          INIT_BOARD,
          "w",
          null,
          INIT_CASTLING,
          elo,
          eloToParams(elo).randomness
        );
        if (m) {
          const { nb, ne, nc, nextTurn } = (() => {
            const notation = toAlgebraic(
              INIT_BOARD,
              m.from,
              m.to,
              null,
              INIT_CASTLING,
              "Q"
            );
            const {
              board: nb,
              enPassant: ne,
              castling: nc,
            } = applyMoveFix(
              INIT_BOARD,
              m.from,
              m.to,
              null,
              INIT_CASTLING,
              "Q"
            );
            setBoard(nb);
            setEnPassant(ne);
            setCastling(nc);
            setTurn("b");
            setLastMove({ from: m.from, to: m.to });
            setMoves([notation]);
            if (soundEnabled)
              setTimeout(
                () => speakText(notationToSpeech(notation), 1.0, 1.1),
                500
              );
            return { nb, ne, nc, nextTurn: "b" };
          })();
        }
      }, 800);
    }
  };

  const resetGame = () => {
    setPhase("setup");
  };

  // ── Board Render ──────────────────────────────────────────────────────────
  const renderBoard = () => {
    const flipped = playerColor === "b";
    const ranks = flipped
      ? ["1", "2", "3", "4", "5", "6", "7", "8"]
      : ["8", "7", "6", "5", "4", "3", "2", "1"];
    const files = flipped
      ? ["h", "g", "f", "e", "d", "c", "b", "a"]
      : ["a", "b", "c", "d", "e", "f", "g", "h"];
    return (
      <div style={{ position: "relative" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "24px repeat(8, 60px) 24px",
            gridTemplateRows: "repeat(8, 60px)",
            gap: 0,
          }}
        >
          {ranks.map((rank, ri) => (
            <>
              <div
                key={`rl-${rank}`}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#8B8B7A",
                  fontSize: 12,
                  fontFamily: "monospace",
                  userSelect: "none",
                }}
              >
                {rank}
              </div>
              {files.map((file, fi) => {
                const sqName = `${file}${rank}`;
                const piece = board[sqName];
                const isLight = (fileIdx(file) + parseInt(rank)) % 2 === 1;
                const isSelected = selected === sqName;
                const isLegal = legalSqs.includes(sqName);
                const isLast =
                  lastMove &&
                  (lastMove.from === sqName || lastMove.to === sqName);
                let bg = isLight ? "#F0D9B5" : "#B58863";
                if (isLast) bg = isLight ? "#CDD16E" : "#AABA3A";
                if (isSelected) bg = "#6fc";
                return (
                  <div
                    key={sqName}
                    onClick={() => handleSquareClick(sqName)}
                    style={{
                      width: 60,
                      height: 60,
                      background: bg,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      position: "relative",
                      cursor: "pointer",
                      transition: "background 0.15s",
                    }}
                  >
                    {isLegal && !piece && (
                      <div
                        style={{
                          width: 18,
                          height: 18,
                          borderRadius: "50%",
                          background: "rgba(0,0,0,0.18)",
                          position: "absolute",
                          pointerEvents: "none",
                        }}
                      />
                    )}
                    {isLegal && piece && (
                      <div
                        style={{
                          position: "absolute",
                          inset: 0,
                          border: "3px solid rgba(0,0,0,0.3)",
                          borderRadius: "50%",
                          pointerEvents: "none",
                        }}
                      />
                    )}
                    {piece && <PieceSVG piece={piece} size={52} />}
                  </div>
                );
              })}
              <div
                key={`rr-${rank}`}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#8B8B7A",
                  fontSize: 12,
                  fontFamily: "monospace",
                  userSelect: "none",
                }}
              >
                {rank}
              </div>
            </>
          ))}
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "24px repeat(8, 60px) 24px",
            paddingTop: 4,
          }}
        >
          <div />
          {files.map((f) => (
            <div
              key={f}
              style={{
                textAlign: "center",
                color: "#8B8B7A",
                fontSize: 12,
                fontFamily: "monospace",
                userSelect: "none",
              }}
            >
              {f}
            </div>
          ))}
          <div />
        </div>
      </div>
    );
  };

  // ── Moves Panel ───────────────────────────────────────────────────────────
  const renderMoves = () => {
    const pairs = [];
    for (let i = 0; i < moves.length; i += 2) {
      pairs.push({ n: Math.floor(i / 2) + 1, w: moves[i], b: moves[i + 1] });
    }
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 4,
          }}
        >
          <span
            style={{
              color: "#CCC",
              fontWeight: 700,
              fontSize: 13,
              fontFamily: "'Cinzel', serif",
              letterSpacing: 1,
            }}
          >
            MOVES
          </span>
          <button
            onClick={() => {
              setMoves([]);
            }}
            style={{
              background: "transparent",
              border: "none",
              color: "#777",
              cursor: "pointer",
              fontSize: 11,
              padding: "2px 6px",
            }}
          >
            Clear
          </button>
        </div>
        <div
          style={{
            height: 260,
            overflowY: "auto",
            background: "rgba(0,0,0,0.25)",
            borderRadius: 8,
            padding: "8px 6px",
          }}
        >
          {pairs.length === 0 && (
            <div
              style={{
                color: "#666",
                fontSize: 12,
                textAlign: "center",
                paddingTop: 20,
              }}
            >
              No moves yet
            </div>
          )}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "28px 1fr 1fr",
              gap: "2px 0",
              fontSize: 13,
            }}
          >
            {pairs.map(({ n, w, b }) => (
              <>
                <span
                  key={`n${n}`}
                  style={{
                    color: "#888",
                    fontSize: 11,
                    paddingTop: 1,
                    userSelect: "none",
                  }}
                >
                  {n}.
                </span>
                <span
                  key={`w${n}`}
                  style={{
                    color: "#E8D5A3",
                    fontFamily: "monospace",
                    padding: "1px 6px",
                    borderRadius: 4,
                    background: "rgba(255,255,255,0.04)",
                  }}
                >
                  {w || ""}
                </span>
                <span
                  key={`b${n}`}
                  style={{
                    color: "#AAA",
                    fontFamily: "monospace",
                    padding: "1px 6px",
                    borderRadius: 4,
                    background: b ? "rgba(255,255,255,0.02)" : "transparent",
                  }}
                >
                  {b || ""}
                </span>
              </>
            ))}
          </div>
          <div ref={movesEndRef} />
        </div>
        <button
          onClick={readAllMoves}
          style={{
            background: "linear-gradient(135deg,#2a5c45,#1e3d2f)",
            border: "1px solid #3a7a5a",
            color: "#7fffa0",
            borderRadius: 8,
            padding: "8px 0",
            cursor: "pointer",
            fontSize: 13,
            fontWeight: 600,
            letterSpacing: 0.5,
            transition: "all 0.2s",
          }}
        >
          Read All Moves Aloud
        </button>
      </div>
    );
  };

  // ── Setup Screen ──────────────────────────────────────────────────────────
  if (phase === "setup") {
    return (
      <div
        style={{
          minHeight: "100vh",
          background:
            "linear-gradient(135deg,#0d1117 0%,#161b22 50%,#0a0f16 100%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "'Crimson Text', serif",
          padding: 20,
        }}
      >
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700;900&family=Crimson+Text:ital,wght@0,400;0,600;1,400&display=swap');
          * { box-sizing: border-box; }
          ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: rgba(0,0,0,0.2); } ::-webkit-scrollbar-thumb { background: #4a7a5a; border-radius: 2px; }
          .elo-slider::-webkit-slider-thumb { -webkit-appearance: none; width: 20px; height: 20px; border-radius: 50%; background: #6fbf8a; cursor: pointer; box-shadow: 0 0 8px rgba(111,191,138,0.6); }
          .elo-slider::-webkit-slider-runnable-track { height: 4px; border-radius: 2px; background: linear-gradient(90deg, #4a7a5a, #6fbf8a); }
          .color-btn:hover { transform: scale(1.05); }
          .start-btn:hover { background: linear-gradient(135deg,#3a7a5a,#2e6b4a) !important; box-shadow: 0 8px 30px rgba(111,191,138,0.4) !important; }
        `}</style>
        <div
          style={{
            background: "rgba(255,255,255,0.03)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 24,
            padding: "48px 40px",
            maxWidth: 480,
            width: "100%",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: 48, marginBottom: 8 }}>♟</div>
          <h1
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: 32,
              color: "#E8D5A3",
              margin: "0 0 6px",
              fontWeight: 900,
              letterSpacing: 2,
            }}
          >
            CHESS
          </h1>
          <p
            style={{
              color: "#8B8B7A",
              fontSize: 14,
              marginBottom: 36,
              letterSpacing: 1,
            }}
          >
            Powered by Stockfish AI
          </p>

          <div style={{ marginBottom: 28 }}>
            <div
              style={{
                color: "#CCC",
                fontSize: 13,
                fontFamily: "'Cinzel',serif",
                letterSpacing: 1,
                marginBottom: 14,
              }}
            >
              CHOOSE YOUR COLOR
            </div>
            <div style={{ display: "flex", gap: 16, justifyContent: "center" }}>
              {["w", "b"].map((c) => (
                <button
                  key={c}
                  className="color-btn"
                  onClick={() => setPlayerColor(c)}
                  style={{
                    width: 100,
                    height: 100,
                    borderRadius: 16,
                    border: `3px solid ${
                      playerColor === c ? "#6fbf8a" : "rgba(255,255,255,0.1)"
                    }`,
                    background:
                      c === "w"
                        ? "linear-gradient(135deg,#F0D9B5,#D4B896)"
                        : "linear-gradient(135deg,#2C1810,#1a0e09)",
                    cursor: "pointer",
                    transition: "all 0.2s",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                  }}
                >
                  <div style={{ fontSize: 36 }}>{c === "w" ? "♔" : "♚"}</div>
                  <div
                    style={{
                      color: c === "w" ? "#2C1810" : "#F0D9B5",
                      fontSize: 12,
                      fontFamily: "'Cinzel',serif",
                      fontWeight: 600,
                    }}
                  >
                    {c === "w" ? "WHITE" : "BLACK"}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: 32 }}>
            <div
              style={{
                color: "#CCC",
                fontSize: 13,
                fontFamily: "'Cinzel',serif",
                letterSpacing: 1,
                marginBottom: 8,
              }}
            >
              AI STRENGTH
            </div>
            <div
              style={{
                color: "#6fbf8a",
                fontSize: 22,
                fontWeight: 700,
                marginBottom: 4,
              }}
            >
              {elo} ELO
            </div>
            <div style={{ color: "#8B8B7A", fontSize: 12, marginBottom: 14 }}>
              {eloLabel(elo)}
            </div>
            <input
              type="range"
              min={100}
              max={3000}
              step={50}
              value={elo}
              className="elo-slider"
              onChange={(e) => {
                setElo(Number(e.target.value));
                setEloInput(String(e.target.value));
              }}
              style={{
                width: "100%",
                appearance: "none",
                height: 4,
                outline: "none",
                border: "none",
                background: "transparent",
              }}
            />
            <div
              style={{
                display: "flex",
                gap: 8,
                marginTop: 10,
                justifyContent: "center",
              }}
            >
              <input
                type="number"
                min={100}
                max={3000}
                value={eloInput}
                onChange={(e) => {
                  setEloInput(e.target.value);
                  const v = Number(e.target.value);
                  if (v >= 100 && v <= 3000) setElo(v);
                }}
                style={{
                  width: 90,
                  textAlign: "center",
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.15)",
                  borderRadius: 8,
                  color: "#E8D5A3",
                  fontSize: 14,
                  padding: "6px 8px",
                  outline: "none",
                }}
              />
              <span
                style={{ color: "#666", fontSize: 12, alignSelf: "center" }}
              >
                or type ELO
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginBottom: 24,
              padding: "10px 16px",
              background: "rgba(111,191,138,0.06)",
              borderRadius: 10,
              border: "1px solid rgba(111,191,138,0.15)",
            }}
          >
            <input
              type="checkbox"
              id="sound"
              checked={soundEnabled}
              onChange={(e) => setSoundEnabled(e.target.checked)}
              style={{ accentColor: "#6fbf8a", width: 16, height: 16 }}
            />
            <label
              htmlFor="sound"
              style={{ color: "#AAA", fontSize: 13, cursor: "pointer" }}
            >
              Enable voice announcements (AI moves, TTS)
            </label>
          </div>

          <button
            className="start-btn"
            onClick={startGame}
            style={{
              width: "100%",
              padding: "14px 0",
              background: "linear-gradient(135deg,#2a5c45,#1e3d2f)",
              border: "1px solid #3a7a5a",
              borderRadius: 12,
              color: "#7fffa0",
              fontSize: 16,
              fontFamily: "'Cinzel',serif",
              fontWeight: 700,
              letterSpacing: 2,
              cursor: "pointer",
              transition: "all 0.25s",
              boxShadow: "0 4px 20px rgba(111,191,138,0.2)",
            }}
          >
            START GAME
          </button>
        </div>
      </div>
    );
  }

  // ── Game Screen ───────────────────────────────────────────────────────────
  const isPlayerTurn = turn === playerColor && !gameOver && !aiThinking;

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#0d1117 0%,#161b22 50%,#0a0f16 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        fontFamily: "'Crimson Text', serif",
        padding: "20px 12px",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700;900&family=Crimson+Text:ital,wght@0,400;0,600;1,400&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: rgba(0,0,0,0.2); } ::-webkit-scrollbar-thumb { background: #4a7a5a; border-radius: 2px; }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
        @keyframes breathe { 0%,100%{box-shadow:0 0 0 0 rgba(255,80,80,0.4)} 50%{box-shadow:0 0 0 8px rgba(255,80,80,0)} }
        .thinking-dot { animation: pulse 1.2s infinite; }
        .thinking-dot:nth-child(2) { animation-delay: 0.2s; }
        .thinking-dot:nth-child(3) { animation-delay: 0.4s; }
        .voice-btn:active { transform: scale(0.97); }
        .voice-btn.active { animation: breathe 1.5s infinite; }
      `}</style>

      {/* Header */}
      <div
        style={{
          width: "100%",
          maxWidth: 1100,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 16,
        }}
      >
        <h1
          style={{
            fontFamily: "'Cinzel',serif",
            color: "#E8D5A3",
            fontSize: 22,
            margin: 0,
            letterSpacing: 2,
          }}
        >
          CHESS
        </h1>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <div
            style={{ color: "#6fbf8a", fontSize: 12, fontFamily: "monospace" }}
          >
            {eloLabel(elo)} ({elo})
          </div>
          <div
            style={{
              width: 1,
              height: 16,
              background: "rgba(255,255,255,0.1)",
            }}
          />
          <div style={{ color: "#8B8B7A", fontSize: 12 }}>
            vs. {stockfishReady ? "Stockfish" : "AI"}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <input
              type="checkbox"
              id="snd"
              checked={soundEnabled}
              onChange={(e) => setSoundEnabled(e.target.checked)}
              style={{ accentColor: "#6fbf8a" }}
            />
            <label
              htmlFor="snd"
              style={{ color: "#8B8B7A", fontSize: 11, cursor: "pointer" }}
            >
              Sound
            </label>
          </div>
          <button
            onClick={resetGame}
            style={{
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.12)",
              color: "#AAA",
              borderRadius: 8,
              padding: "6px 14px",
              cursor: "pointer",
              fontSize: 12,
              fontFamily: "'Cinzel',serif",
            }}
          >
            New Game
          </button>
        </div>
      </div>

      {/* Main Layout */}
      <div
        style={{
          display: "flex",
          gap: 20,
          alignItems: "flex-start",
          width: "100%",
          maxWidth: 1100,
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        {/* Board + Status */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {/* Opponent label */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              paddingLeft: 24,
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                background: playerColor === "w" ? "#2C1810" : "#F0D9B5",
                border: "2px solid #555",
              }}
            />
            <span style={{ color: "#8B8B7A", fontSize: 13 }}>
              {playerColor === "w" ? "Black (AI)" : "White (AI)"}
            </span>
            {aiThinking && (
              <div style={{ display: "flex", gap: 3, marginLeft: 6 }}>
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="thinking-dot"
                    style={{
                      width: 5,
                      height: 5,
                      borderRadius: "50%",
                      background: "#6fbf8a",
                    }}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Board */}
          <div
            style={{
              borderRadius: 4,
              overflow: "hidden",
              boxShadow: "0 20px 60px rgba(0,0,0,0.7)",
            }}
          >
            {renderBoard()}
          </div>

          {/* Player label */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              paddingLeft: 24,
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                background: playerColor === "w" ? "#F0D9B5" : "#2C1810",
                border: "2px solid #888",
              }}
            />
            <span style={{ color: "#CCC", fontSize: 13 }}>
              You ({playerColor === "w" ? "White" : "Black"})
            </span>
            {isPlayerTurn && (
              <span style={{ color: "#6fbf8a", fontSize: 11, marginLeft: 4 }}>
                Your turn
              </span>
            )}
          </div>

          {/* Status */}
          {(status || gameOver) && (
            <div
              style={{
                textAlign: "center",
                padding: "10px 20px",
                background: gameOver
                  ? "rgba(111,191,138,0.1)"
                  : "rgba(255,200,0,0.08)",
                border: `1px solid ${
                  gameOver ? "rgba(111,191,138,0.3)" : "rgba(255,200,0,0.2)"
                }`,
                borderRadius: 10,
                color: gameOver ? "#7fffa0" : "#FFD700",
                fontSize: 14,
                fontFamily: "'Cinzel',serif",
              }}
            >
              {status}
            </div>
          )}
        </div>

        {/* Right Panel */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 14,
            minWidth: 240,
            maxWidth: 280,
            flex: 1,
          }}
        >
          {/* Moves Panel */}
          <div
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 16,
              padding: 16,
            }}
          >
            {renderMoves()}
          </div>

          {/* Voice Panel */}
          <div
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 16,
              padding: 16,
            }}
          >
            <div
              style={{
                color: "#CCC",
                fontWeight: 700,
                fontSize: 13,
                fontFamily: "'Cinzel',serif",
                letterSpacing: 1,
                marginBottom: 10,
              }}
            >
              VOICE CONTROL
            </div>
            <div
              style={{
                color: "#666",
                fontSize: 11,
                marginBottom: 12,
                lineHeight: 1.5,
              }}
            >
              Hold button and say a move (e.g. "e2 to e4", "knight to f3",
              "castle kingside") or ask "is e2 to e4 possible?"
            </div>
            <button
              className={`voice-btn${listening ? " active" : ""}`}
              onClick={listening ? stopListening : startListening}
              disabled={!isPlayerTurn}
              style={{
                width: "100%",
                padding: "14px 0",
                borderRadius: 12,
                border: `2px solid ${
                  listening ? "#ff5050" : isPlayerTurn ? "#6fbf8a" : "#333"
                }`,
                background: listening
                  ? "rgba(255,80,80,0.12)"
                  : isPlayerTurn
                  ? "rgba(111,191,138,0.08)"
                  : "rgba(255,255,255,0.02)",
                color: listening
                  ? "#ff8080"
                  : isPlayerTurn
                  ? "#7fffa0"
                  : "#444",
                cursor: isPlayerTurn ? "pointer" : "not-allowed",
                fontSize: 14,
                fontFamily: "'Cinzel',serif",
                fontWeight: 600,
                letterSpacing: 1,
                transition: "all 0.2s",
                userSelect: "none",
              }}
            >
              {listening
                ? "LISTENING... CLICK TO STOP"
                : isPlayerTurn
                ? "CLICK TO SPEAK"
                : "OPPONENT'S TURN"}
            </button>
            {voiceStatus && (
              <div
                style={{
                  marginTop: 10,
                  padding: "8px 10px",
                  background: "rgba(0,0,0,0.2)",
                  borderRadius: 8,
                  color: "#AAA",
                  fontSize: 11,
                  lineHeight: 1.5,
                }}
              >
                {voiceStatus}
              </div>
            )}
            {pendingVoice && (
              <div style={{ marginTop: 10, display: "flex", gap: 8 }}>
                <button
                  onClick={confirmVoiceMove}
                  style={{
                    flex: 1,
                    padding: "8px 0",
                    borderRadius: 8,
                    border: "1px solid #3a7a5a",
                    background: "rgba(111,191,138,0.1)",
                    color: "#7fffa0",
                    cursor: "pointer",
                    fontSize: 12,
                    fontWeight: 600,
                  }}
                >
                  Yes, Play It
                </button>
                <button
                  onClick={() => {
                    setPendingVoice(null);
                    setVoiceStatus("");
                  }}
                  style={{
                    flex: 1,
                    padding: "8px 0",
                    borderRadius: 8,
                    border: "1px solid #5a3a3a",
                    background: "rgba(191,111,111,0.08)",
                    color: "#ff9999",
                    cursor: "pointer",
                    fontSize: 12,
                    fontWeight: 600,
                  }}
                >
                  Cancel
                </button>
              </div>
            )}
          </div>

          {/* AI info */}
          <div
            style={{
              background: "rgba(255,255,255,0.02)",
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: 12,
              padding: "12px 14px",
              fontSize: 11,
              color: "#666",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 4,
              }}
            >
              <span>Engine</span>
              <span
                style={{
                  color: stockfishReady
                    ? "#6fbf8a"
                    : sfError
                    ? "#ff8080"
                    : "#FFA500",
                }}
              >
                {stockfishReady
                  ? "Stockfish Active"
                  : sfError
                  ? "Fallback AI"
                  : "Loading..."}
              </span>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 4,
              }}
            >
              <span>Target ELO</span>
              <span style={{ color: "#AAA" }}>{elo}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>Depth</span>
              <span style={{ color: "#AAA" }}>{eloToParams(elo).depth}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Promotion Modal */}
      {promoModal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.85)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 9999,
          }}
        >
          <div
            style={{
              background: "#1a1f2a",
              border: "1px solid rgba(255,255,255,0.15)",
              borderRadius: 20,
              padding: 32,
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: "'Cinzel',serif",
                color: "#E8D5A3",
                fontSize: 18,
                marginBottom: 20,
              }}
            >
              Promote Pawn
            </div>
            <div style={{ display: "flex", gap: 12 }}>
              {["Q", "R", "B", "N"].map((p) => (
                <button
                  key={p}
                  onClick={() => handlePromo(p)}
                  style={{
                    width: 72,
                    height: 72,
                    borderRadius: 12,
                    border: "2px solid rgba(255,255,255,0.15)",
                    background: "rgba(255,255,255,0.05)",
                    cursor: "pointer",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 4,
                    transition: "all 0.15s",
                  }}
                  onMouseEnter={(e) => (e.target.style.borderColor = "#6fbf8a")}
                  onMouseLeave={(e) =>
                    (e.target.style.borderColor = "rgba(255,255,255,0.15)")
                  }
                >
                  <PieceSVG piece={`${playerColor}${p}`} size={44} />
                  <span
                    style={{
                      color: "#AAA",
                      fontSize: 10,
                      fontFamily: "monospace",
                    }}
                  >
                    {p === "Q"
                      ? "Queen"
                      : p === "R"
                      ? "Rook"
                      : p === "B"
                      ? "Bishop"
                      : "Knight"}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
