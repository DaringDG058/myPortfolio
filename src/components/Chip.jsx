// Reusable component driven by props
export default function Chip({ label, hot = false, onClick }) {
  return <span className={'chip' + (hot ? ' hot' : '')} onClick={onClick}>{label}</span>;
}
