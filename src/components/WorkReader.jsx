import ReactMarkdown from "react-markdown";
import { getReadingTime } from "../utils/collectionStats";
import "./WorkReader.css";

function WorkReader({ writing, theme, toggleTheme, onClose }) {
  return (
    <main className="reader-page">
      <header className="reader-header">
        <button className="reader-back" onClick={onClose}>← Back to Literature</button>

        <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
          {theme === "dark" ? "☀\uFE0E" : "☾"}
        </button>
      </header>

      <article className="reader-content">
        <div className="reader-meta">
          <span className="reader-category">{writing.category}</span>
          {writing.format && <span className="reader-format">{writing.format}</span>}
          {writing.date && <span className="reader-date">{writing.date}</span>}
          <span className="reader-readtime">
            {getReadingTime(writing.content)} min read
          </span>
        </div>

        <h1 className="reader-title">{writing.title}</h1>

        {writing.excerpt && <p className="reader-excerpt">{writing.excerpt}</p>}

        <div className="reader-divider">✦</div>

        <div className="reader-body">
          <ReactMarkdown>{writing.content || ""}</ReactMarkdown>
        </div>

        <div className="reader-ending"><span>✦</span></div>
      </article>

      <footer className="reader-footer">
        <p>Lumen Archive</p>
        <button className="reader-back" onClick={onClose}>Return to the Archive ↑</button>
      </footer>
    </main>
  );
}

export default WorkReader;