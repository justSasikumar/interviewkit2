import { Link } from 'react-router-dom';
import { 
  BookOpen, 
  Target, 
  Award, 
  MessageSquare, 
  Users, 
  Zap, 
  ChevronRight,
  TrendingUp
} from 'lucide-react';

function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <div className="flex justify-center mb-8">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-xl">
                <Zap className="w-12 h-12 text-white" />
              </div>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              complete Interview kit
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
              Master DSA and crack top tech interviews with comprehensive problem sets and structured learning paths
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Link
                to="/dsa-sheet"
                className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                <BookOpen className="w-5 h-5 mr-2" />
                Start DSA
              </Link>
              <Link
                to="/company-problems"
                className="inline-flex items-center justify-center px-8 py-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 border border-gray-200 dark:border-gray-700"
              >
                <Target className="w-5 h-5 mr-2" />
                Company Problems
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">1000+</div>
                <div className="text-gray-600 dark:text-gray-400">Problems</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-green-600 dark:text-green-400 mb-2">16</div>
                <div className="text-gray-600 dark:text-gray-400">Topics</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-purple-600 dark:text-purple-400 mb-2">12</div>
                <div className="text-gray-600 dark:text-gray-400">Companies</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-orange-600 dark:text-orange-400 mb-2">50K+</div>
                <div className="text-gray-600 dark:text-gray-400">Students</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Cards Section */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Everything You Need to Succeed
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Comprehensive preparation platform with structured learning paths and real interview problems
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* DSA Sheet Card */}
            <Link
              to="/dsa-sheet"
              className="group bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-2xl p-8 border border-blue-200 dark:border-blue-800 hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-14 h-14 bg-blue-500 rounded-xl flex items-center justify-center shadow-lg">
                  <BookOpen className="w-8 h-8 text-white" />
                </div>
                <ChevronRight className="w-6 h-6 text-blue-500 group-hover:translate-x-2 transition-transform duration-300" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                DSA Sheet
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                Complete DSA sheet with 180+ problems organized by topic. Track your progress and solve problems in order.
              </p>
              <div className="flex items-center text-blue-600 dark:text-blue-400 font-semibold">
                <span>Start Learning</span>
                <ChevronRight className="w-4 h-4 ml-1" />
              </div>
            </Link>

            {/* System Design Card */}
            <div className="group bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-2xl p-8 border border-green-200 dark:border-green-800 hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 opacity-75 cursor-not-allowed">
              <div className="flex items-center justify-between mb-6">
                <div className="w-14 h-14 bg-green-500 rounded-xl flex items-center justify-center shadow-lg">
                  <TrendingUp className="w-8 h-8 text-white" />
                </div>
                <ChevronRight className="w-6 h-6 text-green-500" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                System Design
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                Learn system design fundamentals and prepare for design interviews with real-world scenarios.
              </p>
              <div className="flex items-center text-green-600 dark:text-green-400 font-semibold">
                <span>Coming Soon</span>
              </div>
            </div>

            {/* Core CS Subjects Card */}
            <div className="group bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-2xl p-8 border border-purple-200 dark:border-purple-800 hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 opacity-75 cursor-not-allowed">
              <div className="flex items-center justify-between mb-6">
                <div className="w-14 h-14 bg-purple-500 rounded-xl flex items-center justify-center shadow-lg">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <ChevronRight className="w-6 h-6 text-purple-500" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                Core CS Subjects
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                Master computer science fundamentals including OS, DBMS, CN, and more.
              </p>
              <div className="flex items-center text-purple-600 dark:text-purple-400 font-semibold">
                <span>Coming Soon</span>
              </div>
            </div>

            {/* Company Specific Problems Card */}
            <Link
              to="/company-problems"
              className="group bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 rounded-2xl p-8 border border-orange-200 dark:border-orange-800 hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-14 h-14 bg-orange-500 rounded-xl flex items-center justify-center shadow-lg">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <ChevronRight className="w-6 h-6 text-orange-500 group-hover:translate-x-2 transition-transform duration-300" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                Company Specific Problems
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                Practice problems asked by top companies like Google, Amazon, Microsoft, and more.
              </p>
              <div className="flex items-center text-orange-600 dark:text-orange-400 font-semibold">
                <span>Explore Problems</span>
                <ChevronRight className="w-4 h-4 ml-1" />
              </div>
            </Link>

            {/* Interview Experiences Card */}
            <div className="group bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 rounded-2xl p-8 border border-red-200 dark:border-red-800 hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 opacity-75 cursor-not-allowed">
              <div className="flex items-center justify-between mb-6">
                <div className="w-14 h-14 bg-red-500 rounded-xl flex items-center justify-center shadow-lg">
                  <MessageSquare className="w-8 h-8 text-white" />
                </div>
                <ChevronRight className="w-6 h-6 text-red-500" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                Interview Experiences
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                Learn from real interview experiences and tips from candidates who got into top companies.
              </p>
              <div className="flex items-center text-red-600 dark:text-red-400 font-semibold">
                <span>Coming Soon</span>
              </div>
            </div>

            {/* Mock Interviews Card */}
            <div className="group bg-gradient-to-br from-indigo-50 to-indigo-100 dark:from-indigo-900/20 dark:to-indigo-800/20 rounded-2xl p-8 border border-indigo-200 dark:border-indigo-800 hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 opacity-75 cursor-not-allowed">
              <div className="flex items-center justify-between mb-6">
                <div className="w-14 h-14 bg-indigo-500 rounded-xl flex items-center justify-center shadow-lg">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <ChevronRight className="w-6 h-6 text-indigo-500" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                Mock Interviews
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                Practice with mock interviews and get real-time feedback to improve your performance.
              </p>
              <div className="flex items-center text-indigo-600 dark:text-indigo-400 font-semibold">
                <span>Coming Soon</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Why Choose Interview Hub?
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Platform designed by experts to help you crack your dream company
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <BookOpen className="w-8 h-8 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                Structured Learning
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Problems organized by topic and difficulty with clear learning paths
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="w-8 h-8 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                Progress Tracking
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Track your progress and see improvement over time with detailed analytics
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/30 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Target className="w-8 h-8 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                Company Specific
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Practice problems specifically asked by your target companies
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
