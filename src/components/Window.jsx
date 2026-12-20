import { useEffect, useRef, useState } from 'react';
import { useWM } from '../context/WindowContext';
import s from './Window.module.css';

export default function Window({ id, title, w = 560, h = 400, x = 90, y = 50, onClose, children }) {
  const { wins, close, minimize, maximize, focus } = useWM();
  const st = wins[id];
  const [pos, setPos] = useState({ x, y });
  const drag = useRef(null); // useRef: drag offset without re-renders

  useEffect(() => {
    const move = (e) => drag.current && setPos({ x: e.clientX - drag.current.dx, y: Math.max(0, e.clientY - drag.current.dy) });
    const up = () => (drag.current = null);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    return () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); };
  }, []);

  if (!st || st.min) return null;
  const style = st.max ? { inset: '0 0 44px 0', zIndex: st.z } : { left: pos.x, top: pos.y, width: w, height: h, zIndex: st.z };

  return (
    <section className={s.win} style={style} onPointerDown={() => focus(id)}>
      <header className={s.bar} onPointerDown={(e) => { if (e.target.tagName !== 'BUTTON') drag.current = { dx: e.clientX - pos.x, dy: e.clientY - pos.y }; }} onDoubleClick={() => maximize(id)}>
        <span>{title}</span>
        <div>
          <button aria-label="minimize" onClick={() => minimize(id)}>_</button>
          <button aria-label="maximize" onClick={() => maximize(id)}>▢</button>
          <button aria-label="close" className={s.x} onClick={() => (onClose ? onClose() : close(id))}>x</button>
        </div>
      </header>
      <div className={s.body}>{children}</div>
    </section>
  );
}
