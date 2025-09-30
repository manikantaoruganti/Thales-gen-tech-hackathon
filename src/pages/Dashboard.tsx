import React from 'react';
import { BarChart3, BookOpen, Clock, Star, TrendingUp, Award } from 'lucide-react';
import { useLesson } from '../contexts/LessonContext';
import { useLanguage } from '../contexts/LanguageContext';

export const Dashboard: React.FC = () => {
  const { lessons, userProgress } = useLesson();
  const { translate } = useLanguage();

  const completedLessons = Object.values(userProgress).filter(progress => progress === 100).length;
  const inProgressLessons = Object.values(userProgress).filter(progress => progress > 0 && progress < 100).length;
  const totalProgress = Object.values(userProgress).reduce((sum, progress) => sum + progress, 0);
  const averageProgress = userProgress && Object.keys(userProgress).length > 0 
    ? totalProgress / Object.keys(userProgress).length 
    : 0;

  const recentActivities = lessons
    .filter(lesson => userProgress[lesson.id] > 0)
    .map(lesson => ({
      ...lesson,
      progress: userProgress[lesson.id],
      lastActivity: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000)
    }))
    .sort((a, b) => b.lastActivity.getTime() - a.lastActivity.getTime())
    .slice(0, 5);

  const stats = [
    {
      title: 'Lessons Completed',
      value: completedLessons,
      icon: <BookOpen className="w-6 h-6" />,
      color: 'bg-green-500',
      textColor: 'text-green-600'
    },
    {
      title: 'In Progress',
      value: inProgressLessons,
      icon: <Clock className="w-6 h-6" />,
      color: 'bg-blue-500',
      textColor: 'text-blue-600'
    },
    {
      title: 'Average Progress',
      value: `${Math.round(averageProgress)}%`,
      icon: <BarChart3 className="w-6 h-6" />,
      color: 'bg-purple-500',
      textColor: 'text-purple-600'
    },
    {
      title: 'Learning Streak',
      value: '7 days',
      icon: <Star className="w-6 h-6" />,
      color: 'bg-orange-500',
      textColor: 'text-orange-600'
    }
  ];

  const achievements = [
    { title: 'First Steps', description: 'Started your first lesson', earned: completedLessons > 0, icon: '🎯' },
    { title: 'Dedicated Learner', description: 'Completed 3 lessons', earned: completedLessons >= 3, icon: '📚' },
    { title: 'Voice Master', description: 'Used voice interaction 10 times', earned: inProgressLessons > 0, icon: '🎤' },
    { title: 'Multilingual', description: 'Learned in multiple languages', earned: true, icon: '🌍' }
  ];

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          {translate('dashboard')}
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Track your learning progress and achievements across all subjects and languages.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <div className={`${stat.color} p-3 rounded-lg text-white`}>
                {stat.icon}
              </div>
              <TrendingUp className="w-5 h-5 text-green-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</p>
              <p className="text-sm text-gray-600">{stat.title}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Progress Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Activities */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
          <div className="flex items-center space-x-2 mb-6">
            <Clock className="text-blue-600" size={20} />
            <h2 className="text-xl font-semibold text-gray-900">Recent Activities</h2>
          </div>
          
          <div className="space-y-4">
            {recentActivities.length > 0 ? recentActivities.map((activity, index) => (
              <div key={index} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900">{activity.title}</h3>
                  <p className="text-sm text-gray-600">{activity.category}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {activity.lastActivity.toLocaleDateString()}
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-gray-900">{activity.progress}%</div>
                  <div className="w-16 bg-gray-200 rounded-full h-2 mt-1">
                    <div 
                      className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${activity.progress}%` }}
                    />
                  </div>
                </div>
              </div>
            )) : (
              <p className="text-gray-500 text-center py-8">
                Start learning to see your activities here!
              </p>
            )}
          </div>
        </div>

        {/* Achievements */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
          <div className="flex items-center space-x-2 mb-6">
            <Award className="text-purple-600" size={20} />
            <h2 className="text-xl font-semibold text-gray-900">Achievements</h2>
          </div>
          
          <div className="space-y-4">
            {achievements.map((achievement, index) => (
              <div 
                key={index} 
                className={`flex items-center space-x-4 p-3 rounded-lg transition-all duration-200 ${
                  achievement.earned 
                    ? 'bg-green-50 border border-green-200' 
                    : 'bg-gray-50 border border-gray-200 opacity-60'
                }`}
              >
                <div className="text-2xl">{achievement.icon}</div>
                <div className="flex-1">
                  <h3 className={`font-medium ${achievement.earned ? 'text-gray-900' : 'text-gray-500'}`}>
                    {achievement.title}
                  </h3>
                  <p className={`text-sm ${achievement.earned ? 'text-gray-600' : 'text-gray-400'}`}>
                    {achievement.description}
                  </p>
                </div>
                {achievement.earned && (
                  <div className="text-green-600">
                    <Award size={18} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Detailed Progress */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
        <div className="flex items-center space-x-2 mb-6">
          <BarChart3 className="text-indigo-600" size={20} />
          <h2 className="text-xl font-semibold text-gray-900">Lesson Progress</h2>
        </div>
        
        <div className="space-y-4">
          {lessons.map((lesson) => {
            const progress = userProgress[lesson.id] || 0;
            return (
              <div key={lesson.id} className="flex items-center space-x-4">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-medium text-gray-900">{lesson.title}</h3>
                    <span className="text-sm text-gray-600">{progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-300 ${
                        progress === 100 ? 'bg-green-500' : 
                        progress > 0 ? 'bg-blue-500' : 'bg-gray-300'
                      }`}
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <div className="flex items-center space-x-4 mt-2">
                    <span className="text-xs text-gray-500">{lesson.category}</span>
                    <span className="text-xs text-gray-500">{lesson.difficulty}</span>
                    <span className="text-xs text-gray-500">{lesson.duration} min</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};