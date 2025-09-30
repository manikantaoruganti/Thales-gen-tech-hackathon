import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Language {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
}

export const languages: Language[] = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇬🇧' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা', flag: '🇧🇩' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', flag: '🇮🇳' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', flag: '🇮🇳' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी', flag: '🇮🇳' },
];

interface LanguageContextType {
  currentLanguage: Language;
  setCurrentLanguage: (language: Language) => void;
  translate: (key: string) => string;
}

const translations: Record<string, Record<string, string>> = {
  en: {
    welcome: 'Welcome to EduBridge AI',
    selectLanguage: 'Select Your Language',
    startLearning: 'Start Learning',
    lessons: 'Lessons',
    dashboard: 'Dashboard',
    settings: 'Settings',
    voiceQuestion: 'Ask me anything about this lesson',
    listening: 'Listening...',
    processing: 'Processing your question...',
    offline: 'Offline Mode Active',
    accessibility: 'Accessibility Options',
  },
  hi: {
    welcome: 'EduBridge AI में आपका स्वागत है',
    selectLanguage: 'अपनी भाषा चुनें',
    startLearning: 'सीखना शुरू करें',
    lessons: 'पाठ',
    dashboard: 'डैशबोर्ड',
    settings: 'सेटिंग्स',
    voiceQuestion: 'इस पाठ के बारे में मुझसे कुछ भी पूछें',
    listening: 'सुन रहा हूँ...',
    processing: 'आपका प्रश्न प्रोसेस हो रहा है...',
    offline: 'ऑफलाइन मोड सक्रिय',
    accessibility: 'सुलभता विकल्प',
  },
  bn: {
    welcome: 'EduBridge AI তে আপনাকে স্বাগতম',
    selectLanguage: 'আপনার ভাষা নির্বাচন করুন',
    startLearning: 'শেখা শুরু করুন',
    lessons: 'পাঠ',
    dashboard: 'ড্যাশবোর্ড',
    settings: 'সেটিংস',
    voiceQuestion: 'এই পাঠ সম্পর্কে আমাকে যেকোনো প্রশ্ন করুন',
    listening: 'শুনছি...',
    processing: 'আপনার প্রশ্ন প্রক্রিয়া করছি...',
    offline: 'অফলাইন মোড সক্রিয়',
    accessibility: 'অ্যাক্সেসিবিলিটি অপশন',
  },
  te: {
    welcome: 'EduBridge AI కి స్వాగతం',
    selectLanguage: 'మీ భాషను ఎంచుకోండి',
    startLearning: 'నేర్చుకోవడం ప్రారంభించండి',
    lessons: 'పాఠాలు',
    dashboard: 'డాష్‌బోర్డ్',
    settings: 'సెట్టింగ్‌లు',
    voiceQuestion: 'ఈ పాఠం గురించి నన్ను ఏదైనా అడగండి',
    listening: 'వింటున్నాను...',
    processing: 'మీ ప్రశ్నను ప్రాసెస్ చేస్తున్నాను...',
    offline: 'ఆఫ్‌లైన్ మోడ్ యాక్టివ్',
    accessibility: 'యాక్సెసిబిలిటీ ఆప్షన్లు',
  },
  ta: {
    welcome: 'EduBridge AI க்கு வரவேற்கிறோம்',
    selectLanguage: 'உங்கள் மொழியை தேர்வு செய்யுங்கள்',
    startLearning: 'கற்றல் தொடங்கவும்',
    lessons: 'பாடங்கள்',
    dashboard: 'டாஷ்போர்டு',
    settings: 'அமைப்புகள்',
    voiceQuestion: 'இந்த பாடம் பற்றி என்னிடம் எதுவும் கேளுங்கள்',
    listening: 'கேட்டுக்கொண்டிருக்கிறேன்...',
    processing: 'உங்கள் கேள்வியை செயல்படுத்துகிறேன்...',
    offline: 'ஆஃப்லைன் பயன்முறை செயலில்',
    accessibility: 'அணுகல் தகுதி விருப்பங்கள்',
  },
  mr: {
    welcome: 'EduBridge AI मध्ये आपले स्वागत आहे',
    selectLanguage: 'तुमची भाषा निवडा',
    startLearning: 'शिकायला सुरुवात करा',
    lessons: 'धडे',
    dashboard: 'डॅशबोर्ड',
    settings: 'सेटिंग्ज',
    voiceQuestion: 'या धड्याबद्दल मला काहीही विचारा',
    listening: 'ऐकत आहे...',
    processing: 'तुमचा प्रश्न प्रक्रिया करत आहे...',
    offline: 'ऑफलाइन मोड सक्रिय',
    accessibility: 'प्रवेशयोग्यता पर्याय',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState<Language>(languages[0]);

  useEffect(() => {
    const savedLanguage = localStorage.getItem('edubridge-language');
    if (savedLanguage) {
      const lang = languages.find(l => l.code === savedLanguage);
      if (lang) setCurrentLanguage(lang);
    }
  }, []);

  const handleSetLanguage = (language: Language) => {
    setCurrentLanguage(language);
    localStorage.setItem('edubridge-language', language.code);
  };

  const translate = (key: string): string => {
    return translations[currentLanguage.code]?.[key] || translations.en[key] || key;
  };

  return (
    <LanguageContext.Provider value={{
      currentLanguage,
      setCurrentLanguage: handleSetLanguage,
      translate
    }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};