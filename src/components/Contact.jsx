import { Mail, Github, Linkedin, Phone, Globe, Instagram, Youtube, MessageCircle, Users, MessagesSquare } from 'lucide-react';

import { MAIL, GH, composeUrl } from '../config';

const groups = {
  Email: [
    { Icon: Mail, label: 'Primary', text: MAIL, href: composeUrl(MAIL) },
    { Icon: Mail, label: 'Personal', text: 'dushusonu4505@gmail.com', href: composeUrl('dushusonu4505@gmail.com') },
    { Icon: Mail, label: 'Optional', text: 'dushyanthmohan@gmail.com', href: composeUrl('dushyanthmohan@gmail.com') },
  ],
  'Dev & work': [
    { Icon: Github, label: 'GitHub', text: `github.com/${GH}`, href: `https://github.com/${GH}` },
    { Icon: Linkedin, label: 'LinkedIn', text: 'k-m-dushyanth-gowda', href: 'https://linkedin.com/in/k-m-dushyanth-gowda' },
    { Icon: Globe, label: 'Website', text: 'dushyanthgowda.com', href: 'https://dushyanthgowda.com' },
    { Icon: Phone, label: 'Phone', text: '+91 70193 34081', href: 'tel:+917019334081' },
  ],
  'Hang out': [
    { Icon: MessageCircle, label: 'Discord', text: 'my profile', href: 'https://discord.com/users/734322660804263976' },
    { Icon: Users, label: 'Discord server', text: 'join the server', href: 'https://discord.gg/UaWCa3Pm' },
    { Icon: Instagram, label: 'Instagram', text: '@_dushyanth._.gowda_', href: 'https://instagram.com/_dushyanth._.gowda_' },
    { Icon: Youtube, label: 'YouTube', text: 'my channel', href: 'https://www.youtube.com/channel/UCM66kvt7vZgaOvoKqTcrR3g' },
    { Icon: MessagesSquare, label: 'Reddit', text: 'u/Strange-Health3961', href: 'https://www.reddit.com/user/Strange-Health3961/' },
  ],
};

export default function Contact() {
  return (
    <>
      <h2 className="h">Contact me</h2>
      <p className="dim">Open to software engineering internships. Say hi.</p>
      {Object.entries(groups).map(([name, rows]) => (
        <section key={name}>
          <h3>{name}</h3>
          <ul className="files">
            {rows.map(({ Icon, label, text, href }) => (
              <li key={label}><a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"><Icon size={18} /> <b>{label}</b><span>{text}</span></a></li>
            ))}
          </ul>
        </section>
      ))}
      <p><a className="btn dl" href="/resume.pdf" download>Download resume.pdf</a></p>
    </>
  );
}
