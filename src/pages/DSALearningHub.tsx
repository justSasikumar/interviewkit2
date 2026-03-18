import { Code2, BookOpen, ChevronRight, ExternalLink, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import BackToKit from '../components/BackToKit';
import LockedCard from '../components/LockedCard';
import CardModals from '../components/CardModals';
import { CardLockProvider } from '../context/CardLockContext';
import { useNavigate } from 'react-router-dom';
import { useCardLock } from '../context/CardLockContext';

function DSALearningHub() {
  const navigate = useNavigate();
  const { isCardLocked } = useCardLock();

  console.log('=== DSA HUB DEBUG ===');
  console.log('DSA Revision Guide locked:', isCardLocked('dsa-revision-guide'));
  console.log('Quick Revision locked:', isCardLocked('quick-revision-dsa'));
  console.log('All Problems locked:', isCardLocked('all-problems'));

  const navigateToSubscription = () => {
    navigate('/subscription');
  };

  return (
    <CardLockProvider>
      <div className="min-h-screen bg-black">
        <BackToKit />
      
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-40 bg-black/90 backdrop-blur-md border-b border-green-950/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-green-700 to-green-800 rounded-lg flex items-center justify-center">
                  <Code2 className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-white">DSA Learning Hub</span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-slate-600">DSA learning HUb</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-900 to-black py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Complete DSA KIT
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Master Data Structures and Algorithms with structured learning paths and comprehensive problem sets.
          </p>
        </div>
      </section>

      {/* Learning Cards Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* DSA Revision Guide Card */}
          <LockedCard cardId="dsa-revision-guide">
            <a
              href="https://claude.ai/public/artifacts/4b05e0db-229c-4f8a-9623-5a9ce514bb88"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gray-900/50 backdrop-blur-sm rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-green-950/30 flex flex-col hover:-translate-y-1 group"
            >
              <div className="p-6 flex-1">
                <div className="inline-flex p-3 rounded-lg bg-green-950/20 text-green-800 mb-4">
                  <Code2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">DSA Revision Guide</h3>
                <p className="text-sm text-gray-500 mb-3 font-medium">Revise Most Important</p>
                <p className="text-gray-300 leading-relaxed text-sm">DSA Concepts</p>
              </div>
              <div className="p-6 pt-0">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-green-800 font-medium">External Platform</span>
                  <div className="flex items-center text-green-800">
                    <span className="text-sm font-semibold mr-1">Start Learning</span>
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </a>
          </LockedCard>

          {/* Data Structures & Algorithms Card */}
          <LockedCard cardId="quick-revision-dsa">
            <a
              href="https://claude.ai/public/artifacts/71471c24-12e7-4829-a5bd-394ca5e00bcf"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gray-900/50 backdrop-blur-sm rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-green-950/30 flex flex-col hover:-translate-y-1 group"
            >
              <div className="p-6 flex-1">
                <div className="inline-flex p-3 rounded-lg bg-green-950/20 text-green-800 mb-4">
                  <Code2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Quick Revision of DSA</h3>
                <p className="text-sm text-gray-500 mb-3 font-medium">in 10 days!</p>
              </div>
              <div className="p-6 pt-0">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-green-800 font-medium">External Platform</span>
                  <div className="flex items-center text-green-800">
                    <span className="text-sm font-semibold mr-1">Start Learning</span>
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </a>
          </LockedCard>

          {/* DSA Card */}
          <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-green-950/30 flex flex-col hover:-translate-y-1">
            <div className="p-6 flex-1">
              <div className="inline-flex p-3 rounded-lg bg-green-950/20 text-green-800 mb-4">
                <BookOpen className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">DSA</h3>
              <p className="text-gray-300 leading-relaxed">
                Learn Data Structures and Algorithms from basics to advanced using the structured A2Z roadmap.
              </p>
            </div>
            <div className="p-6 pt-0">
              <a
                href="https://takeuforward.org/dsa/strivers-a2z-sheet-learn-dsa-a-to-z"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-gradient-to-r from-green-700 to-green-800 hover:from-green-800 hover:to-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
              >
                <span>Start Learning</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* All Problems Card */}
          <LockedCard cardId="all-problems">
            <a
              href="https://claude.ai/public/artifacts/b2140c7e-2ca6-4c30-8432-76ec050f15e8"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gray-900/50 backdrop-blur-sm rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-green-950/30 flex flex-col hover:-translate-y-1 group"
            >
              <div className="p-6 flex-1">
                <div className="inline-flex p-3 rounded-lg bg-green-950/20 text-green-800 mb-4">
                  <BookOpen className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">All Problems</h3>
                <p className="text-gray-300 leading-relaxed">
                  Premium + Company Specific Problems with 1037+ curated problems across all DSA topics.
                </p>
              </div>
              <div className="p-6 pt-0">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-green-800 font-medium">External Platform</span>
                  <div className="flex items-center text-green-800">
                    <span className="text-sm font-semibold mr-1">Browse Problems</span>
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </a>
          </LockedCard>

          {/* Learn DSA Visually Card */}
          <a
            href="https://algomaster.io/practice/dsa-patterns"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gray-900/50 backdrop-blur-sm rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-green-950/30 flex flex-col hover:-translate-y-1 group"
          >
            <div className="p-6 flex-1">
              <div className="inline-flex p-3 rounded-lg bg-green-950/20 text-green-800 mb-4">
                <Eye className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Learn DSA Visually & Solve Problems with Patterns</h3>
              <p className="text-sm text-gray-500 mb-3 font-medium">Master Data Structures & Algorithms visually using problem-solving patterns.</p>
              <p className="text-gray-300 leading-relaxed text-sm">
                Visual learning approach with pattern-based problem solving. Understand complex algorithms through intuitive visualizations and systematic patterns.
              </p>
            </div>
            <div className="p-6 pt-0">
              <div className="flex items-center justify-between">
                <span className="text-xs text-green-800 font-medium">External Resource</span>
                <div className="flex items-center text-green-800">
                  <span className="text-sm font-semibold mr-1">Visit Platform</span>
                  <ExternalLink className="w-4 h-4" />
                </div>
              </div>
            </div>
          </a>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-black border-t border-green-950/30 text-white py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-gray-400 text-sm">
            <p>&copy; 2026 Interview Kit. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Card Modals */}
      <CardModals onNavigateToSubscription={navigateToSubscription} />
      </div>
    </CardLockProvider>
  );
}

export default DSALearningHub;
