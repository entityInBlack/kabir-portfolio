import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

// Start a newly opened page at the top. "POP" is the browser's back or forward button.
export default function useScrollToTop() {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (navigationType !== 'POP') {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }, [pathname, navigationType]);
}
