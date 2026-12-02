import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { saveToken } from '../../adminApi.js';
import AdminPage from '../../components/AdminPage.jsx';
import PageTitle from '../../components/PageTitle.jsx';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';
import useMountedRef from '../../hooks/useMountedRef.js';

const RED = '#ff6b6b';
const GREEN = '#4caf50';

export default function Login() {
  useDocumentTitle('Admin Login — Kabir');
  const navigate = useNavigate();
  const mounted = useMountedRef();
  const redirectTimer = useRef(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState(null); // { color, text }
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => () => clearTimeout(redirectTimer.current), []);

  const handleSubmit = (event) => {
    event.preventDefault();
    const credentials = { email: email.trim(), password: password.trim() };

    if (!credentials.email || !credentials.password) {
      setMessage({ color: RED, text: 'Please fill in all fields.' });
      return;
    }

    setSubmitting(true);
    fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    })
      .then((res) => res.json().then((data) => ({ ok: res.ok, data })))
      .then(({ ok, data }) => {
        if (!mounted.current) return;
        if (ok && data.token) {
          saveToken(data.token);
          setMessage({ color: GREEN, text: 'Login successful! Redirecting...' });
          redirectTimer.current = setTimeout(() => navigate('/admin/dashboard'), 800);
        } else {
          setMessage({ color: RED, text: data.error || 'Login failed.' });
        }
      })
      .catch(() => setMessage({ color: RED, text: 'Something went wrong. Please try again.' }))
      .finally(() => setSubmitting(false));
  };

  return (
    <>
      <PageTitle
        title="Admin Login"
        subtitle="Restricted area — authorized access only."
        breadcrumb="Admin Login"
      />

      <AdminPage columnClass="col-lg-5">
        <div className="service-card" style={{ padding: '2.5rem' }}>
          <form noValidate onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                className="form-control"
                placeholder="admin@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                className="form-control"
                placeholder="••••••••"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </div>

            {message && (
              <div style={{ marginBottom: '1rem', fontWeight: 600, color: message.color }}>
                {message.text}
              </div>
            )}

            <button
              type="submit"
              className="btn-primary w-100"
              style={{ border: 'none', cursor: 'pointer' }}
              disabled={submitting}
            >
              {submitting ? 'Logging in...' : 'Log In 🔒'}
            </button>
          </form>
        </div>
      </AdminPage>
    </>
  );
}
