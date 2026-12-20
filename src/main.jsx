import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { WindowProvider } from './context/WindowContext';
import './index.css';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <WindowProvider>
      <App />
    </WindowProvider>
  </BrowserRouter>
);
