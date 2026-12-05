import { Link } from 'react-router-dom';
// Bootstrap's script that opens and closes the questions (data-bs-toggle="collapse").
import 'bootstrap/js/dist/collapse';

const faqs = [
  {
    question: 'What types of projects do you take on?',
    answer: 'I work on a wide range of web projects — from simple landing pages and portfolio sites to complex full-stack applications with databases, authentication, and third-party API integrations.',
  },
  {
    question: 'How long does it take to build a website?',
    answer: 'The timeline depends on the complexity of the project. A simple landing page or portfolio site typically takes 3–7 days. A multi-page business website takes 1–3 weeks. A full-stack web application with custom backend logic can take 4–8 weeks or more.',
  },
  {
    question: 'What is your pricing structure?',
    answer: "I offer flexible pricing based on the scope and complexity of your project. Simple static websites start from $150. Dynamic web applications are quoted individually after a free consultation. I can work on a fixed-price basis for well-defined projects, or an hourly rate for ongoing work. Get in touch and I'll send you a detailed quote within 24 hours.",
  },
  {
    question: 'Do you provide support after the project is delivered?',
    answer: 'Yes — every project comes with a free 14-day post-launch support period where I fix any bugs or issues that arise at no extra cost. After that, I offer affordable monthly maintenance packages covering security updates, content changes, performance monitoring, and priority support.',
  },
  {
    question: 'How do we get started working together?',
    answer: (
      <>
        Getting started is simple. Just reach out via the{' '}
        <Link to="/#contact" style={{ color: 'var(--gold)' }}>Contact section</Link>{' '}
        with a brief description of your project. I'll respond within 24 hours to schedule a free
        30-minute discovery call. After understanding your requirements, I'll send over a proposal
        with timeline and pricing. Once approved, we kick off with a 50% deposit and get building!
      </>
    ),
  },
];

export default function FaqAccordion() {
  return (
    <div className="accordion faq-accordion" id="faqAccordion">
      {faqs.map((faq, i) => {
        const number = i + 1;
        const isOpen = i === 0; // The first question starts open.
        return (
          <div className="accordion-item faq-item" key={faq.question}>
            <h2 className="accordion-header" id={`faqHead${number}`}>
              <button
                className={isOpen ? 'accordion-button faq-btn' : 'accordion-button faq-btn collapsed'}
                type="button"
                data-bs-toggle="collapse"
                data-bs-target={`#faqBody${number}`}
                aria-expanded={isOpen}
                aria-controls={`faqBody${number}`}
              >
                <span className="faq-q-num">{String(number).padStart(2, '0')}</span>
                {faq.question}
              </button>
            </h2>
            <div
              id={`faqBody${number}`}
              className={isOpen ? 'accordion-collapse collapse show' : 'accordion-collapse collapse'}
              aria-labelledby={`faqHead${number}`}
              data-bs-parent="#faqAccordion"
            >
              <div className="accordion-body faq-body">{faq.answer}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
