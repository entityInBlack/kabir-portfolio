import { useEffect, useState } from 'react';

const LOADING = { status: 'loading', posts: [] };

// Loads the published posts of one type ('project' or 'blog').
export default function usePostList(type) {
  const [result, setResult] = useState(LOADING);

  useEffect(() => {
    const controller = new AbortController();
    setResult(LOADING);

    fetch(`/api/posts/list?type=${type}`, { signal: controller.signal })
      .then((res) => res.json())
      // Same as the old page: a server error shows the "nothing published" message (task 7).
      .then((data) => setResult({ status: 'ready', posts: data.posts || [] }))
      .catch(() => {
        if (!controller.signal.aborted) setResult({ status: 'error', posts: [] });
      });

    // Stop the request if the visitor leaves the page before it finishes.
    return () => controller.abort();
  }, [type]);

  return result;
}
