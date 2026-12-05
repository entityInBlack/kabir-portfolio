import { Link } from 'react-router-dom';
import HeroCarousel from '../components/HeroCarousel.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import useFadeUp from '../hooks/useFadeUp.js';

const quickFacts = [
  { label: '📍 Location', value: 'Dhaka, Bangladesh' },
  { label: '🎓 Degree', value: 'B.Sc. Computer Science' },
  { label: '📧 Email', value: 'jahinkabir@gmail.com' },
  { label: '🌐 Freelance', value: 'Available' },
];

const missionVision = [
  {
    variant: 'mission',
    icon: '🎯',
    title: 'My Mission',
    text: 'To craft elegant, scalable, and accessible web solutions that genuinely improve people\'s lives. I am committed to writing clean, maintainable code and delivering products that exceed client expectations — on time and on budget.',
    points: [
      'Build with purpose & precision',
      'Prioritise user experience above all',
      'Deliver real business value through technology',
    ],
  },
  {
    variant: 'vision',
    icon: '🔭',
    title: 'My Vision',
    text: 'To become a globally recognised full-stack engineer who bridges the gap between cutting-edge technology and human-centred design — contributing to open source, mentoring the next generation, and building products that matter.',
    points: [
      'Lead impactful engineering teams',
      'Contribute to open-source ecosystems',
      'Make technology accessible to everyone',
    ],
  },
];

const services = [
  {
    icon: '💻',
    name: 'Frontend Development',
    description: 'Responsive, pixel-perfect interfaces with HTML5, CSS3, React, and Bootstrap.',
  },
  {
    icon: '⚙️',
    name: 'Backend Development',
    description: 'Scalable APIs and server-side logic with Node.js, Express, and MySQL.',
  },
  {
    icon: '🔗',
    name: 'Full-Stack Development',
    description: 'End-to-end web applications — from database design to polished UI.',
  },
  {
    icon: '⚡',
    name: 'Web Optimisation',
    description: 'Performance audits, Core Web Vitals improvements, and SEO enhancements.',
  },
];

function AboutSection() {
  return (
    <section className="bg-navy-light">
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
              <p>
                Hi! I'm <strong style={{ color: 'var(--gold)' }}>Kabir</strong>, a passionate Software
                Engineer based in Dhaka, Bangladesh. I specialise in building modern, responsive, and
                high-performance web applications that solve real-world problems.
              </p>
              <p>
                With 3+ years of hands-on experience across the full stack — from crafting pixel-perfect
                React interfaces to designing scalable Node.js APIs — I bring both technical depth and a
                keen eye for design to every project.
              </p>
              <p>
                When I'm not coding, I'm exploring new technologies, contributing to open-source
                projects, or mentoring aspiring developers in my community.
              </p>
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

            <Link to="/about" className="btn-primary me-3">More About Me</Link>{' '}
            <Link to="/contact" className="btn-outline">Hire Me</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function MissionVisionSection() {
  return (
    <section className="bg-navy">
      <div className="container">
        <p className="section-eyebrow text-center">What drives me</p>
        <h2 className="section-title">Mission &amp; Vision</h2>
        <div className="section-divider"></div>

        <div className="row g-4 justify-content-center">
          {missionVision.map((item) => (
            <div className="col-md-6 col-lg-5" key={item.variant}>
              <div className={`mv-card mv-card--${item.variant}`}>
                <div className="mv-icon">{item.icon}</div>
                <h3 className="mv-title">{item.title}</h3>
                <p className="mv-text">{item.text}</p>
                <ul className="mv-list">
                  {item.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section className="bg-navy-light">
      <div className="container">
        <p className="section-eyebrow text-center">What I offer</p>
        <h2 className="section-title">Services</h2>
        <div className="section-divider"></div>
        <div className="row g-4">
          {services.map((service) => (
            <div className="col-md-6 col-lg-3" key={service.name}>
              <div className="service-card">
                <span className="service-icon">{service.icon}</span>
                <div className="service-name">{service.name}</div>
                <div className="service-description">{service.description}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeedbackSection() {
  return (
    <section className="bg-navy">
      <div className="container">
        <p className="section-eyebrow text-center">Kind words</p>
        <h2 className="section-title">Client Feedback</h2>
        <div className="section-divider"></div>

        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className="testimonial-card text-center">
              <div className="testimonial-img-wrapper">
                <img src="/images/apu roy.jpg" alt="Apu Roy" className="testimonial-img" />
              </div>
              <p className="testimonial-text mt-4">
                "Kabir built our company website from scratch and delivered beyond expectations.
                The design was stunning and everything loaded incredibly fast."
              </p>
              <div className="testimonial-author">— Apu Roy, Nirapod Bangladesh Shongstha</div>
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
      <section className="p-0">
        <HeroCarousel />
      </section>
      <AboutSection />
      <MissionVisionSection />
      <ServicesSection />
      <FeedbackSection />
    </>
  );
}
