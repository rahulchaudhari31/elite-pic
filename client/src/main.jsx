import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import App from './App.jsx';
import { ToastProvider } from './context/ToastContext.jsx';
import { ConsultationProvider } from './context/ConsultationContext.jsx';
import './styles/theme.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/polish.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <ToastProvider>
          <ConsultationProvider>
            <App />
          </ConsultationProvider>
        </ToastProvider>
      </BrowserRouter>
    </HelmetProvider>
  </React.StrictMode>
);
