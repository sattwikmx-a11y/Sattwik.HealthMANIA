import React, { useState } from "react";

const HEALTH_TIPS = {
  en: [
    "Drink a glass of water first thing in the morning to kickstart your hydration and metabolism.",
    "Aim for 7-8 hours of quality sleep each night to help your body recover, repair tissue, and build immunity.",
    "Take a 5-minute break every hour during desk work to stretch your back, move your legs, and rest your eyes.",
    "Eat a handful of soaked almonds or walnuts as a healthy mid-day snack instead of processed packaged chips.",
    "Practice 4-7-8 deep breathing: Inhale for 4s, hold for 7s, exhale for 8s to instantly lower stress and heart rate.",
    "Include seasonal fresh citrus fruits like oranges or amla in your daily diet to keep your Vitamin C levels optimal.",
    "Walk at least 500 steps after your dinner to aid digestion and avoid immediate lying down after meals."
  ],
  hi: [
    "हाइड्रेशन और चयापचय (metabolism) को शुरू करने के लिए सुबह सबसे पहले एक गिलास पानी पिएं।",
    "अपने शरीर को ठीक होने, ऊतकों की मरम्मत करने और प्रतिरक्षा बनाने में मदद करने के लिए हर रात 7-8 घंटे की अच्छी नींद लें।",
    "डेस्क पर काम करते समय हर घंटे 5 मिनट का ब्रेक लें ताकि पीठ में खिंचाव हो, पैर हिलें और आंखों को आराम मिले।",
    "प्रसंस्कृत पैकेज्ड चिप्स के बजाय स्वस्थ दोपहर के नाश्ते के रूप में मुट्ठी भर भीगे हुए बादाम या अखरोट खाएं।",
    "4-7-8 गहरी सांस लेने का अभ्यास करें: 4 सेकंड के लिए सांस लें, 7 सेकंड के लिए रोकें, 8 सेकंड के लिए छोड़ें ताकि तनाव तुरंत कम हो सके।",
    "अपने विटामिन सी के स्तर को इष्टतम रखने के लिए अपने दैनिक आहार में संतरे या आंवला जैसे मौसमी ताजे खट्टे फलों को शामिल करें।",
    "पाचन में सहायता के लिए और रात के भोजन के बाद तुरंत लेटने से बचने के लिए रात के खाने के बाद कम से कम 500 कदम चलें।"
  ]
};

const WARNING_SYMPTOMS = {
  en: [
    "Sudden, crushing chest pain or tightness radiating to the arm/jaw",
    "Severe shortness of breath or difficulty speaking in full sentences",
    "Sudden numbness or weakness in the face, arm, or leg (especially on one side)",
    "High fever accompanied by a stiff neck and mental confusion",
    "Sudden loss of vision, balance, or extreme difficulty walking",
    "Coughing up blood or vomiting persistent fluids for over 24 hours"
  ],
  hi: [
    "अचानक, छाती में तेज दर्द या जकड़न जो हाथ या जबड़े तक फैले",
    "गंभीर रूप से सांस फूलना या पूरे वाक्यों में बोलने में कठिनाई होना",
    "चेहरे, हाथ या पैर में अचानक सुन्नता या कमजोरी (विशेषकर शरीर के एक हिस्से में)",
    "गले में अकड़न और मानसिक भ्रम के साथ तेज बुखार",
    "अचानक दृष्टि जाना, संतुलन खोना या चलने में अत्यधिक कठिनाई होना",
    "खांसी में खून आना या 24 घंटे से अधिक समय तक लगातार उल्टी होना"
  ]
};

const FIRST_AID_TIPS = {
  en: [
    {
      id: "burn",
      title: "🔥 Minor Burns",
      steps: "Hold the burned area under cool running water for at least 10-15 minutes. Cover with a sterile, non-adhesive bandage. Avoid applying butter, oil, or ice as they can damage the delicate skin tissue further."
    },
    {
      id: "faint",
      title: "😴 Fainting & Dizziness",
      steps: "Lay the person flat on their back and elevate their legs about 12 inches to restore blood flow to the brain. Ensure fresh air circulation. Loosen tight clothing around their neck."
    },
    {
      id: "nosebleed",
      title: "🩸 Nosebleeds",
      steps: "Have the person sit upright and lean slightly FORWARD (never backward, to prevent swallowing blood). Pinch the soft part of the nose firmly for 10 minutes. Apply a cold compress to the bridge of the nose."
    },
    {
      id: "stroke",
      title: "☀️ Heat Stroke & Exhaustion",
      steps: "Move the person out of the sun into a cool indoor or shaded area. Apply wet, cool cloths to their forehead, armpits, and neck. Have them sip cool water slowly if they are fully conscious."
    }
  ],
  hi: [
    {
      id: "burn",
      title: "🔥 मामूली जलना",
      steps: "जले हुए हिस्से को कम से कम 10-15 मिनट तक ठंडे बहते पानी के नीचे रखें। एक साफ, न चिपकने वाली पट्टी से ढकें। मक्खन, तेल या बर्फ लगाने से बचें क्योंकि वे नाजुक त्वचा को और नुकसान पहुंचा सकते हैं।"
    },
    {
      id: "faint",
      title: "😴 बेहोशी या चक्कर आना",
      steps: "व्यक्ति को पीठ के बल सीधा लेटाएं और मस्तिष्क में रक्त के प्रवाह को बहाल करने के लिए उनके पैरों को लगभग 12 इंच ऊपर उठाएं। ताजी हवा सुनिश्चित करें। गर्दन के आसपास के तंग कपड़ों को ढीला करें।"
    },
    {
      id: "nosebleed",
      title: "🩸 नाक से खून आना (नकसीर)",
      steps: "व्यक्ति को सीधा बैठाएं और थोड़ा आगे की ओर झुकाएं (खून निगलने से रोकने के लिए कभी भी पीछे की ओर न झुकें)। नाक के नरम हिस्से को 10 मिनट तक मजबूती से दबाएं। नाक की हड्डी पर ठंडा सेक लगाएं।"
    },
    {
      id: "stroke",
      title: "☀️ हीट स्ट्रोक और लू लगना",
      steps: "व्यक्ति को धूप से हटाकर किसी ठंडी जगह या छायादार क्षेत्र में ले जाएं। उनके माथे, बगल और गर्दन पर गीले, ठंडे कपड़े लगाएं। यदि वे पूरी तरह होश में हैं, तो उन्हें धीरे-धीरे ठंडा पानी पिलाएं।"
    }
  ]
};

export default function Home({ language, streakCount, triggerTipPopup }) {
  const [tipIndex, setTipIndex] = useState(0);
  const [openFirstAid, setOpenFirstAid] = useState(null);
  const [isCalling, setIsCalling] = useState(false);

  const rotateTip = () => {
    setTipIndex((prev) => (prev + 1) % HEALTH_TIPS[language].length);
  };

  const handleFirstAidToggle = (id) => {
    setOpenFirstAid(openFirstAid === id ? null : id);
  };

  return (
    <div style={{ animation: "float-up 0.4s ease" }}>
      {/* Welcome Area */}
      <div className="welcome-banner">
        <div className="welcome-text">
          <h1>
            {language === "en"
              ? "Welcome to Sattwik.HealthMANIA"
              : "Sattwik.HealthMANIA में आपका स्वागत है"}
          </h1>
          <p>
            {language === "en"
              ? "Your premium interactive portal for wellness, disease awareness, and fitness."
              : "कल्याण, बीमारी जागरूकता और फिटनेस के लिए आपका प्रीमियम इंटरैक्टिव पोर्टल।"}
          </p>
        </div>

        {/* Streak Counter widget */}
        <div
          style={{
            backgroundColor: "var(--bg-card)",
            padding: "16px 24px",
            borderRadius: "var(--radius-md)",
            border: "1px solid var(--border-color)",
            textAlign: "center",
            boxShadow: "var(--card-shadow)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "4px"
          }}
        >
          <div style={{ fontSize: "2rem" }}>🔥</div>
          <div style={{ fontSize: "1.6rem", fontWeight: "800", color: "var(--primary-green)", lineHeight: 1 }}>
            {streakCount}
          </div>
          <div style={{ fontSize: "0.75rem", fontWeight: "700", textTransform: "uppercase", color: "var(--text-muted)" }}>
            {language === "en" ? "Daily Streak" : "दैनिक स्ट्रीक"}
          </div>
        </div>
      </div>

      {/* Main Home Grid */}
      <div className="home-grid">
        {/* Left Side: Tips and Emergency Panel */}
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          {/* Tip of Day Card */}
          <div className="card tip-card">
            <div className="tip-header">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A5 5 0 0 0 8 8c0 1 .3 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
                <path d="M9 18h6" />
                <path d="M10 22h4" />
              </svg>
              {language === "en" ? "Daily Wellness Tip" : "दैनिक स्वास्थ्य युक्ति"}
            </div>
            <div className="tip-content">{HEALTH_TIPS[language][tipIndex]}</div>
            <button className="refresh-tip-btn" onClick={rotateTip}>
              🔄 {language === "en" ? "Next Tip" : "अगली युक्ति"}
            </button>
            <button
              className="refresh-tip-btn"
              onClick={triggerTipPopup}
              style={{ marginLeft: "12px", background: "rgba(192, 38, 211, 0.08)", color: "var(--primary-blue)" }}
            >
              💡 {language === "en" ? "Tip Popup" : "टिप पॉपअप"}
            </button>
          </div>

          {/* Emergency & Awareness Section */}
          <div className="emergency-panel">
            <div className="emergency-title">
              <span className="emergency-title-pulse"></span>
              {language === "en" ? "Emergency & Action Panel" : "आपातकालीन और सहायता पैनल"}
            </div>

            <div className="emergency-grid">
              {/* Dangerous Symptoms warnings */}
              <div className="symptoms-warning-box">
                <h4>
                  🚨 {language === "en" ? "Red Flag Symptoms" : "खतरे के लक्षण (Red Flag)"}
                </h4>
                <p style={{ fontSize: "0.82rem", marginBottom: "12px", color: "var(--text-light)" }}>
                  {language === "en"
                    ? "Consult a doctor immediately if you notice:"
                    : "यदि आप इनमें से कुछ भी देखें, तो तुरंत डॉक्टर से मिलें:"}
                </p>
                <ul className="warning-list">
                  {WARNING_SYMPTOMS[language].map((sym, idx) => (
                    <li key={idx}>{sym}</li>
                  ))}
                </ul>
              </div>

              {/* First Aid dropdowns */}
              <div className="first-aid-box">
                <h4 style={{ fontWeight: "700", marginBottom: "12px", fontSize: "1.1rem", color: "var(--text-main)" }}>
                  🩹 {language === "en" ? "Basic First-Aid Guide" : "प्राथमिक चिकित्सा निर्देश"}
                </h4>
                <p style={{ fontSize: "0.82rem", marginBottom: "12px", color: "var(--text-light)" }}>
                  {language === "en" ? "Click to toggle steps:" : "निर्देश देखने के लिए क्लिक करें:"}
                </p>

                {FIRST_AID_TIPS[language].map((tip) => (
                  <div key={tip.id} className="first-aid-item">
                    <div
                      className={`first-aid-header ${openFirstAid === tip.id ? "open" : ""}`}
                      onClick={() => handleFirstAidToggle(tip.id)}
                    >
                      {tip.title}
                      <span className="arrow">▼</span>
                    </div>
                    {openFirstAid === tip.id && (
                      <div className="first-aid-content">{tip.steps}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Emergency Action Cards (Call, Radar Hospital Map) */}
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div className="card emergency-actions-card">
            <h3 style={{ fontSize: "1.2rem", color: "var(--text-main)", alignSelf: "center" }}>
              {language === "en" ? "Emergency Support" : "आपातकालीन सहायता"}
            </h3>

            {/* Call Doctor button */}
            <button className="emergency-btn call-doctor" onClick={() => setIsCalling(true)}>
              📞 {language === "en" ? "Call Emergency (112)" : "इमरजेंसी कॉल (112)"}
            </button>

            {/* Hospital Map Radar component */}
            <div className="radar-map-box">
              <h4>🎯 {language === "en" ? "Nearby Hospital Radar" : "निकटतम अस्पताल रडार"}</h4>
              <div className="radar-screen">
                <div className="radar-sweep"></div>
                <div className="radar-circle c1"></div>
                <div className="radar-circle c2"></div>
                <div className="radar-circle c3"></div>
                <div className="radar-crosshair-h"></div>
                <div className="radar-crosshair-v"></div>
                <div className="radar-dot center" title={language === "en" ? "Your Location" : "आपकी स्थिति"}></div>
                <div className="radar-dot h1" title="Max Health Care"></div>
                <div className="radar-dot h2" title="Apollo Clinic"></div>
                <div className="radar-dot h3" title="Government Hospital"></div>
              </div>
              <div className="radar-legend">
                <div className="legend-item">
                  <div className="legend-color blue"></div>
                  <span>{language === "en" ? "You" : "आप"}</span>
                </div>
                <div className="legend-item">
                  <div className="legend-color green"></div>
                  <span>{language === "en" ? "Clinics" : "क्लीनिक"}</span>
                </div>
              </div>
              <button
                className="emergency-btn hospital-locator"
                style={{ width: "100%", marginTop: "16px", padding: "10px" }}
                onClick={() =>
                  alert(
                    language === "en"
                      ? "Searching GPS for nearby hospitals... Apollo Hospital, Metro Clinic, and Lifeline Nursing Home found within 2 km."
                      : "निकटतम अस्पतालों के लिए जीपीएस खोजा जा रहा है... 2 किमी के भीतर अपोलो अस्पताल, मेट्रो क्लिनिक और लाइफलाइन नर्सिंग होम मिले।"
                  )
                }
              >
                🗺️ {language === "en" ? "Find Nearby GPS" : "जीपीएस से खोजें"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Full screen simulated call overlay */}
      {isCalling && (
        <div className="calling-overlay">
          <div className="calling-card">
            <div className="calling-avatar">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </div>
            <div className="calling-number">
              {language === "en" ? "Sattwik Medical Helpline" : "सात्विक मेडिकल हेल्पलाइन"}
            </div>
            <div style={{ fontSize: "1.2rem", fontWeight: "600", marginBottom: "4px" }}>112</div>
            <div className="calling-status">
              {language === "en" ? "Ringing..." : "घंटी बज रही है..."}
            </div>
            <div
              className="calling-end-btn"
              onClick={() => setIsCalling(false)}
              title={language === "en" ? "End Call" : "कॉल समाप्त करें"}
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ transform: "rotate(135deg)" }}>
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
