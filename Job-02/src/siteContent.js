// Text that more than one page uses (or may use), so that nothing is written twice.

const location = 'Dhaka, Bangladesh';
const degree = 'B.Sc. Computer Science';
const freelance = 'Available';
const email = 'jahinkabir2024@gmail.com';

// The short introduction on the main page.
export const aboutIntro =
  'a passionate Software Engineer based in Dhaka, Bangladesh. I specialise in building modern, ' +
  'responsive, and high-performance web applications that solve real-world problems.';

// The quick facts on the main page.
export const quickFacts = [
  { label: '📍 Location', value: location },
  { label: '🎓 Degree', value: degree },
  { label: '📧 Email', value: email },
  { label: '🌐 Freelance', value: freelance },
];

// The personal details on the About page, in two columns.
export const personalDetails = [
  [
    { label: '📍 Location', value: location },
    { label: '📧 Email', value: email },
    { label: '📞 Phone', value: '+880 1700 000000' },
  ],
  [
    { label: '🎓 Degree', value: 'B.Sc. in Computer Science' },
    { label: '💼 Experience', value: '3+ Years' },
    { label: '🌐 Freelance', value: freelance },
  ],
];

// Services, clients, skills and client feedback are edited on the admin pages and kept in
// the database.
// The lists below are shown only until they have been put into the database.
// "line" is shown on the main page, "details" and "features" on the Service page.
const services = [
  {
    icon: '💻',
    name: 'Frontend Development',
    line: 'Responsive, pixel-perfect interfaces with HTML5, CSS3, React, and Bootstrap.',
    details: 'Building responsive, blazing-fast user interfaces that delight users across all devices and browsers. I focus on clean code and exceptional performance.',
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
    line: 'Scalable APIs and server-side logic with Node.js, Express, and MySQL.',
    details: 'Crafting robust, secure server-side logic and APIs that power your applications. Scalable architecture designed to grow with your business.',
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
    name: 'Full-Stack Development',
    line: 'End-to-end web applications — from database design to polished UI.',
    details: 'End-to-end development from concept to deployment. I handle everything — frontend, backend, database, and DevOps — so you can focus on your business.',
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
    line: 'Performance audits, Core Web Vitals improvements, and SEO enhancements.',
    details: 'Transforming slow, sluggish websites into high-performance experiences. Better speed means better SEO, better conversions, and happier users.',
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
    line: 'Online stores with product pages, cart, checkout and payments.',
    details: 'Building online stores that convert. From product catalogues to checkout flows, I create seamless shopping experiences your customers will love.',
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
    line: 'Updates, fixes and monitoring to keep your site running smoothly.',
    details: 'Keeping your website secure, updated, and running smoothly. Ongoing support so you can focus on your business while I handle the technical side.',
    features: [
      'Regular security updates & patches',
      'Bug fixing & troubleshooting',
      'Content updates & additions',
      'Performance monitoring',
      'Monthly reports & recommendations',
    ],
  },
];

// Client feedback on the main page. "from" is the company or title after the name.
const testimonials = [
  {
    text: '"Kabir built our company website from scratch and delivered beyond expectations. The design was stunning and everything loaded incredibly fast."',
    name: 'Apu Roy',
    from: 'Nirapod Bangladesh Shongstha',
    photo: { url: '/images/apu roy.jpg' },
  },
  {
    text: '"Working with Kabir was smooth from start to finish. He understood exactly what we needed and delivered a beautiful, fast e-commerce site."',
    name: 'Ashish kumar mondol',
    from: 'HSTU CSE department',
  },
];

const clients = [
  { icon: '🏢', name: 'TechNova Solutions', work: 'Web Redesign & Optimization' },
  { icon: '🛒', name: 'ShopEase BD', work: 'E-Commerce Platform' },
  { icon: '🌱', name: 'GreenLeaf NGO', work: 'Non-Profit Website' },
  { icon: '🚀', name: 'StartupDhaka', work: 'Full-Stack Web App' },
];

// "level" is a percentage.
const skills = [
  { icon: '🌐', name: 'HTML5', level: 95 },
  { icon: '🎨', name: 'CSS3', level: 90 },
  { icon: '⚡', name: 'JavaScript', level: 88 },
  { icon: '⚛️', name: 'React', level: 80 },
  { icon: '🅱️', name: 'Bootstrap', level: 92 },
  { icon: '🟢', name: 'Node.js', level: 75 },
  { icon: '🗄️', name: 'MySQL', level: 78 },
  { icon: '🐙', name: 'Git / GitHub', level: 85 },
];

export const contentDefaults = { services, clients, skills, testimonials };

export const contactDetails = [
  { icon: '📧', label: 'Email', value: email, note: 'I reply within 24 hours' },
  { icon: '📞', label: 'Phone', value: '+880 1521102651', note: 'Available Sun – Thu, 10am – 7pm' },
  {
    icon: '📍',
    label: 'Location',
    value: location,
    note: 'Open to remote work worldwide',
    mapUrl: 'https://maps.google.com/?q=Dhaka,Bangladesh',
  },
];

// Websites open in a new tab; the email link opens the visitor's email program.
const newTab = { target: '_blank', rel: 'noopener noreferrer' };

export const socialLinks = [
  { icon: '🐙', label: 'GitHub', href: 'https://github.com/entityInBlack/', ...newTab },
  { icon: '💼', label: 'LinkedIn', href: 'https://www.linkedin.com/in/jahin-kabir-a9304b318/', ...newTab },
  { icon: '📧', label: 'Email', href: `mailto:${email}` },
];
