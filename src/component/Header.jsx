import Navigation from "./Navigation";
export default function Header() {
  return (
    <div className="header-container">
      <div className="brand">
        <div>
          <span className="brand-logo">Mụta Igbo</span>
          <div className="brand-subtitle">Speak, Read, and Write</div>
        </div>
      </div>

      {/* Desktop/Mobile Navigation Menu*/}
      <Navigation />

      {/* Header Controls Area */}
      <div className="header-controls">
        {/* User Stats Pill */}
        <div className="user-stats-bar">
          <div className="stat-item" title="Daily Streak">
            <span className="stat-icon">🔥</span>
            <span id="header-streak-val">1</span>
          </div>
          <div className="stat-item" title="Total XP">
            <span className="stat-icon">✨</span>
            <span className="xp-pill">
              <span id="header-xp-val">0</span> XP
            </span>
          </div>
          <div className="stat-item" title="Current Level">
            <span className="stat-icon">🏆</span>
            <span
              id="header-level-val"
              style={{ fontWeight: 600, color: "var(--accent)" }}
            >
              Beginner
            </span>
          </div>
        </div>
      </div>

      {/* Mobile Hamburger Menu Button */}
      <button
        className="mobile-nav-toggle"
        id="mobile-nav-toggle"
        aria-label="Toggle navigation"
      >
        <span className="hamburger-bar"></span>
        <span className="hamburger-bar"></span>
        <span className="hamburger-bar"></span>
      </button>
    </div>
  );
}
