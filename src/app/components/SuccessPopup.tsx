'use client';

import React from 'react';
import Image from 'next/image';
import styles from '../styles/Popup.module.css';

interface SuccessPopupProps {
  isOpen: boolean;
  onClose: () => void;
  onPrimaryClick: () => void;
  onSecondaryClick: () => void;
}

const SuccessPopup: React.FC<SuccessPopupProps> = ({
  isOpen,
  onClose,
  onPrimaryClick,
  onSecondaryClick
}) => {
  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={`${styles.popup} ${styles.small}`} onClick={(e) => e.stopPropagation()}>
        {/* Success Icon */}
        <div className="relative w-20 h-20 sm:w-28 sm:h-28 flex items-center justify-center">
          <Image
            src="/Icon.png"
            alt="Success Icon"
            width={112}
            height={112}
            priority
            className="w-20 h-20 sm:w-28 sm:h-28"
          />
        </div>

        {/* Title and Description */}
        <div className="flex flex-col justify-center items-center py-2 sm:py-3 gap-2 sm:gap-3 w-full max-w-[352px] flex-1">
          <h2 className="w-full font-['Manrope'] font-semibold text-lg sm:text-xl leading-tight sm:leading-6 text-white m-0 text-center px-2">
            Token Created Successfully!
          </h2>
          <p className="w-full font-['Manrope'] font-normal text-sm sm:text-base leading-relaxed sm:leading-5 text-center text-gray-400 m-0 px-2">
            Congrats! Your token has been deployed onchain.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center p-0 gap-3 sm:gap-4 w-full max-w-[352px]">
          <button
            className="flex flex-row justify-center items-center px-4 sm:px-5 py-2 gap-2 sm:gap-2.5 w-full sm:w-[168px] h-9 bg-[#1F1F22] text-[#E0E0E0] rounded-[90px] border-none cursor-pointer font-['Manrope'] font-semibold text-sm sm:text-base leading-relaxed sm:leading-5 transition-all duration-200 hover:bg-[#2D2D31]"
            onClick={onSecondaryClick}
          >
            View Token List
          </button>
          <button
            className="flex flex-row justify-center items-center px-4 sm:px-5 py-2 gap-2 sm:gap-2.5 w-full sm:w-[168px] h-9 bg-[#0E3263] text-white rounded-[90px] border-none cursor-pointer font-['Manrope'] font-semibold text-sm sm:text-base leading-relaxed sm:leading-5 transition-all duration-200 hover:bg-[#0E4A8C]"
            onClick={onPrimaryClick}
          >
            Go to Admin Page
          </button>
        </div>
      </div>
    </div>
  );
};

export default SuccessPopup;
