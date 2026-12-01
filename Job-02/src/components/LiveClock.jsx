import { useEffect, useState } from 'react';

const CLOCK_FORMAT = {
  weekday: 'short', year: 'numeric', month: 'short', day: 'numeric',
  hour: '2-digit', minute: '2-digit', second: '2-digit',
};

const formatNow = () => new Date().toLocaleString('en-GB', CLOCK_FORMAT);

export default function LiveClock() {
  const [now, setNow] = useState(formatNow);

  useEffect(() => {
    const timer = setInterval(() => setNow(formatNow()), 1000);
    return () => clearInterval(timer);
  }, []);

  return <span id="live-clock" style={{ color: 'var(--gold)' }}>{now}</span>;
}
