import { Link, useNavigate } from 'react-router-dom';
import { removeToken } from '../../adminApi.js';
import AdminPage from '../../components/AdminPage.jsx';
import PageTitle from '../../components/PageTitle.jsx';
import useAdminAuth from '../../hooks/useAdminAuth.js';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';

const MANAGE_PAGES = [
  { to: '/admin/posts', label: 'Manage Projects' },
  { to: '/admin/content/services', label: 'Manage Services' },
  { to: '/admin/content/clients', label: 'Manage Clients' },
  { to: '/admin/content/skills', label: 'Manage Skills' },
  { to: '/admin/content/testimonials', label: 'Manage Client Feedback' },
];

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
            <h2 style={{ fontFamily: "'Playfair Display', serif", color: 'var(--white)', fontSize: 'clamp(1rem, 5vw, 1.6rem)', marginBottom: '1rem', overflowWrap: 'anywhere' }}>
              <span>{admin.email || 'Admin'}</span>
            </h2>
            <p style={{ color: 'var(--gray)', fontSize: '0.95rem', marginBottom: '2rem' }}>
              You&apos;re securely logged in. Use the buttons below to add or edit your website.
            </p>
            <div className="d-flex flex-wrap gap-3">
              {MANAGE_PAGES.map(({ to, label }) => (
                <Link
                  key={to}
                  to={to}
                  className="btn-outline"
                  style={{ textDecoration: 'none', display: 'inline-block' }}
                >
                  {label}
                </Link>
              ))}
              <button type="button" className="btn-outline" style={{ border: 'none', cursor: 'pointer' }} onClick={logOut}>
                Log Out
              </button>
            </div>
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
