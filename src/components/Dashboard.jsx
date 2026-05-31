import React, { useState, useEffect } from "react";

const MOODS = [
  { emoji: "😊", label: { en: "Happy", hi: "खुश" }, color: "hsl(150, 65%, 45%)" },
  { emoji: "😐", label: { en: "Calm", hi: "शांत" }, color: "var(--primary-blue)" },
  { emoji: "🥱", label: { en: "Tired", hi: "थका हुआ" }, color: "hsl(35, 92%, 50%)" },
  { emoji: "🤯", label: { en: "Stressed", hi: "तनावग्रस्त" }, color: "hsl(270, 70%, 55%)" },
  { emoji: "🤢", label: { en: "Sick", hi: "अस्वस्थ" }, color: "hsl(0, 84%, 60%)" }
];

export default function Dashboard({
  language,
  waterIntake,
  setWaterIntake,
  streakCount,
  setStreakCount,
  steps,
  setSteps,
  sleep,
  setSleep,
  mood,
  setMood,
  breathingChecked,
  setBreathingChecked,
  toast
}) {
  const [moodLogs, setMoodLogs] = useState(() => {
    const saved = localStorage.getItem("healthmania_mood_logs");
    return saved ? JSON.parse(saved) : [];
  });

  const [streakAwardedToday, setStreakAwardedToday] = useState(() => {
    const saved = localStorage.getItem("healthmania_streak_awarded_date");
    const today = new Date().toDateString();
    return saved === today;
  });

  // Save mood logs
  useEffect(() => {
    localStorage.setItem("healthmania_mood_logs", JSON.stringify(moodLogs));
  }, [moodLogs]);

  // Save streak awarded date
  useEffect(() => {
    if (streakAwardedToday) {
      localStorage.setItem("healthmania_streak_awarded_date", new Date().toDateString());
    } else {
      localStorage.removeItem("healthmania_streak_awarded_date");
    }
  }, [streakAwardedToday]);

  // Steps circle math
  const stepsGoal = 10000;
  const stepsPercentage = Math.min((steps / stepsGoal) * 100, 100);
  const radius = 60;
  const stroke = 10;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (stepsPercentage / 100) * circumference;

  // Sleep Quality evaluation
  const getSleepQuality = (hours) => {
    if (hours < 6) return { text: language === "en" ? "Poor Sleep 🥱" : "कम नींद 🥱", class: "poor" };
    if (hours >= 6 && hours < 8) return { text: language === "en" ? "Average Sleep 😐" : "सामान्य नींद 😐", class: "avg" };
    if (hours >= 8 && hours <= 10) return { text: language === "en" ? "Excellent Rest! 🟢" : "शानदार नींद! 🟢", class: "good" };
    return { text: language === "en" ? "Oversleeping 🥱" : "अत्यधिक नींद 🥱", class: "avg" };
  };

  const sleepQuality = getSleepQuality(sleep);

  // Handle Mood clicks
  const selectMood = (index) => {
    const selectedMood = MOODS[index];
    setMood(selectedMood.emoji);
    
    // Log history
    const logItem = {
      emoji: selectedMood.emoji,
      label: selectedMood.label[language],
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      date: new Date().toLocaleDateString()
    };
    setMoodLogs((prev) => [logItem, ...prev.slice(0, 4)]); // Keep last 5 entries
    toast(
      language === "en"
        ? `Logged mood: ${selectedMood.label.en}`
        : `मनोदशा लॉग की गई: ${selectedMood.label.hi}`
    );
  };

  // Checklist achievements mapping
  const goals = [
    { id: "water", text: language === "en" ? "Drink 8 cups (2L) of water today" : "आज 8 गिलास (2L) पानी पिएं", isDone: waterIntake >= 8 },
    { id: "steps", text: language === "en" ? "Walk 10,000 steps today" : "आज 10,000 कदम चलें", isDone: steps >= stepsGoal },
    { id: "sleep", text: language === "en" ? "Sleep 7+ hours last night" : "कल रात 7+ घंटे की नींद लें", isDone: sleep >= 7 },
    { id: "mood", text: language === "en" ? "Log today's mood" : "आज की मनोदशा (mood) दर्ज करें", isDone: mood !== "" },
    { id: "breath", text: language === "en" ? "Perform 5-min breathing exercises" : "5 मिनट की गहरी सांस क्रिया करें", isDone: breathingChecked }
  ];

  const completedGoalsCount = goals.filter((g) => g.isDone).length;
  const allGoalsDone = completedGoalsCount === goals.length;

  // Streak unlock check
  useEffect(() => {
    if (allGoalsDone && !streakAwardedToday) {
      setStreakCount((prev) => prev + 1);
      setStreakAwardedToday(true);
      toast(
        language === "en"
          ? "Amazing! You completed all daily goals! Daily health streak extended! +1 🔥"
          : "अद्भुत! आपने सभी दैनिक लक्ष्य पूरे किए! दैनिक स्वास्थ्य स्ट्रीक विस्तारित! +1 🔥"
      );
    } else if (!allGoalsDone && streakAwardedToday) {
      // If user unchecks something, we reduce streak only if it was awarded today
      setStreakCount((prev) => Math.max(0, prev - 1));
      setStreakAwardedToday(false);
    }
  }, [allGoalsDone]);

  return (
    <div style={{ animation: "float-up 0.4s ease" }}>
      {/* Title */}
      <div className="disease-section-header">
        <h2 style={{ fontSize: "2rem" }}>
          📊 {language === "en" ? "Health & Wellness Dashboard" : "स्वास्थ्य और कल्याण डैशबोर्ड"}
        </h2>
        <p style={{ marginTop: "-8px" }}>
          {language === "en"
            ? "Track steps, sleep metrics, and mood changes in real-time. Complete the daily habit checklist to extend your streak!"
            : "कदमों की संख्या, नींद के मेट्रिक्स और मनोदशा में बदलावों को ट्रैक करें। अपनी स्ट्रीक बढ़ाने के लिए दैनिक आदत चेकलिस्ट पूरी करें!"}
        </p>
      </div>

      {/* Main trackers grid */}
      <div className="dashboard-grid">
        {/* Steps Tracker widget */}
        <div className="card steps-widget">
          <h3 style={{ fontSize: "1.2rem", color: "var(--text-main)" }}>
            🚶 {language === "en" ? "Steps Counter" : "कदमों की संख्या"}
          </h3>
          <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
            {language === "en" ? "Goal: 10,000 steps" : "लक्ष्य: 10,000 कदम"}
          </p>

          <div className="steps-circle-container">
            <svg className="steps-circle-svg">
              <circle
                className="steps-circle-bg"
                r={normalizedRadius}
                cx={radius + stroke}
                cy={radius + stroke}
              />
              <circle
                className="steps-circle-fill"
                r={normalizedRadius}
                cx={radius + stroke}
                cy={radius + stroke}
                strokeDasharray={circumference + " " + circumference}
                style={{ strokeDashoffset }}
              />
            </svg>
            <div className="steps-text-inside">
              <span className="steps-count">{steps}</span>
              <span className="steps-label">{language === "en" ? "Steps" : "कदम"}</span>
            </div>
          </div>

          <div style={{ fontSize: "0.85rem", fontWeight: "600", marginBottom: "12px" }}>
            {Math.round(stepsPercentage)}% {language === "en" ? "Completed" : "पूरा हुआ"}
          </div>

          <div className="steps-actions">
            <button className="steps-add-btn" onClick={() => setSteps((prev) => Math.min(15000, prev + 1000))}>
              +1000 {language === "en" ? "Steps" : "कदम"}
            </button>
            <button className="steps-add-btn" onClick={() => setSteps((prev) => Math.min(15000, prev + 5000))}>
              +5000 {language === "en" ? "Steps" : "कदम"}
            </button>
            <button
              className="steps-add-btn"
              style={{ background: "rgba(239, 68, 68, 0.08)", color: "hsl(0, 84%, 60%)", borderColor: "rgba(239, 68, 68, 0.15)" }}
              onClick={() => {
                setSteps(0);
                toast(language === "en" ? "Reset steps tracker." : "कदमों का संख्या रीसेट किया गया।");
              }}
            >
              🔄
            </button>
          </div>
        </div>

        {/* Sleep Tracker widget */}
        <div className="card sleep-widget">
          <h3 style={{ fontSize: "1.2rem", color: "var(--text-main)" }}>
            😴 {language === "en" ? "Sleep Tracker" : "नींद ट्रैकर"}
          </h3>
          <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
            {language === "en" ? "Goal: 7-9 hours" : "लक्ष्य: 7-9 घंटे"}
          </p>

          <div className="sleep-display">
            <span className="sleep-hours">{sleep}</span>
            <span className="sleep-unit">{language === "en" ? "hours" : "घंटे"}</span>
          </div>

          <div className="sleep-slider-container">
            <input
              type="range"
              min="1"
              max="12"
              step="0.5"
              className="sleep-slider"
              value={sleep}
              onChange={(e) => setSleep(parseFloat(e.target.value))}
            />
          </div>

          <span className={`sleep-quality-tag ${sleepQuality.class}`} style={{ marginTop: "24px" }}>
            {sleepQuality.text}
          </span>
        </div>

        {/* Mood Tracker widget */}
        <div className="card mood-widget">
          <h3 style={{ fontSize: "1.2rem", color: "var(--text-main)" }}>
            🙂 {language === "en" ? "Mood Tracker" : "मनोदशा ट्रैकर"}
          </h3>
          <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
            {language === "en" ? "How are you feeling today?" : "आज आप कैसा महसूस कर रहे हैं?"}
          </p>

          {/* Emoji list */}
          <div className="mood-emojis-row">
            {MOODS.map((item, idx) => {
              const isActive = mood === item.emoji;
              return (
                <div
                  key={idx}
                  className={`mood-node ${isActive ? "active" : ""}`}
                  onClick={() => selectMood(idx)}
                  title={item.label[language]}
                >
                  <span className="mood-emoji">{item.emoji}</span>
                  <span className="mood-label">{item.label[language]}</span>
                </div>
              );
            })}
          </div>

          {/* Mood History logs */}
          <div style={{ marginTop: "12px", borderTop: "1px solid var(--border-color)", paddingTop: "12px", textAlign: "left" }}>
            <h4 style={{ fontSize: "0.85rem", fontWeight: "700", marginBottom: "8px" }}>
              ⏱️ {language === "en" ? "Today's Logs" : "आज के लॉग"}
            </h4>
            {moodLogs.length > 0 ? (
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                {moodLogs.map((log, idx) => (
                  <div key={idx} style={{ display: "flex", justifyContent: "space-between", fontSize: "0.8rem" }}>
                    <span>
                      {log.emoji} {log.label}
                    </span>
                    <span style={{ color: "var(--text-light)" }}>{log.time}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ fontSize: "0.75rem", fontStyle: "italic" }}>
                {language === "en" ? "No mood logged today yet." : "आज अभी तक कोई मनोदशा लॉग नहीं की गई है।"}
              </p>
            )}
          </div>
        </div>

        {/* Daily Habits Checklist widget */}
        <div className="card habits-card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid var(--border-color)", paddingBottom: "10px" }}>
            <h3 style={{ fontSize: "1.3rem", color: "var(--text-main)" }}>
              📅 {language === "en" ? "Daily Health Goals Checklist" : "दैनिक स्वास्थ्य लक्ष्य चेकलिस्ट"}
            </h3>
            <span style={{ fontSize: "0.85rem", fontWeight: "700", color: "var(--primary-green)", backgroundColor: "rgba(16, 185, 129, 0.08)", padding: "4px 10px", borderRadius: "12px" }}>
              {completedGoalsCount} / {goals.length} {language === "en" ? "Done" : "पूर्ण"}
            </span>
          </div>

          <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginTop: "10px" }}>
            {language === "en"
              ? "Complete all 5 parameters to automatically secure and increment your daily streak by 1! Complete steps, drink water, log sleep, and check indicators below:"
              : "दैनिक स्ट्रीक बढ़ाने के लिए सभी 5 लक्ष्यों को पूरा करें! कदम चलें, पानी पिएं, नींद और मनोदशा दर्ज करें तथा चेकलिस्ट पूरी करें:"}
          </p>

          <div className="habits-list">
            {goals.map((goal) => (
              <div
                key={goal.id}
                className={`habit-row ${goal.isDone ? "checked" : ""}`}
                onClick={() => {
                  if (goal.id === "breath") {
                    setBreathingChecked(!breathingChecked);
                    toast(
                      !breathingChecked
                        ? (language === "en" ? "Breathing exercise checked!" : "सांस की क्रिया पूरी की गई!")
                        : (language === "en" ? "Breathing exercise unchecked." : "सांस की क्रिया हटाई गई।")
                    );
                  } else {
                    toast(
                      language === "en"
                        ? "This parameter is auto-updated by logging steps, sleep, water, or mood!"
                        : "यह पैरामीटर कदम, नींद, पानी या मूड दर्ज करने से स्वतः अपडेट होता है!"
                    );
                  }
                }}
              >
                <div className="habit-checkbox">{goal.isDone && "✓"}</div>
                <span className="habit-text">{goal.text}</span>
                <span className="habit-xp">+1 🔥</span>
              </div>
            ))}
          </div>

          {/* Success banner if all completed */}
          {allGoalsDone && (
            <div
              style={{
                marginTop: "16px",
                background: "linear-gradient(135deg, rgba(219, 39, 119, 0.1) 0%, rgba(192, 38, 211, 0.1) 100%)",
                border: "1px solid rgba(219, 39, 119, 0.2)",
                borderRadius: "var(--radius-sm)",
                padding: "12px 16px",
                textAlign: "center",
                fontWeight: "700",
                color: "var(--primary-green)",
                fontSize: "0.95rem",
                animation: "pulse-logo 2.5s infinite"
              }}
            >
              🎉 {language === "en" ? "All Daily Goals Complete! Streak Extended!" : "सभी दैनिक लक्ष्य पूरे हुए! स्ट्रीक बढ़ाई गई!"} 🎉
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
