import React, { useState, useEffect } from 'react';
import { useCardLock, ADMIN_KEY } from '../context/CardLockContext';
import { Lock, X, Key, CreditCard } from 'lucide-react';

interface CardModalsProps {
  onNavigateToSubscription?: () => void;
}

const CardModals: React.FC<CardModalsProps> = ({ onNavigateToSubscription }) => {
  const { subscribeModalCard, adminModalCard, closeModals, unlockCard } = useCardLock();
  const [adminKey, setAdminKey] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  // Remove the useEffect that was clearing modals on mount
  // useEffect(() => {
  //   closeModals();
  //   
  //   // Also clear on window focus (when user comes back from another tab)
  //   const handleFocus = () => {
  //     closeModals();
  //   };
  //   
  //   window.addEventListener('focus', handleFocus);
  //   
  //   return () => {
  //     window.removeEventListener('focus', handleFocus);
  //   };
  // }, []);

  const handleAdminKeySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    if (adminKey === ADMIN_KEY) {
      if (adminModalCard) {
        unlockCard(adminModalCard);
        setSuccess(true);
        setTimeout(() => {
          closeModals();
          setAdminKey('');
          setSuccess(false);
        }, 1500);
      }
    } else {
      setError('Invalid admin key. Please try again.');
    }
  };

  const handleSubscribeClick = () => {
    console.log('Upgrade button clicked, closing modal...');
    
    // Force immediate modal close and state reset
    closeModals();
    setError('');
    setAdminKey('');
    setSuccess(false);
    
    // Direct to the specified Claude AI link immediately
    window.open('https://claude.ai/public/artifacts/e345af00-53fd-485d-b1c8-bcaf3000bf28', '_blank', 'noopener,noreferrer');
  };

  const getCardName = (cardId: string): string => {
    const cardNames: { [key: string]: string } = {
      'system-design': 'System Design',
      'oops': 'OOPS',
      'sql-data-engineering': 'SQL + Data Engineering',
      'sql-hub': 'SQL Hub',
      'interview-path': 'Interview Path',
      'resume': 'Resume',
      'hr-interview': 'HR Interview',
      'coding-practice': 'Coding Practice',
      'roadmaps': 'Roadmaps',
      'projects': 'Projects',
      'cheat-sheets': 'Cheat Sheets',
      'core-subjects': 'Master Core Subjects',
      'dsa-revision-guide': 'DSA Revision Guide',
      'quick-revision-dsa': 'Quick Revision of DSA',
      'all-problems': 'All Problems',
      'aptitude-interview-ready': 'Aptitude Interview Ready'
    };
    return cardNames[cardId] || cardId;
  };

  return (
    <>
      {/* Debug Info */}
      {subscribeModalCard && (
        <div className="fixed top-4 left-4 bg-yellow-500 text-black p-2 z-50 text-xs">
          DEBUG: Modal for {subscribeModalCard} is showing
        </div>
      )}
      
      {/* Subscribe Modal */}
      {subscribeModalCard && (
        <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 border border-green-950/30 rounded-2xl p-8 max-w-md w-full relative">
            <button
              onClick={closeModals}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            
            <div className="flex items-center justify-center w-16 h-16 bg-red-900/20 border border-red-800/30 rounded-full mb-6 mx-auto">
              <Lock className="w-8 h-8 text-red-500" />
            </div>
            
            <h3 className="text-2xl font-bold text-white text-center mb-4">
              Upgrade to Continue
            </h3>
            
            <p className="text-gray-300 text-center mb-6">
              This content is only available for premium subscribers. Upgrade your plan to access <span className="text-green-400 font-semibold">{getCardName(subscribeModalCard)}</span> and all other premium features.
            </p>
            
            <div className="space-y-3">
              <button
                onClick={handleSubscribeClick}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-green-700 to-green-800 text-white font-semibold py-3 px-6 rounded-lg hover:from-green-800 hover:to-green-700 transition-all duration-300 transform hover:scale-105"
              >
                <CreditCard className="w-5 h-5" />
                Upgrade to Continue
              </button>
              
              <button
                onClick={closeModals}
                className="w-full bg-gray-800 text-gray-300 font-medium py-3 px-6 rounded-lg hover:bg-gray-700 transition-colors"
              >
                Maybe Later
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Admin Key Modal */}
      {adminModalCard && (
        <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 border border-green-950/30 rounded-2xl p-8 max-w-md w-full relative">
            <button
              onClick={closeModals}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            
            <div className="flex items-center justify-center w-16 h-16 bg-blue-900/20 border border-blue-800/30 rounded-full mb-6 mx-auto">
              <Key className="w-8 h-8 text-blue-500" />
            </div>
            
            <h3 className="text-2xl font-bold text-white text-center mb-4">
              Admin Access
            </h3>
            
            <p className="text-gray-300 text-center mb-6">
              Enter admin key to unlock <span className="text-green-400 font-semibold">{getCardName(adminModalCard)}</span>
            </p>
            
            {!success ? (
              <form onSubmit={handleAdminKeySubmit} className="space-y-4">
                <div>
                  <input
                    type="password"
                    value={adminKey}
                    onChange={(e) => setAdminKey(e.target.value)}
                    placeholder="Enter admin key"
                    className="w-full bg-gray-800 border border-green-950/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-700 focus:border-transparent"
                    autoFocus
                  />
                </div>
                
                {error && (
                  <div className="text-red-400 text-sm text-center">
                    {error}
                  </div>
                )}
                
                <div className="space-y-3">
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-700 to-blue-800 text-white font-semibold py-3 px-6 rounded-lg hover:from-blue-800 hover:to-blue-700 transition-all duration-300 transform hover:scale-105"
                  >
                    Unlock Content
                  </button>
                  
                  <button
                    type="button"
                    onClick={closeModals}
                    className="w-full bg-gray-800 text-gray-300 font-medium py-3 px-6 rounded-lg hover:bg-gray-700 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-900/20 border border-green-800/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h4 className="text-xl font-semibold text-white mb-2">Successfully Unlocked!</h4>
                <p className="text-gray-300">
                  {getCardName(adminModalCard)} is now accessible.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default CardModals;
