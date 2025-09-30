import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Lesson {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration: number; // in minutes
  topics: string[];
  content: {
    en: string;
    hi: string;
    bn: string;
    te: string;
    ta: string;
    mr: string;
  };
  questions: Array<{
    question: string;
    answer: string;
    language: string;
  }>;
}

const sampleLessons: Lesson[] = [
  {
    id: 'basic-math-1',
    title: 'Basic Addition',
    description: 'Learn fundamental addition concepts',
    category: 'Mathematics',
    difficulty: 'beginner',
    duration: 15,
    topics: ['Addition', 'Numbers', 'Basic Math'],
    content: {
      en: 'Addition is combining two or more numbers to get their total. For example, 2 + 3 = 5.',
      hi: 'जोड़ना दो या अधिक संख्याओं को मिलाकर उनका कुल प्राप्त करना है। उदाहरण के लिए, 2 + 3 = 5।',
      bn: 'যোগ হলো দুই বা ততোধিক সংখ্যাকে মিলিয়ে তাদের মোট পাওয়া। উদাহরণস্বরূপ, ২ + ৩ = ৫।',
      te: 'కూడిక అంటే రెండు లేదా అంతకంటే ఎక్కువ సంఖ్యలను కలిపి వాటి మొత్తాన్ని పొందడం. ఉదాహరణకు, 2 + 3 = 5.',
      ta: 'கூட்டல் என்பது இரண்டு அல்லது அதற்கு மேற்பட்ட எண்களை சேர்த்து அவற்றின் மொத்தத்தை பெறுவது. உदาहरணम், 2 + 3 = 5.',
      mr: 'बेरीज म्हणजे दोन किंवा अधिक संख्या एकत्र करून त्यांची एकूण संख्या मिळवणे. उदाहरणार्थ, 2 + 3 = 5.',
    },
    questions: [
      {
        question: 'What is 5 plus 3?',
        answer: '5 plus 3 equals 8. When we add 5 and 3 together, we get 8.',
        language: 'en'
      },
      {
        question: '5 और 3 को जोड़ने से क्या होता है?',
        answer: '5 और 3 को जोड़ने से 8 होता है। जब हम 5 और 3 को एक साथ जोड़ते हैं, तो हमें 8 मिलता है।',
        language: 'hi'
      }
    ]
  },
  {
    id: 'science-plants',
    title: 'Plant Life Cycle',
    description: 'Understanding how plants grow and reproduce',
    category: 'Science',
    difficulty: 'intermediate',
    duration: 25,
    topics: ['Plants', 'Life Cycle', 'Biology'],
    content: {
      en: 'Plants have a life cycle that includes germination, growth, reproduction, and death. Seeds contain the embryo of a new plant.',
      hi: 'पौधों का जीवन चक्र होता है जिसमें अंकुरण, वृद्धि, प्रजनन और मृत्यु शामिल है। बीजों में नए पौधे का भ्रूण होता है।',
      bn: 'উদ্ভিদের একটি জীবনচক্র রয়েছে যার মধ্যে অঙ্কুরোদগম, বৃদ্ধি, প্রজনন এবং মৃত্যু অন্তর্ভুক্ত। বীজে নতুন উদ্ভিদের ভ্রূণ থাকে।',
      te: 'మొక్కలకు జీవిత చక్రం ఉంటుంది, ఇందులో మొలకలు, పెరుగుట, పునరుత్పత్తి మరియు మరణం ఉంటాయి. విత్తనాలలో కొత్త మొక్క యొక్క పిండం ఉంటుంది.',
      ta: 'தாவரங்களுக்கு ஒரு வாழ்க்கை சுழற்சி உள்ளது, இதில் முளைத்தல், வளர்ச்சி, இனப்பெருக்கம் மற்றும் மரணம் ஆகியவை அடங்கும். விதைகளில் புதிய தாவரத்தின் கரு உள்ளது.',
      mr: 'वनस्पतींचे जीवनचक्र असते ज्यात अंकुरण, वाढ, प्रजनन आणि मृत्यू यांचा समावेश होतो। बियांमध्ये नवीन वनस्पतीचा गर्भ असतो.',
    },
    questions: [
      {
        question: 'What are the stages of plant growth?',
        answer: 'The stages of plant growth are: seed germination, seedling development, vegetative growth, flowering, fruit formation, and seed production.',
        language: 'en'
      }
    ]
  },
  {
    id: 'english-grammar',
    title: 'Sentence Structure',
    description: 'Learn basic sentence formation and grammar rules',
    category: 'English',
    difficulty: 'beginner',
    duration: 20,
    topics: ['Grammar', 'Sentences', 'Language'],
    content: {
      en: 'A sentence is a group of words that expresses a complete thought. Every sentence needs a subject and a predicate.',
      hi: 'वाक्य शब्दों का समूह है जो एक पूर्ण विचार व्यक्त करता है। हर वाक्य में विषय और विधेय की आवश्यकता होती है।',
      bn: 'বাক্য হলো শব্দের একটি গ্রুপ যা একটি সম্পূর্ণ ভাব প্রকাশ করে। প্রতিটি বাক্যের একটি উদ্দেশ্য এবং একটি বিধেয় প্রয়োজন।',
      te: 'వాక్యం అనేది పదాల సమూహం, ఇది పూర్తి ఆలోచనను వ్యక్తపరుస్తుంది. ప్రతి వాక్యానికి కర్త మరియు క్రియ అవసరం.',
      ta: 'வாக்கியம் என்பது வார்த்தைகளின் குழுவாகும், இது முழுமையான கருத்தை வெளிப்படுத்துகிறது. ஒவ்வொரு வாக்கியத்திற்கும் ஒரு பொருள் மற்றும் செயல் தேவை.',
      mr: 'वाक्य हा शब्दांचा समूह आहे जो संपूर्ण विचार व्यक्त करतो. प्रत्येक वाक्यास कर्ता आणि क्रियापद आवश्यक असते.',
    },
    questions: [
      {
        question: 'What makes a complete sentence?',
        answer: 'A complete sentence needs a subject (who or what) and a predicate (what they do or are). For example: "The dog runs."',
        language: 'en'
      }
    ]
  }
];

interface LessonContextType {
  lessons: Lesson[];
  currentLesson: Lesson | null;
  setCurrentLesson: (lesson: Lesson | null) => void;
  getLessonById: (id: string) => Lesson | undefined;
  userProgress: Record<string, number>;
  updateProgress: (lessonId: string, progress: number) => void;
}

const LessonContext = createContext<LessonContextType | undefined>(undefined);

export const LessonProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lessons] = useState<Lesson[]>(sampleLessons);
  const [currentLesson, setCurrentLesson] = useState<Lesson | null>(null);
  const [userProgress, setUserProgress] = useState<Record<string, number>>({});

  useEffect(() => {
    const savedProgress = localStorage.getItem('edubridge-progress');
    if (savedProgress) {
      setUserProgress(JSON.parse(savedProgress));
    }
  }, []);

  const getLessonById = (id: string) => {
    return lessons.find(lesson => lesson.id === id);
  };

  const updateProgress = (lessonId: string, progress: number) => {
    const newProgress = { ...userProgress, [lessonId]: progress };
    setUserProgress(newProgress);
    localStorage.setItem('edubridge-progress', JSON.stringify(newProgress));
  };

  return (
    <LessonContext.Provider value={{
      lessons,
      currentLesson,
      setCurrentLesson,
      getLessonById,
      userProgress,
      updateProgress
    }}>
      {children}
    </LessonContext.Provider>
  );
};

export const useLesson = () => {
  const context = useContext(LessonContext);
  if (!context) {
    throw new Error('useLesson must be used within a LessonProvider');
  }
  return context;
};