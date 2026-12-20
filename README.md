# DUSHYANTH.OS - Retro Desktop Portfolio (React + Vite)

Vice City x cyberpunk desktop: draggable windows, taskbar, start menu, project explorer, terminal.

## Run
    npm install
    npm run dev        # http://localhost:5173
    npm run build      # production build in dist/

## Deploy (Netlify)
Build command `npm run build`, publish dir `dist`. `public/_redirects` makes React Router work on refresh. Set env vars VITE_GITHUB_USER and VITE_EMAIL in Netlify settings.

## Syllabus map (ISAEC594)
| Unit | Concept | Where |
|---|---|---|
| I | JSX, Vite setup, conditional rendering | main.jsx, Boot.jsx, Window.jsx (`if (!st) return null`) |
| II | Components, props, children, useState | Chip.jsx, Window.jsx, Skills.jsx |
| III | Events, controlled inputs, forms, lifting state | Explorer.jsx (search), About.jsx (form), Terminal.jsx |
| IV | React Router: BrowserRouter, Routes, Link, NavLink, useParams, useLocation | App.jsx, Explorer.jsx, Taskbar.jsx, ProjectView.jsx |
| V | useEffect, useRef, CSS Modules, inline styles, .env, Netlify | Window.jsx, Taskbar.jsx, Window.module.css, .env, netlify.toml |
| Extra | Context API for window state | context/WindowContext.jsx |
