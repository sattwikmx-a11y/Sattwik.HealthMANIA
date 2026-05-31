import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Diseases from "./components/Diseases";
import Nutrition from "./components/Nutrition";
import FitBot from "./components/FitBot";
import Dashboard from "./components/Dashboard";

const POPUP_TIPS = {
  en: [
    "Welcome to Sattwik.HealthMANIA! Remember to log at least 8 cups (2L) of water today to stay hydrated and energetic.",
    "A quick health reminder: Sleeping 8 hours helps boost your T-cell production, strengthening your defense against seasonal viral flu.",
    "Take a minute to stretch! Simple shoulder rolls and neck rotations every hour during work significantly reduce muscle fatigue.",
    "Breathe deep. Practice the 4-7-8 deep breathing technique now: Inhale 4s, hold 7s, exhale 8s to calm your nervous system."
  ],
  hi: [
    "Sattwik.HealthMANIA में आपका स्वागत है! हाइड्रेटेड रहने के लिए आज कम से कम 8 गिलास (2L) पानी लॉग करना याद रखें।",
    "एक त्वरित स्वास्थ्य अनुस्मारक: 8 घंटे सोने से आपकी टी-कोशिकाओं का उत्पादन बढ़ता है, जिससे मौसमी वायरल फ्लू के खिलाफ आपकी सुरक्षा मजबूत होती है।",
    "खिंचाव के लिए एक मिनट निकालें! काम के दौरान हर घंटे कंधे और गर्दन को घुमाने से मांसपेशियों की थकान काफी कम हो जाती है।",
    "गहरी सांस लें। अभी 4-7-8 गहरी सांस लेने की तकनीक का अभ्यास करें: तंत्रिका तंत्र को शांत करने के लिए 4 सेकंड सांस लें, 7 सेकंड रोकें, 8 सेकंड छोड़ें।"
  ]
};

export default function App() {
  // Global States loaded from LocalStorage
  const [activeTab, setActiveTab] = useState("home");
  const [language, setLanguage] = useState(() => localStorage.getItem("healthmania_lang") || "en");
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("healthmania_dark") === "true");
  
  const [bookmarks, setBookmarks] = useState(() => {
    const saved = localStorage.getItem("healthmania_bookmarks");
    return saved ? JSON.parse(saved) : [];
  });
  
  const [streakCount, setStreakCount] = useState(() => {
    return parseInt(localStorage.getItem("healthmania_streak") || "0", 10);
  });
  
  const [waterIntake, setWaterIntake] = useState(() => {
    // Reset water if it's a new day
    const savedDate = localStorage.getItem("healthmania_water_date");
    const today = new Date().toDateString();
    if (savedDate !== today) {
      localStorage.setItem("healthmania_water_date", today);
      localStorage.setItem("healthmania_water", "0");
      return 0;
    }
    return parseInt(localStorage.getItem("healthmania_water") || "0", 10);
  });

  const [steps, setSteps] = useState(() => {
    const savedDate = localStorage.getItem("healthmania_steps_date");
    const today = new Date().toDateString();
    if (savedDate !== today) {
      localStorage.setItem("healthmania_steps_date", today);
      localStorage.setItem("healthmania_steps", "0");
      return 0;
    }
    return parseInt(localStorage.getItem("healthmania_steps") || "0", 10);
  });

  const [sleep, setSleep] = useState(() => {
    return parseFloat(localStorage.getItem("healthmania_sleep") || "8");
  });

  const [mood, setMood] = useState(() => {
    const savedDate = localStorage.getItem("healthmania_mood_date");
    const today = new Date().toDateString();
    if (savedDate !== today) {
      localStorage.setItem("healthmania_mood_date", today);
      localStorage.setItem("healthmania_mood", "");
      return "";
    }
    return localStorage.getItem("healthmania_mood") || "";
  });

  const [breathingChecked, setBreathingChecked] = useState(() => {
    const savedDate = localStorage.getItem("healthmania_breath_date");
    const today = new Date().toDateString();
    if (savedDate !== today) {
      localStorage.setItem("healthmania_breath_date", today);
      localStorage.setItem("healthmania_breath", "false");
      return false;
    }
    return localStorage.getItem("healthmania_breath") === "true";
  });

  // UI overlays & popups
  const [tipPopupVisible, setTipPopupVisible] = useState(false);
  const [toasts, setToasts] = useState([]);
  
  // PWA trigger
  const [deferredPrompt, setDeferredPrompt] = useState(null);

  // Sync state to LocalStorage
  useEffect(() => {
    localStorage.setItem("healthmania_lang", language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem("healthmania_dark", darkMode);
    if (darkMode) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem("healthmania_bookmarks", JSON.stringify(bookmarks));
  }, [bookmarks]);

  useEffect(() => {
    localStorage.setItem("healthmania_streak", streakCount.toString());
  }, [streakCount]);

  useEffect(() => {
    localStorage.setItem("healthmania_water", waterIntake.toString());
  }, [waterIntake]);

  useEffect(() => {
    localStorage.setItem("healthmania_steps", steps.toString());
  }, [steps]);

  useEffect(() => {
    localStorage.setItem("healthmania_sleep", sleep.toString());
  }, [sleep]);

  useEffect(() => {
    localStorage.setItem("healthmania_mood", mood);
  }, [mood]);

  useEffect(() => {
    localStorage.setItem("healthmania_breath", breathingChecked.toString());
  }, [breathingChecked]);

  // Show tip popup on load if not shown in last 6 hours
  useEffect(() => {
    const lastTipShow = localStorage.getItem("healthmania_last_tip_time");
    const now = Date.now();
    // 6 hours = 21600000 ms
    if (!lastTipShow || now - parseInt(lastTipShow, 10) > 21600000) {
      setTipPopupVisible(true);
      localStorage.setItem("healthmania_last_tip_time", now.toString());
    }
  }, []);

  // Listen for PWA Install triggers
  useEffect(() => {
    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    });

    window.addEventListener("appinstalled", () => {
      setDeferredPrompt(null);
      showToast(
        language === "en"
          ? "Sattwik.HealthMANIA installed successfully on your home screen! 🎉"
          : "Sattwik.HealthMANIA आपकी होम स्क्रीन पर सफलतापूर्वक इंस्टॉल हो गया है! 🎉"
      );
    });
  }, [language]);

  const handleInstallPWA = () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then((choiceResult) => {
        if (choiceResult.outcome === "accepted") {
          showToast(language === "en" ? "Installing App..." : "ऐप इंस्टॉल की जा रही है...");
        }
        setDeferredPrompt(null);
      });
    }
  };

  // Toast Notification scheduler
  const showToast = (text) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, text }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 4000);
  };

  const toggleBookmark = (diseaseId) => {
    setBookmarks((prev) =>
      prev.includes(diseaseId) ? prev.filter((id) => id !== diseaseId) : [...prev, diseaseId]
    );
  };

  // Render Page Content
  const renderContent = () => {
    switch (activeTab) {
      case "home":
        return (
          <Home
            language={language}
            streakCount={streakCount}
            triggerTipPopup={() => setTipPopupVisible(true)}
          />
        );
      case "diseases":
        return (
          <Diseases
            language={language}
            bookmarks={bookmarks}
            toggleBookmark={toggleBookmark}
            toast={showToast}
          />
        );
      case "nutrition":
        return (
          <Nutrition
            language={language}
            waterIntake={waterIntake}
            setWaterIntake={setWaterIntake}
            toast={showToast}
          />
        );
      case "fitbot":
        return <FitBot language={language} toast={showToast} />;
      case "dashboard":
        return (
          <Dashboard
            language={language}
            waterIntake={waterIntake}
            setWaterIntake={setWaterIntake}
            streakCount={streakCount}
            setStreakCount={setStreakCount}
            steps={steps}
            setSteps={setSteps}
            sleep={sleep}
            setSleep={setSleep}
            mood={mood}
            setMood={setMood}
            breathingChecked={breathingChecked}
            setBreathingChecked={setBreathingChecked}
            toast={showToast}
          />
        );
      default:
        return (
          <Home
            language={language}
            streakCount={streakCount}
            triggerTipPopup={() => setTipPopupVisible(true)}
          />
        );
    }
  };

  // Randomized Daily Wellness quote loader
  const getRandomPopupTip = () => {
    const tips = POPUP_TIPS[language];
    // use a hash of the current date so it remains identical for the entire calendar day
    const day = new Date().getDate();
    return tips[day % tips.length];
  };

  return (
    <div className="app-container">
      {/* Sticky Header Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        language={language}
        setLanguage={setLanguage}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        deferredPrompt={deferredPrompt}
        handleInstallPWA={handleInstallPWA}
        bookmarkedCount={bookmarks.length}
      />

      {/* Main viewport content */}
      <main className="main-content">{renderContent()}</main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-credits">
            © {new Date().getFullYear()} Sattwik.HealthMANIA
          </div>
          <div>
            {language === "en"
              ? "Designed for Premium Wellness & Awareness"
              : "प्रीमियम वेलनेस और जागरूकता के लिए डिज़ाइन किया गया"}
          </div>
        </div>
      </footer>

      {/* Tip of Day Popup Modal */}
      {tipPopupVisible && (
        <div className="daily-tip-popup-overlay" onClick={() => setTipPopupVisible(false)}>
          <div className="daily-tip-popup" onClick={(e) => e.stopPropagation()}>
            <div className="tip-popup-icon">💡</div>
            <h3 className="tip-popup-title">
              {language === "en" ? "Daily Wellness Check" : "दैनिक कल्याण अनुस्मारक"}
            </h3>
            <p className="tip-popup-desc">{getRandomPopupTip()}</p>
            <button className="tip-popup-close-btn" onClick={() => setTipPopupVisible(false)}>
              {language === "en" ? "Let's Do It!" : "ठीक है!"}
            </button>
          </div>
        </div>
      )}

      {/* Toasts list */}
      <div className="toast-container">
        {toasts.map((t) => (
          <div key={t.id} className="toast">
            <span style={{ fontSize: "1.1rem" }}>🔔</span>
            {t.text}
          </div>
        ))}
      </div>
    </div>
  );
}
