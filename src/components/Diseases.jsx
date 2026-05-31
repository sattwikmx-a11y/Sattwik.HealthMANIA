import React, { useState, useEffect, useRef } from "react";
import { diseasesData } from "../data/diseases";

const SYMPTOMS_CHIPS = {
  en: [
    { id: "fever", label: "🌡️ Fever" },
    { id: "cough", label: "💨 Cough" },
    { id: "breath", label: "🫁 Shortness of breath" },
    { id: "joint", label: "🦴 Joint & Muscle Pain" },
    { id: "headache", label: "🤯 Headache" },
    { id: "fatigue", label: "🥱 Extreme Fatigue" },
    { id: "urination", label: "🚽 Frequent urination" },
    { id: "bp", label: "💓 High Blood Pressure" },
    { id: "rash", label: "🔴 Skin Rash" },
    { id: "smell", label: "👃 Loss of Taste/Smell" }
  ],
  hi: [
    { id: "fever", label: "🌡️ बुखार" },
    { id: "cough", label: "💨 खांसी" },
    { id: "breath", label: "🫁 सांस फूलना" },
    { id: "joint", label: "🦴 जोड़ों व मांसपेशियों में दर्द" },
    { id: "headache", label: "🤯 सिरदर्द" },
    { id: "fatigue", label: "🥱 अत्यधिक थकान" },
    { id: "urination", label: "🚽 बार-बार पेशाब" },
    { id: "bp", label: "💓 उच्च रक्तचाप" },
    { id: "rash", label: "🔴 त्वचा पर चकत्ते" },
    { id: "smell", label: "👃 स्वाद/गंध का जाना" }
  ]
};

export default function Diseases({ language, bookmarks, toggleBookmark, toast }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");
  const [showOnlyBookmarks, setShowOnlyBookmarks] = useState(false);
  const [selectedDisease, setSelectedDisease] = useState(null);

  // Symptom Checker State
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [customSymptomText, setCustomSymptomText] = useState("");
  const [checkerResults, setCheckerResults] = useState(null);

  const searchRef = useRef(null);
  const diseases = diseasesData[language];

  // Close search suggestions when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setShowSuggestions(true);
  };

  const selectSuggestion = (disease) => {
    setSearchQuery("");
    setShowSuggestions(false);
    setSelectedDisease(disease);
  };

  // Filter diseases based on search query, filter category, and bookmark toggle
  const filteredDiseases = diseases.filter((disease) => {
    const matchesSearch =
      disease.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      disease.overview.toLowerCase().includes(searchQuery.toLowerCase()) ||
      disease.category.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      activeFilter === "all" ||
      disease.category.toLowerCase() === activeFilter.toLowerCase() ||
      (disease.type && disease.type.toLowerCase() === activeFilter.toLowerCase());

    const matchesBookmark = !showOnlyBookmarks || bookmarks.includes(disease.id);

    return matchesSearch && matchesCategory && matchesBookmark;
  });

  // Simple auto-suggestions based on typing
  const suggestionItems = searchQuery
    ? diseases.filter((d) => d.name.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

  // Toggle Symptom chip selection
  const handleSymptomChipClick = (id) => {
    setSelectedSymptoms((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Diagnostic algorithm for Symptom Checker
  const runDiagnostic = () => {
    if (selectedSymptoms.length === 0 && !customSymptomText.trim()) {
      alert(
        language === "en"
          ? "Please select some symptoms or type in the input bar."
          : "कृपया कुछ लक्षण चुनें या इनपुट बार में लिखें।"
      );
      return;
    }

    // Collect query phrases
    const searchTerms = [];
    
    // Map selected symptom IDs to keywords in English/Hindi
    selectedSymptoms.forEach((symId) => {
      if (symId === "fever") searchTerms.push("fever", "chills", "temperature", "बुखार", "कंपकंपी", "तापमान");
      if (symId === "cough") searchTerms.push("cough", "throat", "खराश", "खांसी", "गला");
      if (symId === "breath") searchTerms.push("breath", "respiratory", "asthma", "wheezing", "सांस", "दमा", "घरघराहट");
      if (symId === "joint") searchTerms.push("joint", "muscle", "bone", "soreness", "जोड़ों", "दर्द", "मांसपेशियों", "हड्डी");
      if (symId === "headache") searchTerms.push("headache", "head", "माइग्रेन", "सिरदर्द", "सिर");
      if (symId === "fatigue") searchTerms.push("fatigue", "tiredness", "weakness", "थकान", "कमजोरी", "सुस्ती");
      if (symId === "urination") searchTerms.push("urination", "thirst", "urine", "पेशाब", "प्यास", "मूत्र");
      if (symId === "bp") searchTerms.push("pressure", "hypertension", "dizziness", "रक्तचाप", "बीपी", "चक्कर");
      if (symId === "rash") searchTerms.push("rash", "spots", "skin", "चकत्ते", "त्वचा", "दाने");
      if (symId === "smell") searchTerms.push("smell", "taste", "anosmia", "गंध", "स्वाद");
    });

    if (customSymptomText.trim()) {
      searchTerms.push(...customSymptomText.toLowerCase().split(/[ ,]+/));
    }

    // Score each disease based on matches
    const scoredList = diseases.map((disease) => {
      let score = 0;
      let matchedDetails = [];

      // Check disease overview
      searchTerms.forEach((term) => {
        if (term.length > 2 && disease.overview.toLowerCase().includes(term)) {
          score += 1.5;
          matchedDetails.push(term);
        }
      });

      // Check symptoms list
      disease.symptoms.forEach((sym) => {
        searchTerms.forEach((term) => {
          if (term.length > 2 && sym.toLowerCase().includes(term)) {
            score += 2;
            matchedDetails.push(term);
          }
        });
      });

      // Check causes and prevention
      disease.causes.toLowerCase().split(/[ ,]+/).forEach((causeWord) => {
        searchTerms.forEach((term) => {
          if (term.length > 3 && causeWord.includes(term)) {
            score += 0.5;
          }
        });
      });

      // Normalize match percentage (rough mock calculation maxed out at 95%)
      const maxPossibleScore = 8;
      const matchPercentage = Math.min(Math.round((score / maxPossibleScore) * 100), 95);

      return {
        id: disease.id,
        name: disease.name,
        category: disease.category,
        overview: disease.overview,
        matchPercentage
      };
    });

    // Filter and sort results
    const results = scoredList
      .filter((item) => item.matchPercentage > 15)
      .sort((a, b) => b.matchPercentage - a.matchPercentage);

    setCheckerResults(results);
    toast(
      language === "en"
        ? "Symptom check completed. Review results below."
        : "लक्षण जांच पूरी हुई। नीचे परिणाम देखें।"
    );
  };

  const resetDiagnostic = () => {
    setSelectedSymptoms([]);
    setCustomSymptomText("");
    setCheckerResults(null);
  };

  return (
    <div style={{ animation: "float-up 0.4s ease" }}>
      {/* Header */}
      <div className="disease-section-header">
        <h2 style={{ fontSize: "2rem" }}>
          🦠 {language === "en" ? "Disease Information Hub" : "रोग सूचना केंद्र"}
        </h2>
        <p style={{ marginTop: "-8px" }}>
          {language === "en"
            ? "Search our medical database or filter by category. Click a card to read care tips, prevention methods, and recovery foods."
            : "हमारे चिकित्सा डेटाबेस में खोजें या श्रेणियों द्वारा फ़िल्टर करें। उपचार युक्तियों, रोकथाम के तरीकों और अनुकूल खाद्य पदार्थों को पढ़ने के लिए कार्ड पर क्लिक करें।"}
        </p>

        {/* Search Bar & Auto-suggestions */}
        <div className="search-filter-row">
          <div className="search-box-container" ref={searchRef}>
            <input
              type="text"
              className="search-input"
              placeholder={
                language === "en"
                  ? "Search disease (e.g. Dengue, Diabetes, Malaria)..."
                  : "बीमारी खोजें (जैसे कि डेंगू, मधुमेह, मलेरिया)..."
              }
              value={searchQuery}
              onChange={handleSearchChange}
              onFocus={() => setShowSuggestions(true)}
            />
            <svg
              className="search-icon-svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>

            {/* Suggestions panel */}
            {showSuggestions && suggestionItems.length > 0 && (
              <div className="suggestions-panel">
                {suggestionItems.map((disease) => (
                  <div
                    key={disease.id}
                    className="suggestion-item"
                    onClick={() => selectSuggestion(disease)}
                  >
                    <span>{disease.name}</span>
                    <span className="suggestion-category">{disease.category}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick Filters */}
          <div className="filter-tags-container">
            <button
              className={`filter-tag ${activeFilter === "all" ? "active" : ""}`}
              onClick={() => setActiveFilter("all")}
            >
              {language === "en" ? "All" : "सभी"}
            </button>
            <button
              className={`filter-tag ${activeFilter === "viral" ? "active" : ""}`}
              onClick={() => setActiveFilter("viral")}
            >
              {language === "en" ? "Viral" : "वायरल"}
            </button>
            <button
              className={`filter-tag ${activeFilter === "bacterial" ? "active" : ""}`}
              onClick={() => setActiveFilter("bacterial")}
            >
              {language === "en" ? "Bacterial" : "बैक्टीरियल"}
            </button>
            <button
              className={`filter-tag ${activeFilter === "chronic" ? "active" : ""}`}
              onClick={() => setActiveFilter("chronic")}
            >
              {language === "en" ? "Chronic" : "क्रोनिक"}
            </button>
            <button
              className={`filter-tag ${activeFilter === "lifestyle-related" ? "active" : ""}`}
              onClick={() => setActiveFilter("lifestyle-related")}
            >
              {language === "en" ? "Lifestyle" : "लाइफस्टाइल"}
            </button>
            <button
              className={`filter-tag ${showOnlyBookmarks ? "active" : ""}`}
              style={{
                backgroundColor: showOnlyBookmarks ? "hsl(35, 92%, 50%)" : "var(--bg-card)",
                borderColor: showOnlyBookmarks ? "hsl(35, 92%, 50%)" : "var(--border-color)",
                color: showOnlyBookmarks ? "white" : "var(--text-muted)"
              }}
              onClick={() => setShowOnlyBookmarks(!showOnlyBookmarks)}
            >
              ⭐ {language === "en" ? "Bookmarks" : "बुकमार्क"}
            </button>
          </div>
        </div>
      </div>

      {/* Disease Card Grid */}
      {filteredDiseases.length > 0 ? (
        <div className="disease-grid">
          {filteredDiseases.map((disease) => {
            const isBookmarked = bookmarks.includes(disease.id);
            return (
              <div key={disease.id} className="card disease-card">
                <div>
                  <div className="disease-card-header">
                    <span className={`disease-category-badge ${disease.category.toLowerCase().replace(" ", "-")}`}>
                      {disease.category}
                    </span>
                    <span
                      className={`bookmark-icon-btn ${isBookmarked ? "active" : ""}`}
                      onClick={() => {
                        toggleBookmark(disease.id);
                        toast(
                          isBookmarked
                            ? (language === "en" ? "Bookmark removed." : "बुकमार्क हटाया गया।")
                            : (language === "en" ? "Bookmark added!" : "बुकमार्क जोड़ा गया!")
                        );
                      }}
                      title={language === "en" ? "Bookmark" : "बुकमार्क करें"}
                    >
                      <svg width="22" height="22" viewBox="0 0 24 24" fill={isBookmarked ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
                        <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
                      </svg>
                    </span>
                  </div>
                  <h3 className="disease-card-title">{disease.name}</h3>
                  <p className="disease-card-desc">{disease.overview}</p>
                </div>
                <div className="disease-card-footer">
                  <div className="view-more-btn" onClick={() => setSelectedDisease(disease)}>
                    {language === "en" ? "Read Complete Guide" : "पूरा गाइड पढ़ें"} →
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div style={{ textAlign: "center", padding: "48px 0", color: "var(--text-light)" }}>
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ marginBottom: "16px" }}>
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <h3>{language === "en" ? "No diseases matched" : "कोई रोग मेल नहीं खाता"}</h3>
          <p>{language === "en" ? "Try adjusting your search query or filters." : "अपनी खोज शब्द या फ़िल्टर बदलने का प्रयास करें।"}</p>
        </div>
      )}

      {/* Symptom Checker Section */}
      <div className="symptom-checker-card">
        <div className="symptom-checker-header">
          <h3>
            🧠 {language === "en" ? "AI Symptom Checker" : "एआई लक्षण जांचकर्ता"}
          </h3>
          <p>
            {language === "en"
              ? "Select pre-defined symptoms or type your condition. Our matching engine will analyze possible disease categories."
              : "दिए गए लक्षणों को चुनें या अपनी स्थिति टाइप करें। हमारा इंजन संभावित बीमारियों का विश्लेषण करेगा।"}
          </p>
        </div>

        <div className="symptom-checker-body">
          {/* pre-defined chips */}
          <div className="symptom-chips-grid">
            {SYMPTOMS_CHIPS[language].map((chip) => {
              const isSelected = selectedSymptoms.includes(chip.id);
              return (
                <div
                  key={chip.id}
                  className={`symptom-chip ${isSelected ? "selected" : ""}`}
                  onClick={() => handleSymptomChipClick(chip.id)}
                >
                  {chip.label}
                  {isSelected && <span>✓</span>}
                </div>
              );
            })}
          </div>

          {/* text custom input */}
          <div className="symptom-input-row">
            <input
              type="text"
              className="symptom-text-input"
              placeholder={
                language === "en"
                  ? "Describe additional symptoms (e.g. joint stiffness, high fever, stomach pain)..."
                  : "अन्य लक्षण विस्तार से लिखें (जैसे कि जोड़ों में अकड़न, तेज बुखार, पेट दर्द)..."
              }
              value={customSymptomText}
              onChange={(e) => setCustomSymptomText(e.target.value)}
            />
            <button className="analyze-symptoms-btn" onClick={runDiagnostic}>
              🔍 {language === "en" ? "Analyze Symptoms" : "लक्षण विश्लेषण"}
            </button>
            {(selectedSymptoms.length > 0 || customSymptomText) && (
              <button
                className="filter-tag"
                style={{ borderStyle: "dashed" }}
                onClick={resetDiagnostic}
              >
                {language === "en" ? "Clear" : "साफ़ करें"}
              </button>
            )}
          </div>

          {/* Diagnostics Display results */}
          {checkerResults !== null && (
            <div className="checker-results-box">
              <h4>📋 {language === "en" ? "Analysis Results" : "लक्षण विश्लेषण रिपोर्ट"}</h4>
              {checkerResults.length > 0 ? (
                <div>
                  <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginBottom: "16px" }}>
                    ⚠️{" "}
                    <strong>
                      {language === "en"
                        ? "Disclaimer: This checker uses keyword alignment and cannot replace professional medical diagnosis."
                        : "अस्वीकरण: यह जांचकर्ता केवल कीवर्ड मिलान का उपयोग करता है और पेशेवर चिकित्सा निदान की जगह नहीं ले सकता।"}
                    </strong>
                  </p>
                  <div className="checker-results-grid">
                    {checkerResults.map((result) => (
                      <div
                        key={result.id}
                        className="disease-match-card"
                        onClick={() => {
                          const originalDisease = diseases.find((d) => d.id === result.id);
                          if (originalDisease) setSelectedDisease(originalDisease);
                        }}
                      >
                        <div className="disease-match-header">
                          <span className="disease-match-name">{result.name}</span>
                          <span className="disease-match-score">{result.matchPercentage}% match</span>
                        </div>
                        <p className="disease-match-desc">{result.overview}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div style={{ padding: "12px", color: "var(--text-muted)", textAlign: "center" }}>
                  {language === "en"
                    ? "No high-scoring matches in our database. Please consult a medical practitioner if symptoms persist."
                    : "हमारे डेटाबेस में कोई उच्च-समानता परिणाम नहीं मिला। यदि लक्षण बने रहें, तो कृपया डॉक्टर से संपर्क करें।"}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Disease Detailed Modal Overlay */}
      {selectedDisease && (
        <div className="modal-overlay" onClick={() => setSelectedDisease(null)}>
          <div className="modal-container" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title-box">
                <h3>{selectedDisease.name}</h3>
                <span className={`disease-category-badge ${selectedDisease.category.toLowerCase().replace(" ", "-")}`}>
                  {selectedDisease.category}
                </span>
              </div>
              <div className="modal-close-btn" onClick={() => setSelectedDisease(null)}>
                ✕
              </div>
            </div>

            <div className="modal-body">
              {/* Overview */}
              <div className="modal-section">
                <h4>{language === "en" ? "Overview" : "अवलोकन"}</h4>
                <p>{selectedDisease.overview}</p>
              </div>

              {/* Symptoms */}
              <div className="modal-section">
                <h4>{language === "en" ? "Symptoms" : "लक्षण"}</h4>
                <div className="bullet-grid">
                  {selectedDisease.symptoms.map((sym, idx) => (
                    <div key={idx} className="bullet-item">
                      {sym}
                    </div>
                  ))}
                </div>
              </div>

              {/* Causes */}
              <div className="modal-section">
                <h4>{language === "en" ? "Causes" : "कारण"}</h4>
                <p>{selectedDisease.causes}</p>
              </div>

              {/* Prevention */}
              <div className="modal-section">
                <h4>{language === "en" ? "Prevention Methods" : "रोकथाम के उपाय"}</h4>
                <div className="bullet-grid">
                  {selectedDisease.prevention.map((prev, idx) => (
                    <div key={idx} className="bullet-item">
                      {prev}
                    </div>
                  ))}
                </div>
              </div>

              {/* Care */}
              <div className="modal-section">
                <h4>{language === "en" ? "General Care / Aids (Non-Prescription)" : "सामान्य देखभाल / सहायता"}</h4>
                <p>{selectedDisease.care}</p>
              </div>

              {/* Recommended Foods */}
              <div className="modal-section">
                <h4>{language === "en" ? "Recommended Foods" : "अनुशंसित आहार"}</h4>
                <div className="bullet-grid">
                  {selectedDisease.foods.map((food, idx) => (
                    <div key={idx} className="bullet-item">
                      {food}
                    </div>
                  ))}
                </div>
              </div>

              {/* Foods to Avoid */}
              {selectedDisease.avoid && (
                <div className="modal-section">
                  <h4>{language === "en" ? "Foods to Avoid" : "परहेज (इनसे बचें)"}</h4>
                  <div className="bullet-grid">
                    {selectedDisease.avoid.map((food, idx) => (
                      <div key={idx} className="bullet-item" style={{ textDecoration: "none" }}>
                        ⚠️ {food}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Warning */}
              <div className="modal-section warning-box">
                <h4>⚠️ {language === "en" ? "When to consult a doctor" : "डॉक्टर से कब परामर्श लें"}</h4>
                <p>{selectedDisease.warning}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
