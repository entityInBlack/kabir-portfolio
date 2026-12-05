import { Navigate, useLocation, useParams } from 'react-router-dom';

// Sends an old address to the new one. The part after "?" is kept, and the part after
// "#" too unless "to" has its own.
export function LegacyRedirect({ to }) {
  const { search, hash } = useLocation();
  const [pathname, section] = to.split('#');

  return <Navigate replace to={{ pathname, search, hash: section ? `#${section}` : hash }} />;
}

// Old "portfolio/X" becomes "projects/X".
export function LegacySlugRedirect({ to }) {
  const { slug } = useParams();
  const { search, hash } = useLocation();

  return <Navigate replace to={{ pathname: `${to}/${encodeURIComponent(slug)}`, search, hash }} />;
}

// Old "project.html?slug=X" becomes "/projects/X". Without a slug, the visitor gets the list.
export function LegacyPostRedirect({ to }) {
  const { search } = useLocation();
  const slug = new URLSearchParams(search).get('slug');

  return <Navigate replace to={slug ? `${to}/${encodeURIComponent(slug)}` : to} />;
}
