import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { adminRequest, getToken, removeToken } from '../adminApi.js';

// Protects an admin page. Returns null while checking, then the admin's details.
// Visitors without a valid login are sent to the login page.
export default function useAdminAuth() {
  const [admin, setAdmin] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const controller = new AbortController();
    // "replace" stops the back button from returning to the protected page.
    const goToLogin = () => navigate('/admin/login', { replace: true });
    const reject = () => {
      removeToken();
      goToLogin();
    };

    if (!getToken()) {
      goToLogin();
    } else {
      adminRequest('/api/auth/verify', { signal: controller.signal })
        .then(({ ok, data }) => {
          if (controller.signal.aborted) return;
          if (ok && data) setAdmin(data);
          else reject();
        })
        .catch(() => {
          if (!controller.signal.aborted) reject();
        });
    }

    return () => controller.abort();
    // Check once per page. "navigate" changes on every URL change, so it is left out.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return admin;
}
