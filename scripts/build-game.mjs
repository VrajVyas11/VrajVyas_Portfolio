// Turns the Game of the Century into plain data, so the page ships no chess engine.
// Run by hand with `node scripts/build-game.mjs` when the notes change.
import { writeFileSync } from 'node:fs';
import { Chess } from 'chess.js';

const PGN = `1. Nf3 Nf6 2. c4 g6 3. Nc3 Bg7 4. d4 O-O 5. Bf4 d5 6. Qb3 dxc4 7. Qxc4 c6 8. e4 Nbd7 9. Rd1 Nb6
10. Qc5 Bg4 11. Bg5 Na4 12. Qa3 Nxc3 13. bxc3 Nxe4 14. Bxe7 Qb6 15. Bc4 Nxc3 16. Bc5 Rfe8+ 17. Kf1 Be6
18. Bxb6 Bxc4+ 19. Kg1 Ne2+ 20. Kf1 Nxd4+ 21. Kg1 Ne2+ 22. Kf1 Nc3+ 23. Kg1 axb6 24. Qb4 Ra4 25. Qxb6 Nxd1
26. h3 Rxa2 27. Kh2 Nxf2 28. Re1 Rxe1 29. Qd8+ Bf8 30. Nxe1 Bd5 31. Nf3 Ne4 32. Qb8 b5 33. h4 h5 34. Ne5 Kg7
35. Kg1 Bc5+ 36. Kf1 Ng3+ 37. Ke1 Bb4+ 38. Kd1 Bb3+ 39. Kc1 Ne2+ 40. Kb1 Nc3+ 41. Kc1 Rc2#`;
const START_PLY = 21; // after 11. Bg5, Black to move

const source = new Chess();
source.loadPgn(PGN);
if (!source.isCheckmate()) throw new Error('The game should end in mate');
const moves = source.history({ verbose: true });

const board = new Chess();
let pieces = board.board().flat().filter(Boolean).map((p, i) => ({ id: `p${i}`, art: p.color + p.type.toUpperCase(), square: p.square }));
const frames = [];
let legal = [];
moves.forEach((move, index) => {
  if (index === START_PLY) {
    frames.push({ pieces: structuredClone(pieces) });
    legal = board.moves({ verbose: true }).map((m) => m.from + m.to);
  }
  board.move(move.san);
  const taken = move.isEnPassant() ? move.to[0] + move.from[1] : move.captured ? move.to : null;
  pieces = pieces.filter((p) => p.square !== taken).map((p) => {
    if (p.square === move.from) return { ...p, square: move.to };
    if (move.isKingsideCastle() && p.square === 'h' + move.from[1]) return { ...p, square: 'f' + move.from[1] };
    if (move.isQueensideCastle() && p.square === 'a' + move.from[1]) return { ...p, square: 'd' + move.from[1] };
    return p;
  });
  const placed = new Map(pieces.map((p) => [p.square, p.art]));
  for (const p of board.board().flat().filter(Boolean)) {
    if (placed.get(p.square) !== p.color + p.type.toUpperCase()) throw new Error(`Pieces drifted at ${move.san}`);
  }
  if (index >= START_PLY) {
    const label = `${Math.floor(index / 2) + 1}${index % 2 ? '...' : '. '}${move.san}`;
    frames.push({ pieces: structuredClone(pieces), from: move.from, to: move.to, label });
  }
});
writeFileSync(new URL('../src/data/game.json', import.meta.url), JSON.stringify({ solution: 'b6a4', legal, frames }));
console.log(`${frames.length} frames, ${legal.length} legal moves at the start`);
