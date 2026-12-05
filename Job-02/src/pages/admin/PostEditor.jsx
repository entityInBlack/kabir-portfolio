import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { adminRequest } from '../../adminApi.js';
import AdminPage from '../../components/AdminPage.jsx';
import PageTitle from '../../components/PageTitle.jsx';
import useAdminAuth from '../../hooks/useAdminAuth.js';
import useCoverImage from '../../hooks/useCoverImage.js';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';
import useMountedRef from '../../hooks/useMountedRef.js';
import './postEditor.css';

const EMPTY_POST = { title: '', type: 'project', excerpt: '', content: '', published: false };

// The old and new text for the two modes of the page.
const NEW_MODE = {
  heading: 'New Post',
  subtitle: 'Create a new project or blog entry.',
  save: 'Save Post',
  saving: 'Saving...',
  endpoint: '/api/posts/create',
  method: 'POST',
};
const EDIT_MODE = {
  heading: 'Edit Post',
  subtitle: 'Update this project or blog entry.',
  save: 'Update Post',
  saving: 'Updating...',
  endpoint: '/api/posts/update',
  method: 'PUT',
};

// "?id=..." in the address means an existing post is edited.
export default function PostEditor() {
  const [searchParams] = useSearchParams();
  const editId = searchParams.get('id');

  // The key makes React start fresh when the address changes to another post.
  return <Editor key={editId || 'new'} editId={editId} />;
}

function Editor({ editId }) {
  const mode = editId ? EDIT_MODE : NEW_MODE;
  useDocumentTitle(`${mode.heading} — Kabir`);
  const admin = useAdminAuth();
  const navigate = useNavigate();
  const mounted = useMountedRef();
  const [post, setPost] = useState(EMPTY_POST);
  const cover = useCoverImage();
  const [loaded, setLoaded] = useState(!editId);
  const [loadFailed, setLoadFailed] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  // In edit mode, load the post after the login is confirmed.
  useEffect(() => {
    if (!admin || !editId) return undefined;
    const controller = new AbortController();

    const fail = (message) => {
      setError(message);
      setLoadFailed(true);
      setLoaded(true);
    };

    adminRequest(`/api/posts/get?id=${encodeURIComponent(editId)}`, { signal: controller.signal })
      .then(({ ok, data }) => {
        if (controller.signal.aborted) return;
        if (!ok || !data.post) {
          fail(data?.error || 'Post not found. It may have been deleted.');
          return;
        }

        const found = data.post;
        setPost({
          title: found.title || '',
          type: found.type || 'project',
          excerpt: found.excerpt || '',
          content: found.content || '',
          published: !!found.published,
        });
        // Keeping the current image means a save does not remove it.
        if (found.coverImage?.url) cover.showCurrent(found.coverImage);
        setLoaded(true);
      })
      .catch(() => {
        if (!controller.signal.aborted) fail('Could not load post. Please refresh and try again.');
      });

    return () => controller.abort();
    // "cover" is new on every render; the post must be loaded only once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [admin, editId]);

  // Updates one field of the post.
  const change = (field) => (event) => {
    const { type, checked, value } = event.target;
    const next = type === 'checkbox' ? checked : value;
    setPost((current) => ({ ...current, [field]: next }));
  };

  const handleImage = (event) => {
    const file = event.target.files[0];
    if (file) cover.upload(file);
  };

  const handleSave = () => {
    setError('');
    const title = post.title.trim();
    if (!title) {
      setError('Title is required.');
      return;
    }

    setSaving(true);
    const body = {
      title,
      type: post.type,
      excerpt: post.excerpt.trim(),
      content: post.content.trim(),
      coverImage: cover.coverImage,
      published: post.published,
    };
    if (editId) body.id = editId;

    const fail = (message) => {
      setSaving(false);
      setError(message);
    };

    adminRequest(mode.endpoint, { method: mode.method, body })
      .then(({ ok, data }) => {
        if (!mounted.current) return;
        if (ok && data.post) navigate('/admin/posts');
        else fail(data?.error || 'Could not save post. Please try again.');
      })
      .catch(() => fail('Network error. Please try again.'));
  };

  return (
    <>
      <PageTitle
        title={mode.heading}
        subtitle={mode.subtitle}
        breadcrumb={
          <>
            <Link to="/admin/dashboard">Admin Dashboard</Link> &nbsp;/&nbsp;{' '}
            <Link to="/admin/posts">Manage Posts</Link> &nbsp;/&nbsp; <span>{mode.heading}</span>
          </>
        }
      />

      <AdminPage columnClass="col-lg-8" className="post-editor">
        {admin && loaded ? (
          <div className="service-card" style={{ padding: '2.5rem' }}>
            <div className="form-group">
              <label htmlFor="titleInput">Title *</label>
              <input type="text" id="titleInput" placeholder="Post title" value={post.title} onChange={change('title')} />
            </div>

            <div className="form-group">
              <label htmlFor="typeInput">Type *</label>
              <select id="typeInput" value={post.type} onChange={change('type')}>
                <option value="project">Project</option>
                <option value="blog">Blog</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="excerptInput">Excerpt</label>
              <textarea
                id="excerptInput"
                placeholder="Short summary (optional)"
                value={post.excerpt}
                onChange={change('excerpt')}
              />
            </div>

            <div className="form-group">
              <label htmlFor="contentInput">Content</label>
              <textarea
                id="contentInput"
                placeholder="Full content (optional)"
                style={{ minHeight: '180px' }}
                value={post.content}
                onChange={change('content')}
              />
            </div>

            <div className="form-group">
              <label htmlFor="imageInput">Cover Image (optional)</label>
              <div className="image-upload-row">
                <input type="file" id="imageInput" accept="image/*" onChange={handleImage} disabled={saving} />
                {cover.coverImage && (
                  <img className="image-preview" src={cover.coverImage.url} alt="Cover preview" />
                )}
                <span className={`upload-status ${cover.status.type}`.trim()}>{cover.status.text}</span>
              </div>
            </div>

            <div className="form-group checkbox-row">
              <input type="checkbox" id="publishedInput" checked={post.published} onChange={change('published')} />
              <label htmlFor="publishedInput">Publish immediately</label>
            </div>

            <button className="btn-gold" type="button" onClick={handleSave} disabled={saving || loadFailed || cover.uploading}>
              {saving ? mode.saving : mode.save}
            </button>

            {error && <p className="form-error">{error}</p>}
          </div>
        ) : (
          <div className="service-card" style={{ padding: '2.5rem', textAlign: 'center' }}>
            <p style={{ color: 'var(--gray)', margin: 0 }}>Checking session...</p>
          </div>
        )}
      </AdminPage>
    </>
  );
}
