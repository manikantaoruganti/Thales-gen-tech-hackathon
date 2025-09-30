import React from 'react';
import { Link } from 'react-router-dom';
import { PlayCircle, Mic, Globe, Accessibility, BookOpen, BarChart3, Zap } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export const HomePage: React.FC = () => {
  const { translate } = useLanguage();

  const features = [
    {
      icon: <Mic className="w-8 h-8" />,
      title: 'Voice Interaction',
      description: 'Ask questions naturally in your preferred language',
      color: 'bg-blue-500'
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: 'Multilingual Support',
      description: 'Learn in Hindi, Bengali, Telugu, Tamil, Marathi, and English',
      color: 'bg-green-500'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Offline First',
      description: 'Continue learning even without internet connection',
      color: 'bg-purple-500'
    },
    {
      icon: <Accessibility className="w-8 h-8" />,
      title: 'Accessibility',
      description: 'Designed for learners with different needs and abilities',
      color: 'bg-orange-500'
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: 'Interactive Lessons',
      description: 'Engaging content across multiple subjects',
      color: 'bg-indigo-500'
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: 'Progress Tracking',
      description: 'Monitor your learning journey and achievements',
      color: 'bg-pink-500'
    }
  ];

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center py-12">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-6">
            <Zap className="w-4 h-4 mr-2" />
            AI-Powered • Voice-First • Multilingual
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            {translate('welcome')}
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-2xl mx-auto">
            Breaking language barriers and making quality education accessible to everyone across India through AI-powered voice interaction and offline learning.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/lessons"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200"
            >
              <PlayCircle className="w-5 h-5 mr-2" />
              {translate('startLearning')}
            </Link>
            
            <Link
              to="/dashboard"
              className="inline-flex items-center px-8 py-4 bg-white text-gray-700 font-semibold rounded-lg border-2 border-gray-200 shadow-md hover:shadow-lg hover:border-gray-300 transition-all duration-200"
            >
              <BarChart3 className="w-5 h-5 mr-2" />
              View Progress
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Innovative Learning Features
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Experience the future of education with our comprehensive set of AI-powered tools designed for inclusive learning.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 group hover:-translate-y-2"
            >
              <div className={`${feature.color} w-16 h-16 rounded-lg flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform duration-200`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl text-white">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-12">Making Education Accessible</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">6+</div>
              <div className="text-blue-100">Languages Supported</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">100%</div>
              <div className="text-blue-100">Offline Capable</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">∞</div>
              <div className="text-blue-100">Accessibility First</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center py-16">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to Start Learning?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Join thousands of learners who are already experiencing the future of education with EduBridge AI.
          </p>
          
          <Link
            to="/lessons"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-green-500 to-teal-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200"
          >
            <BookOpen className="w-5 h-5 mr-2" />
            Explore Lessons
          </Link>
        </div>
      </section>
    </div>
  );
};