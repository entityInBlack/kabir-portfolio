import { Link } from 'react-router-dom';
import ClientCard from '../components/ClientCard.jsx';
import FaqAccordion from '../components/FaqAccordion.jsx';
import PageTitle from '../components/PageTitle.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import useFadeUp from '../hooks/useFadeUp.js';

const services = [
  {
    icon: '💻',
    name: 'Frontend Development',
    description: 'Building responsive, blazing-fast user interfaces that delight users across all devices and browsers. I focus on clean code and exceptional performance.',
    features: [
      'Responsive HTML5 & CSS3 layouts',
      'React & JavaScript applications',
      'Bootstrap & custom CSS frameworks',
      'Cross-browser compatibility',
      'Lighthouse performance optimisation',
    ],
  },
  {
    icon: '⚙️',
    name: 'Backend Development',
    description: 'Crafting robust, secure server-side logic and APIs that power your applications. Scalable architecture designed to grow with your business.',
    features: [
      'Node.js & Express REST APIs',
      'Database design (MySQL, MongoDB)',
      'Authentication & authorisation (JWT, OAuth)',
      'Server-side rendering',
      'Security hardening & OWASP compliance',
    ],
  },
  {
    icon: '🔗',
    name: 'Full-Stack Web Apps',
    description: 'End-to-end development from concept to deployment. I handle everything — frontend, backend, database, and DevOps — so you can focus on your business.',
    features: [
      'Complete web application development',
      'SPA with React + REST API backend',
      'Admin dashboards & CMS integration',
      'Payment gateway integration',
      'Deployment & cloud hosting setup',
    ],
  },
  {
    icon: '⚡',
    name: 'Web Optimisation',
    description: 'Transforming slow, sluggish websites into high-performance experiences. Better speed means better SEO, better conversions, and happier users.',
    features: [
      'Core Web Vitals improvement',
      'Image & asset optimisation',
      'Caching strategies & CDN setup',
      'Code splitting & lazy loading',
      'SEO technical audit & fixes',
    ],
  },
  {
    icon: '🛒',
    name: 'E-Commerce Development',
    description: 'Building online stores that convert. From product catalogues to checkout flows, I create seamless shopping experiences your customers will love.',
    features: [
      'Custom e-commerce platforms',
      'Shopping cart & checkout system',
      'Payment gateway integration (Stripe, bKash)',
      'Inventory & order management',
      'Mobile-first product pages',
    ],
  },
  {
    icon: '🔧',
    name: 'Website Maintenance',
    description: 'Keeping your website secure, updated, and running smoothly. Ongoing support so you can focus on your business while I handle the technical side.',
    features: [
      'Regular security updates & patches',
      'Bug fixing & troubleshooting',
      'Content updates & additions',
      'Performance monitoring',
      'Monthly reports & recommendations',
    ],
  },
];

const clients = [
  { logo: '🏢', name: 'TechNova Solutions', role: 'Full-Stack Web App' },
  { logo: '🛒', name: 'ShopEase BD', role: 'E-Commerce Platform' },
  { logo: '🌱', name: 'GreenLeaf NGO', role: 'Website & Optimisation' },
  { logo: '🚀', name: 'StartupDhaka', role: 'Landing Page & CRM' },
];

const testimonials = [
  {
    text: '"Kabir built our company website in record time. The design was stunning and the performance was beyond what we expected. A true professional."',
    author: '— Apu Roy, Nirapod Bangladesh Shongstha',
  },
  {
    text: '"Working with Kabir was smooth from start to finish. He understood exactly what we needed and delivered a beautiful, fast e-commerce site."',
    author: '— Ashish kumar mondol, HSTU CSE department',
  },
];

export default function Service() {
  useDocumentTitle('Services — Kabir');
  useFadeUp();

  return (
    <>
      <PageTitle
        title="My Services"
        subtitle="Professional solutions tailored to your business needs."
        breadcrumb="Service"
      />

      <section className="bg-navy">
        <div className="container">
          <h2 className="section-title">What I Offer</h2>
          <div className="section-divider"></div>
          <div className="row g-4">
            {services.map((service) => (
              <div className="col-md-6 col-lg-6" key={service.name}>
                <div className="service-detail-card">
                  <span className="service-icon">{service.icon}</span>
                  <div className="service-name">{service.name}</div>
                  <div className="service-description mb-3">{service.description}</div>
                  {service.features.map((feature) => (
                    <div className="service-feature" key={feature}>{feature}</div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy-light">
        <div className="container">
          <h2 className="section-title">Happy Clients</h2>
          <div className="section-divider"></div>

          <div className="row g-4 mb-5">
            {clients.map((client) => (
              <div className="col-md-6 col-lg-3" key={client.name}>
                <ClientCard {...client} />
              </div>
            ))}
          </div>

          <div className="row g-4 mb-5">
            {testimonials.map((testimonial) => (
              <div className="col-md-6" key={testimonial.author}>
                <div className="testimonial-card">
                  <p className="testimonial-text">{testimonial.text}</p>
                  <div className="testimonial-author">{testimonial.author}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <h3 style={{ fontFamily: "'Playfair Display',serif", color: 'var(--gold)', marginBottom: '0.7rem', fontSize: '1.8rem' }}>
              Ready to work together?
            </h3>
            <p className="about-text mb-4" style={{ maxWidth: '500px', margin: '0 auto 1.8rem' }}>
              Let's turn your vision into a polished, high-performing website. I'm available for new
              projects.
            </p>
            <Link to="/contact" className="btn-primary">Get In Touch</Link>
          </div>
        </div>
      </section>

      <section className="bg-navy">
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
    </>
  );
}
