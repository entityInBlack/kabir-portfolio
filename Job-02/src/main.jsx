import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
// The site's own styles must come after Bootstrap so they can override it.
import '../css/style.css';
import App from './App.jsx';

// The app restores the scroll position itself (hooks/usePageScroll.js).
window.history.scrollRestoration = 'manual';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
