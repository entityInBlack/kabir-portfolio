import BackButton from './BackButton.jsx';

// The Back button at the end of a full page.
export default function BottomBack({ fallback }) {
  return (
    <div className="bottom-back">
      <div className="container">
        <BackButton fallback={fallback} />
      </div>
    </div>
  );
}
