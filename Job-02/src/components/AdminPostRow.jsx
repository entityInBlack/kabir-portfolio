import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { adminRequest } from '../adminApi.js';
import projectImages from '../projectImages.js';

const formatDate = (date) =>
  new Date(date).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });

// One project in the admin list, with its Edit and Delete buttons.
export default function AdminPostRow({ post, onDeleted }) {
  const navigate = useNavigate();
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState(null);

  const handleDelete = () => {
    if (!window.confirm('Delete this project? This cannot be undone.')) return;

    setError(null);
    setDeleting(true);

    const fail = (message) => {
      setDeleting(false);
      setError(message);
    };

    adminRequest('/api/posts/delete', { method: 'DELETE', body: { id: post._id } })
      .then(({ ok, data }) => {
        if (ok) onDeleted(post._id);
        else fail(data?.error || 'Could not delete project.');
      })
      .catch(() => fail('Network error. Please try again.'));
  };

  const image = projectImages(post)[0];

  return (
    <div className="post-row">
      {image
        ? <img className="post-thumb" src={image.url} alt="" />
        : <div className="post-thumb" aria-hidden="true"></div>}
      <div className="post-info">
        <h3>{post.title}</h3>
        <div className="post-meta">
          <span className={`badge-status ${post.published ? 'published' : 'draft'}`}>
            {post.published ? 'Published' : 'Draft'}
          </span>
          {post.featured && <span className="badge-featured">Main page</span>}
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
