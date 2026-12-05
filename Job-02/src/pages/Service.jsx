import { Link } from 'react-router-dom';
import BottomBack from '../components/BottomBack.jsx';
import ContentCards from '../components/ContentCards.jsx';
import FaqAccordion from '../components/FaqAccordion.jsx';
import PageTitle from '../components/PageTitle.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';

export default function Service() {
  useDocumentTitle('Services — Kabir');

  return (
    <>
      <PageTitle
        title="My Services"
        subtitle="Professional solutions tailored to your business needs."
        breadcrumb="Service"
        backTo="/#service"
      />

      <section className="bg-navy">
        <div className="container">
          <h2 className="section-title">What I Offer</h2>
          <div className="section-divider"></div>
          <ContentCards kind="services" columnClass="col-md-6 col-lg-6">
            {(service, fade) => (
              <div className="service-detail-card" {...fade}>
                <span className="service-icon">{service.icon}</span>
                <div className="service-name">{service.name}</div>
                <div className="service-description mb-3">{service.details}</div>
                {service.features.map((feature, i) => (
                  // The same line can be there twice, so the place is part of the key.
                  <div className="service-feature" key={`${i} ${feature}`}>{feature}</div>
                ))}
              </div>
            )}
          </ContentCards>
        </div>
      </section>

      <section className="bg-navy-light">
        <div className="container">
          <p className="section-eyebrow text-center">Got questions?</p>
          <h2 className="section-title">Frequently Asked Questions</h2>
          <div className="section-divider"></div>

          <div className="row justify-content-center">
            <div className="col-lg-8">
              <FaqAccordion />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-navy">
        <div className="container text-center">
          <h3 style={{ fontFamily: "'Playfair Display',serif", color: 'var(--gold)', marginBottom: '0.7rem', fontSize: '1.8rem' }}>
            Ready to work together?
          </h3>
          <p className="about-text mb-4" style={{ maxWidth: '500px', margin: '0 auto 1.8rem' }}>
            Let's turn your vision into a polished, high-performing website. I'm available for new
            projects.
          </p>
          <Link to="/#contact" className="btn-primary">Get In Touch</Link>
        </div>
      </section>

      <BottomBack fallback="/#service" />
    </>
  );
}
