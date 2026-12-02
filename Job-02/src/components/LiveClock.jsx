import { useEffect, useState } from 'react';

const CLOCK_FORMAT = {
  weekday: 'short', year: 'numeric', month: 'short', day: 'numeric',
  hour: '2-digit', minute: '2-digit', second: '2-digit',
};

const formatDateAndTime = () => new Date().toLocaleString('en-GB', CLOCK_FORMAT);

// "format" returns the current time as text. It must be the same function on every render.
export default function LiveClock({ format = formatDateAndTime }) {
  const [now, setNow] = useState(format);

  useEffect(() => {
    const timer = setInterval(() => setNow(format()), 1000);
    return () => clearInterval(timer);
  }, [format]);

  return <span id="live-clock" style={{ color: 'var(--gold)' }}>{now}</span>;
}
