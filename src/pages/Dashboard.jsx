export default function Dashboard() {
  return (
    <section id="view-dashboard" className="view-section active-view">
      <div className="welcome-hero">
        <div className="hero-text-block">
          <h1>
            Nnọọ! Learn to speak <span>Igbo</span> like a native.
          </h1>
          <p>
            Welcome to your learning dashboard. Discover lessons on structure,
            practice vocabulary, hear traditional pronunciations, and master
            tone curves.
          </p>
        </div>
        <div className="glass-panel hero-stats-card">
          <div>
            <h3
              style={{
                marginBottom: "0.5rem",
                fontSize: "1.1rem",
                textTransform: "uppercase",
                color: "var(--text-muted)",
                letterSpacing: "0.05em",
              }}
            >
              Current Progress
            </h3>
            <div className="streak-counter">
              <span id="dashboard-streak-val">1</span>{" "}
              <span
                style={{
                  fontSize: "1.2rem",
                  color: "var(--text-muted)",
                  fontWeight: 500,
                }}
              >
                Day Streak
              </span>
            </div>
          </div>
          <div className="progress-container">
            <div className="progress-info">
              <span id="dashboard-level-title">Level 1: Beginner</span>
              <span id="dashboard-level-percent">0% Completed</span>
            </div>
            <div className="progress-bar-bg">
              <div
                id="dashboard-progress-fill"
                className="progress-bar-fill"
                style={{ width: "0%" }}
              ></div>
            </div>
            <p
              style={{
                fontSize: "0.8rem",
                marginTop: "0.5rem",
                color: "var(--text-muted)",
              }}
            >
              Earn <strong style={{ color: "var(--accent)" }}>XP</strong> by
              completing lessons and quizzes to unlock higher levels.
            </p>
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        {/* Learning Pathway List */}
        <div className="learning-pathway">
          <h2
            style={{
              fontSize: "1.8rem",
              color: "var(--text-main)",
              marginBottom: "1rem",
            }}
          >
            Learning Paths
          </h2>
          <div id="dashboard-paths-list">
            {/*Rendered dynamically in app.js */}
          </div>
        </div>

        {/*Vocab / Fact of the Day*/}
        <div
          style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}
        >
          <div className="glass-panel daily-vocab-box">
            <div>
              <div className="level-badge" style={{ textAlign: "center" }}>
                Word of the Day
              </div>
              <div className="vocab-of-day-content">
                <div id="daily-word-val" className="vocab-of-day-word">
                  Kedu
                </div>
                <div id="daily-word-trans" className="vocab-of-day-translation">
                  How are you? / Hello
                </div>
                <div id="daily-word-ph" className="vocab-of-day-phonetic">
                  [ké-dù] (High-Low tone)
                </div>
              </div>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "1rem",
                marginTop: "1rem",
              }}
            >
              <button id="daily-word-speak" className="audio-trigger-btn">
                <span>🔊 Spoken Audio</span>
              </button>
              <button
                id="daily-word-tone"
                className="audio-trigger-btn"
                style={{
                  borderColor: "var(--terracotta)",
                  color: "var(--terracotta)",
                }}
              >
                <span>🎵 Play Tones</span>
              </button>
            </div>
          </div>

          <div
            className="glass-panel"
            style={{
              background:
                "linear-gradient(135deg, rgba(212,93,59,0.05) 0%, rgba(22,28,45,0.7) 100%)",
            }}
          >
            <h3 style={{ color: "var(--accent)", marginBottom: "0.5rem" }}>
              💡 Learn Igbo Tones
            </h3>
            <p style={{ fontSize: "0.95rem", marginBottom: "1rem" }}>
              Igbo is tonal. The exact same spelling can mean three different
              things depending on your pitch. Try the{" "}
              <strong>Tone Trainer</strong> in the navbar to practice sounding
              out pitch waves.
            </p>
            <a
              href="#tonetrainer"
              className="audio-trigger-btn"
              style={{ display: "inline-block" }}
            >
              Go to Tone Trainer →
            </a>
          </div>

          <div
            className="glass-panel"
            style={{
              background:
                "linear-gradient(135deg, rgba(15,81,50,0.08) 0%, rgba(22,28,45,0.7) 100%)",
              border: "1px solid rgba(25, 135, 84, 0.25)",
            }}
          >
            <h3
              style={{ color: "var(--primary-light)", marginBottom: "0.5rem" }}
            >
              🗣️ Practice Live with Tutors
            </h3>
            <p style={{ fontSize: "0.95rem", marginBottom: "1rem" }}>
              Struggling with conversation? Connect with verified native Igbo
              speakers for 1-on-1 speaking classes. Get custom feedback
              instantly.
            </p>
            <a
              href="#tutors"
              className="audio-trigger-btn"
              style={{
                display: "inline-block",
                borderColor: "var(--primary-light)",
                color: "var(--primary-light)",
                background: "rgba(25, 135, 84, 0.05)",
              }}
            >
              Book 1-on-1 Class →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
