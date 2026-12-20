import { useState } from 'react';
const ICONS = ['🚚', '🏎️', '🎮', '👾', '🌴', '🐊'];
const deal = () => [...ICONS, ...ICONS].map((v, i) => ({ v, i })).sort(() => Math.random() - 0.5);

export default function Memory() {
  const [cards, setCards] = useState(deal);
  const [up, setUp] = useState([]);
  const [done, setDone] = useState([]);
  const [moves, setMoves] = useState(0);

  const pick = (c) => {
    if (up.length === 2 || up.includes(c.i) || done.includes(c.v)) return;
    const next = [...up, c.i];
    setUp(next);
    if (next.length === 2) {
      setMoves((m) => m + 1);
      const [a, b] = next.map((i) => cards.find((x) => x.i === i));
      setTimeout(() => { if (a.v === b.v) setDone((d) => [...d, a.v]); setUp([]); }, 700);
    }
  };
  const reset = () => { setCards(deal()); setUp([]); setDone([]); setMoves(0); };
  return (
    <div className="game">
      <p>Moves {moves} {done.length === ICONS.length && <b className="pink"> MISSION PASSED</b>}</p>
      <div className="mem">
        {cards.map((c) => (
          <button key={c.i} onClick={() => pick(c)} className={up.includes(c.i) || done.includes(c.v) ? 'show' : ''}>
            {up.includes(c.i) || done.includes(c.v) ? c.v : '?'}
          </button>
        ))}
      </div>
      <button className="btn" onClick={reset}>Shuffle</button>
    </div>
  );
}
