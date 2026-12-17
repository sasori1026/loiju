import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import { SharedDataProvider } from './context/SharedDataContext';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SharedDataProvider>
      <App />
    </SharedDataProvider>
  </StrictMode>,
);
