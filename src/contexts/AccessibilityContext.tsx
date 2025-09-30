import React, { createContext, useContext, useState, useEffect } from 'react';

interface AccessibilitySettings {
  highContrast: boolean;
  dyslexiaFont: boolean;
  screenReader: boolean;
  fontSize: 'small' | 'medium' | 'large';
  reduceMotion: boolean;
}

interface AccessibilityContextType {
  settings: AccessibilitySettings;
  updateSettings: (newSettings: Partial<AccessibilitySettings>) => void;
  isAccessibilityEnabled: boolean;
}

const defaultSettings: AccessibilitySettings = {
  highContrast: false,
  dyslexiaFont: false,
  screenReader: false,
  fontSize: 'medium',
  reduceMotion: false,
};

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export const AccessibilityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<AccessibilitySettings>(defaultSettings);

  useEffect(() => {
    const savedSettings = localStorage.getItem('edubridge-accessibility');
    if (savedSettings) {
      setSettings({ ...defaultSettings, ...JSON.parse(savedSettings) });
    }
  }, []);

  useEffect(() => {
    // Apply accessibility settings to document
    document.documentElement.classList.toggle('high-contrast', settings.highContrast);
    document.documentElement.classList.toggle('dyslexia-font', settings.dyslexiaFont);
    document.documentElement.classList.toggle('reduce-motion', settings.reduceMotion);
    document.documentElement.setAttribute('data-font-size', settings.fontSize);
    
    localStorage.setItem('edubridge-accessibility', JSON.stringify(settings));
  }, [settings]);

  const updateSettings = (newSettings: Partial<AccessibilitySettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  const isAccessibilityEnabled = Object.values(settings).some(value => 
    typeof value === 'boolean' ? value : value !== 'medium'
  );

  return (
    <AccessibilityContext.Provider value={{
      settings,
      updateSettings,
      isAccessibilityEnabled
    }}>
      {children}
    </AccessibilityContext.Provider>
  );
};

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider');
  }
  return context;
};