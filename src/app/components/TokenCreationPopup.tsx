'use client';

import { useState } from 'react';
import Image from 'next/image';

interface TokenCreationPopupProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export default function TokenCreationPopup({ isOpen, onClose, onConfirm }: TokenCreationPopupProps) {
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  if (!isOpen) return null;

  const handleConfirm = () => {
    if (agreedToTerms) {
      onConfirm();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="relative mx-4 w-full max-w-md rounded-2xl border-2 border-dashed border-[color:var(--color-popup-border)] bg-[color:var(--color-popup-bg)] p-6 shadow-2xl shadow-[color:var(--color-popup-shadow)]/20">
        {/* Header with Icon */}
        <div className="mb-6 flex flex-col items-center">
                    <div className="relative mb-4 h-28 w-28">
            {/* Background circles */}
            <div className="absolute inset-0 rounded-full bg-[color:var(--color-purple-light)] opacity-20 shadow-inner"></div>
            <div className="absolute inset-2 rounded-full bg-[color:var(--color-purple-medium)] opacity-40"></div>
            <div className="absolute inset-4 rounded-full bg-[color:var(--color-purple-dark)]"></div>
            
            {/* Success icon with checkmark */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-16 w-16 rounded-full border-4 border-white flex items-center justify-center">
                <svg 
                  className="w-8 h-8 text-white" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={3} 
                    d="M5 13l4 4L19 7" 
                  />
                </svg>
              </div>
            </div>
          </div>

          <h2 className="mb-3 text-center text-2xl font-semibold text-[color:var(--color-text-primary)]">
            Confirm Token Creation
          </h2>

          <p className="text-center text-sm text-[color:var(--color-text-secondary)] leading-relaxed">
            You're about to launch your token. Once deployed, this action cannot be undone.
          </p>
        </div>

        {/* Total Supply */}
        <div className="mb-6 flex items-center justify-between">
          <span className="text-base font-semibold text-[color:var(--color-text-muted)]">Total Supply</span>
          <span className="text-base font-semibold text-[color:var(--color-text-primary)]">100,000,000,000 $LMN</span>
        </div>

        {/* Token Card */}
        <div className="mb-6 rounded-xl border border-[color:var(--color-card-border)] bg-gradient-to-br from-[color:var(--color-card-bg)]/80 to-[#393F38]/30 p-3 backdrop-blur-sm">
          <div className="flex items-center gap-4">
            {/* Token Icon */}
            <div className="relative h-20 w-20 flex-shrink-0">
              <div className="h-full w-full rounded-lg border border-dashed border-[color:var(--color-purple-light)]/50 bg-[color:var(--color-purple-dark)] p-2">
                <Image
                  src="/avatar.png"
                  alt="LAMOON Token"
                  fill
                  className="rounded object-cover"
                />
              </div>
            </div>

            {/* Token Details */}
            <div className="flex-1 min-w-0">
              <div className="mb-2 flex items-center gap-2">
                <h3 className="text-base font-semibold text-[color:var(--color-text-accent)]">LAMOON</h3>
                <span className="text-sm text-[color:var(--color-text-muted)]">#LMN</span>
              </div>
              <p className="text-xs text-[color:var(--color-text-muted)] leading-relaxed">
                Lamoon is a next-generation crypto project designed to bring calm, clarity, and confidence to the blockchain...
              </p>
            </div>
          </div>
        </div>

        {/* Terms Checkbox */}
        <div className="mb-6 flex items-center gap-2">
          <input
            type="checkbox"
            id="terms"
            checked={agreedToTerms}
            onChange={(e) => setAgreedToTerms(e.target.checked)}
            className="h-6 w-6 rounded border-2 border-[color:var(--color-card-border)] bg-transparent text-[color:var(--color-blue-dark)] focus:ring-2 focus:ring-[color:var(--color-purple-dark)] focus:ring-offset-2 focus:ring-offset-[color:var(--color-popup-bg)]"
          />
          <label htmlFor="terms" className="text-sm text-[color:var(--color-text-accent)]">
            I agree with the{' '}
            <button className="underline hover:text-white transition-colors">
              Terms of service
            </button>
          </label>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
                  <button
          onClick={onClose}
          className="flex-1 rounded-full bg-[color:var(--color-gray-dark)] px-5 py-2 text-base font-semibold text-[color:var(--color-text-accent)] transition-colors hover:bg-[color:var(--color-gray-hover)] focus:outline-none focus:ring-2 focus:ring-[color:var(--color-purple-dark)] focus:ring-offset-2 focus:ring-offset-[color:var(--color-popup-bg)]"
        >
          Cancel
        </button>
        <button
          onClick={handleConfirm}
          disabled={!agreedToTerms}
          className="flex-1 rounded-full bg-[color:var(--color-blue-dark)] px-5 py-2 text-base font-semibold text-[color:var(--color-text-primary)] transition-colors hover:bg-[color:var(--color-blue-hover)] disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-[color:var(--color-purple-dark)] focus:ring-offset-2 focus:ring-offset-[color:var(--color-popup-bg)]"
        >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}
