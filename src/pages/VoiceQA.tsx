import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Mic, MicOff, Volume2, VolumeX, ArrowLeft, BookOpen, MessageCircle, Loader } from 'lucide-react';
import { useLesson } from '../contexts/LessonContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useVoice } from '../contexts/VoiceContext';

export const VoiceQA: React.FC = () => {
  const { lessonId } = useParams<{ lessonId: string }>();
  const { getLessonById, updateProgress } = useLesson();
  const { currentLanguage, translate } = useLanguage();
  const { isListening, isProcessing, isSpeaking, startListening, stopListening, speak, stopSpeaking, lastTranscript, isSupported } = useVoice();
  
  const [lesson, setLesson] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState('');
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [isAnswerVisible, setIsAnswerVisible] = useState(false);
  const [conversationHistory, setConversationHistory] = useState<Array<{type: 'question' | 'answer', text: string, timestamp: Date}>>([]);

  useEffect(() => {
    if (lessonId) {
      const foundLesson = getLessonById(lessonId);
      setLesson(foundLesson);
    }
  }, [lessonId, getLessonById]);

  useEffect(() => {
    if (lastTranscript && lesson) {
      handleVoiceQuestion(lastTranscript);
    }
  }, [lastTranscript, lesson]);

  const handleVoiceQuestion = async (question: string) => {
    if (!question.trim()) return;

    setCurrentQuestion(question);
    setIsAnswerVisible(false);

    // Add question to conversation history
    setConversationHistory(prev => [...prev, {
      type: 'question',
      text: question,
      timestamp: new Date()
    }]);

    // Simulate AI processing time
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Generate contextual answer based on lesson content and question
    const answer = generateAnswer(question, lesson, currentLanguage.code);
    setCurrentAnswer(answer);
    setIsAnswerVisible(true);

    // Add answer to conversation history
    setConversationHistory(prev => [...prev, {
      type: 'answer',
      text: answer,
      timestamp: new Date()
    }]);

    // Speak the answer
    speak(answer);

    // Update lesson progress
    updateProgress(lessonId!, Math.min((conversationHistory.length + 2) * 10, 100));
  };

  const generateAnswer = (question: string, lesson: any, languageCode: string) => {
    // Simple AI simulation - in real implementation, this would use actual NLP models
    const questionLower = question.toLowerCase();
    const lessonContent = lesson.content[languageCode] || lesson.content.en;

    // Check if there's a pre-defined answer for this question
    const predefinedAnswer = lesson.questions.find((q: any) => 
      q.language === languageCode && q.question.toLowerCase().includes(questionLower.split(' ')[0])
    );

    if (predefinedAnswer) {
      return predefinedAnswer.answer;
    }

    // Generate contextual answers based on question type
    if (questionLower.includes('what') || questionLower.includes('क्या') || questionLower.includes('কি')) {
      return getWhatAnswer(lessonContent, languageCode);
    } else if (questionLower.includes('how') || questionLower.includes('कैसे') || questionLower.includes('কিভাবে')) {
      return getHowAnswer(lessonContent, languageCode);
    } else if (questionLower.includes('why') || questionLower.includes('क्यों') || questionLower.includes('কেন')) {
      return getWhyAnswer(lessonContent, languageCode);
    } else {
      return getGeneralAnswer(lessonContent, languageCode);
    }
  };

  const getWhatAnswer = (content: string, lang: string) => {
    const answers = {
      en: `Based on this lesson: ${content.substring(0, 100)}... This explains the fundamental concept you asked about.`,
      hi: `इस पाठ के आधार पर: ${content.substring(0, 100)}... यह आपके प्रश्न की मूल अवधारणा को स्पष्ट करता है।`,
      bn: `এই পাঠের ভিত্তিতে: ${content.substring(0, 100)}... এটি আপনার প্রশ্নের মূল ধারণাটি ব্যাখ্যা করে।`,
      te: `ఈ పాఠం ఆధారంగా: ${content.substring(0, 100)}... ఇది మీ ప్రశ్న యొక్క ప్రాథమిక భావనను వివరిస్తుంది।`,
      ta: `இந்த பாடத்தின் அடிப்படையில்: ${content.substring(0, 100)}... இது உங்கள் கேள்வியின் அடிப்படை கருத்தை விளக்குகிறது।`,
      mr: `या पाठावर आधारित: ${content.substring(0, 100)}... हे तुमच्या प्रश्नाची मूलभूत संकल्पना स्पष्ट करते।`
    };
    return answers[lang] || answers.en;
  };

  const getHowAnswer = (content: string, lang: string) => {
    const answers = {
      en: `Here's how it works: The process involves several steps as explained in the lesson content. ${content.substring(0, 80)}...`,
      hi: `यह इस तरह काम करता है: इस प्रक्रिया में कई चरण हैं जैसा कि पाठ में समझाया गया है। ${content.substring(0, 80)}...`,
      bn: `এটি এভাবে কাজ করে: প্রক্রিয়াটিতে পাঠে ব্যাখ্যা করা অনুযায়ী কয়েকটি ধাপ রয়েছে। ${content.substring(0, 80)}...`,
      te: `ఇది ఈ విధంగా పని చేస్తుంది: పాঠంలో వివరించినట్లు ఈ ప్రక్రియలో అనేక దశలు ఉంటాయి। ${content.substring(0, 80)}...`,
      ta: `இது இவ்வாறு செயல்படுகிறது: பாடத்தில் விளக்கப்பட்டுள்ளபடி இந்த செயல்முறையில் பல படிகள் உள்ளன। ${content.substring(0, 80)}...`,
      mr: `हे असे कार्य करते: या प्रक्रियेत पाठात सांगितल्याप्रमाणे अनेक चरण आहेत। ${content.substring(0, 80)}...`
    };
    return answers[lang] || answers.en;
  };

  const getWhyAnswer = (content: string, lang: string) => {
    const answers = {
      en: `The reason is explained in our lesson material. ${content.substring(0, 90)}... This shows why it's important to understand this concept.`,
      hi: `इसका कारण हमारी पाठ सामग्री में समझाया गया है। ${content.substring(0, 90)}... यह दिखाता है कि इस अवधारणा को समझना क्यों महत्वपूर्ण है।`,
      bn: `কারণটি আমাদের পাঠের উপাদানে ব্যাখ্যা করা হয়েছে। ${content.substring(0, 90)}... এটি দেখায় কেন এই ধারণাটি বোঝা গুরুত্বপূর্ণ।`,
      te: `కారణం మా పాఠ్య విషయంలో వివరించబడింది। ${content.substring(0, 90)}... ఈ భావనను అర్థం చేసుకోవడం ఎందుకు ముఖ్యమో ఇది చూపిస్తుంది।`,
      ta: `காரணம் எங்கள் பாட பொருளில் விளக்கப்பட்டுள்ளது। ${content.substring(0, 90)}... இந்த கருத்தை புரிந்துகொள்வது ஏன் முக்கியம் என்பதை இது காட்டுகிறது।`,
      mr: `कारण आमच्या पाठ सामग्रीत स्पष्ट केले आहे। ${content.substring(0, 90)}... ही संकल्पना समजून घेणे का महत्त्वाचे आहे हे दाखवते।`
    };
    return answers[lang] || answers.en;
  };

  const getGeneralAnswer = (content: string, lang: string) => {
    const answers = {
      en: `That's a great question! According to our lesson: ${content.substring(0, 120)}... I hope this helps clarify your understanding.`,
      hi: `यह एक बेहतरीन सवाल है! हमारे पाठ के अनुसार: ${content.substring(0, 120)}... मुझे उम्मीद है कि इससे आपकी समझ स्पष्ट हो जाएगी।`,
      bn: `এটি একটি দুর্দান্ত প্রশ্ন! আমাদের পাঠ অনুযায়ী: ${content.substring(0, 120)}... আমি আশা করি এটি আপনার বোঝাপড়া স্পষ্ট করতে সাহায্য করবে।`,
      te: `ఇది చాలా మంచి ప్రశ్న! మా పాఠం ప్రకారం: ${content.substring(0, 120)}... ఇది మీ అవగాహనను స్పష్టం చేయడంలో సహాయపడుతుందని నేను ఆశిస్తున్నాను।`,
      ta: `இது ஒரு அருமையான கேள்வி! எங்கள் பாடத்தின் படி: ${content.substring(0, 120)}... இது உங்கள் புரிதலை தெளிவுபடுத்த உதவும் என்று நம்புகிறேன்.`,
      mr: `हा एक उत्कृष्ट प्रश्न आहे! आमच्या पाठानुसार: ${content.substring(0, 120)}... मला आशा आहे की यामुळे तुमची समज स्पष्ट होईल।`
    };
    return answers[lang] || answers.en;
  };

  if (!lesson) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <Loader className="w-8 h-8 animate-spin mx-auto mb-4 text-blue-600" />
          <p className="text-gray-600">Loading lesson...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link
            to="/lessons"
            className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
          >
            <ArrowLeft size={20} />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{lesson.title}</h1>
            <p className="text-gray-600">{lesson.description}</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
            {lesson.category}
          </span>
          <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
            {currentLanguage.nativeName}
          </span>
        </div>
      </div>

      {/* Lesson Content */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
        <div className="flex items-center space-x-2 mb-4">
          <BookOpen className="text-blue-600" size={20} />
          <h2 className="text-lg font-semibold text-gray-900">Lesson Content</h2>
        </div>
        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
          {lesson.content[currentLanguage.code] || lesson.content.en}
        </div>
      </div>

      {/* Voice Interaction Section */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-xl shadow-lg p-6 border border-blue-200">
        <div className="text-center mb-6">
          <MessageCircle className="w-8 h-8 text-blue-600 mx-auto mb-2" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Voice Q&A</h2>
          <p className="text-gray-600">{translate('voiceQuestion')}</p>
        </div>

        {!isSupported && (
          <div className="bg-orange-100 border border-orange-300 rounded-lg p-4 mb-6">
            <p className="text-orange-800 text-sm">
              Voice recognition is not supported in your browser. Please use a modern browser like Chrome, Firefox, or Safari for the best experience.
            </p>
          </div>
        )}

        {/* Voice Control Button */}
        <div className="flex justify-center mb-6">
          <button
            onClick={isListening ? stopListening : startListening}
            disabled={!isSupported || isProcessing}
            className={`relative w-20 h-20 rounded-full shadow-lg transition-all duration-200 transform hover:scale-105 ${
              isListening 
                ? 'bg-red-500 hover:bg-red-600 animate-pulse' 
                : 'bg-blue-500 hover:bg-blue-600'
            } ${(!isSupported || isProcessing) ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {isListening ? (
              <MicOff className="w-8 h-8 text-white mx-auto" />
            ) : (
              <Mic className="w-8 h-8 text-white mx-auto" />
            )}
            
            {isListening && (
              <div className="absolute inset-0 rounded-full bg-red-500 animate-ping opacity-75"></div>
            )}
          </button>
        </div>

        {/* Status Messages */}
        <div className="text-center mb-6">
          {isListening && (
            <p className="text-blue-600 font-medium">{translate('listening')}</p>
          )}
          {isProcessing && (
            <p className="text-orange-600 font-medium">{translate('processing')}</p>
          )}
          {!isListening && !isProcessing && (
            <p className="text-gray-500">Click the microphone to ask a question</p>
          )}
        </div>

        {/* Current Question and Answer */}
        {currentQuestion && (
          <div className="space-y-4">
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <div className="flex items-start space-x-3">
                <div className="bg-blue-100 rounded-full p-2">
                  <MessageCircle className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900 mb-1">Your Question:</p>
                  <p className="text-gray-700">{currentQuestion}</p>
                </div>
              </div>
            </div>

            {isAnswerVisible && (
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border border-green-200">
                <div className="flex items-start space-x-3">
                  <div className="bg-green-100 rounded-full p-2">
                    <Volume2 className="w-4 h-4 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-medium text-gray-900">EduBridge AI Answer:</p>
                      <button
                        onClick={isSpeaking ? stopSpeaking : () => speak(currentAnswer)}
                        className="p-1 text-green-600 hover:text-green-700 hover:bg-green-100 rounded transition-colors"
                        title={isSpeaking ? 'Stop speaking' : 'Read aloud'}
                      >
                        {isSpeaking ? <VolumeX size={16} /> : <Volume2 size={16} />}
                      </button>
                    </div>
                    <p className="text-gray-700 leading-relaxed">{currentAnswer}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Conversation History */}
      {conversationHistory.length > 0 && (
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Conversation History</h3>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {conversationHistory.map((item, index) => (
              <div
                key={index}
                className={`p-3 rounded-lg ${
                  item.type === 'question' 
                    ? 'bg-blue-50 border-l-4 border-blue-400' 
                    : 'bg-green-50 border-l-4 border-green-400'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-xs font-medium ${
                    item.type === 'question' ? 'text-blue-600' : 'text-green-600'
                  }`}>
                    {item.type === 'question' ? 'Question' : 'Answer'}
                  </span>
                  <span className="text-xs text-gray-500">
                    {item.timestamp.toLocaleTimeString()}
                  </span>
                </div>
                <p className="text-gray-700 text-sm">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};