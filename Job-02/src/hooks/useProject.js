import { useEffect, useState } from 'react';

const LOADING = { status: 'loading', project: null };

// Loads one published project by its slug.
export default function useProject(slug) {
  const [result, setResult] = useState(LOADING);

  useEffect(() => {
    const controller = new AbortController();
    setResult(LOADING);

    fetch(`/api/posts/get-by-slug?slug=${encodeURIComponent(slug)}&type=project`, {
      signal: controller.signal,
    })
      .then(async (res) => {
        if (res.status === 404) {
          setResult({ status: 'notFound', project: null });
          return;
        }
        if (!res.ok) throw new Error('Request failed');
        const data = await res.json();
        if (!data || !data.post) throw new Error('Malformed response');
        setResult({ status: 'ready', project: data.post });
      })
      .catch(() => {
        if (!controller.signal.aborted) setResult({ status: 'error', project: null });
      });

    return () => controller.abort();
  }, [slug]);

  return result;
}
