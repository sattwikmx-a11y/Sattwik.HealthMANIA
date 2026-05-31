export const diseasesData = {
  en: [
    {
      id: "diabetes",
      name: "Diabetes",
      category: "Chronic",
      type: "Lifestyle-related",
      overview: "A chronic metabolic disorder characterized by high blood sugar levels due to the body's inability to produce or use insulin effectively.",
      symptoms: [
        "Increased thirst and frequent dry mouth",
        "Frequent urination, especially at night",
        "Extreme fatigue and low energy",
        "Unexplained weight loss",
        "Slow-healing sores or frequent infections",
        "Blurry vision and tingling in hands or feet"
      ],
      causes: "Genetics, insulin resistance, obesity, sedentary lifestyle, physical inactivity, and poor dietary habits (excess sugars and refined carbohydrates).",
      prevention: [
        "Maintain a healthy body weight and manage portion sizes",
        "Engage in at least 30 minutes of moderate physical exercise daily",
        "Eat a balanced diet high in dietary fiber and low in processed sugars",
        "Avoid smoking and limit alcohol intake"
      ],
      care: "Monitor blood glucose levels regularly, stay hydrated, maintain consistent sleep patterns, practice daily foot care, and focus on stress management.",
      foods: [
        "Leafy green vegetables (spinach, fenugreek, kale)",
        "Whole grains (oats, quinoa, brown rice, whole wheat)",
        "Legumes and lentils (dal, chickpeas, beans)",
        "Nuts and seeds (almonds, walnuts, chia seeds)",
        "High-fiber fresh fruits in moderation (guavas, apples, berries)",
        "Spices like cinnamon and fenugreek seeds (methi) to support glucose levels"
      ],
      avoid: [
        "Sugary drinks, sodas, and packaged fruit juices",
        "Refined carbs (white bread, pasta, maida products, white sugar)",
        "Fried foods and snacks high in trans fats",
        "Processed sweets, cakes, and highly sweetened desserts"
      ],
      warning: "Consult a doctor immediately if you experience severe shortness of breath, confusion, extreme drowsiness, fruity-smelling breath, or persistent vomiting with highly elevated blood sugar levels."
    },
    {
      id: "dengue",
      name: "Dengue",
      category: "Viral",
      type: "Infectious",
      overview: "A mosquito-borne viral infection causing severe flu-like illness, transmitted by the bite of infected female Aedes mosquitoes.",
      symptoms: [
        "Sudden high fever (up to 104°F / 40°C)",
        "Severe headache and pain behind the eyes",
        "Severe muscle and joint pains ('breakbone fever')",
        "Nausea, vomiting, and loss of appetite",
        "Skin rash appearing 2-5 days after onset of fever",
        "Mild bleeding from nose or gums"
      ],
      causes: "Bite of an Aedes mosquito infected with any of the four dengue virus serotypes.",
      prevention: [
        "Prevent mosquito breeding by eliminating standing water in containers, pots, and tires",
        "Use mosquito nets, insect repellents, and mosquito coils",
        "Wear protective, long-sleeved clothing and long pants",
        "Keep windows and doors screened or closed during dawn and dusk"
      ],
      care: "Ensure absolute bed rest, stay heavily hydrated with water, oral rehydration solutions (ORS), coconut water, and herbal leaf extracts. Monitor platelet counts daily under medical guidance.",
      foods: [
        "Papaya leaf juice (helps support platelet counts)",
        "Coconut water and herbal teas for electrolyte balance",
        "Fresh citrus fruits (oranges, kiwi, lemons) rich in Vitamin C",
        "Pomegranate and beetroot juice for blood health",
        "Light, easily digestible foods like khichdi, porridge, and clear soups"
      ],
      avoid: [
        "Spicy, oily, and heavy fried foods that irritate the stomach",
        "Caffeinated beverages (coffee, energy drinks) which cause dehydration",
        "Pain relievers like aspirin or ibuprofen (use paracetamol only; aspirin increases bleeding risk)",
        "Dark-colored foods that can mimic bleeding in stools"
      ],
      warning: "Seek urgent emergency medical care if you develop severe abdominal pain, persistent vomiting, bleeding from gums/nose, blood in vomit or stools, or sudden breathing difficulties as these indicate Dengue Hemorrhagic Fever."
    },
    {
      id: "malaria",
      name: "Malaria",
      category: "Viral", // Vector-borne grouped broadly in infectious/viral for filter simplicity
      type: "Infectious",
      overview: "A life-threatening disease caused by Plasmodium parasites transmitted to people through the bites of infected female Anopheles mosquitoes.",
      symptoms: [
        "High fever with shivering and cold chills",
        "Profuse sweating as body temperature falls",
        "Headache, muscle aches, and body soreness",
        "Fatigue, weakness, and generalized malaise",
        "Nausea, vomiting, and diarrhea",
        "Mild jaundice (yellowish eyes or skin)"
      ],
      causes: "Infection by the single-celled Plasmodium parasite, transmitted through the bite of an infected female Anopheles mosquito.",
      prevention: [
        "Sleep under insecticide-treated bed nets",
        "Apply mosquito repellents containing DEET or Picaridin on exposed skin",
        "Spray indoor walls with insecticides and clear weeds around the house",
        "Use window screens and clear stagnant water nearby"
      ],
      care: "Complete the full course of prescribed anti-malarial medication, rest in a cool room, sponge the forehead with cool water during high fevers, and consume easily digestible meals.",
      foods: [
        "Fresh fruit juices (orange, sweet lime) for immediate energy",
        "Light proteins like boiled lentils (dal), curd, and paneer",
        "Easily digestible carbohydrates like rice, khichdi, and soft-cooked vegetables",
        "Warm broths, soups, and herbal teas to soothe the throat and stomach",
        "Plenty of clean drinking water and electrolyte solutions"
      ],
      avoid: [
        "High-fiber raw vegetables and whole grains which are hard to digest during high fever",
        "Very spicy foods, chillies, and heavy curries",
        "Deep-fried foods, butter, ghee, and processed pastries",
        "Cold drinks, ice creams, and unpasteurized milk products"
      ],
      warning: "Consult a doctor immediately if chills and fever recur periodically, or if the patient exhibits confusion, seizures, breathing difficulties, extreme pale skin, or dark-colored urine (severe malaria signs)."
    },
    {
      id: "covid-19",
      name: "COVID-19",
      category: "Viral",
      type: "Infectious",
      overview: "An infectious respiratory disease caused by the SARS-CoV-2 virus, spreading primarily through respiratory droplets in close contact.",
      symptoms: [
        "Fever, dry cough, and constant tiredness",
        "Loss of taste (ageusia) or smell (anosmia)",
        "Sore throat, congestion, or runny nose",
        "Shortness of breath or difficulty breathing in moderate-to-severe cases",
        "Body aches, headaches, and chills",
        "Gastrointestinal symptoms like diarrhea or nausea"
      ],
      causes: "Infection with the SARS-CoV-2 coronavirus, transmitted through air droplets, aerosols, or contact with contaminated surfaces.",
      prevention: [
        "Wear a well-fitted mask in crowded or poorly ventilated indoor spaces",
        "Maintain physical distancing of at least 6 feet from others",
        "Wash hands frequently with soap and water or use alcohol-based sanitizer",
        "Get vaccinated and keep up to date with booster doses"
      ],
      care: "Isolate in a well-ventilated room, monitor blood oxygen saturation (SpO2) with a pulse oximeter regularly, practice steam inhalation, warm water gargles, and keep warm.",
      foods: [
        "Turmeric milk (haldi doodh) and warm ginger-honey water",
        "Citrus fruits (lemons, oranges, amla) and Vitamin C rich foods",
        "Garlic, ginger, and black pepper (contain anti-inflammatory properties)",
        "High-protein meals like boiled eggs, paneer, sprouts, and pulses for recovery",
        "Warm vegetable soups and clear broths"
      ],
      avoid: [
        "Cold beverages, ice creams, and refrigerated items",
        "Processed foods, chips, and foods high in sodium",
        "Excessive sweet foods, refined flour (maida), and baking soda",
        "Alcohol and smoking which weaken respiratory defenses"
      ],
      warning: "Seek emergency medical help immediately if your oxygen levels fall below 94% (SpO2), or if you experience persistent chest pain, bluish lips/face, severe shortness of breath, or new-onset confusion."
    },
    {
      id: "hypertension",
      name: "Hypertension",
      category: "Chronic",
      type: "Lifestyle-related",
      overview: "Also known as high blood pressure, this is a common condition where the long-term force of blood against artery walls is high enough to cause health issues.",
      symptoms: [
        "Often asymptomatic ('the silent killer')",
        "Dull headaches, especially in the morning",
        "Dizziness or lightheadedness",
        "Shortness of breath or chest discomfort",
        "Nosebleeds or buzzing sounds in the ears",
        "Visual disturbances or blurry vision"
      ],
      causes: "Sedentary lifestyle, high sodium (salt) intake, chronic stress, obesity, genetic factors, aging, tobacco use, and excessive alcohol consumption.",
      prevention: [
        "Reduce salt/sodium intake to less than 5g (about 1 teaspoon) per day",
        "Engage in regular physical aerobic exercise (walking, swimming, cycling)",
        "Maintain a healthy BMI and reduce stress through yoga or meditation",
        "Limit alcohol consumption and completely avoid smoking/tobacco"
      ],
      care: "Take blood pressure readings regularly, follow a low-sodium diet (DASH diet), practice deep breathing exercises daily, get 7-8 hours of quality sleep, and manage work-life balance.",
      foods: [
        "Bananas, avocados, and sweet potatoes (high in potassium which offsets sodium)",
        "Leafy greens (spinach, celery) and beetroot (rich in nitric oxide to relax blood vessels)",
        "Whole grains like oats, barley, and whole wheat bread",
        "Berries (blueberries, strawberries) containing natural flavonoids",
        "Garlic (helps reduce blood pressure), flaxseeds, and unsalted pumpkin seeds",
        "Skimmed milk, low-fat yogurt, and lots of water"
      ],
      avoid: [
        "Highly salted foods, pickles, papads, and canned soups",
        "Processed meats (sausages, bacon) and salty snacks (chips, salted nuts)",
        "Red meat and foods high in saturated fats",
        "Excessive caffeine, energy drinks, and alcoholic beverages"
      ],
      warning: "Seek immediate emergency care if you experience a sudden severe headache, chest pain, numbness/weakness on one side of the body, difficulty speaking, or severe shortness of breath (Hypertensive Crisis)."
    },
    {
      id: "asthma",
      name: "Asthma",
      category: "Chronic",
      type: "Lifestyle-related",
      overview: "A chronic condition that affects the airways of the lungs, causing them to become inflamed, narrow, and swollen, making breathing difficult.",
      symptoms: [
        "Shortness of breath and rapid breathing",
        "Chest tightness, pressure, or mild pain",
        "Wheezing or a whistling sound when exhaling",
        "Coughing fits, especially at night or early morning",
        "Difficulty speaking due to breathlessness",
        "Increased susceptibility to respiratory colds"
      ],
      causes: "Airborne allergens (pollen, dust mites, mold, pet dander), respiratory infections, cold air, physical exertion, chemical fumes, smoke, or stress.",
      prevention: [
        "Identify and strictly avoid personal asthma triggers",
        "Keep indoor spaces clean, vacuumed, and free of dust or pet hair",
        "Use allergen-proof covers on pillows and mattresses",
        "Stay indoors during high-pollen days or heavy smog episodes"
      ],
      care: "Keep your rescue inhaler handy at all times, perform breathing exercises like the Buteyko method, practice steam inhalation (without essential oils if they trigger allergy), and avoid sudden changes in temperature.",
      foods: [
        "Foods rich in Vitamin D (fortified cereals, eggs, milk) to reduce airway inflammation",
        "Apples and bananas (contain high antioxidants and compounds that improve lung function)",
        "Foods rich in Magnesium (spinach, pumpkin seeds, dark chocolate) to relax airways",
        "Ginger and turmeric (natural anti-inflammatory spices)",
        "Warm herbal teas (chamomile, ginger) to soothe throat muscles"
      ],
      avoid: [
        "Foods containing sulfites and preservatives (dried fruits, processed potatoes, shrimp, beer, wine)",
        "Very cold foods, ice creams, and chilled sodas",
        "Fast food and packaged meals high in chemical additives",
        "Known food allergens (e.g., peanuts, soy, dairy, if they trigger your symptoms)"
      ],
      warning: "Seek emergency treatment immediately if your rescue inhaler does not provide relief, if you have trouble talking even in short sentences, or if your nostrils flare, your chest/ribs pull in sharply when breathing, or your fingernails/lips turn blue."
    },
    {
      id: "typhoid",
      name: "Typhoid",
      category: "Bacterial",
      type: "Infectious",
      overview: "A life-threatening systemic infection caused by the bacterium Salmonella Typhi, usually contracted through contaminated food or water.",
      symptoms: [
        "Sustained high fever that increases stepwise daily (up to 104°F / 40°C)",
        "Severe abdominal pain and stomach discomfort",
        "Weakness, fatigue, and muscle soreness",
        "Headache and loss of appetite",
        "Constipation in adults or diarrhea in children",
        "A rash of flat, rose-colored spots on the chest/abdomen"
      ],
      causes: "Ingestion of Salmonella Typhi bacteria through contaminated food, water, or poor sanitation and hygiene practices.",
      prevention: [
        "Always drink boiled, purified, or bottled water",
        "Wash hands thoroughly with soap before eating or cooking",
        "Avoid eating raw fruits and vegetables unless peeled by yourself",
        "Avoid street food, raw seafood, and ice made from untreated water"
      ],
      care: "Take prescribed antibiotics exactly as directed, ensure complete bed rest, drink boiled water, and isolate utensils and towels to prevent transmission to family members.",
      foods: [
        "Highly liquid and soft foods like barley water, rice gruel (kanji), and apple juice",
        "Well-cooked, soft khichdi, curd rice, and mashed potatoes",
        "Easily digestible fruits like bananas, melons, and papayas",
        "Buttermilk, coconut water, and ORS solutions to restore electrolytes",
        "Mashed pulses (moong dal) and thin vegetable soups"
      ],
      avoid: [
        "High-fiber foods (raw salads, whole grains, broccoli, cabbage) which stress the inflamed intestines",
        "Spicy seasonings, chillies, pepper, and vinegar",
        "Deep-fried foods, heavy fats, butter, and ghee",
        "Carbonated soft drinks, strong tea, coffee, and alcohol"
      ],
      warning: "Seek immediate emergency hospitalization if you experience sudden, severe abdominal pain, persistent vomiting with blood, extreme weakness, confusion, or a rigid, painful swollen stomach (signs of intestinal perforation or hemorrhage)."
    }
  ],
  hi: [
    {
      id: "diabetes",
      name: "मधुमेह (Diabetes)",
      category: "Chronic",
      type: "Lifestyle-related",
      overview: "एक पुराना चयापचय (metabolic) विकार है जिसमें शरीर द्वारा इंसुलिन का प्रभावी ढंग से उत्पादन या उपयोग नहीं कर पाने के कारण रक्त में शर्करा (sugar) का स्तर बढ़ जाता है।",
      symptoms: [
        "प्यास में वृद्धि और बार-बार मुंह सूखना",
        "बार-बार पेशाब आना, विशेष रूप से रात में",
        "अत्यधिक थकान और कमजोरी महसूस होना",
        "बिना किसी स्पष्ट कारण के वजन कम होना",
        "घावों का धीमी गति से भरना या बार-बार संक्रमण होना",
        "धुंधली दृष्टि और हाथों या पैरों में झुनझुनी"
      ],
      causes: "आनुवंशिकी (Genetics), इंसुलिन प्रतिरोध, मोटापा, निष्क्रिय जीवनशैली, शारीरिक गतिविधि की कमी और खराब खान-पान की आदतें (अत्यधिक चीनी और परिष्कृत कार्बोहाइड्रेट)।",
      prevention: [
        "स्वस्थ शरीर का वजन बनाए रखें और भोजन की मात्रा (portion control) का ध्यान रखें",
        "रोजाना कम से कम 30 मिनट मध्यम शारीरिक व्यायाम करें",
        "आहार में फाइबर की मात्रा बढ़ाएं और प्रसंस्कृत चीनी (processed sugar) से बचें",
        "धूम्रपान से बचें और शराब का सेवन सीमित करें"
      ],
      care: "रक्त शर्करा (blood sugar) के स्तर की नियमित जांच करें, हाइड्रेटेड रहें, नियमित नींद लें, दैनिक पैरों की देखभाल करें और तनाव प्रबंधन पर ध्यान दें।",
      foods: [
        "हरी पत्तेदार सब्जियां (पालक, मेथी, केल)",
        "साबुत अनाज (ओट्स, क्विनोआ, ब्राउन राइस, चोकर युक्त गेहूं)",
        "दालें और फलियां (मूंग दाल, चना, बीन्स)",
        "मेवे और बीज (बादाम, अखरोट, चिया बीज)",
        "फाइबर से भरपूर ताजे फल सीमित मात्रा में (अमरूद, सेब, जामुन)",
        "दालचीनी और मेथी दाना जो शर्करा के स्तर को नियंत्रित करने में सहायक हैं"
      ],
      avoid: [
        "मीठे पेय पदार्थ, सोडा और डिब्बाबंद फलों के जूस",
        "परिष्कृत कार्बोहाइड्रेट (सफेद ब्रेड, पास्ता, मैदा, सफेद चीनी)",
        "तले हुए खाद्य पदार्थ और ट्रांस फैट से भरपूर स्नैक्स",
        "मिठाइयां, केक और अत्यधिक मीठे डेसर्ट"
      ],
      warning: "यदि आपको सांस लेने में गंभीर तकलीफ, भ्रम की स्थिति, अत्यधिक उनींदापन, सांस से फलों जैसी गंध आना या लगातार उल्टी के साथ रक्त शर्करा का स्तर बहुत अधिक हो, तो तुरंत डॉक्टर से संपर्क करें।"
    },
    {
      id: "dengue",
      name: "डेंगू (Dengue)",
      category: "Viral",
      type: "Infectious",
      overview: "मच्छरों द्वारा फैलने वाला एक वायरल संक्रमण है जो फ्लू जैसी गंभीर बीमारी का कारण बनता है। यह संक्रमित मादा एडीज मच्छर के काटने से फैलता है।",
      symptoms: [
        "अचानक तेज बुखार आना (104°F / 40°C तक)",
        "तेज सिरदर्द और आंखों के पीछे गंभीर दर्द होना",
        "मांसपेशियों और जोड़ों में तीव्र दर्द ('हड्डी तोड़ बुखार')",
        "जी मिचलाना, उल्टी और भूख न लगना",
        "बुखार शुरू होने के 2-5 दिनों के भीतर त्वचा पर चकत्ते (rash) आना",
        "नाक या मसूड़ों से हल्का खून बहना"
      ],
      causes: "डेंगू वायरस से संक्रमित एडीज मच्छर का काटना।",
      prevention: [
        "कूलर, गमलों, टायरों और बर्तनों में पानी जमा न होने दें",
        "मच्छरदानी, मॉस्किटो रिपेलेंट (क्रीम) और कॉइल का उपयोग करें",
        "पूरी आस्तीन के कपड़े और लंबी पैंट पहनें",
        "सुबह और शाम के समय खिड़कियों और दरवाजों को बंद रखें या जाली लगाकर रखें"
      ],
      care: "पूरी तरह से बेड रेस्ट करें। पानी, ओआरएस (ORS), नारियल पानी और हर्बल काढ़े का खूब सेवन करें। चिकित्सकीय देखरेख में रोजाना प्लेटलेट्स काउंट की निगरानी करें।",
      foods: [
        "पपीते के पत्तों का रस (प्लेटलेट्स बढ़ाने में सहायक)",
        "इलेक्ट्रोलाइट संतुलन के लिए नारियल पानी और हर्बल चाय",
        "विटामिन सी से भरपूर ताजे खट्टे फल (संतरा, कीवी, नींबू)",
        "रक्त स्वास्थ्य के लिए अनार और चुकंदर का रस",
        "आसानी से पचने वाले हल्के खाद्य पदार्थ जैसे खिचड़ी, दलिया और सूप"
      ],
      avoid: [
        "मसालेदार, तैलीय और भारी तले हुए खाद्य पदार्थ जो पेट को खराब कर सकते हैं",
        "कैफीनयुक्त पेय (कॉफी, एनर्जी ड्रिंक्स) जो शरीर को निर्जलित करते हैं",
        "एस्पिरिन या इबुप्रोफेन जैसी दर्द निवारक दवाएं (केवल पैरासिटामोल का उपयोग करें; एस्पिरिन रक्तस्राव का खतरा बढ़ाती है)",
        "गहरे रंग के खाद्य पदार्थ जो मल में रक्त के भ्रम का कारण बन सकते हैं"
      ],
      warning: "यदि पेट में तेज दर्द, लगातार उल्टी, मसूड़ों या नाक से खून बहना, उल्टी या मल में खून आना या सांस लेने में अचानक तकलीफ हो, तो तुरंत आपातकालीन चिकित्सा सहायता लें। ये डेंगू हेमोरेजिक बुखार के लक्षण हो सकते हैं।"
    },
    {
      id: "malaria",
      name: "मलेरिया (Malaria)",
      category: "Viral",
      type: "Infectious",
      overview: "प्लास्मोडियम परजीवी के कारण होने वाली एक जानलेवा बीमारी है जो संक्रमित मादा एनोफिलीज मच्छरों के काटने से मनुष्यों में फैलती है।",
      symptoms: [
        "कंपकंपी और ठंड लगने के साथ तेज बुखार",
        "बुखार उतरने पर अत्यधिक पसीना आना",
        "सिरदर्द, मांसपेशियों में दर्द और बदन दर्द",
        "अत्यधिक थकान, कमजोरी और सुस्ती",
        "जी मिचलाना, उल्टी और दस्त की शिकायत होना",
        "हल्का पीलिया (आंखों या त्वचा का पीला होना)"
      ],
      causes: "संक्रमित मादा एनोफिलीज मच्छर के काटने से प्लास्मोडियम नामक परजीवी का शरीर में प्रवेश करना।",
      prevention: [
        "कीटनाशक उपचारित मच्छरदानी के नीचे सोएं",
        "खुली त्वचा पर मॉस्किटो रिपेलेंट (मच्छर भगाने वाली क्रीम) लगाएं",
        "घरों के आसपास कीटनाशकों का छिड़काव करें और खरपतवार साफ रखें",
        "खिड़कियों में जाली लगाएं और आसपास ठहरे हुए पानी को साफ करें"
      ],
      care: "डॉक्टर द्वारा निर्धारित मलेरिया-रोधी (anti-malarial) दवाओं का पूरा कोर्स लें, ठंडे कमरे में आराम करें, तेज बुखार के दौरान माथे पर ठंडे पानी की पट्टियां रखें और सुपाच्य भोजन लें।",
      foods: [
        "तत्काल ऊर्जा के लिए ताजे फलों के रस (संतरा, मौसमी)",
        "हल्के प्रोटीन जैसे उबली हुई दाल, दही और पनीर",
        "आसानी से पचने वाले कार्बोहाइड्रेट जैसे चावल, खिचड़ी और उबली हुई सब्जियां",
        "गले और पेट को आराम देने के लिए गर्म सूप, शोरबा और हर्बल चाय",
        "पर्याप्त मात्रा में साफ पीने का पानी और इलेक्ट्रोलाइट घोल"
      ],
      avoid: [
        "उच्च फाइबर वाले कच्चे फल-सब्जियां और साबुत अनाज जो तेज बुखार में पचाने में कठिन होते हैं",
        "अत्यधिक मसालेदार भोजन, मिर्च और भारी तरी वाली सब्जियां",
        "तले हुए खाद्य पदार्थ, मक्खन, घी और प्रसंस्कृत पेस्ट्री",
        "ठंडे पेय, आइसक्रीम और बिना उबला हुआ दूध या डेयरी उत्पाद"
      ],
      warning: "यदि ठंड और बुखार समय-समय पर आते रहें, या यदि रोगी को भ्रम, दौरे, सांस लेने में कठिनाई, त्वचा का अत्यधिक पीला पड़ना या गहरे रंग का पेशाब आना जैसे गंभीर लक्षण दिखें, तो तुरंत डॉक्टर से संपर्क करें।"
    },
    {
      id: "covid-19",
      name: "कोविड-19 (COVID-19)",
      category: "Viral",
      type: "Infectious",
      overview: "SARS-CoV-2 वायरस के कारण होने वाला एक संक्रामक श्वसन रोग है, जो मुख्य रूप से निकट संपर्क में रहने वाले लोगों के बीच श्वसन बूंदों (droplets) के माध्यम से फैलता है।",
      symptoms: [
        "बुखार, सूखी खांसी और लगातार थकान महसूस होना",
        "स्वाद (taste) या गंध (smell) का चला जाना",
        "गले में खराश, नाक बंद होना या बहना",
        "मध्यम से गंभीर मामलों में सांस फूलना या सांस लेने में कठिनाई होना",
        "बदन दर्द, सिरदर्द और ठंड लगना",
        "दस्त या जी मिचलाने जैसे गैस्ट्रोइंटेस्टाइनल लक्षण"
      ],
      causes: "SARS-CoV-2 कोरोनावायरस से संक्रमण, जो हवा की बूंदों, एरोसोल या दूषित सतहों के संपर्क में आने से फैलता है।",
      prevention: [
        "भीड़भाड़ वाले या कम हवादार बंद स्थानों में अच्छी तरह से फिट होने वाला मास्क पहनें",
        "दूसरों से कम से कम 6 फीट की शारीरिक दूरी बनाए रखें",
        "बार-बार हाथों को साबुन-पानी से धोएं या सैनिटाइज़र का उपयोग करें",
        "कोविड का टीका लगवाएं और बूस्टर खुराक अपडेट रखें"
      ],
      care: "ह हवादार कमरे में आइसोलेट (अलग) रहें, पल्स ऑक्सीमीटर से नियमित रूप से ऑक्सीजन स्तर (SpO2) की जांच करें, भाप लें, गुनगुने पानी से गरारे करें और शरीर को गर्म रखें।",
      foods: [
        "हल्दी वाला दूध और गुनगुना अदरक-शहद का पानी",
        "खट्टे फल (नींबू, संतरा, आंवला) और विटामिन सी से भरपूर खाद्य पदार्थ",
        "लहसुन, अदरक और काली मिर्च (इनमें सूजन-रोधी गुण होते हैं)",
        "रिकवरी के लिए उच्च प्रोटीन युक्त भोजन जैसे उबले अंडे, पनीर, अंकुरित अनाज और दालें",
        "गर्म सब्जियों के सूप और सूप शोरबा"
      ],
      avoid: [
        "ठंडे पेय पदार्थ, आइसक्रीम और फ्रिज में रखे ठंडे खाद्य पदार्थ",
        "प्रसंस्कृत खाद्य पदार्थ, चिप्स और अधिक सोडियम (नमक) वाले खाद्य पदार्थ",
        "अत्यधिक मीठे खाद्य पदार्थ, मैदा और बेकिंग सोडा युक्त चीजें",
        "शराब और धूम्रपान जो फेफड़ों की सुरक्षा को कमजोर करते हैं"
      ],
      warning: "यदि आपका ऑक्सीजन स्तर 94% (SpO2) से नीचे चला जाता है, या यदि आपको छाती में लगातार दर्द, नीले होंठ या चेहरा, गंभीर सांस फूलना या भ्रम की स्थिति महसूस हो, तो तुरंत आपातकालीन चिकित्सा सहायता लें।"
    },
    {
      id: "hypertension",
      name: "उच्च रक्तचाप (Hypertension)",
      category: "Chronic",
      type: "Lifestyle-related",
      overview: "इसे हाई ब्लड प्रेशर भी कहा जाता है। यह एक ऐसी सामान्य स्थिति है जिसमें धमनी की दीवारों के खिलाफ रक्त का दीर्घकालिक बल इतना अधिक होता है कि यह अंततः स्वास्थ्य समस्याओं का कारण बन सकता है।",
      symptoms: [
        "अक्सर इसके कोई लक्षण नहीं होते ('साइलेंट किलर')",
        "हल्का सिरदर्द, विशेष रूप से सुबह के समय",
        "चक्कर आना या सिर घूमना",
        "सांस फूलना या छाती में बेचैनी महसूस होना",
        "नाक से खून बहना या कानों में भिनभिनाहट की आवाज आना",
        "आंखों के आगे धुंधलापन या देखने में कठिनाई होना"
      ],
      causes: "गतिहीन जीवनशैली, भोजन में नमक (सोडियम) का अधिक सेवन, पुराना मानसिक तनाव, मोटापा, आनुवंशिक कारण, बढ़ती उम्र, तंबाकू और अत्यधिक शराब का सेवन।",
      prevention: [
        "नमक/सोडियम का सेवन प्रतिदिन 5 ग्राम (लगभग एक छोटा चम्मच) से कम करें",
        "नियमित रूप से शारीरिक व्यायाम करें (तेज चलना, तैरना, साइकिल चलाना)",
        "योग या ध्यान (meditation) के माध्यम से तनाव को नियंत्रित करें और वजन संतुलित रखें",
        "शराब का सेवन सीमित करें और तंबाकू/धूम्रपान से पूरी तरह बचें"
      ],
      care: "नियमित रूप से ब्लड प्रेशर की जांच करें, कम नमक वाले आहार (DASH डाइट) का पालन करें, रोजाना गहरी सांस लेने का अभ्यास करें, 7-8 घंटे की अच्छी नींद लें और कार्य-जीवन में संतुलन बनाएं।",
      foods: [
        "केला, एवोकैडो और शकरकंद (पोटेशियम से भरपूर जो सोडियम के प्रभाव को कम करता है)",
        "हरी पत्तेदार सब्जियां (पालक, अजवाइन) और चुकंदर जो रक्त वाहिकाओं को आराम देती हैं",
        "साबुत अनाज जैसे ओट्स, जौ और चोकर युक्त गेहूं की रोटी",
        "प्राकृतिक फ्लेवोनोइड्स से भरपूर जामुन (ब्लूबेरी, स्ट्रॉबेरी)",
        "लहसुन (बीपी कम करने में मददगार), अलसी के बीज और कद्दू के बीज",
        "मलाई रहित दूध, कम वसा वाला दही और पर्याप्त पानी"
      ],
      avoid: [
        "अत्यधिक नमकीन खाद्य पदार्थ, अचार, पापड़ और डिब्बाबंद सूप",
        "प्रसंस्कृत मीट (सॉसेज) और नमकीन स्नैक्स (चिप्स, नमकीन मेवे)",
        "लाल मांस और संतृप्त वसा (saturated fat) से भरपूर खाद्य पदार्थ",
        "अत्यधिक कैफीन, एनर्जी ड्रिंक्स और मादक पेय"
      ],
      warning: "यदि आपको अचानक तेज सिरदर्द, छाती में दर्द, शरीर के एक तरफ सुन्नता या कमजोरी, बोलने में कठिनाई या सांस लेने में गंभीर तकलीफ का अनुभव हो, तो तुरंत डॉक्टर से संपर्क करें (हाइपरटेंसिव क्राइसिस)।"
    },
    {
      id: "asthma",
      name: "अस्थमा / दमा (Asthma)",
      category: "Chronic",
      type: "Lifestyle-related",
      overview: "फेफड़ों के वायुमार्ग (airways) को प्रभावित करने वाला एक पुराना रोग है, जिसके कारण वायुमार्ग में सूजन आ जाती है, वे संकीर्ण हो जाते हैं और सांस लेना कठिन हो जाता है।",
      symptoms: [
        "सांस फूलना और तेजी से सांस लेना",
        "छाती में जकड़न, दबाव या हल्का दर्द महसूस होना",
        "सांस छोड़ते समय घरघराहट (wheezing) या सीटी जैसी आवाज आना",
        "खांसी के दौरे पड़ना, विशेष रूप से रात में या सुबह जल्दी",
        "सांस की कमी के कारण बोलने में कठिनाई होना",
        "सर्दी-जुकाम और सांस के संक्रमण के प्रति अधिक संवेदनशील होना"
      ],
      causes: "हवा में मौजूद एलर्जी पैदा करने वाले तत्व (परागकण, धूल के कण, फफूंद, पालतू जानवरों की रूसी), श्वसन संक्रमण, ठंडी हवा, शारीरिक श्रम, रासायनिक धुआं, सिगरेट का धुआं या अत्यधिक तनाव।",
      prevention: [
        "अपने व्यक्तिगत अस्थमा ट्रिगर्स (जिनसे एलर्जी होती है) की पहचान करें और उनसे बचें",
        "इनडोर स्थानों को साफ और धूल-मुक्त रखें, नियमित रूप से वैक्यूम करें",
        "तकियों और गद्दों पर डस्ट-प्रूफ कवर का उपयोग करें",
        "अधिक परागकण (pollen) या भारी धुंध वाले दिनों में घर के अंदर ही रहें"
      ],
      care: "हर समय अपने पास इनहेलर तैयार रखें, प्राणायाम और गहरी सांस लेने का अभ्यास करें, भाप लें (यदि एलर्जी न हो) और तापमान में अचानक बदलाव से बचें।",
      foods: [
        "विटामिन डी से भरपूर खाद्य पदार्थ (दूध, अंडे) जो वायुमार्ग की सूजन को कम करते हैं",
        "सेब और केले (इनमें उच्च एंटीऑक्सीडेंट होते हैं जो फेफड़ों की कार्यक्षमता में सुधार करते हैं)",
        "मैग्नीशियम से भरपूर खाद्य पदार्थ (पालक, कद्दू के बीज) जो वायुमार्ग की मांसपेशियों को आराम देते हैं",
        "अदरक और हल्दी (प्राकृतिक सूजन-रोधी मसाले)",
        "गले की मांसपेशियों को आराम देने के लिए गुनगुनी हर्बल चाय (कैमोमाइल, अदरक)"
      ],
      avoid: [
        "सल्फाइट्स और प्रिजर्वेटिव्स युक्त खाद्य पदार्थ (सूखे मेवे, प्रसंस्कृत आलू, बीयर, वाइन)",
        "अत्यधिक ठंडे खाद्य पदार्थ, आइसक्रीम और ठंडी कोल्ड ड्रिंक्स",
        "फास्ट फूड और रासायनिक एडिटिव्स से भरपूर पैकेज्ड भोजन",
        "ज्ञात खाद्य एलर्जी (जैसे मूंगफली, सोया, डेयरी, यदि वे आपके अस्थमा को बढ़ाते हैं)"
      ],
      warning: "यदि आपके इनहेलर से राहत नहीं मिल रही है, आपको छोटे वाक्य बोलने में भी कठिनाई हो रही है, सांस लेते समय छाती अंदर की ओर खिंच रही है, या नाखून/होंठ नीले पड़ रहे हैं, तो तुरंत आपातकालीन चिकित्सा सहायता लें।"
    },
    {
      id: "typhoid",
      name: "टाइफाइड (Typhoid)",
      category: "Bacterial",
      type: "Infectious",
      overview: "साल्मोनेला टाइफी बैक्टीरिया के कारण होने वाला एक गंभीर प्रणालीगत संक्रमण है, जो आमतौर पर दूषित भोजन या पानी के सेवन से फैलता है।",
      symptoms: [
        "लगातार तेज बुखार जो प्रतिदिन धीरे-धीरे बढ़ता है (104°F / 40°C तक)",
        "पेट में तेज दर्द और मरोड़ महसूस होना",
        "कमजोरी, थकान और बदन दर्द",
        "तेज सिरदर्द और भूख न लगना",
        "वयस्कों में कब्ज (constipation) या बच्चों में दस्त (diarrhea) होना",
        "छाती और पेट पर सपाट, गुलाब के रंग के धब्बे (चकत्ते)"
      ],
      causes: "दूषित भोजन, पानी या खराब स्वच्छता और स्वच्छता प्रथाओं के माध्यम से साल्मोनेला टाइफी बैक्टीरिया का शरीर में प्रवेश करना।",
      prevention: [
        "हमेशा उबला हुआ, शुद्ध या बोतलबंद पानी पिएं",
        "खाना खाने या पकाने से पहले हाथों को साबुन से अच्छी तरह धोएं",
        "कच्चे फल और सब्जियों को खाने से बचें जब तक कि वे ठीक से धोए और छिले न गए हों",
        "सड़क किनारे बिकने वाले खुले भोजन, कच्चे सीफूड और दूषित बर्फ से बचें"
      ],
      care: "निर्धारित एंटीबायोटिक दवाओं का पूरा कोर्स ठीक वैसे ही लें जैसे निर्देश दिया गया है, पूरी तरह बेड रेस्ट करें, उबला हुआ पानी पिएं और परिवार के अन्य सदस्यों में संक्रमण फैलने से रोकने के लिए बर्तन और तौलिये अलग रखें।",
      foods: [
        "अत्यधिक तरल और नरम खाद्य पदार्थ जैसे जौ का पानी, चावल का मांड (कांजी) और सेब का रस",
        "अच्छी तरह से पकी हुई नरम खिचड़ी, दही चावल और मसले हुए आलू",
        "आसानी से पचने वाले फल जैसे केले, खरबूजे और पपीता",
        "इलेक्ट्रोलाइट्स की कमी को पूरा करने के लिए छाछ, नारियल पानी और ओआरएस",
        "धुली मूंग की दाल और सब्जियों का सूप"
      ],
      avoid: [
        "उच्च फाइबर वाले खाद्य पदार्थ (कच्चा सलाद, साबुत अनाज, गोभी) जो सूजी हुई आंतों पर दबाव डालते हैं",
        "तीखे मसाले, मिर्च, काली मिर्च और सिरका",
        "गहरे तले हुए खाद्य पदार्थ, भारी वसा, मक्खन और घी",
        "सोडा, कोल्ड ड्रिंक, कड़क चाय, कॉफी और शराब"
      ],
      warning: "यदि आपको अचानक पेट में असहनीय दर्द, खून के साथ लगातार उल्टी, अत्यधिक कमजोरी, मानसिक भ्रम या पेट में सूजन महसूस हो, तो तुरंत अस्पताल में भर्ती हों। ये आंतों में छेद (perforation) के लक्षण हो सकते हैं।"
    }
  ]
};
