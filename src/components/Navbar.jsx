import React, { useState } from "react";

export default function Navbar({
  activeTab,
  setActiveTab,
  language,
  setLanguage,
  darkMode,
  setDarkMode,
  deferredPrompt,
  handleInstallPWA,
  bookmarkedCount
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "en" ? "hi" : "en"));
  };

  const navItems = [
    {
      id: "home",
      label: language === "en" ? "Home" : "मुख्य पृष्ठ",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      )
    },
    {
      id: "diseases",
      label: language === "en" ? "Diseases" : "बीमारियां",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
          <path d="m12 8-4 4h8z" />
          <circle cx="12" cy="12" r="1" />
          <circle cx="8" cy="16" r="1" />
          <circle cx="16" cy="16" r="1" />
        </svg>
      )
    },
    {
      id: "nutrition",
      label: language === "en" ? "Nutrition" : "पोषण",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2c2.2 0 4 1.8 4 4c0 1.5-.8 2.8-2 3.5V11a2 2 0 0 1-2 2H8c-1.1 0-2-.9-2-2V9.5C4.8 8.8 4 7.5 4 6c0-2.2 1.8-4 4-4s4 1.8 4 4z" />
          <path d="M12 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0z" />
          <path d="M5.3 16c.3-1.2 1.2-2 2.7-2h8c1.5 0 2.4.8 2.7 2 .3 1.2-.5 2-1.7 2h-10c-1.2 0-2-.8-1.7-2z" />
        </svg>
      )
    },
    {
      id: "fitbot",
      label: language === "en" ? "FitBot Chat" : "फिटबॉट चैट",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 8V4H8" />
          <rect width="16" height="12" x="4" y="8" rx="2" />
          <path d="M2 14h2" />
          <path d="M20 14h2" />
          <path d="M15 13v2" />
          <path d="M9 13v2" />
        </svg>
      )
    },
    {
      id: "dashboard",
      label: language === "en" ? "Dashboard" : "डैशबोर्ड",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <rect width="7" height="9" x="3" y="3" rx="1" />
          <rect width="7" height="5" x="14" y="3" rx="1" />
          <rect width="7" height="9" x="14" y="12" rx="1" />
          <rect width="7" height="5" x="3" y="16" rx="1" />
        </svg>
      )
    }
  ];

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="logo" onClick={() => setActiveTab("home")}>
          <div className="logo-icon">H</div>
          Sattwik.<span>HealthMANIA</span>
        </div>

        {/* Hamburger */}
        <div className="hamburger" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          <span style={{ transform: mobileMenuOpen ? "rotate(45deg) translate(5px, 5px)" : "none" }}></span>
          <span style={{ opacity: mobileMenuOpen ? 0 : 1 }}></span>
          <span style={{ transform: mobileMenuOpen ? "rotate(-45deg) translate(6px, -6px)" : "none" }}></span>
        </div>

        {/* Links */}
        <div className={`nav-links ${mobileMenuOpen ? "mobile-open" : ""}`}>
          {navItems.map((item) => (
            <div
              key={item.id}
              className={`nav-item ${activeTab === item.id ? "active" : ""}`}
              onClick={() => {
                setActiveTab(item.id);
                setMobileMenuOpen(false);
              }}
            >
              {item.icon}
              {item.label}
              {item.id === "diseases" && bookmarkedCount > 0 && (
                <span
                  style={{
                    backgroundColor: "hsl(35, 92%, 50%)",
                    color: "white",
                    fontSize: "0.7rem",
                    fontWeight: "bold",
                    borderRadius: "10px",
                    padding: "2px 6px",
                    marginLeft: "4px"
                  }}
                >
                  {bookmarkedCount}
                </span>
              )}
            </div>
          ))}
        </div>

        {/* Controls */}
        <div className="nav-controls">
          {deferredPrompt && (
            <button className="install-badge" onClick={handleInstallPWA}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              {language === "en" ? "Install" : "इंस्टॉल"}
            </button>
          )}

          <button className="lang-switch" onClick={toggleLanguage}>
            🌐 {language === "en" ? "हिन्दी" : "English"}
          </button>

          <button
            className="control-btn"
            onClick={() => setDarkMode(!darkMode)}
            title={language === "en" ? "Toggle Dark Mode" : "डार्क मोड बदलें"}
          >
            {darkMode ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2" />
                <path d="M12 20v2" />
                <path d="m4.93 4.93 1.41 1.41" />
                <path d="m17.66 17.66 1.41 1.41" />
                <path d="M2 12h2" />
                <path d="M20 12h2" />
                <path d="m6.34 17.66-1.41 1.41" />
                <path d="m19.07 4.93-1.41 1.41" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}
