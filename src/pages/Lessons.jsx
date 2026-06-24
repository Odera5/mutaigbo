export default function Lessons() {
  return (
    <section id="view-lessons" className="view-section">
      <div className="lessons-container">
        {/*Lessons Sidebar Navigation */}
        <div className="glass-panel lessons-sidebar">
          <div id="lessons-nav-tree" style={{ width: "100%" }}>
            {/*Rendered dynamically */}
          </div>
        </div>

        {/*Current Lesson Content Area*/}
        <div className="glass-panel">
          <div id="lesson-content-placeholder">
            <div style={{ textAlign: "center", padding: "4rem 2rem" }}>
              <span style={{ fontSize: "3rem" }}>📖</span>
              <h2 style={{ marginTop: "1rem", color: "var(--text-main)" }}>
                Select a Lesson
              </h2>
              <p style={{ marginTop: "0.5rem" }}>
                Choose a lesson from the left sidebar to start learning
                vocabulary, reading rules, and practicing pronunciation.
              </p>
            </div>
          </div>

          <div id="lesson-content-area" style={{ display: "none" }}>
            <div className="panel-header">
              <div>
                <span className="level-badge" id="lesson-level-badge">
                  LEVEL 1
                </span>
                <h2 id="lesson-title">Lesson Title</h2>
              </div>
              <button
                id="mark-lesson-complete-btn"
                className="level-action-btn"
              >
                Mark Complete (+50 XP)
              </button>
            </div>

            {/*Main text of the lesson*/}
            <div className="lesson-body" id="lesson-text-body">
              {/*Injected from data.js*/}
            </div>

            {/*Vocabulary Cards belonging to this lesson */}
            <h4 className="lesson-practice-header">
              Practice Vocabulary & Tones
            </h4>
            <p style={{ fontSize: "0.9rem", marginBottom: "1.5rem" }}>
              Listen to the spoken audio or play the exact tone contour notes
              (High tone is higher pitched, Low tone is lower pitched) to
              understand the word pronunciation.
            </p>

            <div className="vocab-practice-grid" id="lesson-vocab-container">
              {/*Rendered dynamically*/}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
