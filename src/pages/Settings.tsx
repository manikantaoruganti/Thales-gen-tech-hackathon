import React from 'react';
import { Globe, Accessibility, Volume2, Palette, Type, Eye, Zap } from 'lucide-react';
import { useLanguage, languages } from '../contexts/LanguageContext';
import { useAccessibility } from '../contexts/AccessibilityContext';

export const Settings: React.FC = () => {
  const { currentLanguage, setCurrentLanguage, translate } = useLanguage();
  const { settings, updateSettings } = useAccessibility();

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Page Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          {translate('settings')}
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Customize your learning experience with language preferences and accessibility options.
        </p>
      </div>

      {/* Language Settings */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
        <div className="flex items-center space-x-3 mb-6">
          <div className="bg-blue-100 p-2 rounded-lg">
            <Globe className="w-6 h-6 text-blue-600" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900">Language Preferences</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {languages.map((language) => (
            <button
              key={language.code}
              onClick={() => setCurrentLanguage(language)}
              className={`p-4 rounded-lg border-2 transition-all duration-200 text-left hover:shadow-md ${
                currentLanguage.code === language.code
                  ? 'border-blue-500 bg-blue-50 shadow-md'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center space-x-3">
                <span className="text-2xl">{language.flag}</span>
                <div>
                  <h3 className="font-medium text-gray-900">{language.name}</h3>
                  <p className="text-sm text-gray-600">{language.nativeName}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Accessibility Settings */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
        <div className="flex items-center space-x-3 mb-6">
          <div className="bg-purple-100 p-2 rounded-lg">
            <Accessibility className="w-6 h-6 text-purple-600" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900">{translate('accessibility')}</h2>
        </div>

        <div className="space-y-6">
          {/* High Contrast Mode */}
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="bg-gray-200 p-2 rounded">
                <Eye className="w-5 h-5 text-gray-600" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900">High Contrast Mode</h3>
                <p className="text-sm text-gray-600">Enhance visibility with higher color contrast</p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings.highContrast}
                onChange={(e) => updateSettings({ highContrast: e.target.checked })}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>

          {/* Dyslexia-Friendly Font */}
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="bg-gray-200 p-2 rounded">
                <Type className="w-5 h-5 text-gray-600" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900">Dyslexia-Friendly Font</h3>
                <p className="text-sm text-gray-600">Use OpenDyslexic font for better readability</p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings.dyslexiaFont}
                onChange={(e) => updateSettings({ dyslexiaFont: e.target.checked })}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>

          {/* Screen Reader Support */}
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="bg-gray-200 p-2 rounded">
                <Volume2 className="w-5 h-5 text-gray-600" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900">Screen Reader Support</h3>
                <p className="text-sm text-gray-600">Enhanced support for screen reading software</p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings.screenReader}
                onChange={(e) => updateSettings({ screenReader: e.target.checked })}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>

          {/* Reduce Motion */}
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="bg-gray-200 p-2 rounded">
                <Zap className="w-5 h-5 text-gray-600" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900">Reduce Motion</h3>
                <p className="text-sm text-gray-600">Minimize animations and transitions</p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings.reduceMotion}
                onChange={(e) => updateSettings({ reduceMotion: e.target.checked })}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>

          {/* Font Size */}
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-gray-200 p-2 rounded">
                <Palette className="w-5 h-5 text-gray-600" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900">Font Size</h3>
                <p className="text-sm text-gray-600">Adjust text size for better readability</p>
              </div>
            </div>
            <div className="flex space-x-4">
              {[
                { value: 'small', label: 'Small' },
                { value: 'medium', label: 'Medium' },
                { value: 'large', label: 'Large' }
              ].map((size) => (
                <label key={size.value} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="radio"
                    name="fontSize"
                    value={size.value}
                    checked={settings.fontSize === size.value}
                    onChange={(e) => updateSettings({ fontSize: e.target.value as 'small' | 'medium' | 'large' })}
                    className="text-blue-600 focus:ring-blue-500 border-gray-300"
                  />
                  <span className="text-sm text-gray-700">{size.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* App Information */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">About EduBridge AI</h2>
        <div className="space-y-3 text-gray-600">
          <p><strong>Version:</strong> 1.0.0 (Prototype)</p>
          <p><strong>Team:</strong> manikanta_314_0ee8</p>
          <p><strong>Purpose:</strong> Inclusive EdTech solution for multilingual voice-powered learning</p>
          <p><strong>Features:</strong> AI-driven, Multilingual, Offline-friendly, Accessible</p>
          <p className="text-sm text-gray-500 pt-4 border-t border-gray-200">
            This prototype demonstrates the core functionality of EduBridge AI. 
            Real implementation would include actual AI models and extended language support.
          </p>
        </div>
      </div>
    </div>
  );
};