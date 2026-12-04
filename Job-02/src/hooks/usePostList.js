import { useEffect, useState } from 'react';

const LOADING = { status: 'loading', posts: [] };

// Loads the published posts of one type ('project' or 'blog').
export default function usePostList(type) {
  const [result, setResult] = useState(LOADING);

  useEffect(() => {
    const controller = new AbortController();
    setResult(LOADING);

    fetch(`/api/posts/list?type=${type}`, { signal: controller.signal })
      .then(async (res) => {
        if (!res.ok) throw new Error('Request failed');
        const data = await res.json();
        if (!Array.isArray(data?.posts)) throw new Error('Malformed response');
        setResult({ status: 'ready', posts: data.posts });
      })
      .catch(() => {
        if (!controller.signal.aborted) setResult({ status: 'error', posts: [] });
      });

    // Stop the request if the visitor leaves the page before it finishes.
    return () => controller.abort();
  }, [type]);

  return result;
}
