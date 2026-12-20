import { useEffect, useState } from 'react';

export default function Whack() {
  const [t, setT] = useState(0);        // seconds left
  const [score, setScore] = useState(0);
  const [bug, setBug] = useState(-1);
  useEffect(() => {
    if (t <= 0) { setBug(-1); return; }
    const tick = setInterval(() => setT((x) => x - 1), 1000);
    const hop = setInterval(() => setBug(Math.floor(Math.random() * 9)), 650);
    return () => { clearInterval(tick); clearInterval(hop); };
  }, [t > 0]);
  const start = () => { setScore(0); setT(20); };
  const hit = (i) => { if (t > 0 && i === bug) { setScore((s) => s + 1); setBug(-1); } };
  return (
    <div className="game">
      <p>Bugs squashed {score} | Time {t}s {t === 0 && score > 0 && <b className="pink"> Final: {score}</b>}</p>
      <div className="holes">
        {Array.from({ length: 9 }, (_, i) => <button key={i} onClick={() => hit(i)}>{i === bug ? '🐛' : ''}</button>)}
      </div>
      {t === 0 && <button className="btn" onClick={start}>{score ? 'Again' : 'Start'}</button>}
    </div>
  );
}
