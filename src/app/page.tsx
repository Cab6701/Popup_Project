'use client';

import React, { useState } from 'react';
import Button from './components/Button';
import Popup from './components/Popup';
import SuccessPopup from './components/SuccessPopup';
import TransactionSuccessPopup from './components/TransactionSuccessPopup';
import ConfirmTransactionPopup from './components/ConfirmTransactionPopup';
import TokenCreationPopup from './components/TokenCreationPopup';
import { useCounter } from './hooks/useCounter';
import { fetchUser } from './services/api';
import { useAppStore } from './store';
import { User } from './types';
import { formatDate } from './utils/formatDate';

export default function Home() {
  const { count, increment, decrement } = useCounter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const { theme, toggleTheme } = useAppStore();

  // Popup states
  const [showInfoPopup, setShowInfoPopup] = useState(false);
  const [showUserPopup, setShowUserPopup] = useState(false);
  const [showSettingsPopup, setShowSettingsPopup] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [showTransactionSuccessPopup, setShowTransactionSuccessPopup] = useState(false);
  const [showConfirmTransactionPopup, setShowConfirmTransactionPopup] = useState(false);
  const [showTokenCreationPopup, setShowTokenCreationPopup] = useState(false);

  const handleFetchUser = async () => {
    setLoading(true);
    try {
      const userData = await fetchUser(1);
      setUser(userData);
      setShowUserPopup(true);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleShowSuccessPopup = () => {
    setShowSuccessPopup(true);
  };

  const handleViewTokenList = () => {
    setShowSuccessPopup(false);
    // Add your logic here for viewing token list
    console.log('Viewing token list...');
  };

  const handleGoToAdminPage = () => {
    setShowSuccessPopup(false);
    // Add your logic here for going to admin page
    console.log('Going to admin page...');
  };

  const handleShowTransactionSuccessPopup = () => {
    setShowTransactionSuccessPopup(true);
  };

  const handleViewExplorer = () => {
    setShowTransactionSuccessPopup(false);
    // Add your logic here for viewing on explorer
    console.log('Viewing on explorer...');
  };

  const handleDone = () => {
    setShowTransactionSuccessPopup(false);
    // Add your logic here for closing popup
    console.log('Closing transaction success popup...');
  };

  const handleShowConfirmTransactionPopup = () => {
    setShowConfirmTransactionPopup(true);
  };

  const handleCancelTransaction = () => {
    console.log('Transaction cancelled');
    setShowConfirmTransactionPopup(false);
  };

  const handleProcessTransaction = () => {
    console.log('Transaction processed');
    setShowConfirmTransactionPopup(false);
  };

  const handleShowTokenCreationPopup = () => {
    setShowTokenCreationPopup(true);
  };

  const handleTokenCreationConfirm = () => {
    alert('Token creation confirmed!');
    setShowTokenCreationPopup(false);
  };

  return (
    <div className={`font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 ${theme}`}>
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <h1 className="text-4xl font-bold">Welcome to My Next App</h1>
        <p className="text-lg">Today's date is: {formatDate(new Date())}</p>

        <div className="flex items-center gap-4">
          <Button onClick={decrement}>-</Button>
          <span className="text-2xl font-bold">{count}</span>
          <Button onClick={increment}>+</Button>
        </div>

        <div className="flex flex-col items-center gap-4">
          <Button onClick={handleFetchUser} disabled={loading}>
            {loading ? 'Loading...' : 'Fetch User Data'}
          </Button>
          {user && (
            <div className="p-4 border rounded-md">
              <p><strong>Name:</strong> {user.name}</p>
              <p><strong>Email:</strong> {user.email}</p>
            </div>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <Button onClick={() => setShowInfoPopup(true)}>
            Show Info Popup
          </Button>
          <Button onClick={() => setShowSettingsPopup(true)}>
            Settings
          </Button>
          <Button onClick={handleShowSuccessPopup}>
            Show Success Popup
          </Button>
          <Button onClick={handleShowTransactionSuccessPopup}>
            Show Transaction Success Popup
          </Button>
          <Button onClick={handleShowConfirmTransactionPopup}>
            Show Confirm Transaction Popup
          </Button>
          <Button onClick={handleShowTokenCreationPopup}>
            Show Token Creation Popup
          </Button>
          <Button onClick={toggleTheme}>
            Toggle Theme (Current: {theme})
          </Button>
        </div>
      </main>

      {/* Success Popup - Token Created */}
      <SuccessPopup
        isOpen={showSuccessPopup}
        onClose={() => setShowSuccessPopup(false)}
        onPrimaryClick={handleGoToAdminPage}
        onSecondaryClick={handleViewTokenList}
      />

      {/* Transaction Success Popup */}
      <TransactionSuccessPopup
        isOpen={showTransactionSuccessPopup}
        onClose={() => setShowTransactionSuccessPopup(false)}
        onViewExplorer={handleViewExplorer}
        onDone={handleDone}
      />

      {/* Confirm Transaction Popup */}
      <ConfirmTransactionPopup
        isOpen={showConfirmTransactionPopup}
        onClose={() => setShowConfirmTransactionPopup(false)}
        onCancel={handleCancelTransaction}
        onProcess={handleProcessTransaction}
      />

      {/* Token Creation Popup */}
      <TokenCreationPopup
        isOpen={showTokenCreationPopup}
        onClose={() => setShowTokenCreationPopup(false)}
        onConfirm={handleTokenCreationConfirm}
      />

      {/* Info Popup */}
      <Popup
        isOpen={showInfoPopup}
        onClose={() => setShowInfoPopup(false)}
        title="App Information"
        size="medium"
      >
        <div className="space-y-4">
          <p className="text-gray-600">
            This is a Next.js application with TypeScript, featuring:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-600">
            <li>Custom hooks and state management</li>
            <li>API integration</li>
            <li>Theme switching</li>
            <li>Responsive design</li>
            <li>Popup components</li>
          </ul>
          <div className="pt-4">
            <Button onClick={() => setShowInfoPopup(false)}>
              Got it!
            </Button>
          </div>
        </div>
      </Popup>

      {/* User Data Popup */}
      <Popup
        isOpen={showUserPopup}
        onClose={() => setShowUserPopup(false)}
        title="User Details"
        size="small"
      >
        {user && (
          <div className="space-y-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <p><strong>Name:</strong> {user.name}</p>
              <p><strong>Email:</strong> {user.email}</p>
            </div>
            <div className="flex justify-end">
              <Button onClick={() => setShowUserPopup(false)}>
                Close
              </Button>
            </div>
          </div>
        )}
      </Popup>

      {/* Settings Popup */}
      <Popup
        isOpen={showSettingsPopup}
        onClose={() => setShowSettingsPopup(false)}
        title="Settings"
        size="large"
      >
        <div className="space-y-6">
          <div className="border-b pb-4">
            <h3 className="text-lg font-medium mb-2">Theme Settings</h3>
            <p className="text-gray-600 mb-4">Customize your app appearance</p>
            <Button onClick={toggleTheme}>
              Current Theme: {theme}
            </Button>
          </div>

          <div className="border-b pb-4">
            <h3 className="text-lg font-medium mb-2">Counter Settings</h3>
            <p className="text-gray-600 mb-4">Adjust counter behavior</p>
            <div className="flex items-center gap-4">
              <Button onClick={decrement}>-</Button>
              <span className="text-xl font-bold">{count}</span>
              <Button onClick={increment}>+</Button>
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <Button onClick={() => setShowSettingsPopup(false)}>
              Cancel
            </Button>
            <Button onClick={() => setShowSettingsPopup(false)}>
              Save Settings
            </Button>
          </div>
        </div>
      </Popup>
    </div>
  );
}
