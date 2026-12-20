import { Mail, Github, Linkedin, FileText, MessageCircle } from 'lucide-react';
import { MAIL, GH, composeUrl } from '../config';


// Desktop widget so the home screen is never empty
export default function Home() {
  return (
    <aside className="home">
      <p className="dim">PLAYER ONE</p>
      <h1>K M Dushyanth Gowda</h1>
      <p>Hello everyone, I'm a 3rd year Engineering Student at MSRIT in the Information Science and Engineering Department. I'm from Hassan but currently in Bengaluru.</p>
      <p>Tech enthusiast who loves games and wanders in the online realm. Building and shipping projects which help/reduce burden to mankind ;)</p>
      <div className="stats">
        <div><b>9.30</b>CGPA</div>
      </div>
      <div className="cta">
        <a href="/resume.pdf" target="_blank" rel="noreferrer"><FileText size={16} /> Resume</a>
        <a href={composeUrl(MAIL)} target="_blank" rel="noreferrer"><Mail size={16} /> Email</a>
        <a href={`https://github.com/${GH}`} target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a>
        <a href="https://linkedin.com/in/k-m-dushyanth-gowda" target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn</a>
        <a href="https://discord.com/users/734322660804263976" target="_blank" rel="noreferrer"><MessageCircle size={16} /> Discord</a>
      </div>
    </aside>
  );
}
