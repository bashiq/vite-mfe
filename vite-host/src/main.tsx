import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './style.css';

const appElement = document.getElementById('app');

if (!appElement) {
  throw new Error('Missing #app root element');
}

ReactDOM.createRoot(appElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
