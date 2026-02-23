export type Language = "en" | "ta" | "hi";

const translations: Record<string, Record<Language, string>> = {
  welcome: {
    en: "Welcome to Smart Soil & Climate Assistant",
    ta: "ஸ்மார்ட் மண் & காலநிலை உதவியாளருக்கு வரவேற்கிறோம்",
    hi: "स्मार्ट मिट्टी और जलवायु सहायक में आपका स्वागत है",
  },
  getStarted: { en: "Get Started", ta: "தொடங்கு", hi: "शुरू करें" },
  dashboard: { en: "Dashboard", ta: "டாஷ்போர்டு", hi: "डैशबोर्ड" },
  soilAnalysis: { en: "Soil Analysis", ta: "மண் பரிசோதனை", hi: "मिट्टी विश्लेषण" },
  carbonCredits: { en: "Carbon Credits", ta: "கார்பன் கிரெடிட்", hi: "कार्बन क्रेडिट" },
  climate: { en: "Climate & Weather", ta: "காலநிலை & வானிலை", hi: "जलवायु और मौसम" },
  cropPlanning: { en: "Crop Planning", ta: "பயிர் திட்டமிடல்", hi: "फसल योजना" },
  profile: { en: "My Profile", ta: "என் சுயவிவரம்", hi: "मेरी प्रोफाइल" },
  soilPH: { en: "Soil pH Value", ta: "மண் pH மதிப்பு", hi: "मिट्टी pH मान" },
  moisture: { en: "Moisture Level", ta: "ஈரப்பதம்", hi: "नमी का स्तर" },
  analyze: { en: "Analyze Soil", ta: "மண்ணை பகுப்பாய்வு செய்", hi: "मिट्टी का विश्लेषण करें" },
  healthScore: { en: "Soil Health Score", ta: "மண் ஆரோக்கிய மதிப்பெண்", hi: "मिट्टी स्वास्थ्य स्कोर" },
  fertilizer: { en: "Fertilizer Suggestion", ta: "உர பரிந்துரை", hi: "उर्वरक सुझाव" },
  ureaNeeded: { en: "Urea/Manure Needed", ta: "தேவையான யூரியா/உரம்", hi: "आवश्यक यूरिया/खाद" },
  co2Absorbed: { en: "CO₂ Absorbed", ta: "உறிஞ்சிய CO₂", hi: "CO₂ अवशोषित" },
  o2Released: { en: "O₂ Released", ta: "வெளியிடப்பட்ட O₂", hi: "O₂ जारी" },
  creditPoints: { en: "Credit Points", ta: "கிரெடிட் புள்ளிகள்", hi: "क्रेडिट अंक" },
  location: { en: "Location", ta: "இடம்", hi: "स्थान" },
  rainfall: { en: "Rainfall", ta: "மழைப்பொழிவு", hi: "वर्षा" },
  temperature: { en: "Temperature", ta: "வெப்பநிலை", hi: "तापमान" },
  alerts: { en: "Climate Alerts", ta: "காலநிலை எச்சரிக்கைகள்", hi: "जलवायु अलर्ट" },
  suggestedCrops: { en: "Suggested Crops", ta: "பரிந்துரைக்கப்படும் பயிர்கள்", hi: "सुझावित फसलें" },
  cropRotation: { en: "Crop Rotation Plan", ta: "பயிர் சுழற்சி திட்டம்", hi: "फसल चक्र योजना" },
  irrigation: { en: "Irrigation Schedule", ta: "நீர்ப்பாசன அட்டவணை", hi: "सिंचाई अनुसूची" },
  agroforestry: { en: "Agroforestry Trees", ta: "வேளாண் மரங்கள்", hi: "कृषि वानिकी वृक्ष" },
  calendar: { en: "Farming Calendar", ta: "விவசாய நாட்காட்டி", hi: "कृषि कैलेंडर" },
  name: { en: "Name", ta: "பெயர்", hi: "नाम" },
  village: { en: "Village", ta: "கிராமம்", hi: "गाँव" },
  crops: { en: "Crops", ta: "பயிர்கள்", hi: "फसलें" },
  back: { en: "Back", ta: "பின்", hi: "वापस" },
  enterPH: { en: "Enter pH (0-14)", ta: "pH உள்ளிடவும் (0-14)", hi: "pH दर्ज करें (0-14)" },
  enterMoisture: { en: "Enter Moisture %", ta: "ஈரப்பதம் % உள்ளிடவும்", hi: "नमी % दर्ज करें" },
  govReward: { en: "Government Reward", ta: "அரசு வெகுமதி", hi: "सरकारी इनाम" },
  speakNow: { en: "Speak Now", ta: "இப்போது பேசு", hi: "अब बोलें" },
  listening: { en: "Listening...", ta: "கேட்கிறேன்...", hi: "सुन रहे हैं..." },
  voiceHelp: { en: "Voice Assistant", ta: "குரல் உதவியாளர்", hi: "वॉयस सहायक" },
};

export function t(key: string, lang: Language): string {
  return translations[key]?.[lang] || translations[key]?.en || key;
}

export const languageNames: Record<Language, string> = {
  en: "English",
  ta: "தமிழ்",
  hi: "हिंदी",
};
