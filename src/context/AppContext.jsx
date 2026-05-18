import { createContext, useContext, useState } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [tab,   setTab]   = useState('home');
  const [level, setLevel] = useState('N3');

  return (
    <AppContext.Provider value={{ tab, setTab, level, setLevel }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
