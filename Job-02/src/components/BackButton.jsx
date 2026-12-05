import { useNavigate } from 'react-router-dom';

// Works like the browser's Back button. If this page was opened directly, so there is no
// earlier page on the site, it goes to "fallback".
export default function BackButton({ fallback }) {
  const navigate = useNavigate();

  const goBack = () => {
    // React Router numbers the history entries of the site, starting at 0.
    if (window.history.state?.idx > 0) navigate(-1);
    else navigate(fallback, { replace: true });
  };

  return (
    <button type="button" className="btn-outline back-button" onClick={goBack}>
      &larr; Back
    </button>
  );
}
