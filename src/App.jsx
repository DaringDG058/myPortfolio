import { useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Boot from './components/Boot';
import Desktop from './components/Desktop';

export default function App() {
  const [booted, setBooted] = useState(false);
  if (!booted) return <Boot onDone={() => setBooted(true)} />;
  return (
    <Routes>
      <Route path="/" element={<Desktop />} />
      <Route path="/project/:id" element={<Desktop />} />
      <Route path="*" element={<div className="lost"><h1>404 // WASTED</h1><Link to="/">Respawn at desktop</Link></div>} />
    </Routes>
  );
}
