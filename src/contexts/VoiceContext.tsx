import React, { createContext, useContext, useState, useCallback } from 'react';
import { useLanguage } from './LanguageContext';

interface VoiceContextType {
  isListening: boolean;
  isProcessing: boolean;
  isSpeaking: boolean;
  startListening: () => void;
  stopListening: () => void;
  speak: (text: string) => void;
  stopSpeaking: () => void;
  lastTranscript: string;
  isSupported: boolean;
}

const VoiceContext = createContext<VoiceContextType | undefined>(undefined);

export const VoiceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentLanguage } = useLanguage();
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [lastTranscript, setLastTranscript] = useState('');
  const [recognition, setRecognition] = useState<any>(null);

  const isSupported = 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window;

  const initializeRecognition = useCallback(() => {
    if (!isSupported) return null;

    const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
    const recognitionInstance = new SpeechRecognition();

    recognitionInstance.continuous = false;
    recognitionInstance.interimResults = false;
    recognitionInstance.lang = currentLanguage.code === 'en' ? 'en-US' : 
                               currentLanguage.code === 'hi' ? 'hi-IN' :
                               currentLanguage.code === 'bn' ? 'bn-BD' :
                               currentLanguage.code === 'te' ? 'te-IN' :
                               currentLanguage.code === 'ta' ? 'ta-IN' :
                               currentLanguage.code === 'mr' ? 'mr-IN' : 'en-US';

    recognitionInstance.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setLastTranscript(transcript);
      setIsListening(false);
      setIsProcessing(false);
    };

    recognitionInstance.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error);
      setIsListening(false);
      setIsProcessing(false);
    };

    recognitionInstance.onend = () => {
      setIsListening(false);
    };

    return recognitionInstance;
  }, [currentLanguage, isSupported]);

  const startListening = useCallback(() => {
    if (!isSupported) return;

    const recognitionInstance = initializeRecognition();
    if (recognitionInstance) {
      setRecognition(recognitionInstance);
      setIsListening(true);
      setIsProcessing(false);
      setLastTranscript('');
      recognitionInstance.start();
    }
  }, [initializeRecognition, isSupported]);

  const stopListening = useCallback(() => {
    if (recognition) {
      recognition.stop();
      setIsListening(false);
    }
  }, [recognition]);

  const speak = useCallback((text: string) => {
    if ('speechSynthesis' in window) {
      // Stop any ongoing speech
      window.speechSynthesis.cancel();
      
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = currentLanguage.code === 'en' ? 'en-US' : 
                       currentLanguage.code === 'hi' ? 'hi-IN' :
                       currentLanguage.code === 'bn' ? 'bn-BD' :
                       currentLanguage.code === 'te' ? 'te-IN' :
                       currentLanguage.code === 'ta' ? 'ta-IN' :
                       currentLanguage.code === 'mr' ? 'mr-IN' : 'en-US';

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      window.speechSynthesis.speak(utterance);
    }
  }, [currentLanguage]);

  const stopSpeaking = useCallback(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }, []);

  return (
    <VoiceContext.Provider value={{
      isListening,
      isProcessing,
      isSpeaking,
      startListening,
      stopListening,
      speak,
      stopSpeaking,
      lastTranscript,
      isSupported
    }}>
      {children}
    </VoiceContext.Provider>
  );
};

export const useVoice = () => {
  const context = useContext(VoiceContext);
  if (!context) {
    throw new Error('useVoice must be used within a VoiceProvider');
  }
  return context;
};