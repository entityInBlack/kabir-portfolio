import { useEffect, useState } from 'react';

// Temporary page to test the React setup. Remove it when the real pages are ready.
export default function SetupCheck() {
  const [apiStatus, setApiStatus] = useState('Checking the posts API…');

  useEffect(() => {
    fetch('/api/posts/list')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => setApiStatus(`Posts API works: ${data.posts.length} published posts.`))
      .catch((err) => setApiStatus(`Posts API is not available: ${err.message}`));
  }, []);

  return (
    <main>
      <section className="page-title-section">
        <div className="container">
          <h1 className="section-title">React setup works</h1>
          <p>{apiStatus}</p>
        </div>
      </section>
    </main>
  );
}
