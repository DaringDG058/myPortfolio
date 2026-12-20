import { createContext, useContext, useRef, useState } from 'react';

// Context API: global window manager (open / z-index / minimize / maximize)
const Ctx = createContext(null);
export const useWM = () => useContext(Ctx);

export function WindowProvider({ children }) {
  const [wins, setWins] = useState({});
  const z = useRef(10);

  const focus = (id) => {
    const zi = ++z.current;
    setWins((w) => ({ ...w, [id]: { ...w[id], min: false, z: zi } }));
  };
  const close = (id) => setWins((w) => { const n = { ...w }; delete n[id]; return n; });
  const minimize = (id) => setWins((w) => ({ ...w, [id]: { ...w[id], min: true } }));
  const maximize = (id) => {
    const zi = ++z.current;
    setWins((w) => ({ ...w, [id]: { ...w[id], max: !w[id]?.max, z: zi } }));
  };

  return (
    <Ctx.Provider value={{ wins, open: focus, focus, close, minimize, maximize }}>
      {children}
    </Ctx.Provider>
  );
}
