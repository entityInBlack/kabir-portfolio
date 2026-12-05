import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { adminRequest } from '../../adminApi.js';
import AdminImageList from '../../components/AdminImageList.jsx';
import AdminPage from '../../components/AdminPage.jsx';
import PageTitle from '../../components/PageTitle.jsx';
import useAdminAuth from '../../hooks/useAdminAuth.js';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';
import useMountedRef from '../../hooks/useMountedRef.js';
import useProjectImages, { MAX_IMAGES } from '../../hooks/useProjectImages.js';
import projectImages from '../../projectImages.js';
import './postEditor.css';

const EMPTY_PROJECT = {
  title: '', excerpt: '', content: '', liveUrl: '', githubUrl: '', tags: '',
  featured: false, published: false,
};

const MAX_SHORT_LINE = 150;

// Empty, or an address that starts with http:// or https:// (the server checks the same).
const isLink = (value) => !value || /^https?:\/\//i.test(value);

// "React, Node.js" becomes ['React', 'Node.js'].
const tagList = (text) => text.split(',').map((tag) => tag.trim()).filter(Boolean);

// The text for the two modes of the page.
const NEW_MODE = {
  heading: 'New Project',
  subtitle: 'Add a new project.',
  save: 'Save Project',
  saving: 'Saving...',
  endpoint: '/api/posts/create',
  method: 'POST',
};
const EDIT_MODE = {
  heading: 'Edit Project',
  subtitle: 'Update this project.',
  save: 'Update Project',
  saving: 'Updating...',
  endpoint: '/api/posts/update',
  method: 'PUT',
};

// "?id=..." in the address means an existing project is edited.
export default function PostEditor() {
  const [searchParams] = useSearchParams();
  const editId = searchParams.get('id');

  // The key makes React start fresh when the address changes to another project.
  return <Editor key={editId || 'new'} editId={editId} />;
}

function Editor({ editId }) {
  const mode = editId ? EDIT_MODE : NEW_MODE;
  useDocumentTitle(`${mode.heading} — Kabir`);
  const admin = useAdminAuth();
  const navigate = useNavigate();
  const mounted = useMountedRef();
  const [project, setProject] = useState(EMPTY_PROJECT);
  const gallery = useProjectImages();
  const [loaded, setLoaded] = useState(!editId);
  const [loadFailed, setLoadFailed] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  // In edit mode, load the project after the login is confirmed.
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
        // Old blog posts stay in the database and cannot be edited here.
        if (!ok || !data.post || data.post.type !== 'project') {
          fail(data?.error || 'Project not found. It may have been deleted.');
          return;
        }

        const found = data.post;
        setProject({
          title: found.title || '',
          excerpt: found.excerpt || '',
          content: found.content || '',
          liveUrl: found.liveUrl || '',
          githubUrl: found.githubUrl || '',
          tags: (found.tags || []).join(', '),
          featured: !!found.featured,
          published: !!found.published,
        });
        // Keeping the current images means a save does not remove them.
        gallery.showCurrent(projectImages(found));
        setLoaded(true);
      })
      .catch(() => {
        if (!controller.signal.aborted) fail('Could not load project. Please refresh and try again.');
      });

    return () => controller.abort();
    // "gallery" is new on every render; the project must be loaded only once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [admin, editId]);

  // Updates one field of the project.
  const change = (field) => (event) => {
    const { type, checked, value } = event.target;
    const next = type === 'checkbox' ? checked : value;
    setProject((current) => ({ ...current, [field]: next }));
  };

  const handleImages = (event) => {
    const files = [...event.target.files];
    // Empty the box, so that the same file can be chosen again.
    event.target.value = '';
    if (files.length) gallery.add(files);
  };

  const handleSave = () => {
    setError('');
    const title = project.title.trim();
    const liveUrl = project.liveUrl.trim();
    const githubUrl = project.githubUrl.trim();
    if (!title) {
      setError('Name is required.');
      return;
    }
    if (!isLink(liveUrl)) {
      setError('Live link must start with http:// or https://');
      return;
    }
    if (!isLink(githubUrl)) {
      setError('GitHub link must start with http:// or https://');
      return;
    }

    setSaving(true);
    const body = {
      title,
      type: 'project',
      excerpt: project.excerpt.trim(),
      content: project.content.trim(),
      liveUrl,
      githubUrl,
      tags: tagList(project.tags),
      images: gallery.images,
      featured: project.featured,
      published: project.published,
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
        else fail(data?.error || 'Could not save project. Please try again.');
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
            <Link to="/admin/posts">Manage Projects</Link> &nbsp;/&nbsp; <span>{mode.heading}</span>
          </>
        }
      />

      <AdminPage columnClass="col-lg-8" className="post-editor">
        {admin && loaded ? (
          <div className="service-card" style={{ padding: '2.5rem' }}>
            <div className="form-group">
              <label htmlFor="titleInput">Name *</label>
              <input type="text" id="titleInput" placeholder="Project name" value={project.title} onChange={change('title')} />
            </div>

            <div className="form-group">
              <label htmlFor="excerptInput">Short line</label>
              <input
                type="text"
                id="excerptInput"
                placeholder="One line for the project card"
                maxLength={MAX_SHORT_LINE}
                value={project.excerpt}
                onChange={change('excerpt')}
              />
              <span className="field-note">{project.excerpt.length} / {MAX_SHORT_LINE}</span>
            </div>

            <div className="form-group">
              <label htmlFor="contentInput">Description</label>
              <textarea
                id="contentInput"
                placeholder="Shown on the project page (optional)"
                style={{ minHeight: '180px' }}
                value={project.content}
                onChange={change('content')}
              />
            </div>

            <div className="form-group">
              <label htmlFor="liveUrlInput">Live link (optional)</label>
              <input type="text" inputMode="url" id="liveUrlInput" placeholder="https://" value={project.liveUrl} onChange={change('liveUrl')} />
            </div>

            <div className="form-group">
              <label htmlFor="githubUrlInput">GitHub link (optional)</label>
              <input type="text" inputMode="url" id="githubUrlInput" placeholder="https://github.com/..." value={project.githubUrl} onChange={change('githubUrl')} />
            </div>

            <div className="form-group">
              <label htmlFor="tagsInput">Technology tags</label>
              <input type="text" id="tagsInput" placeholder="React, Node.js" value={project.tags} onChange={change('tags')} />
              <span className="field-note">Commas between tags.</span>
            </div>

            <div className="form-group">
              <label htmlFor="imageInput">Images (up to {MAX_IMAGES})</label>
              <AdminImageList
                images={gallery.images}
                disabled={saving}
                onMakeFirst={gallery.makeFirst}
                onRemove={gallery.remove}
              />
              <div className="image-upload-row">
                <input
                  type="file"
                  id="imageInput"
                  accept="image/*"
                  multiple
                  onChange={handleImages}
                  disabled={saving || loadFailed || gallery.uploading}
                />
                <span className={`upload-status ${gallery.status.type}`.trim()}>{gallery.status.text}</span>
              </div>
            </div>

            <div className="form-group checkbox-row">
              <input type="checkbox" id="featuredInput" checked={project.featured} onChange={change('featured')} />
              <label htmlFor="featuredInput">Show on main page</label>
            </div>

            <div className="form-group checkbox-row">
              <input type="checkbox" id="publishedInput" checked={project.published} onChange={change('published')} />
              <label htmlFor="publishedInput">Published</label>
            </div>

            <button className="btn-gold" type="button" onClick={handleSave} disabled={saving || loadFailed || gallery.uploading}>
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
