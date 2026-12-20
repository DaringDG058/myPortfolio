import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Folder, User, Cpu, TerminalSquare, Gamepad2, Library, Mail, FileText } from 'lucide-react';
import { useWM } from '../context/WindowContext';
import Window from './Window';
import Taskbar from './Taskbar';
import Home from './Home';
import Explorer from './Explorer';
import ProjectView from './ProjectView';
import About from './About';
import Skills from './Skills';
import Terminal from './Terminal';
import Arcade from './Arcade';
import GameLibrary from './GameLibrary';
import Contact from './Contact';
import Resume from './Resume';

export const APPS = [
  { id: 'explorer', label: 'Projects', icon: Folder, title: 'C:\\PROJECTS', Comp: Explorer, x: 150, y: 40 },
  { id: 'about', label: 'About.exe', icon: User, title: 'ABOUT.EXE', Comp: About, x: 230, y: 70, h: 460 },
  { id: 'skills', label: 'Skills.sys', icon: Cpu, title: 'SKILLS.SYS', Comp: Skills, x: 310, y: 60 },
  { id: 'terminal', label: 'Terminal', icon: TerminalSquare, title: 'VICE_SHELL', Comp: Terminal, x: 120, y: 120 },
  { id: 'arcade', label: 'Arcade', icon: Gamepad2, title: 'ARCADE.EXE', Comp: Arcade, x: 200, y: 30, w: 420, h: 540 },
  { id: 'library', label: 'Game Library', icon: Library, title: 'C:\\GAMES', Comp: GameLibrary, x: 180, y: 40, w: 640, h: 480 },
  { id: 'contact', label: 'Contact', icon: Mail, title: 'CONTACT.EXE', Comp: Contact, x: 260, y: 90, w: 520, h: 400 },
  { id: 'resume', label: 'Resume', icon: FileText, title: 'C:\\RESUME', Comp: Resume, x: 240, y: 20, w: 560, h: 520 },
];

export default function Desktop() {
  const { id } = useParams();
  const nav = useNavigate();
  const { open, close } = useWM();
  useEffect(() => { if (id) open('project'); }, [id]);

  return (
    <main className="desktop">
      <div className="sun" />
      <Home />
      <div className="icons">
        {APPS.map(({ id: appId, label, icon: Icon }) => (
          <button key={appId} className="icon" onClick={() => open(appId)}>
            <Icon size={34} strokeWidth={1.6} /><span>{label}</span>
          </button>
        ))}
      </div>
      {APPS.map(({ Comp, ...a }) => (
        <Window key={a.id} id={a.id} title={a.title} x={a.x} y={a.y} w={a.w} h={a.h}><Comp /></Window>
      ))}
      <Window id="project" title={`C:\\PROJECTS\\${id ?? ''}`} x={260} y={30} w={600} h={470}
        onClose={() => { close('project'); nav('/'); }}>
        <ProjectView />
      </Window>
      <Taskbar />
    </main>
  );
}
