import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe, Settings, Accessibility, Wifi, WifiOff } from 'lucide-react';
import { useLanguage, languages } from '../contexts/LanguageContext';
import { useAccessibility } from '../contexts/AccessibilityContext';

export const Header: React.FC = () => {
  const { currentLanguage, setCurrentLanguage, translate } = useLanguage();
  const { isAccessibilityEnabled } = useAccessibility();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false);
  const [isOffline] = useState(false); // Simulated offline status

  const navigationItems = [
    { path: '/', label: 'Home', key: 'home' },
    { path: '/lessons', label: translate('lessons'), key: 'lessons' },
    { path: '/dashboard', label: translate('dashboard'), key: 'dashboard' },
    { path: '/settings', label: translate('settings'), key: 'settings' },
  ];

  return (
    <header className="bg-white shadow-lg border-b-2 border-blue-100">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-2 rounded-lg shadow-md">
              <div className="w-6 h-6 bg-white rounded flex items-center justify-center">
                <span className="text-blue-600 font-bold text-sm">E</span>
              </div>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">EduBridge AI</h1>
              <p className="text-xs text-gray-500">Voice-Powered Learning</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            {navigationItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  location.pathname === item.path
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Status Indicators and Controls */}
          <div className="flex items-center space-x-3">
            {/* Offline Status */}
            <div className={`flex items-center space-x-1 px-2 py-1 rounded-md text-xs font-medium ${
              isOffline 
                ? 'bg-orange-100 text-orange-700' 
                : 'bg-green-100 text-green-700'
            }`}>
              {isOffline ? <WifiOff size={12} /> : <Wifi size={12} />}
              <span>{isOffline ? translate('offline') : 'Online'}</span>
            </div>

            {/* Accessibility Indicator */}
            {isAccessibilityEnabled && (
              <div className="flex items-center space-x-1 px-2 py-1 bg-purple-100 text-purple-700 rounded-md text-xs font-medium">
                <Accessibility size={12} />
                <span>A11y</span>
              </div>
            )}

            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => setIsLanguageDropdownOpen(!isLanguageDropdownOpen)}
                className="flex items-center space-x-2 px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
              >
                <Globe size={16} />
                <span className="text-sm font-medium">{currentLanguage.flag}</span>
                <span className="hidden sm:inline text-sm">{currentLanguage.code.toUpperCase()}</span>
              </button>

              {isLanguageDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 z-50">
                  <div className="py-1">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          setCurrentLanguage(lang);
                          setIsLanguageDropdownOpen(false);
                        }}
                        className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 flex items-center space-x-3 ${
                          currentLanguage.code === lang.code ? 'bg-blue-50 text-blue-700' : ''
                        }`}
                      >
                        <span className="text-lg">{lang.flag}</span>
                        <div>
                          <div className="font-medium">{lang.name}</div>
                          <div className="text-xs text-gray-500">{lang.nativeName}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Settings Link */}
            <Link
              to="/settings"
              className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
              title={translate('settings')}
            >
              <Settings size={18} />
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="space-y-2">
              {navigationItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`block px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    location.pathname === item.path
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </div>

      {/* Close dropdown when clicking outside */}
      {isLanguageDropdownOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsLanguageDropdownOpen(false)}
        />
      )}
    </header>
  );
};