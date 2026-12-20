import { useState } from 'react';
import { education, certs, extras } from '../data';

import { MAIL, GH as USER, composeUrl } from '../config';

export default function About() {
  const [form, setForm] = useState({ name: '', msg: '' });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const send = (e) => {
    e.preventDefault();
    window.open(composeUrl(MAIL, 'Hello from ' + form.name, form.msg), '_blank');
  };
  return (
    <>
      <h2 className="h">K M Dushyanth Gowda</h2>
      <ul className="pts">
        <li>🎓 Pursuing Engineering at MSRIT, Bengaluru.</li>
        <li>🤖 Deeply passionate about computers, coding and building things.</li>
        <li>⚙️ Exploring AI, automation and full-stack development, with a strong base in DSA and system design.</li>
        <li>👨‍💻 Love tinkering with computer hardware and electronics.</li>
        <li>🌍 Combining tech with positive community impact.</li>
        <li>🌐 All my open source projects live on GitHub.</li>
      </ul>
      <h3>Education</h3>
      <ul className="pts">{education.map((e) => <li key={e.school}><b>{e.school}</b> ({e.when}) {e.what}. {e.note}</li>)}</ul>
      <h3>Certificates</h3>
      <ul className="pts">{certs.map((c) => <li key={c.name}><a href={c.href} target="_blank" rel="noreferrer">{c.name}</a>: {c.note}</li>)}</ul>
      <h3>Off the clock</h3>
      <ul className="pts">{extras.map((x) => <li key={x}>{x}</li>)}</ul>
      <p className="links">
        <a href={`https://github.com/${USER}`} target="_blank" rel="noreferrer">[ GitHub ]</a>
        <a href="https://linkedin.com/in/k-m-dushyanth-gowda" target="_blank" rel="noreferrer">[ LinkedIn ]</a>
      </p>
      <h3>Send a message</h3>
      <form onSubmit={send} className="form">
        <input className="field" required placeholder="your name" value={form.name} onChange={set('name')} />
        <textarea className="field" required rows={3} placeholder="message" value={form.msg} onChange={set('msg')} />
        <button className="btn">Send</button>
      </form>
    </>
  );
}
