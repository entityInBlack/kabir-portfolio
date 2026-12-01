import { useEffect, useState } from 'react';

const LOADING = { status: 'loading', post: null };

// Loads one published post by its slug.
export default function usePost(type, slug) {
  const [result, setResult] = useState(LOADING);

  useEffect(() => {
    const controller = new AbortController();
    setResult(LOADING);

    fetch(`/api/posts/get-by-slug?slug=${encodeURIComponent(slug)}&type=${type}`, {
      signal: controller.signal,
    })
      .then(async (res) => {
        if (res.status === 404) {
          setResult({ status: 'notFound', post: null });
          return;
        }
        if (!res.ok) throw new Error('Request failed');
        const data = await res.json();
        if (!data || !data.post) throw new Error('Malformed response');
        setResult({ status: 'ready', post: data.post });
      })
      .catch(() => {
        if (!controller.signal.aborted) setResult({ status: 'error', post: null });
      });

    return () => controller.abort();
  }, [type, slug]);

  return result;
}
