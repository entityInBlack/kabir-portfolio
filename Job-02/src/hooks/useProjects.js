import { useEffect, useState } from 'react';

const LOADING = { status: 'loading', projects: [] };

// The last loaded list is kept here, so that a page has the same height when the
// visitor comes back to it and the old scroll position still fits.
let cache = null;

// Loads the published projects, newest first.
export default function useProjects() {
  const [result, setResult] = useState(cache || LOADING);

  useEffect(() => {
    const controller = new AbortController();

    fetch('/api/posts/list?type=project', { signal: controller.signal })
      .then(async (res) => {
        if (!res.ok) throw new Error('Request failed');
        const data = await res.json();
        if (!Array.isArray(data?.posts)) throw new Error('Malformed response');
        // Keep the shown list if nothing changed, so that the cards do not fade in again.
        if (!cache || JSON.stringify(cache.projects) !== JSON.stringify(data.posts)) {
          cache = { status: 'ready', projects: data.posts };
        }
        setResult(cache);
      })
      .catch(() => {
        // An already shown list is better than an error message.
        if (!controller.signal.aborted && !cache) setResult({ status: 'error', projects: [] });
      });

    // Stop the request if the visitor leaves the page before it finishes.
    return () => controller.abort();
  }, []);

  return result;
}
