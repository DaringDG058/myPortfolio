import { useParams } from 'react-router-dom';
import { projects } from '../data';
import Chip from './Chip';

export default function ProjectView() {
  const { id } = useParams();
  const p = projects.find((x) => x.id === id);
  if (!p) return <p>No project selected. Open one from C:\PROJECTS.</p>;
  return (
    <article>
      <h2 className="h">{p.name}</h2>
      <p className="dim">{p.date} | {p.tag}</p>
      <p>{p.summary}</p>
      <ul className="pts">{p.points.map((t) => <li key={t}>{t}</li>)}</ul>
      <div className="chips">{p.tech.map((t) => <Chip key={t} label={t} />)}</div>
      <p className="links">
        <a href={p.github} target="_blank" rel="noreferrer">[ GitHub ]</a>
        {p.live && <a href={p.live} target="_blank" rel="noreferrer">[ Live demo ]</a>}
      </p>
    </article>
  );
}
