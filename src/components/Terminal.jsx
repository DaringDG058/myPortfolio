import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { projects, skills, games } from '../data';
import { useWM } from '../context/WindowContext';

const FORTUNES = ['The best bug is the one you never ship.', 'It works on my machine. Ship the machine.', 'There are only two hard things: cache invalidation, naming, and off-by-one errors.', 'Wanted level cleared. Go touch grass.'];

export default function Terminal() {
  const [log, setLog] = useState(['VICE_SHELL ready. Type "help".']);
  const [cmd, setCmd] = useState('');
  const box = useRef(null);
  const inp = useRef(null);
  const nav = useNavigate();
  const { open } = useWM();

  // scroll only the log box (scrollIntoView was shifting the whole desktop)
  useEffect(() => { if (box.current) box.current.scrollTop = box.current.scrollHeight; }, [log]);
  useEffect(() => { inp.current?.focus({ preventScroll: true }); }, []);

  const run = (raw) => {
    const [c, arg] = raw.trim().split(/\s+/);
    switch (c) {
      case 'help': return ['whoami projects skills games open <id> play contact resume fortune neofetch wanted hack sudo clear'];
      case 'whoami': return ['dushyanth: ISE @ MSRIT, CGPA 9.30, builds things that stream data.'];
      case 'projects': return projects.map((p) => `${p.id.padEnd(14)} ${p.date}`);
      case 'skills': return Object.entries(skills).map(([k, v]) => `${k}: ${v.join(', ')}`);
      case 'games': return games.map((g) => `- ${g.title}`);
      case 'open':
        if (projects.some((p) => p.id === arg)) { nav(`/project/${arg}`); return [`opening ${arg}...`]; }
        return [`unknown project "${arg ?? ''}". Try: projects`];
      case 'play': open('arcade'); return ['insert coin... Snake, Memory, Bug Whack loaded.'];
      case 'contact': open('contact'); return ['opening Contact'];
      case 'resume': open('resume'); return ['opening C:\\RESUME'];
      case 'about': open('about'); return ['launching About.exe'];
      case 'fortune': return [FORTUNES[Math.floor(Math.random() * FORTUNES.length)]];
      case 'wanted': return ['WANTED LEVEL: ★★★★★ (recruiters are in pursuit)'];
      case 'neofetch': return ['  /\\_/\\   OS: DUSHYANTH.OS v6.0', ' ( o.o )  Host: Bengaluru', '  > ^ <   Shell: VICE_SHELL', `          Projects: ${projects.length} | Games: ${games.length}`, '          Stack: React, Node, Python, Oracle'];
      case 'hack': return ['bypassing firewall... done', 'downloading hire_me.exe... 100%', 'just kidding. Please email me instead.'];
      case 'sudo': return ['nice try. permission denied.'];
      case '': return [];
      default: return [`${c}: command not found`];
    }
  };
  const submit = (e) => {
    e.preventDefault();
    if (cmd.trim() === 'clear') setLog([]);
    else setLog((l) => [...l, '> ' + cmd, ...run(cmd)]);
    setCmd('');
  };

  return (
    <div className="term" onClick={() => inp.current?.focus({ preventScroll: true })}>
      <div className="log" ref={box}>{log.map((l, i) => <pre key={i}>{l}</pre>)}</div>
      <form onSubmit={submit}>
        <span>{'>'}</span>
        <input ref={inp} value={cmd} onChange={(e) => setCmd(e.target.value)} spellCheck={false} autoComplete="off" aria-label="command" />
      </form>
    </div>
  );
}
