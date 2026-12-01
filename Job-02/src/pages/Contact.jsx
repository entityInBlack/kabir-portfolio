import ContactForm from '../components/ContactForm.jsx';
import PageTitle from '../components/PageTitle.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import useFadeUp from '../hooks/useFadeUp.js';

const contactCards = [
  { icon: '📧', label: 'Email', value: 'kabir@gmail.com', note: 'I reply within 24 hours' },
  { icon: '📞', label: 'Phone', value: '+880 1521102651', note: 'Available Sun – Thu, 10am – 7pm' },
  { icon: '📍', label: 'Location', value: 'Dhaka, Bangladesh', note: 'Open to remote work worldwide' },
];

const socialLinks = ['🐙 GitHub', '💼 LinkedIn', '🐦 Twitter', '💬 WhatsApp'];

export default function Contact() {
  useDocumentTitle('Contact — Kabir');
  useFadeUp();

  return (
    <>
      <PageTitle
        title="Get In Touch"
        subtitle="Let's work together — I'd love to hear about your project."
        breadcrumb="Contact"
      />

      <section className="bg-navy">
        <div className="container">
          <h2 className="section-title">Direct Contact</h2>
          <div className="section-divider"></div>
          <div className="row g-4 justify-content-center">
            {contactCards.map((card) => (
              <div className="col-sm-6 col-lg-4" key={card.label}>
                <div className="contact-info-card">
                  <span className="contact-icon">{card.icon}</span>
                  <div className="contact-label">{card.label}</div>
                  <div className="contact-value">{card.value}</div>
                  <div
                    className="contact-value"
                    style={{ fontSize: '0.82rem', color: 'var(--gray-dim)', marginTop: '0.3rem' }}
                  >
                    {card.note}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="row justify-content-center mt-5">
            <div className="col-auto">
              <div className="d-flex gap-3 flex-wrap justify-content-center">
                {socialLinks.map((label) => (
                  <a href="#" className="btn-outline" style={{ padding: '0.6rem 1.5rem', fontSize: '0.88rem' }} key={label}>
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-form-section">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-7">
              <h2 className="section-title">Send a Message</h2>
              <div className="section-divider"></div>

              <div className="service-card" style={{ padding: '2.5rem' }}>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-navy">
        <div className="container">
          <h2 className="section-title">Find Me</h2>
          <div className="section-divider"></div>
          <div className="row justify-content-center">
            <div className="col-lg-9">
              <div className="map-placeholder">
                <span className="map-icon">📍</span>
                <p>Dhaka, Bangladesh</p>
                <small>Google Maps embed — add your API key to enable the live map below.</small>
                <div className="mt-4">
                  <a
                    href="https://maps.google.com/?q=Dhaka,Bangladesh"
                    target="_blank"
                    rel="noreferrer"
                    className="btn-outline"
                    style={{ fontSize: '0.88rem' }}
                  >
                    Open in Google Maps ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
