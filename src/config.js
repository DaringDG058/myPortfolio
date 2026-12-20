// Fallbacks keep links working even if .env is missing or the dev server wasn't restarted.
export const MAIL = import.meta.env.VITE_EMAIL || 'contact@dushyanthgowda.com';
export const GH = import.meta.env.VITE_GITHUB_USER || 'DaringDG058';
// Opens Gmail compose in a new tab, so it works without a desktop mail app.
export const composeUrl = (to, subject = '', body = '') =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
