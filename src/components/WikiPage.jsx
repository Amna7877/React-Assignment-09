import { useState } from "react";

function WikiPage() {
  const [zoom, setZoom] = useState(100);

  return (
    <div className="page">
      <header className="topbar">
        <span className="logo">Wikipedia</span>

        <div className="controls">
          <button onClick={() => zoom > 80 && setZoom(zoom - 10)}>−</button>
          <span>{zoom}%</span>
          <button onClick={() => zoom < 150 && setZoom(zoom + 10)}>+</button>
        </div>
      </header>

      <div className="layout">
        <aside className="sidebar">
          <h4>Contents</h4>
          <ul>
            <li>Overview</li>
            <li>Importance</li>
            <li>Principles</li>
            <li>Standards</li>
          </ul>
        </aside>

        <main className="content" style={{ fontSize: `${zoom}%` }}>
          <h1>Web Accessibility</h1>

          <p>
            Web accessibility refers to the inclusive practice of ensuring that
            websites are usable by people of all abilities and disabilities.
          </p>

          <h2>Importance</h2>
          <p>
            Accessibility improves usability for everyone and is considered a
            core requirement of modern web development.
          </p>

          <h2>Principles</h2>
          <ul>
            <li>Perceivable</li>
            <li>Operable</li>
            <li>Understandable</li>
            <li>Robust</li>
          </ul>

          <h2>Standards</h2>
          <p>
            International guidelines such as WCAG help developers build
            accessible web experiences.
          </p>
        </main>

        <aside className="infobox">
          <h4>Quick facts</h4>
          <p><strong>Field:</strong> Web Development</p>
          <p><strong>Focus:</strong> Inclusivity</p>
          <p><strong>Guidelines:</strong> WCAG</p>
        </aside>
      </div>
    </div>
  );
}

export default WikiPage;
