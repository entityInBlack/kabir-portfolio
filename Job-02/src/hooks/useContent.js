import { useEffect, useState } from 'react';
import { contentDefaults } from '../siteContent.js';

const WAIT_MS = 8000;

// The last loaded lists, so that a page has the same height when the visitor comes back.
const cache = new Map();

// "services", "clients" or "skills" from the database. Returns null while loading.
// The built-in text is shown if the list is not in the database yet, or cannot be loaded.
export default function useContent(kind) {
  const [items, setItems] = useState(() => cache.get(kind) || null);

  useEffect(() => {
    let left = false;

    fetch(`/api/content?kind=${kind}`, { signal: AbortSignal.timeout(WAIT_MS) })
      .then(async (res) => {
        if (!res.ok) throw new Error('Request failed');
        const data = await res.json();
        if (data?.items !== null && !Array.isArray(data?.items)) throw new Error('Malformed response');
        const next = data.items || contentDefaults[kind];
        // Keep the shown list if nothing changed, so that the cards do not fade in again.
        if (JSON.stringify(cache.get(kind)) !== JSON.stringify(next)) cache.set(kind, next);
        if (!left) setItems(cache.get(kind));
      })
      .catch(() => {
        // An already shown list is better than the built-in one.
        if (!left) setItems(cache.get(kind) || contentDefaults[kind]);
      });

    return () => {
      left = true;
    };
  }, [kind]);

  return items;
}
