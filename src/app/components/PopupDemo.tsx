'use client';

import { useState } from 'react';
import TokenCreationPopup from './TokenCreationPopup';

export default function PopupDemo() {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const handleOpenPopup = () => {
    setIsPopupOpen(true);
  };

  const handleClosePopup = () => {
    setIsPopupOpen(false);
  };

  const handleConfirm = () => {
    alert('Token creation confirmed!');
    setIsPopupOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 flex items-center justify-center p-4">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-white mb-8">Token Creation Popup Demo</h1>
        <button
          onClick={handleOpenPopup}
          className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-full text-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-200 transform hover:scale-105 shadow-lg"
        >
          Open Token Creation Popup
        </button>
        
        <TokenCreationPopup
          isOpen={isPopupOpen}
          onClose={handleClosePopup}
          onConfirm={handleConfirm}
        />
      </div>
    </div>
  );
}
