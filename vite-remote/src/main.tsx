import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './App.css';

const appElement = document.getElementById('app');

if (!appElement) {
  throw new Error('Missing #app root element');
}

ReactDOM.createRoot(appElement).render(
  <React.StrictMode>
    <main>
      <h1>Remote standalone app</h1>
      <p>
        This page imports the host-exposed hook from{' '}
        <code>viteViteHost/*</code>. Start the host on port 5175 before opening
        this page directly.
      </p>
      <section className="panel panel-remote">
        <App />
      </section>
    </main>
  </React.StrictMode>
);
