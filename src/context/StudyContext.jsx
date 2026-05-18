// Scaffold — reserved for cross-component study session state (e.g. shared deck, SRS queue).
import { createContext, useContext } from 'react';

const StudyContext = createContext(null);

export function StudyProvider({ children }) {
  return <StudyContext.Provider value={{}}>{children}</StudyContext.Provider>;
}

export function useStudy() {
  return useContext(StudyContext);
}
