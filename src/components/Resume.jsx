// Put your file at public/resume.pdf (keep the name) - it shows up here automatically.
export default function Resume() {
  return (
    <div className="resume">
      <p className="dim">C:\RESUME\resume.pdf</p>
      <p className="links">
        <a href="/resume.pdf" target="_blank" rel="noreferrer">[ Open in new tab ]</a>
        <a href="/resume.pdf" download>[ Download ]</a>
      </p>
      <iframe title="resume preview" src="/resume.pdf" />
    </div>
  );
}
