import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { adminRequest } from '../../adminApi.js';
import AdminPage from '../../components/AdminPage.jsx';
import AdminPostRow from '../../components/AdminPostRow.jsx';
import PageTitle from '../../components/PageTitle.jsx';
import useAdminAuth from '../../hooks/useAdminAuth.js';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';
import './posts.css';

export default function Posts() {
  useDocumentTitle('Manage Projects — Kabir');
  const admin = useAdminAuth();
  const [posts, setPosts] = useState(null); // null until loaded
  const [failed, setFailed] = useState(false);

  // Load all projects, including drafts, after the login is confirmed.
  useEffect(() => {
    if (!admin) return undefined;
    const controller = new AbortController();

    adminRequest('/api/posts/list?type=project', { signal: controller.signal })
      .then(({ ok, data }) => {
        if (!ok || !Array.isArray(data?.posts)) throw new Error('Request failed');
        setPosts(data.posts);
      })
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });

    return () => controller.abort();
  }, [admin]);

  const removePost = (id) => setPosts((current) => current.filter((post) => post._id !== id));

  return (
    <>
      <PageTitle
        title="Manage Projects"
        subtitle="Create, review, and manage your projects."
        breadcrumb={<><Link to="/admin/dashboard">Admin Dashboard</Link> &nbsp;/&nbsp; Manage Projects</>}
      />

      <AdminPage columnClass="col-lg-9" className="admin-posts">
        <div className="d-flex justify-content-end mb-3">
          <Link to="/admin/post-editor" className="btn-outline" style={{ textDecoration: 'none', display: 'inline-block' }}>
            + New Project
          </Link>
        </div>

        {posts === null ? (
          <div className="service-card loading-state">
            <p style={{ margin: 0 }}>{failed ? 'Failed to load projects. Please refresh.' : 'Checking session...'}</p>
          </div>
        ) : (
          <div className="service-card" style={{ padding: 0 }}>
            <div>
              {posts.map((post) => (
                <AdminPostRow key={post._id} post={post} onDeleted={removePost} />
              ))}
            </div>
            {posts.length === 0 && (
              <div className="empty-state">
                <p style={{ margin: 0 }}>No projects yet. Create your first one to get started.</p>
              </div>
            )}
          </div>
        )}
      </AdminPage>
    </>
  );
}
