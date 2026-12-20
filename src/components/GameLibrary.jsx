import { useState } from 'react';
import { games } from '../data';

export default function GameLibrary() {
  const [sel, setSel] = useState(null);
  const g = games.find((x) => x.id === sel);
  if (g) return (
    <article className="gdetail">
      <button className="btn" onClick={() => setSel(null)}>Back</button>
      <img src={`/games/${g.img}.jpg`} alt={g.title} />
      <h2 className="h">{g.title}</h2>
      <p className="dim">{g.tag}</p>
      <p>{g.blurb}</p>
    </article>
  );
  return (
    <div className="ggrid">
      {games.map((x) => (
        <button key={x.id} className="gcard" onClick={() => setSel(x.id)}>
          <img src={`/games/${x.img}.jpg`} alt={x.title} loading="lazy" />
          <span>{x.title}</span><em>{x.tag}</em>
        </button>
      ))}
    </div>
  );
}
