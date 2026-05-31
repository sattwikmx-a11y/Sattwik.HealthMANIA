import React, { useState, useEffect, useRef } from "react";

const QUICK_PROMPTS = {
  en: [
    "I want abs workout",
    "Fat loss routine",
    "Muscle gain basics",
    "Yoga & stretching",
    "Stress relief breathing"
  ],
  hi: [
    "मुझे एब्स वर्कआउट चाहिए",
    "फैट लॉस रूटीन बताएं",
    "मसल गेन बेसिक टिप्स",
    "योग और स्ट्रेचिंग",
    "तनाव दूर करने की सांस क्रिया"
  ]
};

const BOT_ANSWERS = {
  en: {
    hello: "Hello! I am FitBot, your interactive fitness companion. 🤖💪\n\nI can suggest customized workouts, fat loss or muscle gain routines, stretching exercises, and breathing techniques to calm your mind.\n\nType or click one of the quick prompts below to get started!",
    abs: "🔥 **Sattwik Abs Workout Routine (Home Focus)**:\n\n1. **Planks**: 3 sets x 30 seconds (Core stability)\n2. **Leg Raises**: 3 sets x 12 reps (Lower abs focus)\n3. **Bicycle Crunches**: 3 sets x 15 reps (Obliques focus)\n4. **Standard Crunches**: 3 sets x 15 reps (Upper abdominal wall)\n5. **Cooldown**: 10-minute slow relaxed walk.\n\n*Tip: Focus on breathing out as you contract your abs. Keep your lower back pressed to the floor!*",
    fatloss: "🏃 **Calorie Burner & Fat Loss Routine**:\n\n*To lose fat, combine a caloric deficit (eating clean) with high-energy movement:*\n\n1. **Jumping Jacks**: 3 sets x 30 seconds (Warmup)\n2. **Bodyweight Squats**: 3 sets x 15 reps (Increases metabolism)\n3. **Burpees**: 3 sets x 10 reps (High cardio burn)\n4. **Mountain Climbers**: 3 sets x 30 seconds (Core + cardio)\n5. **High Knees**: 3 sets x 20 seconds\n\n*Cooldown: Stretch your hamstrings and quads. Remember, hydration plays a key role in fat oxidation!*",
    muscle: "💪 **Beginner Muscle & Strength Booster**:\n\n*Focus on progressive overload. Ensure 1.6g of protein per kg of bodyweight daily.*\n\n1. **Standard Push-ups**: 3 sets x 8-12 reps (Chest, shoulders, triceps)\n2. **Bodyweight Squats**: 4 sets x 12-15 reps (Thighs and glutes)\n3. **Doorframe Pull-ups or Inverted Rows**: 3 sets x 8 reps (Back and biceps)\n4. **Walking Lunges**: 3 sets x 12 steps per leg\n5. **Plank Tap-outs**: 3 sets x 12 reps\n\n*Ensure a 90-second rest between sets. Consume dal, paneer, sprouts, or eggs post-workout!*",
    yoga: "🧘 **Yoga & Flexibility Flow (Stretching)**:\n\n*Hold each pose for 5 deep breaths to increase range of motion and relax:*\n\n1. **Surya Namaskar (Sun Salutations)**: 3 rounds (Full body warming flow)\n2. **Adho Mukha Svanasana (Downward-Facing Dog)**: Relieves spine tension and stretches calves\n3. **Bhujangasana (Cobra Pose)**: Opens up chest and builds lower back flexibility\n4. **Balasana (Child's Pose)**: Deep calming stretch for hips and shoulders\n5. **Paschimottanasana (Seated Forward Bend)**: Stretches hamstrings and lower spine\n\n*Keep breathing slow, deep, and rhythmic.*",
    breathing: "🫁 **Stress Relief Breathing & Relaxation**:\n\n*Use these techniques when feeling stressed, anxious, or unable to sleep:*\n\n1. **4-7-8 Relaxing Breath**:\n   - Inhale quietly through your nose for **4 seconds**.\n   - Hold your breath comfortably for **7 seconds**.\n   - Exhale completely through your mouth with a 'whoosh' sound for **8 seconds**.\n   - Repeat 4 times.\n\n2. **Box Breathing (Sama Vritti)**:\n   - Inhale 4s -> Hold 4s -> Exhale 4s -> Hold empty 4s. Repeat 5 times.\n\n*These techniques stimulate the vagus nerve to instantly reduce stress hormones.*",
    fallback: "🏋️ **General Beginner Wellness Routine**:\n\nTry this simple 15-minute full body movement to boost blood circulation:\n\n1. **Bodyweight Squats**: 10 reps\n2. **Incline Push-ups (using table/wall)**: 8 reps\n3. **Jumping Jacks**: 15 reps\n4. **Cat-Cow Stretch**: 5 rounds (Back relief)\n5. **Breathing Cooldown**: 3 minutes of deep box breathing.\n\n*Tell me more if you specifically want 'abs', 'fat loss', 'muscle gain', 'stretching', or 'breathing'!*"
  },
  hi: {
    hello: "नमस्ते! मैं फिटबॉट हूं, आपका इंटरैक्टिव फिटनेस मित्र। 🤖💪\n\nमैं आपको अनुकूलित वर्कआउट, फैट लॉस या मसल गेन रूटीन, स्ट्रेचिंग एक्सरसाइज और मन को शांत करने की सांस लेने की तकनीकों का सुझाव दे सकता हूं।\n\nशुरू करने के लिए नीचे दिए गए त्वरित संकेतों (quick prompts) में से किसी एक पर क्लिक करें या टाइप करें!",
    abs: "🔥 **सात्विक एब्स वर्कआउट रूटीन (घर के लिए)**:\n\n1. **प्लैंक (Plank)**: 3 सेट x 30 सेकंड (कोर स्थिरता)\n2. **लेग रेज़ (Leg Raises)**: 3 सेट x 12 रेप्स (निचले एब्स के लिए)\n3. **बायसिकल क्रंचेज (Bicycle Crunches)**: 3 सेट x 15 रेप्स (साइड एब्स)\n4. **स्टैंडर्ड क्रंचेज (Standard Crunches)**: 3 सेट x 15 रेप्स (ऊपरी एब्स)\n5. **कूलडाउन**: 10 मिनट की शांत वॉक।\n\n*टिप: एब्स को सिकोड़ते समय सांस बाहर छोड़ें। अपनी पीठ के निचले हिस्से को फर्श से सटाकर रखें!*",
    fatloss: "🏃 **कैलोरी बर्नर और फैट लॉस रूटीन**:\n\n*वजन कम करने के लिए, कैलोरी डेफिसिट (साफ खाना) के साथ उच्च ऊर्जा वाली गतिविधियों को मिलाएं:*\n\n1. **जंपिंग जैक (Jumping Jacks)**: 3 सेट x 30 सेकंड (वॉर्मअप)\n2. **बॉडीवेट स्क्वैट्स**: 3 सेट x 15 रेप्स (मेटाबॉलिज्म बढ़ाता है)\n3. **बर्पीज़ (Burpees)**: 3 सेट x 10 रेप्स (अत्यधिक कैलोरी बर्न)\n4. **माउंटेन क्लाइंबर्स**: 3 सेट x 30 सेकंड (कार्डियो)\n5. **हाई नीज़ (High Knees)**: 3 सेट x 20 सेकंड\n\n*कूलडाउन: हैमस्ट्रिंग और जांघों को स्ट्रेच करें। याद रखें, फैट बर्न करने में पर्याप्त पानी पीना भी अहम है!*",
    muscle: "💪 **शुरुआती लोगों के लिए मसल और स्ट्रेंथ बूस्टर**:\n\n*प्रोग्रेसिव ओवरलोड पर ध्यान दें। रोजाना प्रति किलोग्राम वजन पर 1.6 ग्राम प्रोटीन लें।*\n\n1. **स्टैंडर्ड पुश-अप्स**: 3 सेट x 8-12 रेप्स (छाती, कंधे, ट्राइसेप्स)\n2. **स्क्वैट्स (Squats)**: 4 सेट x 12-15 रेप्स (जांघ और कूल्हे)\n3. **डोरफ्रेम पुल-अप्स या रोइंग**: 3 सेट x 8 रेप्स (पीठ और बाइसेप्स)\n4. **लंजेश वॉक**: 3 सेट x 12 कदम (प्रति पैर)\n5. **प्लैंक टैप-आउट**: 3 सेट x 12 रेप्स\n\n*सेटों के बीच 90 सेकंड आराम करें। वर्कआउट के बाद दाल, पनीर, अंकुरित अनाज या अंडे लें!*",
    yoga: "🧘 **योग और लचीलापन (स्ट्रेचिंग फ्लो)**:\n\n*लचीलापन बढ़ाने और मांसपेशियों को आराम देने के लिए प्रत्येक आसन को 5 गहरी सांसों तक रोकें:*\n\n1. **सूर्य नमस्कार**: 3 राउंड (पूरे शरीर को सक्रिय करने के लिए)\n2. **अधोमुख श्वानासन (Downward Dog)**: रीढ़ के तनाव को दूर करता है\n3. **भुजंगासन (Cobra Pose)**: छाती खोलता है और कमर लचीली बनाता है\n4. **बालासन (Child's Pose)**: कूल्हों और कंधों को शांत स्ट्रेच देता है\n5. **पश्चिमोत्तानासन**: हैमस्ट्रिंग और रीढ़ की हड्डी को खींचता है\n\n*सांस की गति को धीमा, गहरा और लयबद्ध रखें।*",
    breathing: "🫁 **तनाव दूर करने की सांस क्रिया और विश्राम**:\n\n*तनाव, चिंता या नींद न आने पर इन तकनीकों का उपयोग करें:*\n\n1. **4-7-8 शांत करने वाली सांस**:\n   - 4 सेकंड के लिए नाक से शांति से सांस लें।\n   - 7 सेकंड के लिए सांस को रोक कर रखें।\n   - 8 सेकंड के लिए मुंह से हवा बाहर निकालें।\n   - इसे 4 बार दोहराएं।\n\n2. **बॉक्स ब्रीदिंग (Box Breathing)**:\n   - 4s सांस लें -> 4s रोकें -> 4s सांस छोड़ें -> 4s खाली रोकें। 5 बार दोहराएं।\n\n*ये तकनीकें वेगस तंत्रिका को उत्तेजित करती हैं जिससे तनाव हार्मोन तुरंत कम हो जाते हैं।*",
    fallback: "🏋️ **सामान्य शुरुआती कल्याण दिनचर्या**:\n\nरक्त परिसंचरण को बढ़ावा देने के लिए इस सरल 15 मिनट के शरीर के व्यायाम को आजमाएं:\n\n1. **स्क्वैट्स (Squats)**: 10 रेप्स\n2. **इंकलाइन पुश-अप्स (दीवार या मेज का उपयोग करके)**: 8 रेप्स\n3. **जंपिंग जैक**: 15 रेप्स\n4. **मार्जरीआसन (Cat-Cow Stretch)**: 5 राउंड (कमर दर्द राहत)\n5. **ब्रीदिंग कूलडाउन**: 3 मिनट गहरी सांसें लें।\n\n*यदि आप विशेष रूप से 'एब्स', 'फैट लॉस', 'मसल गेन', 'योग' या 'सांस' रूटीन चाहते हैं, तो मुझे बताएं!*"
  }
};

export default function FitBot({ language, toast }) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "bot",
      text: BOT_ANSWERS[language].hello,
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const logEndRef = useRef(null);

  // Sync initial greeting when language changes
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].sender === "bot") {
        return [
          {
            id: 1,
            sender: "bot",
            text: BOT_ANSWERS[language].hello,
            timestamp: new Date()
          }
        ];
      }
      return prev;
    });
  }, [language]);

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // Processes user queries and determines rule responses
  const getBotResponse = (queryText) => {
    const text = queryText.toLowerCase();

    // Check keywords
    if (
      text.includes("abs") ||
      text.includes("belly") ||
      text.includes("crunches") ||
      text.includes("plank") ||
      text.includes("एब्स")
    ) {
      return BOT_ANSWERS[language].abs;
    }
    if (
      text.includes("fat") ||
      text.includes("weight loss") ||
      text.includes("cardio") ||
      text.includes("hiit") ||
      text.includes("वजन") ||
      text.includes("फैट")
    ) {
      return BOT_ANSWERS[language].fatloss;
    }
    if (
      text.includes("muscle") ||
      text.includes("gain") ||
      text.includes("pushups") ||
      text.includes("strength") ||
      text.includes("मसल") ||
      text.includes("ताकत")
    ) {
      return BOT_ANSWERS[language].muscle;
    }
    if (
      text.includes("yoga") ||
      text.includes("stretch") ||
      text.includes("flexibility") ||
      text.includes("सूर्य नमस्कार") ||
      text.includes("योग")
    ) {
      return BOT_ANSWERS[language].yoga;
    }
    if (
      text.includes("breath") ||
      text.includes("calm") ||
      text.includes("relax") ||
      text.includes("stress") ||
      text.includes("सांस") ||
      text.includes("तनाव")
    ) {
      return BOT_ANSWERS[language].breathing;
    }
    if (
      text.includes("hello") ||
      text.includes("hi") ||
      text.includes("hey") ||
      text.includes("hey") ||
      text.includes("नमस्ते")
    ) {
      return BOT_ANSWERS[language].hello;
    }

    return BOT_ANSWERS[language].fallback;
  };

  const handleSendMessage = (textToSend) => {
    if (!textToSend.trim()) return;

    // Add user message
    const userMsg = {
      id: Date.now(),
      sender: "user",
      text: textToSend,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsTyping(true);

    // Simulate AI typing delay
    setTimeout(() => {
      const botResponseText = getBotResponse(textToSend);
      const botMsg = {
        id: Date.now() + 1,
        sender: "bot",
        text: botResponseText,
        timestamp: new Date()
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
      
      // Emit trigger toast occasionally
      toast(language === "en" ? "FitBot completed response." : "फिटबॉट ने उत्तर दिया।");
    }, 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSendMessage(inputValue);
    }
  };

  return (
    <div className="fitbot-container" style={{ animation: "float-up 0.4s ease" }}>
      {/* Left Sidebar: Quick tips */}
      <div className="fitbot-sidebar">
        <h3 style={{ color: "var(--primary-green)", fontSize: "1.2rem" }}>
          🤖 {language === "en" ? "About FitBot" : "फिटबॉट के बारे में"}
        </h3>
        <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", lineHeight: "1.5" }}>
          {language === "en"
            ? "FitBot is your personalized workout advisor! Ask about routines, core conditioning, fat loss cardio, or yoga postures."
            : "फिटबॉट आपका निजी व्यायाम सलाहकार है! पेट के वर्कआउट, वजन घटाने वाले कार्डियो, ताकत बढ़ाने और योगासनों के बारे में पूछें।"}
        </p>

        <h4 style={{ fontSize: "0.95rem", color: "var(--text-main)", marginTop: "16px" }}>
          💡 {language === "en" ? "Try Typing Keywords:" : "इन मुख्य शब्दों को टाइप करें:"}
        </h4>
        <div style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "0.8rem", fontWeight: "600", color: "var(--text-muted)" }}>
          <div>🔹 Abs / Crunches (एब्स)</div>
          <div>🔹 Fat loss / Weight (फैट लॉस)</div>
          <div>🔹 Muscle / Strength (मसल)</div>
          <div>🔹 Yoga / Stretching (योग)</div>
          <div>🔹 Breathing / Stress (सांस)</div>
        </div>
      </div>

      {/* Right Chat window */}
      <div className="fitbot-chat-window">
        {/* Chat header */}
        <div className="fitbot-chat-header">
          <div className="fitbot-avatar">🤖</div>
          <div className="fitbot-title-text">
            <h3>FitBot – Wellness Advisor</h3>
            <div className="fitbot-status-indicator">
              <span className="fitbot-status-dot"></span>
              {language === "en" ? "Online" : "सक्रिय"}
            </div>
          </div>
        </div>

        {/* Message Logs */}
        <div className="fitbot-messages-log">
          {messages.map((msg) => {
            const isBot = msg.sender === "bot";
            return (
              <div key={msg.id} className={`chat-bubble-container ${isBot ? "bot" : "user"}`}>
                <div className={`chat-bubble-avatar ${isBot ? "bot" : "user"}`}>
                  {isBot ? "🤖" : "👤"}
                </div>
                <div className="chat-bubble">{msg.text}</div>
              </div>
            );
          })}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="chat-bubble-container bot">
              <div className="chat-bubble-avatar bot">🤖</div>
              <div className="chat-bubble" style={{ padding: "12px 20px" }}>
                <div className="typing-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          )}
          <div ref={logEndRef}></div>
        </div>

        {/* Suggestion prompt bubbles (shown inside log footer for mobility) */}
        <div className="inline-prompt-bubbles">
          {QUICK_PROMPTS[language].map((prompt, idx) => (
            <button
              key={idx}
              className="prompt-bubble"
              onClick={() => handleSendMessage(prompt)}
              disabled={isTyping}
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Chat Input row */}
        <div className="fitbot-chat-input-row">
          <input
            type="text"
            className="fitbot-input"
            placeholder={
              language === "en"
                ? "Ask FitBot anything (e.g. Abs workout, Breathing)..."
                : "फिटबॉट से कुछ भी पूछें (जैसे कि एब्स वर्कआउट, सांस की क्रिया)..."
            }
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            disabled={isTyping}
          />
          <button
            className="fitbot-send-btn"
            onClick={() => handleSendMessage(inputValue)}
            disabled={isTyping || !inputValue.trim()}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ transform: "rotate(45deg)", marginLeft: "-2px" }}>
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
