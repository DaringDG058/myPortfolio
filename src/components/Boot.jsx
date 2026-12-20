import { useEffect, useState } from 'react';

const LINES = ['DUSHYANTH.OS v6.0 // VICE CITY EDITION', 'checking memory ........ 16384 MB OK', 'mounting /projects ....... 6 found',
  'loading neon drivers ..... OK', 'syncing gps simulation ... 19 vehicles', 'welcome back, operator.'];

export default function Boot({ onDone }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (n >= LINES.length) { const t = setTimeout(onDone, 500); return () => clearTimeout(t); }
    const t = setTimeout(() => setN(n + 1), 380);
    return () => clearTimeout(t);
  }, [n, onDone]);
  return (
    <div className="boot" onClick={onDone}>
      {LINES.slice(0, n).map((l) => <p key={l}>{'> ' + l}</p>)}
      <p className="blink">_</p>
      <small>click to skip</small>
    </div>
  );
}
