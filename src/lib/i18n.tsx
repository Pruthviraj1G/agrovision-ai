import { cloneElement, createContext, isValidElement, useContext, type ReactNode } from "react";

export type AppLanguage = "en" | "hi" | "mr";

const LanguageContext = createContext<AppLanguage>("en");

export function LanguageProvider({
  language,
  children,
}: {
  language: AppLanguage;
  children: ReactNode;
}) {
  return <LanguageContext.Provider value={language}>{children}</LanguageContext.Provider>;
}

export function LocalizedPage({ children }: { children: ReactNode }) {
  const language = useContext(LanguageContext);
  return <LocalizedContent language={language}>{children}</LocalizedContent>;
}

const TRANSLATIONS: Record<string, readonly [string, string]> = {
  "Dashboard": ["डैशबोर्ड", "डॅशबोर्ड"],
  "Crop Health": ["फसल स्वास्थ्य", "पीक आरोग्य"],
  "Smart Water": ["स्मार्ट सिंचाई", "स्मार्ट सिंचन"],
  "Smart irrigation": ["स्मार्ट सिंचाई", "स्मार्ट सिंचन"],
  "Drone Ops": ["ड्रोन संचालन", "ड्रोन संचालन"],
  "Farm Map": ["खेत का नक्शा", "शेताचा नकाशा"],
  "Yield Forecast": ["उपज का अनुमान", "उत्पन्नाचा अंदाज"],
  "Marketplace": ["बाज़ार", "बाजारपेठ"],
  "Learning": ["शिक्षा", "शिक्षण"],
  "Operational Modules": ["खेती के उपकरण", "शेतीची साधने"],
  "Sensors Online": ["सेंसर चालू हैं", "सेन्सर सुरू आहेत"],
  "All 14 field sensors transmitting. Last sync 12s ago.": ["सभी 14 खेत सेंसर काम कर रहे हैं। आखिरी अपडेट 12 सेकंड पहले।", "सर्व 14 शेतातील सेन्सर सुरू आहेत. शेवटचे अपडेट 12 सेकंदांपूर्वी."],
  "Search plots, crops, sensors…": ["खेत, फसल, सेंसर खोजें…", "शेत, पिके, सेन्सर शोधा…"],
  "Choose language": ["भाषा चुनें", "भाषा निवडा"],
  "Weather Sunny": ["मौसम साफ़", "हवामान स्वच्छ"],
  "Tank 62%": ["टंकी 62%", "टाकी 62%"],
  "© 2026 AgroVision Intelligence Systems": ["© 2026 AgroVision कृषि प्रणाली", "© 2026 AgroVision कृषी प्रणाली"],
  "Good morning. Your fields look healthy today.": ["सुप्रभात। आज आपकी फसलें स्वस्थ दिख रही हैं।", "शुभ सकाळ. आज तुमची पिके निरोगी दिसत आहेत."],
  "14 sensors transmitting · 1 alert pending · Last sync 12s ago": ["14 सेंसर सक्रिय · 1 चेतावनी बाकी · आखिरी अपडेट 12 सेकंड पहले", "14 सेन्सर सुरू · 1 सूचना बाकी · शेवटचे अपडेट 12 सेकंदांपूर्वी"],
  "Ask AgroAI": ["AgroAI से पूछें", "AgroAI ला विचारा"],
  "Live NDVI": ["लाइव NDVI", "थेट NDVI"],
  "Central Sector": ["मध्य क्षेत्र", "मध्य विभाग"],
  "मध्य क्षेत्र • Wheat · 4.2 acres · Last scan 4m ago": ["मध्य क्षेत्र • गेहूँ · 4.2 एकड़ · पिछली जाँच 4 मिनट पहले", "मध्य विभाग • गहू · 4.2 एकर · मागील तपासणी 4 मिनिटांपूर्वी"],
  "Soil Health": ["मिट्टी का स्वास्थ्य", "मातीचे आरोग्य"],
  "Soil Moisture": ["मिट्टी की नमी", "मातीतील ओलावा"],
  "Air Temp": ["हवा का तापमान", "हवेचे तापमान"],
  "↑ Heat warning": ["↑ गर्मी की चेतावनी", "↑ उष्णतेचा इशारा"],
  "कृषि AI Assistant": ["कृषि AI सहायक", "कृषी AI सहाय्यक"],
  "Pest activity rising in Plot B. Apply organic neem spray before 6:00 PM for best coverage.": ["खेत B में कीट बढ़ रहे हैं। बेहतर परिणाम के लिए शाम 6 बजे से पहले जैविक नीम का छिड़काव करें।", "प्लॉट B मध्ये किडी वाढत आहेत. चांगल्या परिणामासाठी संध्याकाळी 6 पूर्वी सेंद्रिय कडुनिंबाची फवारणी करा."],
  "View Analysis": ["विश्लेषण देखें", "विश्लेषण पहा"],
  "Soil moisture trend": ["मिट्टी की नमी का रुझान", "मातीतील ओलाव्याचा कल"],
  "Past 7 days · Optimal band 35–55%": ["पिछले 7 दिन · सही स्तर 35–55%", "मागील 7 दिवस · योग्य पातळी 35–55%"],
  "जल उपयोग": ["पानी का उपयोग", "पाण्याचा वापर"],
  "Water usage vs saved": ["पानी का उपयोग और बचत", "पाण्याचा वापर आणि बचत"],
  "Liters · last 4 weeks": ["लीटर · पिछले 4 सप्ताह", "लिटर · मागील 4 आठवडे"],
  "मौसम": ["मौसम", "हवामान"],
  "5-day forecast": ["5 दिनों का मौसम", "5 दिवसांचा अंदाज"],
  "Today": ["आज", "आज"],
  "Feels 34°": ["महसूस 34°", "जाणवते 34°"],
  "पैदावार पूर्वानुमान": ["उपज का अनुमान", "उत्पन्नाचा अंदाज"],
  "AI yield prediction": ["AI उपज का अनुमान", "AI उत्पन्नाचा अंदाज"],
  "tons / acre": ["टन / एकड़", "टन / एकर"],
  "+12% vs last season": ["पिछले मौसम से +12%", "मागील हंगामापेक्षा +12%"],
  "Harvest window": ["कटाई का समय", "कापणीचा कालावधी"],
  "Confidence": ["विश्वसनीयता", "विश्वासार्हता"],
  "Crop": ["फसल", "पीक"],
  "कीट अलर्ट": ["कीट चेतावनी", "किडींचा इशारा"],
  "Pest detection": ["कीट की पहचान", "किडींची ओळख"],
  "Aphid cluster": ["माहू का समूह", "मावा किडींचा समूह"],
  "Leaf rust trace": ["पत्ती में रतुआ के संकेत", "पानांवर तांबेरा रोगाची लक्षणे"],
  "All clear": ["सब ठीक है", "सर्व ठीक आहे"],
  "High": ["ज़्यादा", "जास्त"],
  "Medium": ["मध्यम", "मध्यम"],
  "Healthy": ["स्वस्थ", "निरोगी"],
  "गतिविधि सारांश": ["गतिविधि का सारांश", "कामकाजाचा सारांश"],
  "Today's farm activity": ["आज खेत में हुई गतिविधियाँ", "आज शेतातील कामे"],
  "Full report": ["पूरी रिपोर्ट", "संपूर्ण अहवाल"],
  "Irrigation cycles": ["सिंचाई चक्र", "सिंचन चक्रे"],
  "Auto-triggered": ["अपने आप शुरू", "आपोआप सुरू"],
  "Fertilizer applied": ["डाली गई खाद", "दिलेली खते"],
  "Urea · Plot B": ["यूरिया · खेत B", "युरिया · प्लॉट B"],
  "Drone scans": ["ड्रोन जाँच", "ड्रोन तपासण्या"],
  "NDVI complete": ["NDVI पूरा", "NDVI पूर्ण"],
  "Water saved": ["पानी की बचत", "पाण्याची बचत"],
  "vs baseline": ["सामान्य से तुलना", "मूळ पातळीच्या तुलनेत"],
  "Coming next": ["जल्द आ रहा है", "लवकरच येत आहे"],
  "Autonomous tractors, robot pickers, blockchain crop traceability.": ["बिना चालक के ट्रैक्टर, रोबोट से फसल चुनना और ब्लॉकचेन से फसल की जानकारी।", "स्वयंचलित ट्रॅक्टर, रोबोटद्वारे काढणी आणि ब्लॉकचेनद्वारे पीक मागोवा."],
  "We're piloting digital-twin simulations and end-to-end supply chain tracking with select farms. Join the waitlist.": ["हम चुनिंदा खेतों के साथ डिजिटल मॉडल और खेत से बाज़ार तक फसल की जानकारी पर काम कर रहे हैं। प्रतीक्षा सूची में शामिल हों।", "निवडक शेतांसोबत डिजिटल प्रतिकृती आणि शेतापासून बाजारापर्यंत पीक मागोव्याची चाचणी सुरू आहे. प्रतीक्षा यादीत सामील व्हा."],
  "Join pilot program": ["पायलट कार्यक्रम में जुड़ें", "प्रायोगिक कार्यक्रमात सामील व्हा"],
  "फसल स्वास्थ्य": ["फसल स्वास्थ्य", "पीक आरोग्य"],
  "Detect disease in seconds with AI.": ["AI से कुछ ही सेकंड में बीमारी पहचानें।", "AI द्वारे काही सेकंदांत रोग ओळखा."],
  "Upload a photo of any leaf. Our model identifies 240+ diseases and nutrient gaps across 5 staple crops.": ["पत्ती की तस्वीर डालें। हमारा मॉडल 5 प्रमुख फसलों में 240 से अधिक रोग और पोषक तत्वों की कमी पहचानता है।", "पानाचा फोटो अपलोड करा. आमचे मॉडेल 5 प्रमुख पिकांमधील 240 हून अधिक रोग आणि पोषकतत्त्वांची कमतरता ओळखते."],
  "Wheat": ["गेहूँ", "गहू"], "Rice": ["चावल", "तांदूळ"], "Cotton": ["कपास", "कापूस"], "Tomato": ["टमाटर", "टोमॅटो"], "Maize": ["मक्का", "मका"],
  "Drop a leaf photo here": ["पत्ती की तस्वीर यहाँ डालें", "पानाचा फोटो येथे टाका"],
  "or click to upload · JPG, PNG up to 10 MB": ["या अपलोड करने के लिए क्लिक करें · JPG, PNG अधिकतम 10 MB", "किंवा अपलोड करण्यासाठी क्लिक करा · JPG, PNG कमाल 10 MB"],
  "Use camera": ["कैमरा इस्तेमाल करें", "कॅमेरा वापरा"],
  "Last analysis": ["पिछला विश्लेषण", "मागील विश्लेषण"],
  "Tomato · Early Blight": ["टमाटर · अगेती झुलसा", "टोमॅटो · अर्ली ब्लाइट"],
  "Severity": ["गंभीरता", "तीव्रता"], "Mid": ["मध्यम", "मध्यम"],
  "Treatment:": ["उपचार:", "उपचार:"], "Prevention:": ["बचाव:", "प्रतिबंध:"], "Watch for:": ["ध्यान दें:", "लक्ष ठेवा:"],
  "Apply Mancozeb 75% WP @ 2g/L water": ["2 ग्राम/लीटर पानी में Mancozeb 75% WP मिलाएँ", "2 ग्रॅम/लिटर पाण्यात Mancozeb 75% WP मिसळा"],
  "Remove infected leaves, rotate crops": ["संक्रमित पत्तियाँ हटाएँ और फसल बदलें", "बाधित पाने काढा आणि पीक फेरपालट करा"],
  "Spread to nearby plants within 3 days": ["3 दिनों में पास के पौधों तक फैल सकता है", "3 दिवसांत जवळच्या रोपांपर्यंत पसरू शकतो"],
  "Order treatment from marketplace": ["बाज़ार से उपचार सामग्री मँगाएँ", "बाजारपेठेतून उपचार साहित्य मागवा"],
  "हाल के विश्लेषण": ["हाल के विश्लेषण", "अलीकडील विश्लेषणे"], "Recent scans": ["हाल की जाँच", "अलीकडील तपासण्या"],
  "Early Blight": ["अगेती झुलसा", "अर्ली ब्लाइट"], "Nitrogen deficiency": ["नाइट्रोजन की कमी", "नायट्रोजनची कमतरता"], "Leaf curl virus": ["पत्ती मोड़क विषाणु", "पान गुंडाळणारा विषाणू"],
  "स्मार्ट सिंचाई": ["स्मार्ट सिंचाई", "स्मार्ट सिंचन"],
  "Water exactly when the soil asks.": ["मिट्टी की ज़रूरत के अनुसार ही पानी दें।", "मातीला गरज असेल तेव्हाच पाणी द्या."],
  "Live readings from 14 soil sensors auto-trigger irrigation only when needed. Save up to 40% water.": ["14 मिट्टी सेंसर की जानकारी से ज़रूरत पड़ने पर ही सिंचाई शुरू होती है। 40% तक पानी बचाएँ।", "14 माती सेन्सरच्या माहितीनुसार गरज असेल तेव्हाच सिंचन सुरू होते. 40% पर्यंत पाणी वाचवा."],
  "Activate pump": ["पंप चालू करें", "पंप सुरू करा"], "Tank level": ["टंकी का स्तर", "टाकीची पातळी"], "Flow rate": ["पानी का बहाव", "पाण्याचा प्रवाह"], "Pump 1 active": ["पंप 1 चालू", "पंप 1 सुरू"],
  "Water saved (mo)": ["इस महीने पानी बचाया", "या महिन्यात वाचवलेले पाणी"], "vs. timer baseline": ["टाइमर के मुकाबले", "टायमरच्या तुलनेत"], "Threshold": ["सीमा", "मर्यादा"], "Auto-trigger below": ["इससे कम पर अपने आप शुरू", "यापेक्षा कमी झाल्यास आपोआप सुरू"],
  "लाइव सेंसर": ["लाइव सेंसर", "थेट सेन्सर"], "Soil moisture · 24h": ["मिट्टी की नमी · 24 घंटे", "मातीतील ओलावा · 24 तास"], "Plot-wide rolling average": ["सभी खेतों का औसत", "सर्व प्लॉटची सरासरी"], "सीमा निर्धारित करें": ["सीमा तय करें", "मर्यादा ठरवा"], "Moisture threshold": ["नमी की सीमा", "ओलाव्याची मर्यादा"], "% — auto trigger": ["% — अपने आप शुरू", "% — आपोआप सुरू"],
  "Zone C dropped below threshold. Auto-irrigation will start in": ["क्षेत्र C की नमी सीमा से नीचे है। सिंचाई अपने आप शुरू होगी", "विभाग C मधील ओलावा मर्यादेपेक्षा कमी आहे. सिंचन आपोआप सुरू होईल"], "क्षेत्र निगरानी": ["क्षेत्र की निगरानी", "विभाग निरीक्षण"], "Zone status": ["क्षेत्र की स्थिति", "विभागाची स्थिती"], "Optimum": ["सही स्तर", "योग्य"], "Low": ["कम", "कमी"], "Critical": ["गंभीर", "गंभीर"], "Good": ["अच्छा", "चांगले"],
  "ड्रोन निगरानी": ["ड्रोन निगरानी", "ड्रोन निरीक्षण"], "Eyes in the sky for every acre.": ["हर एकड़ पर आसमान से नज़र।", "प्रत्येक एकरावर आकाशातून नजर."], "Plan flight paths, capture NDVI, and dispatch precision sprays from one console.": ["एक ही जगह से उड़ान का रास्ता तय करें, NDVI तस्वीरें लें और सटीक छिड़काव करें।", "एकाच ठिकाणाहून उड्डाण मार्ग ठरवा, NDVI प्रतिमा घ्या आणि अचूक फवारणी करा."], "Launch mission": ["मिशन शुरू करें", "मोहीम सुरू करा"], "Drone battery": ["ड्रोन बैटरी", "ड्रोनची बॅटरी"], "Altitude": ["ऊँचाई", "उंची"], "AGL · stable": ["ज़मीन से ऊँचाई · स्थिर", "जमिनीपासून उंची · स्थिर"], "Coverage": ["कवरेज", "व्याप्ती"], "of 4.2 acres": ["4.2 एकड़ में से", "4.2 एकरांपैकी"], "Stress zones": ["तनाव वाले क्षेत्र", "तणावग्रस्त विभाग"], "AI flagged": ["AI ने चिह्नित किया", "AI ने नोंदवले"], "Live feed": ["लाइव दृश्य", "थेट दृश्य"], "NDVI overlay": ["NDVI परत", "NDVI स्तर"], "Battery": ["बैटरी", "बॅटरी"], "Speed": ["गति", "वेग"], "मार्ग योजना": ["मार्ग योजना", "मार्ग नियोजन"], "Mission queue": ["आगामी मिशन", "मोहिमांची रांग"], "Plot #042 NDVI sweep": ["खेत #042 NDVI सर्वेक्षण", "प्लॉट #042 NDVI सर्वेक्षण"], "Plot B precision spray": ["खेत B में सटीक छिड़काव", "प्लॉट B मध्ये अचूक फवारणी"], "Boundary patrol": ["सीमा की निगरानी", "सीमेची पाहणी"], "AI Stress Analysis": ["AI तनाव विश्लेषण", "AI तणाव विश्लेषण"], "2 zones need attention": ["2 क्षेत्रों पर ध्यान दें", "2 विभागांकडे लक्ष द्या"], "NDVI dropped to 0.42 in north-west sector. Likely water stress. Recommend deep watering tonight.": ["उत्तर-पश्चिम क्षेत्र में NDVI घटकर 0.42 हुआ। पानी की कमी हो सकती है। आज रात अच्छी सिंचाई करें।", "वायव्य विभागात NDVI 0.42 पर्यंत घसरला. पाण्याची कमतरता असू शकते. आज रात्री भरपूर सिंचन करा."], "Schedule precision spray": ["सटीक छिड़काव तय करें", "अचूक फवारणी ठरवा"],
  "खेत नक्शा · GPS": ["खेत का नक्शा · GPS", "शेताचा नकाशा · GPS"], "Your farm, mapped to the meter.": ["आपके खेत का सटीक नक्शा।", "तुमच्या शेताचा अचूक नकाशा."], "Draw boundaries, mark soil zones, and measure plots with GPS precision.": ["सीमाएँ बनाएँ, मिट्टी के क्षेत्र चिह्नित करें और GPS से खेत नापें।", "सीमा आखा, मातीचे विभाग दाखवा आणि GPS ने प्लॉट मोजा."], "Total area": ["कुल क्षेत्र", "एकूण क्षेत्र"], "acres": ["एकड़", "एकर"], "Active plots": ["सक्रिय खेत", "सक्रिय प्लॉट"], "Soil zones": ["मिट्टी के क्षेत्र", "मातीचे विभाग"], "Boundary length": ["सीमा की लंबाई", "सीमेची लांबी"], "Boundary mode": ["सीमा मोड", "सीमा मोड"], "Sat · Hybrid": ["उपग्रह · मिश्रित", "उपग्रह · मिश्र"], "Plot zones": ["खेत के क्षेत्र", "प्लॉटचे विभाग"], "Loam": ["दोमट मिट्टी", "पोयट्याची माती"], "Clay": ["चिकनी मिट्टी", "चिकणमाती"], "Sandy loam": ["रेतीली दोमट मिट्टी", "वालुकामय पोयट्याची माती"], "Silty clay": ["गाद वाली चिकनी मिट्टी", "गाळयुक्त चिकणमाती"],
  "पैदावार पूर्वानुमान": ["उपज का अनुमान", "उत्पन्नाचा अंदाज"], "Forecast every kilo before harvest.": ["कटाई से पहले उपज का अनुमान पाएँ।", "कापणीपूर्वी पिकाचा अंदाज मिळवा."], "A learning model trained on weather, soil, and 1.2M acre-seasons of Indian field data.": ["मौसम, मिट्टी और 12 लाख एकड़-मौसम के भारतीय खेत डेटा से प्रशिक्षित मॉडल।", "हवामान, माती आणि 12 लाख एकर-हंगामांच्या भारतीय शेतमाहितीवर प्रशिक्षित मॉडेल."], "Predicted yield": ["अनुमानित उपज", "अंदाजित उत्पन्न"], "Water need (wk)": ["साप्ताहिक पानी की ज़रूरत", "आठवड्याची पाण्याची गरज"], "Across 4 plots": ["4 खेतों के लिए", "4 प्लॉटसाठी"], "Harvest window": ["कटाई का समय", "कापणीचा कालावधी"], "6-day window": ["6 दिनों का समय", "6 दिवसांचा कालावधी"], "Disease risk": ["रोग का जोखिम", "रोगाचा धोका"], "Confidence 93%": ["93% विश्वास", "93% विश्वासार्हता"], "अनुमान बनाम वास्तविक": ["अनुमान और वास्तविक", "अंदाज आणि प्रत्यक्ष"], "Predicted vs actual yield": ["अनुमानित और वास्तविक उपज", "अंदाजित आणि प्रत्यक्ष उत्पन्न"], "Tons per acre · last 6 weeks → next 2 weeks": ["टन प्रति एकड़ · पिछले 6 सप्ताह → अगले 2 सप्ताह", "टन प्रति एकर · मागील 6 आठवडे → पुढील 2 आठवडे"], "AI recommendations": ["AI सुझाव", "AI सूचना"], "Optimization plan": ["बेहतर उपज की योजना", "उत्पन्न सुधारण्याची योजना"], "Increase irrigation 8% in Plot C": ["खेत C में सिंचाई 8% बढ़ाएँ", "प्लॉट C मध्ये सिंचन 8% वाढवा"], "Soil moisture trending below optimal band": ["मिट्टी की नमी सही स्तर से कम हो रही है", "मातीतील ओलावा योग्य पातळीपेक्षा कमी होत आहे"], "Apply 12 kg DAP to Plot A": ["खेत A में 12 किलो DAP डालें", "प्लॉट A मध्ये 12 किलो DAP द्या"], "Phosphorus uptake will boost yield by ~6%": ["फॉस्फोरस से उपज लगभग 6% बढ़ेगी", "स्फुरदामुळे उत्पन्न सुमारे 6% वाढेल"], "Schedule harvest for Oct 14": ["14 अक्टूबर को कटाई तय करें", "14 ऑक्टोबरला कापणी ठरवा"], "Optimal grain moisture at 14.2%": ["अनाज में 14.2% नमी सही है", "धान्यातील 14.2% ओलावा योग्य आहे"], "Season summary": ["मौसम का सारांश", "हंगामाचा सारांश"], "A strong rabi ahead.": ["आने वाला रबी मौसम अच्छा रहेगा।", "पुढील रब्बी हंगाम चांगला असेल."], "Combined output projection across all 4 plots:": ["चारों खेतों की कुल अनुमानित उपज:", "चारही प्लॉटचे एकूण अंदाजित उत्पादन:"], "Total yield": ["कुल उपज", "एकूण उत्पन्न"], "Est. revenue": ["अनुमानित कमाई", "अंदाजित उत्पन्न"], "Fertilizer cut": ["खाद में कमी", "खतामधील बचत"],
  "बाज़ार · Marketplace": ["बाज़ार · Marketplace", "बाजारपेठ · Marketplace"], "Sell direct. Buy smart. Skip the middleman.": ["सीधे बेचें। समझदारी से खरीदें। बिचौलियों से बचें।", "थेट विका. विचारपूर्वक खरेदी करा. मध्यस्थ टाळा."], "Live mandi rates, verified buyers and sellers, and machinery rentals across India.": ["भारत भर के मंडी भाव, सत्यापित खरीदार-विक्रेता और मशीनरी किराए पर पाएँ।", "भारतभरातील बाजारभाव, पडताळलेले खरेदीदार-विक्रेते आणि यंत्रसामग्री भाड्याने मिळवा."], "Sell crops": ["फसल बेचें", "पीक विका"], "Buy inputs": ["खेती की सामग्री खरीदें", "शेती साहित्य खरेदी करा"], "Rent machinery": ["मशीन किराए पर लें", "यंत्रसामग्री भाड्याने घ्या"], "Market prices": ["बाज़ार भाव", "बाजारभाव"], "Today's mandi rates": ["आज के मंडी भाव", "आजचे बाजारभाव"], "Soybean": ["सोयाबीन", "सोयाबीन"], "DJI Agras T30 — daily rental": ["DJI Agras T30 — रोज़ाना किराया", "DJI Agras T30 — दैनिक भाडे"], "Mahindra Tractor 575 DI": ["महिंद्रा ट्रैक्टर 575 DI", "महिंद्रा ट्रॅक्टर 575 DI"], "Pioneer Maize seeds — 5 kg": ["Pioneer मक्का बीज — 5 किलो", "Pioneer मका बियाणे — 5 किलो"], "Organic Vermi-compost": ["जैविक वर्मी-कम्पोस्ट", "सेंद्रिय गांडूळखत"], "Nashik · 8 km": ["नाशिक · 8 किमी", "नाशिक · 8 किमी"], "Pune · 22 km": ["पुणे · 22 किमी", "पुणे · 22 किमी"], "Nashik · Verified": ["नाशिक · सत्यापित", "नाशिक · पडताळलेले"], "Aurangabad": ["औरंगाबाद", "छत्रपती संभाजीनगर"], "Drone": ["ड्रोन", "ड्रोन"], "Machinery": ["मशीनरी", "यंत्रसामग्री"], "Seeds": ["बीज", "बियाणे"], "Fertilizer": ["खाद", "खत"],
  "शिक्षा व सरकारी योजना": ["शिक्षा और सरकारी योजनाएँ", "शिक्षण आणि सरकारी योजना"], "Learn modern farming. Claim every scheme.": ["आधुनिक खेती सीखें। हर योजना का लाभ पाएँ।", "आधुनिक शेती शिका. प्रत्येक योजनेचा लाभ घ्या."], "Curated tutorials in your language and a live tracker for every government benefit you qualify for.": ["अपनी भाषा में सीखें और सरकारी लाभों की पात्रता जानें।", "तुमच्या भाषेत शिका आणि सरकारी लाभांसाठी पात्रता तपासा."], "सरकारी योजनाएँ": ["सरकारी योजनाएँ", "सरकारी योजना"], "Government schemes": ["सरकारी योजनाएँ", "सरकारी योजना"], "Active": ["सक्रिय", "सक्रिय"], "Open": ["खुला", "खुले"], "New": ["नया", "नवीन"], "Apply now": ["अभी आवेदन करें", "आता अर्ज करा"], "वीडियो ट्यूटोरियल": ["वीडियो पाठ", "व्हिडिओ धडे"], "Video tutorials": ["वीडियो पाठ", "व्हिडिओ धडे"], "Drip irrigation 101": ["टपक सिंचाई की जानकारी", "ठिबक सिंचनाची माहिती"], "Identifying tomato blight early": ["टमाटर का झुलसा रोग जल्दी पहचानें", "टोमॅटोचा करपा रोग लवकर ओळखा"], "Calculating fertilizer doses": ["खाद की मात्रा तय करना", "खताचे प्रमाण ठरवणे"], "Using NDVI to spot crop stress": ["फसल का तनाव जानने के लिए NDVI", "पिकाचा ताण ओळखण्यासाठी NDVI"],
  "Page not found": ["पेज नहीं मिला", "पृष्ठ सापडले नाही"], "The page you're looking for doesn't exist or has been moved.": ["यह पेज मौजूद नहीं है या कहीं और स्थानांतरित किया गया है।", "हे पृष्ठ उपलब्ध नाही किंवा दुसरीकडे हलवले आहे."], "Go home": ["मुख्य पेज पर जाएँ", "मुख्य पृष्ठावर जा"], "This page didn't load": ["यह पेज लोड नहीं हुआ", "हे पृष्ठ उघडले नाही"], "Something went wrong on our end. You can try refreshing or head back home.": ["कुछ गड़बड़ हुई। दोबारा कोशिश करें या मुख्य पेज पर जाएँ।", "काहीतरी चूक झाली. पुन्हा प्रयत्न करा किंवा मुख्य पृष्ठावर जा."], "Try again": ["फिर कोशिश करें", "पुन्हा प्रयत्न करा"],
};

const ENGLISH_TRANSLATIONS: Record<string, string> = {
  "कृषि दृष्टि • v1.0": "AgroVision • v1.0",
  "नमस्ते राज • Plot #042 • Nashik": "Hello Raj • Plot #042 • Nashik",
  "मध्य क्षेत्र • Wheat · 4.2 acres · Last scan 4m ago": "Central sector • Wheat · 4.2 acres · Last scan 4m ago",
  "कृषि AI Assistant": "AgroVision AI assistant",
  "मिट्टी की नमी": "Soil moisture",
  "जल उपयोग": "Water use",
  "मौसम": "Weather",
  "पैदावार पूर्वानुमान": "Yield forecast",
  "कीट अलर्ट": "Pest alerts",
  "गतिविधि सारांश": "Activity summary",
  "फसल स्वास्थ्य": "Crop health",
  "स्मार्ट सिंचाई": "Smart irrigation",
  "ड्रोन निगरानी": "Drone monitoring",
  "खेत नक्शा · GPS": "Farm map · GPS",
  "मार्ग योजना": "Route planning",
  "सीमा निर्धारित करें": "Set threshold",
  "सीमा निगरानी": "Boundary monitoring",
  "क्षेत्र निगरानी": "Zone monitoring",
  "लाइव सेंसर": "Live sensors",
  "सरकारी योजनाएँ": "Government schemes",
  "वीडियो ट्यूटोरियल": "Video tutorials",
  "बाज़ार · Marketplace": "Marketplace",
  "शिक्षा व सरकारी योजना": "Learning and government schemes",
  "अनुमान बनाम वास्तविक": "Forecast vs actual",
};

const MORE_TRANSLATIONS: Record<string, readonly [string, string]> = {
  Notifications: ["सूचनाएँ", "सूचना"],
  "4 min": ["4 मिनट", "4 मिनिटे"],
  "Mon": ["सोम", "सोम"], "Tue": ["मंगल", "मंगळ"], "Wed": ["बुध", "बुध"],
  "Thu": ["गुरु", "गुरु"], "Fri": ["शुक्र", "शुक्र"], "Sat": ["शनि", "शनि"], "Sun": ["रवि", "रवि"],
  "Last scan 4m ago": ["आखिरी जाँच 4 मिनट पहले", "शेवटची तपासणी 4 मिनिटांपूर्वी"],
  "Soil Health": ["मिट्टी का स्वास्थ्य", "मातीचे आरोग्य"],
  "मिट्टी की नमी": ["मिट्टी की नमी", "मातीतील ओलावा"],
  "जल उपयोग": ["पानी का उपयोग", "पाण्याचा वापर"],
  "मौसम": ["मौसम", "हवामान"],
  "कीट अलर्ट": ["कीट चेतावनी", "किडींचा इशारा"],
  "गतिविधि सारांश": ["गतिविधि का सारांश", "कामकाजाचा सारांश"],
  NDVI: ["NDVI", "NDVI"],
  "Oct 12 – 18": ["12–18 अक्टूबर", "12–18 ऑक्टोबर"],
  "Wheat HD-2967": ["गेहूँ HD-2967", "गहू HD-2967"],
  "Plot B · East": ["खेत B · पूर्व", "प्लॉट B · पूर्व"],
  "Plot C · North": ["खेत C · उत्तर", "प्लॉट C · उत्तर"],
  "Plot A · South": ["खेत A · दक्षिण", "प्लॉट A · दक्षिण"],
  "Zone A · Wheat": ["क्षेत्र A · गेहूँ", "विभाग A · गहू"],
  "Zone B · Tomato": ["क्षेत्र B · टमाटर", "विभाग B · टोमॅटो"],
  "Zone C · Cotton": ["क्षेत्र C · कपास", "विभाग C · कापूस"],
  "Zone D · Maize": ["क्षेत्र D · मक्का", "विभाग D · मका"],
  "Plot B": ["खेत B", "प्लॉट B"], "Plot A": ["खेत A", "प्लॉट A"], "Plot C": ["खेत C", "प्लॉट C"],
  "Rabi": ["रबी", "रब्बी"], "Weather Sunny": ["मौसम साफ़", "हवामान स्वच्छ"],
};

export function translateText(text: string, language: AppLanguage): string {
  const key = text.trim();
  const leadingSpace = text.match(/^\s*/)?.[0] ?? "";
  const trailingSpace = text.match(/\s*$/)?.[0] ?? "";
  if (language === "en") {
    const english = ENGLISH_TRANSLATIONS[key];
    return english ? `${leadingSpace}${english}${trailingSpace}` : text;
  }
  const translated = TRANSLATIONS[key] ?? MORE_TRANSLATIONS[key];
  if (!translated) return text;
  const value = translated[language === "hi" ? 0 : 1];
  return `${leadingSpace}${value}${trailingSpace}`;
}

const TRANSLATABLE_PROPS = new Set([
  "alt", "aria-label", "description", "eyebrow", "hi", "hint", "label",
  "placeholder", "subtitle", "title", "unit",
]);

function localizeNode(node: ReactNode, language: AppLanguage): ReactNode {
  if (typeof node === "string") return translateText(node, language);
  if (Array.isArray(node)) return node.map((child) => localizeNode(child, language));
  if (!isValidElement(node)) return node;

  const props = node.props as Record<string, unknown>;
  const localizedProps: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(props)) {
    if (key === "children") localizedProps.children = localizeNode(value as ReactNode, language);
    else if (TRANSLATABLE_PROPS.has(key) && typeof value === "string") {
      localizedProps[key] = translateText(value, language);
    }
  }
  return cloneElement(node, localizedProps);
}

export function LocalizedContent({
  children,
  language,
}: {
  children: ReactNode;
  language: AppLanguage;
}) {
  return localizeNode(children, language);
}