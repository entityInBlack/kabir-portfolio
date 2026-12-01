import { useEffect, useState } from 'react';

const EMPTY_FORM = { name: '', email: '', phone: '', address: '', message: '' };

// Returns an error message, or null when every field is valid.
function validate({ name, email, phone, address, message }) {
  if (!name || !email || !phone || !address || !message) {
    return '⚠️ Please fill in all fields.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return '⚠️ Please enter a valid email address.';
  }
  // Digits, spaces, +, -, () and at least 7 digits.
  const digitsOnly = phone.replace(/[^\d]/g, '');
  if (!/^[+\d\s\-().]+$/.test(phone) || digitsOnly.length < 7) {
    return '⚠️ Please enter a valid phone number.';
  }
  if (address.length < 5) {
    return '⚠️ Please enter a complete address.';
  }
  return null;
}

export default function ContactForm() {
  const [values, setValues] = useState(EMPTY_FORM);
  const [feedback, setFeedback] = useState(null); // { type: 'success' | 'error', text }
  const [sending, setSending] = useState(false);

  // Hide the feedback message after 5 seconds.
  useEffect(() => {
    if (!feedback) return undefined;
    const timer = setTimeout(() => setFeedback(null), 5000);
    return () => clearTimeout(timer);
  }, [feedback]);

  const showError = (text) => setFeedback({ type: 'error', text });

  const handleChange = (event) => {
    const { id, value } = event.target;
    setValues((current) => ({ ...current, [id]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const data = Object.fromEntries(
      Object.entries(values).map(([field, value]) => [field, value.trim()])
    );

    const error = validate(data);
    if (error) {
      showError(error);
      return;
    }

    setSending(true);
    fetch('/api/contact/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
      .then((res) => res.json())
      .then((result) => {
        if (result.success) {
          setFeedback({ type: 'success', text: '✅ Message sent! I will get back to you soon.' });
          setValues(EMPTY_FORM);
        } else {
          showError('⚠️ ' + (result.error || 'Something went wrong.'));
        }
      })
      .catch(() => showError('⚠️ Network error. Please try again.'))
      .finally(() => setSending(false));
  };

  // The props shared by every input.
  const field = (id) => ({
    id,
    className: 'form-control',
    value: values[id],
    onChange: handleChange,
    required: true,
  });

  return (
    <form id="contactForm" noValidate onSubmit={handleSubmit}>
      <div className="row g-3">
        <div className="col-sm-6">
          <div className="form-group">
            <label htmlFor="name">Your Name</label>
            <input type="text" placeholder="your name" {...field('name')} />
          </div>
        </div>
        <div className="col-sm-6">
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input type="email" placeholder="you@example.com" {...field('email')} />
          </div>
        </div>
      </div>

      <div className="row g-3">
        <div className="col-sm-6">
          <div className="form-group">
            <label htmlFor="phone">Phone Number</label>
            <input type="tel" {...field('phone')} />
          </div>
        </div>
        <div className="col-sm-6">
          <div className="form-group">
            <label htmlFor="address">Address</label>
            <input type="text" {...field('address')} />
          </div>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="message">Message</label>
        <textarea rows="6" placeholder="Tell me about your project, timeline, and budget..." {...field('message')} />
      </div>

      <div
        id="formMessage"
        style={{
          display: feedback ? 'block' : 'none',
          marginBottom: '1rem',
          fontWeight: 600,
          color: feedback?.type === 'success' ? '#f5a623' : '#ff6b6b',
        }}
      >
        {feedback?.text}
      </div>

      <button
        type="submit"
        className="btn-primary w-100"
        style={{ border: 'none', cursor: 'pointer' }}
        disabled={sending}
      >
        {sending ? 'Sending…' : 'Send Message ✈️'}
      </button>
    </form>
  );
}
