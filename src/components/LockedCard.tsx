import React from 'react';
import { Lock, MoreVertical } from 'lucide-react';
import { useCardLock } from '../context/CardLockContext';

interface LockedCardProps {
  children: React.ReactNode;
  cardId: string;
  className?: string;
  onClick?: () => void; // Added onClick prop
}

const LockedCard: React.FC<LockedCardProps> = ({ children, cardId, className = '', onClick }) => {
  const { isCardLocked, showSubscribeModal, showAdminModal } = useCardLock();

  const handleCardClick = (e: React.MouseEvent) => {
    console.log('=== LOCKED CARD CLICK DEBUG ===');
    console.log('Card ID:', cardId);
    console.log('Is card locked:', isCardLocked(cardId));
    
    // Always prevent default behavior first
    e.preventDefault();
    e.stopPropagation();
    
    if (isCardLocked(cardId)) {
      // Card is locked - show subscribe modal, DON'T navigate
      console.log('Card is locked, showing subscribe modal, BLOCKING navigation');
      showSubscribeModal(cardId);
      return;
    }
    
    // If card is unlocked, let parent handle the click
    if (onClick) {
      console.log('Card is unlocked, allowing navigation');
      onClick();
    }
  };

  const handleAdminClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    showAdminModal(cardId);
  };

  return (
    <div className={`relative ${className}`}>
      {/* Card Content - Add pointer-events-none for locked cards */}
      <div
        onClick={handleCardClick}
        className={isCardLocked(cardId) ? "cursor-pointer pointer-events-none" : ""}
      >
        {children}
      </div>

      {/* Lock Overlay - Always show lock symbol on locked cards */}
      {isCardLocked(cardId) && (
        <>
          {/* Blur Overlay */}
          <div className="absolute inset-0 bg-black/20 backdrop-blur-sm rounded-xl pointer-events-none" />
          
          {/* Lock Symbol */}
          <div className="absolute top-3 right-3 pointer-events-auto">
            <div className="bg-black/70 backdrop-blur-sm rounded-full p-2 flex items-center space-x-2">
              <Lock className="w-4 h-4 text-white" />
              <span className="text-white text-xs font-medium ml-2">Locked</span>
            </div>
          </div>

          {/* Admin Menu - Always show three dots on locked cards */}
          <div className="absolute top-2 right-2 pointer-events-auto">
            <div 
              className="bg-blue-600/90 backdrop-blur-sm rounded-full p-1.5 hover:bg-blue-700 transition-colors cursor-pointer group"
              onClick={handleAdminClick}
              title="Admin Access"
            >
              <MoreVertical className="w-4 h-4 text-white" />
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default LockedCard;
