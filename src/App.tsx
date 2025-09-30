import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Header } from './components/Header';
import { HomePage } from './pages/HomePage';
import { LessonSelection } from './pages/LessonSelection';
import { VoiceQA } from './pages/VoiceQA';
import { Dashboard } from './pages/Dashboard';
import { Settings } from './pages/Settings';
import { LanguageProvider } from './contexts/LanguageContext';
import { AccessibilityProvider } from './contexts/AccessibilityContext';
import { LessonProvider } from './contexts/LessonContext';
import { VoiceProvider } from './contexts/VoiceContext';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Initialize app data
    const initializeApp = async () => {
      // Simulate loading time for offline models and data
      await new Promise(resolve => setTimeout(resolve, 2000));
      setIsLoading(false);
    };

    initializeApp();
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Loading EduBridge AI</h2>
          <p className="text-gray-600">Initializing offline models and lesson packs...</p>
        </div>
      </div>
    );
  }

  return (
    <AccessibilityProvider>
      <LanguageProvider>
        <LessonProvider>
          <VoiceProvider>
            <Router>
              <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
                <Header />
                <main className="container mx-auto px-4 py-8">
                  <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/lessons" element={<LessonSelection />} />
                    <Route path="/voice-qa/:lessonId" element={<VoiceQA />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/settings" element={<Settings />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                  </Routes>
                </main>
              </div>
            </Router>
          </VoiceProvider>
        </LessonProvider>
      </LanguageProvider>
    </AccessibilityProvider>
  );
}

export default App;