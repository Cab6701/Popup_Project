'use client';

import React, { useEffect } from 'react';
import styles from '../styles/Popup.module.css';

interface PopupProps {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    children: React.ReactNode;
    size?: 'small' | 'medium' | 'large';
}

const Popup: React.FC<PopupProps> = ({
    isOpen,
    onClose,
    title,
    children,
    size = 'medium'
}) => {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                onClose();
            }
        };

        if (isOpen) {
            document.addEventListener('keydown', handleEscape);
        }

        return () => {
            document.removeEventListener('keydown', handleEscape);
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div
                className={`${styles.popup} ${styles[size]}`}
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex justify-between items-center py-6 px-6 pb-4 border-b border-[#1F1F22] w-full">
                    {title && <h2 className="m-0 font-['Manrope'] font-semibold text-xl leading-6 text-white">{title}</h2>}
                    <button
                        className="bg-transparent border-none cursor-pointer p-2 rounded-md text-gray-400 transition-all duration-200 flex items-center justify-center hover:bg-[#1F1F22] hover:text-white"
                        onClick={onClose}
                        aria-label="Close popup"
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path
                                d="M18 6L6 18M6 6L18 18"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </button>
                </div>
                <div className="p-0 overflow-y-auto max-h-[calc(90vh-120px)] w-full flex flex-col items-center gap-6">
                    {children}
                </div>
            </div>
        </div>
    );
};

export default Popup;
