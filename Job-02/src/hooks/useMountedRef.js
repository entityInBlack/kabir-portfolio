import { useEffect, useRef } from 'react';

// ".current" is false after the visitor has left the page. Use it so that a slow
// server reply does not move the visitor to another page.
export default function useMountedRef() {
  const mounted = useRef(false);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  return mounted;
}
