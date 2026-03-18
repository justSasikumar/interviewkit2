import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { 
  Menu, X, Code2, Database, BookOpen, Award, ChevronRight, Brain, Cpu, Users, Calculator, Book, FileText, Map, Code, LogOut
} from 'lucide-react';
import DSALearningHub from './pages/DSALearningHub';
import PatternWiseProblems from './pages/PatternWiseProblems';
import DSASheet from './pages/DSASheet';
import Aptitude from './pages/Aptitude';
import AllProblems from './pages/AllProblems';
import OOPS from './pages/OOPS';
import SQLLearningPage from './pages/SQLLearningPage';
import SQLHub from './pages/SQLHub';
import CoreSubjectsHub from './pages/CoreSubjectsHub';
import InterviewPath from './pages/InterviewPath';
import CheatSheets from './pages/CheatSheets';
import Login from './pages/Login';
import Subscription from './pages/Subscription';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import { useAuth } from './context/AuthContext';
import { CardLockProvider } from './context/CardLockContext';
import CardModals from './components/CardModals';
import LockedCard from './components/LockedCard';
import { useNavigate } from 'react-router-dom';

function HomePage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleCardClick = (link: string, isExternal: boolean = false) => {
    if (!user) {
      // If not logged in, redirect to login
      window.location.href = '/login';
      return;
    }
    
    // If logged in, proceed with navigation
    if (isExternal) {
      window.open(link, '_blank', 'noopener,noreferrer');
    } else {
      window.location.href = link;
    }
  };

  const navigateToSubscription = () => {
    navigate('/subscription');
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 bg-black/90 backdrop-blur-md border-b border-green-950/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo - Left */}
            <div className="flex items-center">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-green-700 to-green-800 rounded-lg flex items-center justify-center">
                  <Code2 className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-white">Learn from Scracth</span>
              </div>
            </div>

            {/* Mobile menu button - Left side */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-gray-400 hover:text-white p-2"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

            {/* Login/Logout - Top Right - Absolute positioning */}
            <div className="hidden md:flex items-center absolute right-4 top-4">
              {user ? (
                <button
                  onClick={logout}
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  Logout
                </button>
              ) : (
                <Link
                  to="/login"
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  Login
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-black/95 border-t border-green-950/20">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {/* <a href="#featured" className="block px-3 py-2 rounded-md text-base font-medium text-gray-400 hover:text-white hover:bg-green-950/20">Featured</a>
              <a href="#dsa" className="block px-3 py-2 rounded-md text-base font-medium text-gray-400 hover:text-white hover:bg-green-950/20">DSA</a>
              <a href="#lld" className="block px-3 py-2 rounded-md text-base font-medium text-gray-400 hover:text-white hover:bg-green-950/20">LLD</a>
              <a href="#oops" className="block px-3 py-2 rounded-md text-base font-medium text-gray-400 hover:text-white hover:bg-green-950/20">OOPS</a>
              <a href="#core" className="block px-3 py-2 rounded-md text-base font-medium text-gray-400 hover:text-white hover:bg-green-950/20">Core Subjects</a>
              <a href="#aptitude" className="block px-3 py-2 rounded-md text-base font-medium text-gray-400 hover:text-white hover:bg-green-950/20">Aptitude</a> */}
              {user ? (
                <button
                  onClick={logout}
                  className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-white bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800"
                >
                  Logout
                </button>
              ) : (
                <Link 
                  to="/login" 
                  className="block px-3 py-2 rounded-md text-base font-medium text-white bg-gradient-to-r from-green-700 to-green-800 hover:from-green-800 hover:to-green-700"
                >
                  Login
                </Link>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Top Banner */}
      <div className="py-3">
        <div className="text-center text-gray-300 font-light text-lg tracking-wide" style={{ fontFamily: 'Georgia, serif' }}>
          From Zero to Placement Ready — The Complete Interview Preparation Platform.
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-900 to-black py-20 sm:py-24 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-center text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-4 leading-tight">
              Complete Interview Kit
            </h1>
            <div className="text-lg sm:text-xl text-gray-300 mb-8 max-w-3xl overflow-hidden">
              <div 
                className="whitespace-nowrap"
                style={{
                  animation: 'marquee 15s linear infinite',
                  display: 'inline-block'
                }}
              >
                <span className="inline-block">
                  Master Data Structures and Algorithms, System Design, and Core CS Subjects to crack top tech interviews.
                </span>
                <span className="inline-block ml-8">
                  Master Data Structures and Algorithms, System Design, and Core CS Subjects to crack top tech interviews.
                </span>
              </div>
              <style>{`
                @keyframes marquee {
                  0% { transform: translateX(0%); }
                  100% { transform: translateX(-50%); }
                }
              `}</style>
            </div>
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4">
              <a
                href="#featured"
                className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full shadow-sm text-white bg-gradient-to-r from-green-700 to-green-800 hover:from-green-800 hover:to-green-700 transition-all duration-300 transform hover:scale-105"
              >
                Start Learning
              </a>
              <a
                href="#featured"
                className="inline-flex items-center justify-center px-8 py-3 border border-green-800 text-base font-medium rounded-full shadow-sm text-white bg-transparent hover:bg-green-800/20 transition-all duration-300 transform hover:scale-105"
              >
                Explore Features
              </a>
              <a
                href="https://claude.ai/public/artifacts/6df412b4-af9b-4483-b2ed-54767ccbb35d"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-3 border border-green-800 text-base font-medium rounded-full shadow-sm text-white bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 transition-all duration-300 transform hover:scale-105"
              >
                Start Study with Timer
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content - Learning Sections */}
      <main id="featured" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-white mb-8 text-center">Your Learning Path</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <LearningCard
            icon={<Code2 className="w-8 h-8" />}
            title="Data Structures & Algorithms"
            description="Dive deep into DSA concepts and problem-solving."
            color="blue"
            link="/dsa-hub"
            onClick={() => handleCardClick("/dsa-hub", false)}
          />
          <LockedCard cardId="system-design">
            <LearningCard
              icon={<Brain className="w-8 h-8" />}
              title="System Design"
              description="Learn object-oriented design and system design fundamentals."
              color="green"
              link="https://github.com/ashishps1/awesome-low-level-design"
              onClick={() => handleCardClick("https://github.com/ashishps1/awesome-low-level-design", true)}
            />
          </LockedCard>
          
          <LockedCard cardId="oops">
            <LearningCard
              icon={<Cpu className="w-8 h-8" />}
              title="OOPS"
              description="Master object oriented programming concepts."
              color="cyan"
              link="https://claude.ai/public/artifacts/0de2f59b-bcb6-469b-b751-0fdde71fab66"
              onClick={() => handleCardClick("https://claude.ai/public/artifacts/0de2f59b-bcb6-469b-b751-0fdde71fab66", true)}
            />
          </LockedCard>
          
          <LockedCard cardId="sql-data-engineering">
            <LearningCard
              icon={<Database className="w-8 h-8" />}
              title="SQL + Data Engineering"
              description="Practice SQL and database concepts used in interviews."
              color="teal"
              link="/sql-hub"
              onClick={() => handleCardClick("/sql-hub", false)}
            />
          </LockedCard>

          <LearningCard
            icon={<Award className="w-8 h-8" />}
            title="Interview Experiences"
            description="Read and share interview experiences from top companies."
            color="purple"
            link="https://interviewexperiences.in"
            onClick={() => handleCardClick("https://interviewexperiences.in", true)}
          />
          <LockedCard cardId="interview-path">
            <LearningCard
              icon={<Book className="w-8 h-8" />}
              title="Interview Path"
              description="Complete interview processes for top companies - from FAANG to service-based giants."
              color="green"
              link="/interview-path"
              onClick={() => handleCardClick("/interview-path", false)}
            />
          </LockedCard>
          <LearningCard
            icon={<Users className="w-8 h-8" />}
            title="Mock Interviews"
            description="Practice with mock interviews and get feedback."
            color="blue"
            link="https://www.pramp.com"
            onClick={() => handleCardClick("https://www.pramp.com", true)}
          />
          <LockedCard cardId="aptitude-interview-ready">
            <LearningCard
              icon={<Calculator className="w-8 h-8" />}
              title="Aptitude Interview Ready"
              description="Master quantitative aptitude, logical reasoning, and verbal skills."
              color="teal"
              link="/aptitude-interview-ready"
              onClick={() => handleCardClick("/aptitude-interview-ready", false)}
            />
          </LockedCard>
          <LearningCard
            icon={<Calculator className="w-8 h-8" />}
            title="Aptitude Master"
            description="Complete aptitude preparation for all competitive exams."
            color="purple"
            link="/aptitude"
            onClick={() => handleCardClick("/aptitude", false)}
          />
          
          <LockedCard cardId="core-subjects">
            <LearningCard
              icon={<Book className="w-8 h-8" />}
              title="Master Core Subjects"
              description="Comprehensive coverage of computer science fundamentals and core concepts."
              color="green"
              link="/core-subjects"
              onClick={() => handleCardClick("/core-subjects", false)}
            />
          </LockedCard>
          
          {/* New Cards */}
          <LockedCard cardId="resume">
            <LearningCard
              icon={<FileText className="w-8 h-8" />}
              title="Resume"
              description="Build professional resumes and cover letters for job applications."
              color="green"
              link="#"
              onClick={() => alert('Coming Soon!')}
            />
          </LockedCard>
          
          <LockedCard cardId="hr-interview">
            <LearningCard
              icon={<Users className="w-8 h-8" />}
              title="HR Interview"
              description="Prepare for behavioral and HR interview questions."
              color="green"
              link="#"
              onClick={() => alert('Coming Soon!')}
            />
          </LockedCard>
          
          <LockedCard cardId="coding-practice">
            <LearningCard
              icon={<Code className="w-8 h-8" />}
              title="Coding Practice"
              description="Practice coding problems and improve programming skills."
              color="teal"
              link="#"
              onClick={() => alert('Coming Soon!')}
            />
          </LockedCard>
          
          <LockedCard cardId="roadmaps">
            <LearningCard
              icon={<Map className="w-8 h-8" />}
              title="Roadmaps"
              description="Structured learning paths for different tech roles."
              color="green"
              link="#"
              onClick={() => alert('Coming Soon!')}
            />
          </LockedCard>
          
          <LockedCard cardId="projects">
            <LearningCard
              icon={<BookOpen className="w-8 h-8" />}
              title="Projects"
              description="Build real-world projects to showcase your skills."
              color="teal"
              link="#"
              onClick={() => alert('Coming Soon!')}
            />
          </LockedCard>
          
          <LockedCard cardId="cheat-sheets">
            <LearningCard
              icon={<FileText className="w-8 h-8" />}
              title="Cheat Sheets"
              description="Quick reference guides and interview cheat sheets."
              color="pink"
              link="/cheat-sheets"
              onClick={() => handleCardClick("/cheat-sheets", false)}
            />
          </LockedCard>
        </div>
      </main>

      {/* Professional Footer */}
      <footer className="bg-black border-t border-green-950/30 text-white py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-bold mb-4 text-green-800">p2p</h3>
              <p className="text-gray-400 text-sm">Your one-stop solution for cracking technical interviews.</p>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-4 text-green-800">Quick Links</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-green-800 text-sm transition-colors">DSA Sheet</a></li>
                <li><a href="#" className="text-gray-400 hover:text-green-800 text-sm transition-colors">System Design</a></li>
                <li><a href="#" className="text-gray-400 hover:text-green-800 text-sm transition-colors">Company Problems</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-4 text-green-800">Contact Us</h3>
              <p className="text-gray-400 text-sm">Email: info@interviewkit.com</p>
              <p className="text-gray-400 text-sm">Phone: +1 (123) 456-7890</p>
            </div>
          </div>
          <div className="border-t border-green-950/30 mt-8 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2026 p2p. Follow and get benefited from our updates.</p>
          </div>
        </div>
      </footer>

      {/* Card Modals */}
      <CardModals onNavigateToSubscription={navigateToSubscription} />
    </div>
  );
}

interface LearningCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: 'blue' | 'purple' | 'cyan' | 'teal' | 'pink' | 'green';
  link?: string; // Optional link for navigation
  onClick?: () => void; // Optional onClick handler
}

function LearningCard({ icon, title, description, color, link, onClick }: LearningCardProps) {
  let bgColorClass = '';
  let textColorClass = '';
  let hoverBgClass = '';
  let gradientFrom = '';
  let gradientTo = '';

  // All colors will now use green variations with black background
  switch (color) {
    case 'blue':
    case 'purple':
    case 'cyan':
    case 'teal':
    case 'pink':
    case 'green':
    default:
      bgColorClass = 'bg-green-950/20';
      textColorClass = 'text-green-800';
      hoverBgClass = 'hover:bg-green-950/30';
      gradientFrom = 'from-green-700';
      gradientTo = 'to-green-800';
      break;
  }

  const cardContent = (
    <div className="p-6 flex-1 flex flex-col items-center text-center">
      <div className={`inline-flex p-3 rounded-lg ${bgColorClass} ${textColorClass} mb-4`}>
        {icon}
      </div>
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-gray-300 leading-relaxed mb-4 text-center">{description}</p>
    </div>
  );

  const isExternalLink = link && (link.startsWith('http') || link.startsWith('https'));

  return (
    <div className={`bg-gray-900/50 backdrop-blur-sm rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-green-950/30 flex flex-col hover:-translate-y-1 ${hoverBgClass}`}>
      {onClick ? (
        <div onClick={onClick} className="flex flex-col flex-1 cursor-pointer">
          {cardContent}
          <div className="p-6 pt-0">
            <button
              className={`block w-full bg-gradient-to-r ${gradientFrom} ${gradientTo} text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2`}
            >
              <span>View Details</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col flex-1">
          {cardContent}
          <div className="p-6 pt-0">
            <button
              className={`block w-full bg-gradient-to-r ${gradientFrom} ${gradientTo} text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2`}
            >
              <span>View Details</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <CardLockProvider>
        <Router>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/subscription" element={<Subscription />} />
            <Route path="/dsa-hub" element={
              <ProtectedRoute>
                <CardLockProvider>
                  <DSALearningHub />
                </CardLockProvider>
              </ProtectedRoute>
            } />
            <Route path="/pattern-wise" element={
              <ProtectedRoute>
                <PatternWiseProblems />
              </ProtectedRoute>
            } />
            <Route path="/dsa-sheet" element={
              <ProtectedRoute>
                <DSASheet />
              </ProtectedRoute>
            } />
            <Route path="/aptitude" element={
              <ProtectedRoute>
                <Aptitude />
              </ProtectedRoute>
            } />
            <Route path="/all-problems" element={
              <ProtectedRoute>
                <AllProblems />
              </ProtectedRoute>
            } />
            <Route path="/oops" element={
              <ProtectedRoute>
                <OOPS />
              </ProtectedRoute>
            } />
            <Route path="/sql-learning" element={
              <ProtectedRoute>
                <SQLLearningPage />
              </ProtectedRoute>
            } />
            <Route path="/sql-hub" element={
              <ProtectedRoute>
                <SQLHub />
              </ProtectedRoute>
            } />
            <Route path="/core-subjects" element={
              <ProtectedRoute>
                <CoreSubjectsHub />
              </ProtectedRoute>
            } />
            <Route path="/interview-path" element={
              <ProtectedRoute>
                <InterviewPath />
              </ProtectedRoute>
            } />
            <Route path="/cheat-sheets" element={
              <ProtectedRoute>
                <CheatSheets />
              </ProtectedRoute>
            } />
          </Routes>
        </Router>
      </CardLockProvider>
    </AuthProvider>
  );
}

export default App;
