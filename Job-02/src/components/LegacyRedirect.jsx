import { Navigate, useLocation } from 'react-router-dom';

// Sends an old ".html" address to the new one. The part after "?" and "#" is kept.
export function LegacyRedirect({ to }) {
  const { search, hash } = useLocation();

  return <Navigate replace to={{ pathname: to, search, hash }} />;
}

// Old "project.html?slug=X" and "blog-post.html?slug=X" become "/portfolio/X" and "/blog/X".
// Without a slug, the visitor gets the list.
export function LegacyPostRedirect({ to }) {
  const { search } = useLocation();
  const slug = new URLSearchParams(search).get('slug');

  return <Navigate replace to={slug ? `${to}/${encodeURIComponent(slug)}` : to} />;
}
