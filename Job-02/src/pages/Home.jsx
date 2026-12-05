import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import ContactForm from '../components/ContactForm.jsx';
import ContentCards from '../components/ContentCards.jsx';
import HeroCarousel from '../components/HeroCarousel.jsx';
import ProjectGrid from '../components/ProjectGrid.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import useFadeUp from '../hooks/useFadeUp.js';
import useProjects from '../hooks/useProjects.js';
import {
  aboutIntro, contactDetails, quickFacts, socialLinks, testimonials,
} from '../siteContent.js';

const FEATURED_COUNT = 3;

// Featured projects first, then the newest others. The list arrives newest first.
const pickFeatured = (projects) =>
  [...projects.filter((p) => p.featured), ...projects.filter((p) => !p.featured)]
    .slice(0, FEATURED_COUNT);

function AboutSection() {
  return (
    <section id="about" className="bg-navy-light">
      <div className="container">
        {/* The wide side gap is only for large screens; on phones it made the page scroll sideways. */}
        <div className="row align-items-center gy-5 gx-lg-5">
          <div className="col-lg-5">
            <div className="about-img-wrapper">
              <div className="about-img-placeholder">
                <img
                  src="/images/jahin.jpg"
                  alt="Kabir"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '16px' }}
                />
              </div>
            </div>
          </div>

          <div className="col-lg-7">
            <p className="section-eyebrow">Get to know me</p>
            <h2 className="section-title text-start mb-2">About Me</h2>
            <div className="section-divider" style={{ margin: '0.5rem 0 1.5rem' }}></div>

            <div className="about-text">
              <p>Hi! I'm <strong style={{ color: 'var(--gold)' }}>Kabir</strong>, {aboutIntro}</p>
            </div>

            <div className="row g-3 mt-2 mb-4">
              {quickFacts.map((fact) => (
                <div className="col-sm-6" key={fact.label}>
                  <div className="quick-fact">
                    <span className="quick-fact-label">{fact.label}</span>
                    <span className="quick-fact-value">{fact.value}</span>
                  </div>
                </div>
              ))}
            </div>

            <Link to="/about" className="btn-primary me-3">View more</Link>{' '}
            <Link to="/#contact" className="btn-outline">Hire Me</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  const { status, projects } = useProjects();
  // The same array until the projects change, so that the cards fade in only once.
  const featured = useMemo(() => pickFeatured(projects), [projects]);

  return (
    <section id="projects" className="bg-navy">
      <div className="container">
        <SectionHeading eyebrow="My work" title="Projects" />
        <ProjectGrid status={status} projects={featured} />
        <div className="text-center mt-5">
          <Link to="/projects" className="btn-outline">View all projects</Link>
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section id="service" className="bg-navy-light">
      <div className="container">
        <SectionHeading eyebrow="What I offer" title="Services" />
        <ContentCards kind="services" columnClass="col-md-6 col-lg-4">
          {(service, fade) => (
            <div className="service-card" {...fade}>
              <span className="service-icon">{service.icon}</span>
              <div className="service-name">{service.name}</div>
              <div className="service-description">{service.line}</div>
            </div>
          )}
        </ContentCards>
        <div className="text-center mt-5">
          <Link to="/service" className="btn-outline">View more</Link>
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-navy">
      <div className="container">
        <SectionHeading eyebrow="Kind words" title="Client Feedback" />
        <div className="row g-4 justify-content-center">
          {testimonials.map((testimonial) => (
            <div className="col-md-6" key={testimonial.name}>
              <div className="testimonial-card text-center d-flex flex-column justify-content-center">
                {testimonial.photo && (
                  <div className="testimonial-img-wrapper">
                    <img src={testimonial.photo} alt={testimonial.name} className="testimonial-img" />
                  </div>
                )}
                <p className={testimonial.photo ? 'testimonial-text mt-4' : 'testimonial-text'}>
                  {testimonial.text}
                </p>
                <div className="testimonial-author">{testimonial.author}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="contact-form-section">
      <div className="container">
        <SectionHeading eyebrow="Let's work together" title="Get In Touch" />
        <div className="row g-4 justify-content-center">
          {contactDetails.map((card) => (
            <div className="col-sm-6 col-lg-4" key={card.label}>
              <div className="contact-info-card">
                <span className="contact-icon">{card.icon}</span>
                <div className="contact-label">{card.label}</div>
                <div className="contact-value">{card.value}</div>
                <div className="contact-note">{card.note}</div>
                {card.mapUrl && (
                  <a href={card.mapUrl} target="_blank" rel="noopener noreferrer" className="contact-map-link">
                    Open in Google Maps ↗
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="d-flex gap-3 flex-wrap justify-content-center mt-5">
          {socialLinks.map((link) => (
            <a href={link.href} target={link.target} rel={link.rel} className="btn-outline"style={{ padding: '0.6rem 1.5rem', fontSize: '0.88rem' }} key={link.label}>
              {link.icon} {link.label}
            </a>
          ))}
        </div>

        <div className="row justify-content-center mt-5">
          <div className="col-lg-7">
            <h3 className="contact-form-title">Send a Message</h3>
            <div className="service-card contact-form-card">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  useDocumentTitle('Home — Kabir');
  useFadeUp();

  return (
    <>
      <section id="home" className="p-0">
        <HeroCarousel />
      </section>
      <AboutSection />
      <ProjectsSection />
      <ServicesSection />
      <TestimonialsSection />
      <ContactSection />
    </>
  );
}
