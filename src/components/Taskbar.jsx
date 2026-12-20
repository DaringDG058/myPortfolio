import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useWM } from '../context/WindowContext';
import { projects } from '../data';
import { APPS } from './Desktop';

export default function Taskbar() {
  const { wins, open, minimize, focus } = useWM();
  const { pathname } = useLocation();
  const [menu, setMenu] = useState(false);
  const [now, setNow] = useState(new Date());

  useEffect(() => { const t = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(t); }, []);

  const title = (id) => APPS.find((a) => a.id === id)?.label ?? 'project';
  return (
    <footer className="taskbar">
      {menu && (
        <nav className="start" onClick={() => setMenu(false)}>
          <NavLink to="/" end>Desktop</NavLink>
          {projects.map((p) => <NavLink key={p.id} to={`/project/${p.id}`}>{p.name}</NavLink>)}
          {APPS.map((a) => <button key={a.id} onClick={() => open(a.id)}>{a.label}</button>)}
        </nav>
      )}
      <button className="startbtn" onClick={() => setMenu(!menu)}>VICE</button>
      <div className="tasks">
        {Object.entries(wins).map(([id, w]) => (
          <button key={id} className={w.min ? '' : 'on'} onClick={() => (w.min ? focus(id) : minimize(id))}>{title(id)}</button>
        ))}
      </div>
      <span className="clock">{pathname} | {now.toLocaleTimeString()}</span>
    </footer>
  );
}
