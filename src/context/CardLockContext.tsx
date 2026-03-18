import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useAuth } from './AuthContext';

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
  'dsa-revision-guide',
  'quick-revision-dsa',
  'all-problems',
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
  'aptitude-interview-ready'
];

// Define admin key
const ADMIN_KEY = 'interviewkit@2027';

export const CardLockProvider: React.FC<CardLockProviderProps> = ({ children }) => {
  const { user } = useAuth();
  const [unlockedCards, setUnlockedCards] = useState<Set<string>>(new Set());
  const [subscribeModalCard, setSubscribeModalCard] = useState<string | null>(null);
  const [adminModalCard, setAdminModalCard] = useState<string | null>(null);

  // Get user-specific localStorage key
  const getUserStorageKey = () => {
    if (!user) return 'unlockedCards_guest';
    return `unlockedCards_${user.email || user.uid}`;
  };

  // Load unlocked cards from localStorage on mount or user change
  useEffect(() => {
    // Clean up old global storage key (migration from old implementation)
    const oldGlobalKey = 'unlockedCards';
    if (localStorage.getItem(oldGlobalKey)) {
      localStorage.removeItem(oldGlobalKey);
    }

    const storageKey = getUserStorageKey();
    const stored = localStorage.getItem(storageKey);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setUnlockedCards(new Set(parsed));
      } catch (error) {
        console.error('Error parsing unlocked cards:', error);
      }
    } else {
      // Reset unlocked cards for guest or new user
      setUnlockedCards(new Set());
    }
  }, [user]); // Reload when user changes

  // Save unlocked cards to localStorage whenever they change
  useEffect(() => {
    const storageKey = getUserStorageKey();
    if (unlockedCards.size > 0) {
      localStorage.setItem(storageKey, JSON.stringify(Array.from(unlockedCards)));
    } else {
      // Remove storage key if no unlocked cards
      localStorage.removeItem(storageKey);
    }
  }, [unlockedCards, user]); // Save when unlocked cards or user changes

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
