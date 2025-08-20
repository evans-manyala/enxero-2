'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

type VMSView = 'dashboard';

type VMSContextType = {
  currentView: VMSView;
  setCurrentView: (view: VMSView) => void;
};

const VMSContext = createContext<VMSContextType | undefined>(undefined);

export function VMSProvider({ children }: { children: ReactNode }) {
  const [currentView, setCurrentView] = useState<VMSView>('dashboard');

  return (
    <VMSContext.Provider value={{ currentView, setCurrentView }}>
      {children}
    </VMSContext.Provider>
  );
}

export function useVMS() {
  const context = useContext(VMSContext);
  if (context === undefined) {
    throw new Error('useVMS must be used within a VMSProvider');
  }
  return context;
} 