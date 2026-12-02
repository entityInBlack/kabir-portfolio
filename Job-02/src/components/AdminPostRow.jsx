import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { adminRequest } from '../adminApi.js';

const formatDate = (date) =>
  new Date(date).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });

// One post in the admin list, with its Edit and Delete buttons.
export default function AdminPostRow({ post, onDeleted }) {
  const navigate = useNavigate();
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState(null);

  const handleDelete = () => {
    if (!window.confirm('Delete this post? This cannot be undone.')) return;

    setError(null);
    setDeleting(true);

    const fail = (message) => {
      setDeleting(false);
      setError(message);
    };

    adminRequest('/api/posts/delete', { method: 'DELETE', body: { id: post._id } })
      .then(({ ok, data }) => {
        if (ok) onDeleted(post._id);
        else fail(data?.error || 'Could not delete post.');
      })
      .catch(() => fail('Network error. Please try again.'));
  };

  const typeClass = post.type === 'blog' ? 'blog' : 'project';

  return (
    <div className="post-row">
      <div className="post-info">
        <h3>{post.title}</h3>
        <div className="post-meta">
          <span className={`badge-type ${typeClass}`}>{post.type}</span>
          <span className={`badge-status ${post.published ? 'published' : 'draft'}`}>
            {post.published ? 'Published' : 'Draft'}
          </span>
          <span className="post-date">{formatDate(post.createdAt)}</span>
        </div>
        {error && <div className="row-error">{error}</div>}
      </div>
      <div className="post-actions">
        <button
          type="button"
          disabled={deleting}
          onClick={() => navigate(`/admin/post-editor?id=${encodeURIComponent(post._id)}`)}
        >
          Edit
        </button>
        <button type="button" className="delete-btn" disabled={deleting} onClick={handleDelete}>
          {deleting ? 'Deleting...' : 'Delete'}
        </button>
      </div>
    </div>
  );
}
