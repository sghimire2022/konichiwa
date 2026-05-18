import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { AppProvider } from '@/context/AppContext';
import { QuestProvider } from '@/context/QuestContext';
import App from '@/App';
import '@/styles/styles.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppProvider>
      <QuestProvider>
        <App/>
      </QuestProvider>
    </AppProvider>
  </StrictMode>,
);
