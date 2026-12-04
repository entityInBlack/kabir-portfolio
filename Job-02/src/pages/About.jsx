import { Link } from 'react-router-dom';
import ClientCard from '../components/ClientCard.jsx';
import PageTitle from '../components/PageTitle.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import useFadeUp from '../hooks/useFadeUp.js';
import useSkillBars from '../hooks/useSkillBars.js';

const personalDetails = [
  [
    { label: '📍 Location', value: 'Dhaka, Bangladesh' },
    { label: '📧 Email', value: 'kabir@example.com' },
    { label: '📞 Phone', value: '+880 1700 000000' },
  ],
  [
    { label: '🎓 Degree', value: 'B.Sc. in Computer Science' },
    { label: '💼 Experience', value: '3+ Years' },
    { label: '🌐 Freelance', value: 'Available' },
  ],
];

const clients = [
  { logo: '🏢', name: 'TechNova Solutions', role: 'Web Redesign & Optimization' },
  { logo: '🛒', name: 'ShopEase BD', role: 'E-Commerce Platform' },
  { logo: '🌱', name: 'GreenLeaf NGO', role: 'Non-Profit Website' },
  { logo: '🚀', name: 'StartupDhaka', role: 'Full-Stack Web App' },
];

const skills = [
  { icon: '🌐', name: 'HTML5', level: '95%' },
  { icon: '🎨', name: 'CSS3', level: '90%' },
  { icon: '⚡', name: 'JavaScript', level: '88%' },
  { icon: '⚛️', name: 'React', level: '80%' },
  { icon: '🅱️', name: 'Bootstrap', level: '92%' },
  { icon: '🟢', name: 'Node.js', level: '75%' },
  { icon: '🗄️', name: 'MySQL', level: '78%' },
  { icon: '🐙', name: 'Git / GitHub', level: '85%' },
];

export default function About() {
  useDocumentTitle('About — Kabir');
  useFadeUp();
  useSkillBars();

  return (
    <>
      <PageTitle
        title="About Me"
        subtitle="Software engineer, problem solver, lifelong learner."
        breadcrumb="About"
      />

      <section className="bg-navy">
        <div className="container">
          {/* The wide side gap is only for large screens; on phones it made the page scroll sideways. */}
          <div className="row align-items-center gy-5 gx-lg-5">
            <div className="col-lg-5">
              <div className="bio-img-placeholder">
                <img
                  src="/images/jahin.jpg"
                  alt="Kabir"
                  style={{ width: '100%', height: '110%', objectFit: 'cover', borderRadius: '12px' }}
                />
              </div>
            </div>

            <div className="col-lg-7">
              <h2 className="section-title text-start mb-2">Who I Am</h2>
              <div className="section-divider" style={{ margin: '0.5rem 0 1.8rem' }}></div>
              <div className="about-text mb-4">
                <p>
                  Hi! I'm <strong style={{ color: 'var(--gold)' }}>Kabir</strong>, a passionate software
                  engineer specializing in crafting elegant, high-performance web applications. I love
                  turning complex problems into intuitive, beautiful digital experiences.
                </p>
                <p>
                  With a strong foundation in both frontend and backend technologies, I bring a
                  full-stack perspective to every project — ensuring seamless user experiences backed by
                  robust, scalable architecture.
                </p>
              </div>

              <div className="row">
                {personalDetails.map((column) => (
                  <div className="col-sm-6" key={column[0].label}>
                    {column.map((item) => (
                      <div className="info-item" key={item.label}>
                        <span className="info-label">{item.label}</span>
                        <span className="info-value">{item.value}</span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>

              <div className="mt-4">
                <Link to="/portfolio" className="btn-primary me-3">View My Work</Link>{' '}
                <Link to="/contact" className="btn-outline">Hire Me</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-navy-light">
        <div className="container">
          <h2 className="section-title">Clients I've Worked With</h2>
          <div className="section-divider"></div>
          <div className="row g-4">
            {clients.map((client) => (
              <div className="col-sm-6 col-lg-3" key={client.name}>
                <ClientCard {...client} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy">
        <div className="container">
          <h2 className="section-title">My Skills</h2>
          <div className="section-divider"></div>
          <div className="row g-4">
            {skills.map((skill) => (
              <div className="col-6 col-md-4 col-lg-2" key={skill.name}>
                <div className="skill-card">
                  <span className="skill-icon">{skill.icon}</span>
                  <div className="skill-name">{skill.name}</div>
                  <div className="skill-bar-outer">
                    <div className="skill-bar-inner" data-width={skill.level}></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
