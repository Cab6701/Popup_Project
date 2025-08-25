'use client';

import React from 'react';
import Image from 'next/image';

interface TransactionSuccessPopupProps {
  isOpen: boolean;
  onClose: () => void;
  onViewExplorer: () => void;
  onDone: () => void;
}

const TransactionSuccessPopup: React.FC<TransactionSuccessPopupProps> = ({
  isOpen,
  onClose,
  onViewExplorer,
  onDone
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-2 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[400px] min-h-[380px] sm:min-h-[420px] bg-[#0D0D0E] border-2 border-[#1F1F22] rounded-xl sm:rounded-2xl shadow-[0px_0px_32px_rgba(11,5,16,0.2)] flex flex-col items-center p-3 sm:p-4 md:p-6 gap-3 sm:gap-4 md:gap-6 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Success Icon with layered circles */}
        <div className="relative w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 flex items-center justify-center mt-2 sm:mt-0">
          <Image
            src="/Icon.png"
            alt="Success Icon"
            width={112}
            height={112}
            priority
            className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28"
          />
        </div>

        {/* Title and Description */}
        <div className="flex flex-col justify-center items-center py-1 sm:py-2 md:py-3 gap-2 sm:gap-3 w-full max-w-[352px] flex-1 px-2">
          <h2 className="w-full font-['Inter'] font-semibold text-base sm:text-lg md:text-xl leading-tight sm:leading-[26px] text-white text-center m-0">
            Transaction Successful
          </h2>
          <p className="w-full font-['Inter'] font-normal text-xs sm:text-sm md:text-base leading-relaxed sm:leading-[22px] text-center text-[#7C7C7C] m-0">
            You've committed <span className="font-semibold">250 AWE</span> to Shark world. Please wait until the fundraising ends. You will receive the allocated <span className="font-semibold">178.979 SHARK</span> or be refunded if the fundraising is unsuccessful.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center p-0 gap-2 sm:gap-3 md:gap-4 w-full max-w-[352px] mb-1 sm:mb-2 md:mb-0">
          <button
            className="flex flex-row justify-center items-center px-3 sm:px-4 md:px-5 py-2 gap-2 sm:gap-2.5 w-full sm:w-[168px] h-9 sm:h-10 bg-[#1F1F22] text-[#E0E0E0] rounded-[90px] border-none cursor-pointer font-['Inter'] font-semibold text-xs sm:text-sm leading-[18px] transition-all duration-200 hover:bg-[#2D2D31] sm:flex-1"
            onClick={onViewExplorer}
          >
            View on Explorer
          </button>
          <button
            className="flex flex-row justify-center items-center px-3 sm:px-4 md:px-5 py-2 gap-2 sm:gap-2.5 w-full sm:w-[168px] h-9 sm:h-10 bg-[#0E3263] text-white rounded-[90px] border-none cursor-pointer font-['Inter'] font-semibold text-xs sm:text-sm leading-[18px] transition-all duration-200 hover:bg-[#0E4A8C] sm:flex-1"
            onClick={onDone}
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

export default TransactionSuccessPopup;
