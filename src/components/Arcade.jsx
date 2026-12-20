import { useState } from 'react';
import Snake from './games/Snake';
import Memory from './games/Memory';
import Whack from './games/Whack';

const GAMES = { Snake: Snake, Memory: Memory, 'Bug Whack': Whack };

export default function Arcade() {
  const [g, setG] = useState('Snake');
  const Game = GAMES[g];
  return (
    <>
      <div className="tabs">{Object.keys(GAMES).map((k) => <button key={k} className={k === g ? 'on' : ''} onClick={() => setG(k)}>{k}</button>)}</div>
      <Game key={g} />
    </>
  );
}
