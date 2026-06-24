import React, { createContext, useContext } from 'react';

interface AppState {
  // Minimal app state - removed all business logic
}

type AppAction = never;

const initialState: AppState = {};

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const dispatch = () => {}; // No-op dispatcher

  return (
    <AppContext.Provider value={{ state: initialState, dispatch: dispatch as React.Dispatch<AppAction> }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};