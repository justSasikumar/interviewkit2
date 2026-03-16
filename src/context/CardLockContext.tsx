import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface CardLockContextType {
  isCardLocked: (cardId: string) => boolean;
  unlockCard: (cardId: string) => void;
  showSubscribeModal: (cardId: string) => void;
  showAdminModal: (cardId: string) => void;
  subscribeModalCard: string | null;
  adminModalCard: string | null;
  closeModals: () => void;
}

const CardLockContext = createContext<CardLockContextType | undefined>(undefined);

export const useCardLock = () => {
  const context = useContext(CardLockContext);
  if (context === undefined) {
    throw new Error('useCardLock must be used within a CardLockProvider');
  }
  return context;
};

interface CardLockProviderProps {
  children: ReactNode;
}

// Define which cards should be locked by default
const LOCKED_CARDS = [
  'system-design',
  'oops', 
  'sql-data-engineering',
  'sql-hub',
  'interview-path',
  'resume',
  'hr-interview',
  'coding-practice',
  'roadmaps',
  'projects',
  'cheat-sheets',
  'core-subjects',
  'dsa-revision-guide',
  'quick-revision-dsa',
  'all-problems',
  'aptitude-interview-ready'
];

// Define admin key
const ADMIN_KEY = 'interviewkit@2027';

export const CardLockProvider: React.FC<CardLockProviderProps> = ({ children }) => {
  const [unlockedCards, setUnlockedCards] = useState<Set<string>>(new Set());
  const [subscribeModalCard, setSubscribeModalCard] = useState<string | null>(null);
  const [adminModalCard, setAdminModalCard] = useState<string | null>(null);

  // Load unlocked cards from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('unlockedCards');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setUnlockedCards(new Set(parsed));
      } catch (error) {
        console.error('Error parsing unlocked cards:', error);
      }
    }
  }, []);

  // Save unlocked cards to localStorage whenever they change
  useEffect(() => {
    if (unlockedCards.size > 0) {
      localStorage.setItem('unlockedCards', JSON.stringify(Array.from(unlockedCards)));
    }
  }, [unlockedCards]);

  const isCardLocked = (cardId: string): boolean => {
    return LOCKED_CARDS.includes(cardId) && !unlockedCards.has(cardId);
  };

  const unlockCard = (cardId: string) => {
    setUnlockedCards(prev => new Set(prev).add(cardId));
  };

  const showSubscribeModal = (cardId: string) => {
    setSubscribeModalCard(cardId);
  };

  const showAdminModal = (cardId: string) => {
    setAdminModalCard(cardId);
  };

  const closeModals = () => {
    setSubscribeModalCard(null);
    setAdminModalCard(null);
  };

  const value = {
    isCardLocked,
    unlockCard,
    showSubscribeModal,
    showAdminModal,
    subscribeModalCard,
    adminModalCard,
    closeModals
  };

  return (
    <CardLockContext.Provider value={value}>
      {children}
    </CardLockContext.Provider>
  );
};

export { ADMIN_KEY };
