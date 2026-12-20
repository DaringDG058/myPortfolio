import { useState } from 'react';
import { Link } from 'react-router-dom';
import { projects } from '../data';

export default function Explorer() {
  const [q, setQ] = useState('');           // controlled input
  const list = projects.filter((p) => (p.name + p.tech.join(' ')).toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <input className="field" placeholder="search name or tech..." value={q} onChange={(e) => setQ(e.target.value)} />
      <p className="dim">{list.length} of {projects.length} objects</p>
      <ul className="files">
        {list.map((p) => (
          <li key={p.id}>
            <Link to={`/project/${p.id}`}>
              <b>{p.name}</b> <em>{p.tag}</em>
              <span>{p.date}</span>
            </Link>
          </li>
        ))}
        {!list.length && <li className="dim">Nothing matches. Clear the search.</li>}
      </ul>
    </>
  );
}
