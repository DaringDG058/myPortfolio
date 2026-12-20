import { useEffect, useRef, useState } from 'react';
const N = 16, rnd = () => [Math.floor(Math.random() * N), Math.floor(Math.random() * N)];

export default function Snake() {
  const [s, setS] = useState([[8, 8]]);
  const [food, setFood] = useState(rnd);
  const [dead, setDead] = useState(false);
  const [run, setRun] = useState(false);
  const dir = useRef([1, 0]);

  const turn = (m) => { if (m[0] !== -dir.current[0] || m[1] !== -dir.current[1]) dir.current = m; setRun(true); };
  useEffect(() => {
    const k = (e) => {
      const m = { ArrowUp: [0, -1], w: [0, -1], ArrowDown: [0, 1], s: [0, 1], ArrowLeft: [-1, 0], a: [-1, 0], ArrowRight: [1, 0], d: [1, 0] }[e.key.length === 1 ? e.key.toLowerCase() : e.key];
      if (m) { e.preventDefault(); turn(m); }
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, []);
  useEffect(() => {
    if (!run || dead) return;
    const t = setInterval(() => setS((sn) => {
      const h = [sn[0][0] + dir.current[0], sn[0][1] + dir.current[1]];
      if (h[0] < 0 || h[1] < 0 || h[0] >= N || h[1] >= N || sn.some((c) => c[0] === h[0] && c[1] === h[1])) { setDead(true); return sn; }
      const n = [h, ...sn];
      if (!(h[0] === food[0] && h[1] === food[1])) n.pop();
      return n;
    }), 120);
    return () => clearInterval(t);
  }, [run, dead, food]);
  useEffect(() => { if (s[0][0] === food[0] && s[0][1] === food[1]) setFood(rnd()); }, [s]);

  const reset = () => { setS([[8, 8]]); setFood(rnd()); dir.current = [1, 0]; setDead(false); setRun(false); };
  return (
    <div className="game">
      <p>Score {s.length - 1} {dead && <b className="pink"> WASTED</b>} {!run && !dead && <span className="dim"> press arrows or WASD</span>}</p>
      <div className="board" style={{ gridTemplateColumns: `repeat(${N}, 1fr)` }}>
        {Array.from({ length: N * N }, (_, i) => {
          const x = i % N, y = Math.floor(i / N);
          const on = s.some((c) => c[0] === x && c[1] === y), f = food[0] === x && food[1] === y;
          return <i key={i} className={on ? 'sn' : f ? 'fd' : ''} />;
        })}
      </div>
      <div className="dpad">
        <span /><button aria-label="up" onClick={() => turn([0, -1])}>▲</button><span />
        <button aria-label="left" onClick={() => turn([-1, 0])}>◀</button>
        <button aria-label="down" onClick={() => turn([0, 1])}>▼</button>
        <button aria-label="right" onClick={() => turn([1, 0])}>▶</button>
      </div>
      {dead && <button className="btn" onClick={reset}>Respawn</button>}
    </div>
  );
}
