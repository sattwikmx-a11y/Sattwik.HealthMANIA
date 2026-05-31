import React, { useState } from "react";
import { diseasesData } from "../data/diseases";

const IMMUNITY_FOODS = {
  en: [
    { emoji: "🍊", name: "Citrus Fruits", benefit: "Rich in Vitamin C, boosts white blood cell production to fight viral colds." },
    { emoji: "🧄", name: "Garlic", benefit: "Contains Allicin, which strengthens the immune system and lowers high blood pressure." },
    { emoji: "🫚", name: "Ginger", benefit: "Combats sore throat, reduces respiratory inflammation, and aids digestion." },
    { emoji: "💛", name: "Turmeric", benefit: "Curcumin compound contains strong anti-inflammatory and antiseptic properties." },
    { emoji: "🥛", name: "Curd / Yogurt", benefit: "Natural probiotic that builds gut health and improves metabolic defense." },
    { emoji: "🥬", name: "Spinach", benefit: "High in Vitamin C, beta carotene, and antioxidants to fight infections." }
  ],
  hi: [
    { emoji: "🍊", name: "खट्टे फल", benefit: "विटामिन सी से भरपूर, सर्दी-जुकाम से लड़ने के लिए सफेद रक्त कोशिकाओं का निर्माण बढ़ाते हैं।" },
    { emoji: "🧄", name: "लहसुन", benefit: "एलिसिन यौगिक होता है, जो प्रतिरक्षा प्रणाली को मजबूत करता है और रक्तचाप को नियंत्रित करता है।" },
    { emoji: "🫚", name: "अदरक", benefit: "गले की खराश को दूर करता है, श्वसन सूजन को कम करता है और पाचन में मदद करता है।" },
    { emoji: "💛", name: "हल्दी", benefit: "करक्यूमिन यौगिक होता है जिसमें मजबूत सूजन-रोधी और एंटीसेप्टिक गुण होते हैं।" },
    { emoji: "🥛", name: "दही", benefit: "प्राकृतिक प्रोबायोटिक जो पेट के स्वास्थ्य को बनाता है और चयापचय रक्षा में सुधार करता है।" },
    { emoji: "🥬", name: "पालक", benefit: "संक्रमण से लड़ने के लिए विटामिन सी, बीटा कैरोटीन और एंटीऑक्सीडेंट से भरपूर।" }
  ]
};

const DIET_DISEASE_LIST = {
  en: [
    { id: "select", name: "-- Choose a condition --" },
    { id: "diabetes", name: "Diabetes" },
    { id: "dengue", name: "Dengue" },
    { id: "malaria", name: "Malaria" },
    { id: "covid-19", name: "COVID-19" },
    { id: "hypertension", name: "Hypertension" },
    { id: "asthma", name: "Asthma" },
    { id: "typhoid", name: "Typhoid" }
  ],
  hi: [
    { id: "select", name: "-- बीमारी चुनें --" },
    { id: "diabetes", name: "मधुमेह (Diabetes)" },
    { id: "dengue", name: "डेंगू (Dengue)" },
    { id: "malaria", name: "मलेरिया (Malaria)" },
    { id: "covid-19", name: "कोविड-19 (COVID-19)" },
    { id: "hypertension", name: "उच्च रक्तचाप (Hypertension)" },
    { id: "asthma", name: "अस्थमा (Asthma)" },
    { id: "typhoid", name: "टाइफाइड (Typhoid)" }
  ]
};

export default function Nutrition({ language, waterIntake, setWaterIntake, toast }) {
  const [selectedDiseaseId, setSelectedDiseaseId] = useState("select");

  const diseases = diseasesData[language];
  const activeDiseaseData = diseases.find((d) => d.id === selectedDiseaseId);

  // Handle water cup clicks (adds or removes water)
  const handleCupClick = (index) => {
    // If we click a filled cup, we toggle it and nearby cups
    const targetCups = index + 1;
    if (waterIntake === targetCups) {
      // Remove one cup
      setWaterIntake(index);
      toast(language === "en" ? "Reduced water log." : "पानी का लॉग कम किया गया।");
    } else {
      setWaterIntake(targetCups);
      if (targetCups === 8) {
        toast(
          language === "en"
            ? "Congratulations! You have completed your 2L daily water goal! 🎉"
            : "बधाई हो! आपने अपना 2L दैनिक पानी का लक्ष्य पूरा कर लिया है! 🎉"
        );
      } else {
        toast(
          language === "en"
            ? `Logged ${targetCups * 250}ml of water.`
            : `${targetCups * 250}ml पानी लॉग किया गया।`
        );
      }
    }
  };

  const waterPercentage = Math.min((waterIntake / 8) * 100, 100);

  return (
    <div style={{ animation: "float-up 0.4s ease" }}>
      {/* Section Title */}
      <div className="disease-section-header">
        <h2 style={{ fontSize: "2rem" }}>
          🍎 {language === "en" ? "Nutrition & Diet Plan" : "पोषण और आहार योजना"}
        </h2>
        <p style={{ marginTop: "-8px" }}>
          {language === "en"
            ? "Unlock the power of healthy foods. Log daily water goals, examine immunity boosters, and read recommended diets for specific diseases."
            : "स्वस्थ आहार की शक्ति का उपयोग करें। दैनिक पानी के लक्ष्यों को लॉग करें, प्रतिरक्षा बढ़ाने वाली चीजों को देखें और बीमारियों के अनुकूल आहार चार्ट पढ़ें।"}
        </p>
      </div>

      {/* Grid: Left side foods, Right side Hydration tracker */}
      <div className="nutrition-grid">
        {/* Left Side: Immunity foods and Indian Diet */}
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div className="card">
            <h3 style={{ fontSize: "1.3rem", color: "var(--primary-green)", marginBottom: "8px" }}>
              🛡️ {language === "en" ? "Natural Immunity Boosters" : "प्राकृतिक प्रतिरक्षा बढ़ाने वाले खाद्य"}
            </h3>
            <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginBottom: "16px" }}>
              {language === "en"
                ? "Incorporate these superfoods into your routine to build white blood cells and fight respiratory threats:"
                : "फेफड़ों और शरीर की प्रतिरक्षा प्रणाली को मजबूत करने के लिए इन्हें अपने दैनिक भोजन में शामिल करें:"}
            </p>
            <div className="immunity-foods-grid">
              {IMMUNITY_FOODS[language].map((food, idx) => (
                <div key={idx} className="immunity-food-card">
                  <span className="immunity-food-icon">{food.emoji}</span>
                  <div>
                    <h4 className="immunity-food-name">{food.name}</h4>
                    <p className="immunity-food-benefit">{food.benefit}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Indian Diet Highlight */}
          <div className="card" style={{ borderLeft: "5px solid var(--primary-blue)" }}>
            <h3 style={{ fontSize: "1.25rem", color: "var(--primary-blue)", marginBottom: "8px" }}>
              🍛 {language === "en" ? "Healthy Traditional Indian Options" : "स्वस्थ पारंपरिक भारतीय खाद्य विकल्प"}
            </h3>
            <p style={{ fontSize: "0.92rem", color: "var(--text-main)", lineHeight: "1.6" }}>
              {language === "en"
                ? "Traditional home-cooked Indian meals provide balanced macros and high therapeutic value. Focus on easily digestible items: lentils (Moong Dal), whole grain khichdi, fermented curd (rich probiotic), turmeric infused warm milk, spinach, beetroot, and Vitamin C rich gooseberries (Amla)."
                : "पारंपरिक घर का बना भारतीय भोजन संतुलित पोषण प्रदान करता है। आसानी से पचने वाले खाद्य पदार्थों पर ध्यान दें: मूंग की दाल, खिचड़ी, छाछ/दही (प्रोबायोटिक), हल्दी वाला गर्म दूध, पालक, चुकंदर और विटामिन सी से भरपूर आंवला।"}
            </p>
          </div>
        </div>

        {/* Right Side: Hydration Jug Tracker */}
        <div className="card hydration-card">
          <h3 style={{ fontSize: "1.3rem", color: "var(--primary-blue)", alignSelf: "center", marginBottom: "4px" }}>
            💧 {language === "en" ? "Interactive Hydration Tracker" : "इंटरैक्टिव जल ट्रैकर"}
          </h3>
          <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", textAlign: "center", marginBottom: "12px" }}>
            {language === "en"
              ? "Goal: 2 Liters (8 glasses of 250ml each) per day. Click cup nodes to log water."
              : "लक्ष्य: प्रतिदिन 2 लीटर (प्रत्येक 250 मिली के 8 गिलास)। पानी लॉग करने के लिए गिलासों पर क्लिक करें।"}
          </p>

          {/* Jug graphic container */}
          <div className="jug-visual-container">
            <span className="jug-percentage-text">{Math.round(waterPercentage)}%</span>
            <div className="jug-water-level" style={{ height: `${waterPercentage}%` }}>
              <div className="water-wave"></div>
            </div>
          </div>

          <div style={{ fontSize: "0.95rem", fontWeight: "700", color: "var(--text-main)", marginBottom: "16px" }}>
            {language === "en" ? "Logged Today: " : "आज लॉग किया गया: "}
            <span style={{ color: "var(--primary-blue)", fontSize: "1.1rem" }}>{waterIntake * 250} ml</span> / 2000 ml
          </div>

          {/* 8 cups click list */}
          <div className="hydration-cups-row">
            {Array.from({ length: 8 }).map((_, idx) => {
              const isFilled = idx < waterIntake;
              return (
                <div
                  key={idx}
                  className={`hydration-cup ${isFilled ? "filled" : ""}`}
                  onClick={() => handleCupClick(idx)}
                  title={language === "en" ? `Log cup ${idx + 1}` : `गिलास ${idx + 1} लॉग करें`}
                >
                  {isFilled ? "💧" : `${idx + 1}`}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Disease-wise Diet suggestions Picker */}
      <div className="card diet-picker-card" style={{ marginTop: "32px" }}>
        <h3 style={{ fontSize: "1.4rem", color: "var(--text-main)" }}>
          🥗 {language === "en" ? "Disease-Specific Food Suggestions" : "बीमारी के अनुकूल आहार चार्ट"}
        </h3>
        <p style={{ fontSize: "0.9rem", color: "var(--text-muted)", marginBottom: "16px" }}>
          {language === "en"
            ? "Select a condition to see immunity & recovery-focused foods and items to strictly avoid:"
            : "यह देखने के लिए एक बीमारी चुनें कि रिकवरी के लिए क्या खाना चाहिए और किन चीजों से सख्त परहेज करना चाहिए:"}
        </p>

        <select
          className="diet-select-dropdown"
          value={selectedDiseaseId}
          onChange={(e) => setSelectedDiseaseId(e.target.value)}
        >
          {DIET_DISEASE_LIST[language].map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>

        {activeDiseaseData ? (
          <div className="diet-result-columns">
            {/* Foods to Eat column */}
            <div className="diet-column eat">
              <h4>
                🥦 {language === "en" ? "Highly Recommended Foods" : "अत्यंत अनुशंसित आहार (क्या खाएं)"}
              </h4>
              <ul className="diet-list">
                {activeDiseaseData.foods.map((food, idx) => (
                  <li key={idx}>{food}</li>
                ))}
              </ul>
            </div>

            {/* Foods to Avoid column */}
            <div className="diet-column avoid">
              <h4>
                🚫 {language === "en" ? "Foods to Strictly Avoid" : "सख्त परहेज (इनसे दूर रहें)"}
              </h4>
              <ul className="diet-list">
                {activeDiseaseData.avoid ? (
                  activeDiseaseData.avoid.map((food, idx) => <li key={idx}>{food}</li>)
                ) : (
                  <li>
                    {language === "en"
                      ? "Avoid overly spicy, oily, deep-fried junk, carbonated drinks, and stale restaurant meals."
                      : "अत्यधिक मसालेदार, तैलीय, गहरे तले जंक फूड, कोल्ड ड्रिंक्स और बासी भोजन से बचें।"}
                  </li>
                )}
              </ul>
            </div>
          </div>
        ) : (
          <div style={{ textAlign: "center", padding: "24px 0", color: "var(--text-light)", fontStyle: "italic" }}>
            {language === "en" ? "Please select a disease above to load recommendations." : "आहार चार्ट लोड करने के लिए ऊपर एक बीमारी चुनें।"}
          </div>
        )}
      </div>
    </div>
  );
}
