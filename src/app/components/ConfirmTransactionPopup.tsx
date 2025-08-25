'use client';

import React from 'react';
import Image from 'next/image';

interface ConfirmTransactionPopupProps {
  isOpen: boolean;
  onClose: () => void;
  onCancel: () => void;
  onProcess: () => void;
}

const ConfirmTransactionPopup: React.FC<ConfirmTransactionPopupProps> = ({
  isOpen,
  onClose,
  onCancel,
  onProcess
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-2 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[400px] bg-[#0D0D0E] border-2 border-[#1F1F22] rounded-xl sm:rounded-2xl shadow-[0px_0px_32px_rgba(11,5,16,0.2)] flex flex-col items-end p-4 sm:p-6 gap-2 sm:gap-3 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 sm:top-6 sm:right-6 w-6 h-6 flex items-center justify-center text-[#E0E0E0] hover:text-white transition-colors"
        >
          <div className="w-3.5 h-3.5 border-1.5 border-current rotate-45"></div>
        </button>

        {/* Title */}
        <div className="w-full flex flex-col justify-center items-center py-2 sm:py-3 gap-4 sm:gap-6">
          <h2 className="w-full font-['Messina Sans'] font-semibold text-lg sm:text-xl leading-tight sm:leading-[26px] text-white text-center px-2">
            Confirm Transaction
          </h2>

          <p className="w-full font-['Messina Sans'] font-light text-sm sm:text-base leading-relaxed sm:leading-[22px] text-center text-[#7C7C7C] px-2">
            You're about to buy LMN.
          </p>
        </div>

        {/* Transaction Details */}
        <div className="w-full flex flex-col gap-3 sm:gap-3.5 px-2">
          {/* You'll Send */}
          <div className="flex flex-row justify-between items-center w-full">
            <span className="font-['Messina Sans'] font-light text-sm sm:text-base leading-relaxed sm:leading-[22px] text-[#8F9393]">
              You'll Send
            </span>
            <div className="flex flex-row items-center gap-2">
              <span className="font-['Messina Sans'] font-semibold text-sm sm:text-base leading-relaxed sm:leading-[22px] text-white">
                ~ 0.1 ETH
              </span>
              <div className="w-5 h-5 sm:w-6 sm:h-6 bg-[#627EEA] rounded-full flex items-center justify-center">
                <Image
                  src="/eth-icon.png"
                  alt="ETH"
                  width={16}
                  height={16}
                  className="w-3 h-3 sm:w-4 sm:h-4"
                />
              </div>
            </div>
          </div>

          {/* Total Receive */}
          <div className="flex flex-row justify-between items-center w-full">
            <span className="font-['Messina Sans'] font-light text-sm sm:text-base leading-relaxed sm:leading-[22px] text-[#8F9393]">
              Total Receive
            </span>
            <div className="flex flex-row items-center gap-2">
              <span className="font-['Messina Sans'] font-semibold text-sm sm:text-base leading-relaxed sm:leading-[22px] text-white">
                ~ 178.979 SHARK
              </span>
              <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full overflow-hidden">
                <Image
                  src="/avatar.png"
                  alt="SHARK"
                  width={24}
                  height={24}
                  className="w-5 h-5 sm:w-6 sm:h-6 rounded-full"
                />
              </div>
            </div>
          </div>

          {/* Exchange Ratio */}
          <div className="flex flex-row justify-between items-center w-full">
            <span className="font-['Messina Sans'] font-light text-sm sm:text-base leading-relaxed sm:leading-[22px] text-[#8F9393]">
              Exchange Ratio
            </span>
            <span className="font-['Messina Sans'] font-light text-sm sm:text-base leading-relaxed sm:leading-[22px] text-[#8F9393]">
              1 ETH = 450.89 SHARK
            </span>
          </div>

          {/* Estimate Gas Fee */}
          <div className="flex flex-row justify-between items-center w-full">
            <span className="font-['Messina Sans'] font-light text-sm sm:text-base leading-relaxed sm:leading-[22px] text-[#8F9393]">
              Estimate Gas Fee
            </span>
            <span className="font-['Messina Sans'] font-light text-sm sm:text-base leading-relaxed sm:leading-[22px] text-[#8F9393]">
              0.00063 ETH
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="w-full flex flex-col sm:flex-row items-center gap-3 sm:gap-4 mt-2 sm:mt-0">
          <button
            onClick={onCancel}
            className="flex flex-row justify-center items-center px-4 sm:px-5 py-2 gap-2 sm:gap-2.5 w-full h-10 bg-[#1F1F22] text-[#E0E0E0] rounded-[90px] border-none cursor-pointer font-['Messina Sans'] font-semibold text-sm leading-[18px] transition-all duration-200 hover:bg-[#2D2D31]"
          >
            Cancel
          </button>
          <button
            onClick={onProcess}
            className="flex flex-row justify-center items-center px-4 sm:px-5 py-2 gap-2 sm:gap-2.5 w-full h-10 bg-[#0E3263] text-white rounded-[90px] border-none cursor-pointer font-['Messina Sans'] font-semibold text-sm leading-[18px] transition-all duration-200 hover:bg-[#0E4A8C]"
          >
            Process
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmTransactionPopup;
