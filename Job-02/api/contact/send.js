import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

// Turns what the visitor typed into plain text, so it cannot add links or layout to the email.
function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, email, phone, address, message } = req.body;

  if (!name || !email || !phone || !address || !message) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  try {
    // The email library does not throw when sending fails; it returns the error instead.
    const { error } = await resend.emails.send({
      from: 'Kabir Portfolio <onboarding@resend.dev>',
      to: process.env.CONTACT_EMAIL,
      reply_to: email,
      subject: `New message from ${name}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
        <p><strong>Address:</strong> ${escapeHtml(address)}</p>
        <p><strong>Message:</strong><br>${escapeHtml(message)}</p>
      `,
    });

    if (error) {
      console.error(error);
      return res.status(500).json({ error: 'Failed to send email.' });
    }

    return res.status(200).json({ success: true });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Failed to send email.' });
  }
}
