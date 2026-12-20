import { useState } from 'react';
import { skills } from '../data';
import Chip from './Chip';

export default function Skills() {
  const groups = Object.keys(skills);
  const [active, setActive] = useState(groups[0]);
  return (
    <>
      <div className="tabs">
        {groups.map((g) => <button key={g} className={g === active ? 'on' : ''} onClick={() => setActive(g)}>{g}</button>)}
      </div>
      <div className="chips">{skills[active].map((s) => <Chip key={s} label={s} hot />)}</div>
    </>
  );
}
