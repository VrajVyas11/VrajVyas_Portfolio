import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import game from '../data/game.json';
import dark from '../assets/board/dark.webp';
import light from '../assets/board/light.webp';
import pieces from '../assets/board/pieces.webp';

/** The order of the pieces in the picture. */
const ORDER = ['wP', 'wN', 'wB', 'wR', 'wQ', 'wK', 'bP', 'bN', 'bB', 'bR', 'bQ', 'bK'];
const NAMES: Record<string, string> = { P: 'pawn', N: 'knight', B: 'bishop', R: 'rook', Q: 'queen', K: 'king' };
const FILES = 'abcdefgh';
// Seen from Black's side, because Black is the one to move.
const place = (square: string) => ({ column: 7 - FILES.indexOf(square[0]), row: Number(square[1]) - 1 });
const SQUARES = Array.from({ length: 64 }, (_, i) => FILES[7 - (i % 8)] + (Math.floor(i / 8) + 1));

const NOTES: Record<string, string> = {
  '11...Na4': 'Correct. Taking the knight loses material: after 12. Nxa4 Nxe4, Black attacks the queen on c5 and the bishop on g5 at once.',
  '17...Be6': "Fischer offers his queen, and Byrne accepts.",
  '18. Bxb6': 'A series of discovered checks follows, winning back material with every move.',
  '23...axb6': 'Black has more than enough for the queen, and the white rook on h1 is still out of play.',
  '41...Rc2#': 'Checkmate. Fischer was 13 years old.',
};

/** Loads the picture with all pieces at once, long before anyone reaches the board. A lost or stuck download is tried again. */
function usePieces() {
  const [state, setState] = useState<'' | 'waiting' | 'failed' | 'ready'>('');
  const [round, setRound] = useState(0);
  const [picture, setPicture] = useState('');
  useEffect(() => {
    let active = true, tries = 0;
    const timers: number[] = [];
    const attempt = () => {
      if (!active) return;
      const image = new Image(), number = tries++;
      let over = false;
      const next = (wait: number) => {
        if (over || !active) return;
        over = true;
        if (tries < 5) timers.push(window.setTimeout(attempt, wait)); else setState('failed');
      };
      image.fetchPriority = 'high';
      image.src = number || round ? `${pieces}?again=${round}-${number}` : pieces;
      image.decode().then(() => { if (!active) return; active = false; timers.forEach(clearTimeout); setPicture(image.src); setState('ready'); }, () => next(1000 * tries));
      // The slow one may still win, a second one just starts beside it.
      timers.push(window.setTimeout(() => next(0), 12000));
    };
    setState('waiting');
    attempt();
    return () => { active = false; timers.forEach(clearTimeout); };
  }, [round]);
  return { state, picture, again: () => setRound((r) => r + 1) };
}

export default function ChessPuzzle() {
  const { state: loading, picture, again } = usePieces();
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [message, setMessage] = useState('Donald Byrne against Bobby Fischer, New York 1956. Black to move. Find the move Fischer played.');
  const [wrong, setWrong] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const [drag, setDrag] = useState<{ id: string; x: number; y: number } | null>(null);
  const [hint, setHint] = useState(false);
  const start = useRef<{ x: number; y: number; square: string; was: string | null } | null>(null);
  const board = useRef<HTMLDivElement>(null);
  const frame = game.frames[index] as (typeof game.frames)[number] & { from?: string; to?: string; label?: string };
  const last = game.frames.length - 1;
  const solved = index > 0;
  const pieceAt = (square: string) => frame.pieces.find((p) => p.square === square);
  const targets = picked && !solved ? game.legal.filter((m) => m.startsWith(picked)).map((m) => m.slice(2)) : [];

  const go = (to: number) => {
    const next = game.frames[to] as { label?: string };
    setIndex(to); setPicked(null); setWrong(null); setHint(false);
    if (to === 0) setMessage('Donald Byrne against Bobby Fischer, New York 1956. Black to move. Find the move Fischer played.');
    else setMessage(NOTES[next.label!] ?? '');
  };
  useEffect(() => {
    if (!playing) return;
    if (index >= last) { setPlaying(false); return; }
    const pause = NOTES[(frame as { label?: string }).label ?? ''] && index > 1 ? 3200 : 850;
    const timer = setTimeout(() => go(index + 1), pause);
    return () => clearTimeout(timer);
  }, [playing, index, last, frame]);

  const attempt = (from: string, to: string) => {
    const move = from + to;
    setPicked(null);
    if (move === game.solution) { go(1); return; }
    if (from === to) return;
    if (game.legal.includes(move)) {
      setWrong(to);
      const piece = pieceAt(from)!;
      setMessage(`The ${NAMES[piece.art[1]]} can go to ${to}, but there is a stronger move.`);
      setTimeout(() => setWrong(null), 700);
    } else setMessage('That move is not legal. Select a black piece to see its moves.');
  };
  const press = (square: string) => {
    if (solved) return;
    if (picked && picked !== square && !pieceAt(square)?.art.startsWith('b')) { attempt(picked, square); return; }
    setPicked(picked === square ? null : pieceAt(square)?.art.startsWith('b') ? square : null);
  };

  const squareUnder = (event: ReactPointerEvent) => {
    const rect = board.current!.getBoundingClientRect();
    const column = Math.floor(((event.clientX - rect.left) / rect.width) * 8), row = Math.floor(((event.clientY - rect.top) / rect.height) * 8);
    return column >= 0 && column < 8 && row >= 0 && row < 8 ? SQUARES[row * 8 + column] : null;
  };
  const down = (event: ReactPointerEvent, id: string, square: string, mine: boolean) => {
    if (solved || !mine || event.button) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    start.current = { x: event.clientX, y: event.clientY, square, was: picked };
    setPicked(square);
    setDrag({ id, x: 0, y: 0 });
  };
  const move = (event: ReactPointerEvent) => {
    if (start.current && drag) setDrag({ ...drag, x: event.clientX - start.current.x, y: event.clientY - start.current.y });
  };
  const up = (event: ReactPointerEvent) => {
    if (!start.current) return;
    const { square, was } = start.current;
    const target = squareUnder(event);
    start.current = null;
    setDrag(null);
    if (target && target !== square) attempt(square, target);
    else if (was === square) setPicked(null);
  };

  return (
    <div className="chess">
      <div className={`board ${loading}`} ref={board} role="group" aria-label="Chess board, seen from Black's side">
        {SQUARES.map((square, i) => {
          const isLight = (i % 8 + Math.floor(i / 8)) % 2 === 0;
          const piece = pieceAt(square);
          const states = [picked === square && 'picked', targets.includes(square) && (piece ? 'take' : 'reach'), wrong === square && 'wrong',
            (frame.from === square || frame.to === square) && 'moved', hint && !solved && square === 'b6' && 'hint'].filter(Boolean).join(' ');
          return (
            <button key={square} type="button" className={`square ${states}`} onClick={() => press(square)} tabIndex={solved ? -1 : 0}
              style={{ backgroundColor: isLight ? '#e4dece' : '#609087', backgroundImage: `url(${isLight ? light : dark})`, backgroundPosition: `${(i % 8) * 14.3}% ${Math.floor(i / 8) * 14.3}%` }}
              aria-label={`${square}, ${piece ? `${piece.art[0] === 'w' ? 'white' : 'black'} ${NAMES[piece.art[1]]}` : 'empty'}`} aria-pressed={picked === square} />
          );
        })}
        {frame.pieces.map((piece) => {
          const { column, row } = place(piece.square);
          const held = drag?.id === piece.id;
          const mine = piece.art[0] === 'b';
          return (
            <span key={piece.id} aria-hidden="true"
              className={`piece ${held ? 'held' : ''} ${mine && !solved ? 'mine' : ''}`}
              style={{ backgroundImage: picture ? `url(${picture})` : undefined, backgroundPosition: `${(ORDER.indexOf(piece.art) / 11) * 100}% 0`, transform: `translate(calc(${column * 100}% + ${held ? drag.x : 0}px), calc(${row * 100}% + ${held ? drag.y : 0}px))` }}
              onPointerDown={(e) => down(e, piece.id, piece.square, mine)} onPointerMove={move} onPointerUp={up} onPointerCancel={() => { start.current = null; setDrag(null); }} />
          );
        })}
        {loading === 'waiting' && <p className="board-note late">Loading the pieces</p>}
        {loading === 'failed' && <p className="board-note">The pieces did not load. <button type="button" onClick={again}>Try again</button></p>}
        {frame.label === '11...Na4' && <span className="brilliant" style={{ transform: `translate(${place('a4').column * 100}%, ${place('a4').row * 100}%)` }} aria-hidden="true"><b>!!</b></span>}
      </div>
      <div className="chess-side">
        <h3>Try it: find the best move</h3>
        {frame.label && <p className="chess-move">{frame.label}</p>}
        <p className="chess-note" aria-live="polite">{message}</p>
        <p className="actions">
          {!solved && <button className="button" onClick={() => { setHint(true); setMessage('Look at the knight on b6.'); }}>Hint</button>}
          {!solved && <button className="button quiet" onClick={() => go(1)}>Show the move</button>}
          {solved && <button className="button" onClick={() => { if (index >= last) go(0); else setPlaying(!playing); }}>{index >= last ? 'Start over' : playing ? 'Pause' : 'Play the game'}</button>}
          {solved && index < last && <button className="button quiet" onClick={() => { setPlaying(false); go(index + 1); }}>Next move</button>}
          {solved && index < last && <button className="button quiet" onClick={() => { setPlaying(false); go(index - 1); }}>Back</button>}
        </p>
      </div>
    </div>
  );
}
