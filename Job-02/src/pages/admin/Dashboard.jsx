import { Link, useNavigate } from 'react-router-dom';
import { removeToken } from '../../adminApi.js';
import AdminPage from '../../components/AdminPage.jsx';
import PageTitle from '../../components/PageTitle.jsx';
import useAdminAuth from '../../hooks/useAdminAuth.js';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';

export default function Dashboard() {
  useDocumentTitle('Admin Dashboard — Kabir');
  const admin = useAdminAuth();
  const navigate = useNavigate();

  const logOut = () => {
    removeToken();
    navigate('/admin/login');
  };

  return (
    <>
      <PageTitle
        title="Admin Dashboard"
        subtitle="Restricted area — authorized access only."
        breadcrumb="Admin Dashboard"
      />

      <AdminPage columnClass="col-lg-7">
        {admin ? (
          <div className="service-card" style={{ padding: '2.5rem' }}>
            <p
              className="gold"
              style={{ fontWeight: 700, letterSpacing: '1px', fontSize: '0.85rem', textTransform: 'uppercase', marginBottom: '0.6rem' }}
            >
              Welcome back
            </p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", color: 'var(--white)', fontSize: '1.6rem', marginBottom: '1rem' }}>
              <span>{admin.email || 'Admin'}</span>
            </h2>
            <p style={{ color: 'var(--gray)', fontSize: '0.95rem', marginBottom: '2rem' }}>
              You&apos;re securely logged in. Project and content management tools will appear here as they&apos;re built.
            </p>
            <Link
              to="/admin/posts"
              className="btn-outline"
              style={{ textDecoration: 'none', display: 'inline-block', marginRight: '0.75rem' }}
            >
              Manage Posts
            </Link>{' '}
            <button type="button" className="btn-outline" style={{ border: 'none', cursor: 'pointer' }} onClick={logOut}>
              Log Out
            </button>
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
