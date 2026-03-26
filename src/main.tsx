import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

console.log(`[My Church] Initializing in ${import.meta.env.VITE_DEMO_MODE === 'true' ? 'DEMO' : 'PROD'} mode`);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
