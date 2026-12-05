import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
// Bootstrap's slider script. It also handles the arrow and dot buttons.
import Carousel from 'bootstrap/js/dist/carousel';

const slides = [
  {
    tagline: 'Welcome to my world',
    heading: <>Hi, I'm <span className="gold">Kabir</span></>,
    sub: 'Software Engineer & Full-Stack Developer',
    button: 'View My Work',
    to: '/#projects',
  },
  {
    tagline: 'What I do best',
    heading: <>Crafting <span className="gold">Elegant</span> Web Solutions</>,
    sub: 'From pixel-perfect UIs to robust backend APIs',
    button: 'Explore Services',
    to: '/#service',
  },
  {
    tagline: "Let's build something great",
    heading: <>Got a <span className="gold">Project</span> in Mind?</>,
    sub: "I'm available for freelance & full-time opportunities",
    button: 'Get In Touch',
    to: '/#contact',
  },
];

export default function HeroCarousel() {
  const carouselRef = useRef(null);

  // Bootstrap only starts sliders found at page load, so start this one here.
  useEffect(() => {
    const element = carouselRef.current;
    const carousel = Carousel.getOrCreateInstance(element);
    carousel.cycle();

    return () => {
      carousel.pause();
      // Bootstrap throws an error if the slider is destroyed while a slide is moving,
      // so in that case destroy it after the slide has finished.
      if (element.querySelector('.carousel-item-start, .carousel-item-end')) {
        element.addEventListener('slid.bs.carousel', () => carousel.dispose(), { once: true });
      } else {
        carousel.dispose();
      }
    };
  }, []);

  return (
    <div
      id="heroCarousel"
      className="carousel slide carousel-fade"
      data-bs-ride="carousel"
      data-bs-interval="4000"
      ref={carouselRef}
    >
      <div className="carousel-indicators">
        {slides.map((slide, i) => (
          <button
            key={slide.to}
            type="button"
            data-bs-target="#heroCarousel"
            data-bs-slide-to={i}
            className={i === 0 ? 'active' : undefined}
          ></button>
        ))}
      </div>

      <div className="carousel-inner">
        {slides.map((slide, i) => (
          <div key={slide.to} className={i === 0 ? 'carousel-item active' : 'carousel-item'}>
            <div className={`carousel-slide slide-${i + 1}`}>
              <div className="carousel-content">
                <p className="carousel-tagline">{slide.tagline}</p>
                <h1 className="carousel-heading">{slide.heading}</h1>
                <p className="carousel-sub">{slide.sub}</p>
                <Link to={slide.to} className="btn-primary">{slide.button}</Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="carousel-control-prev" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev">
        <span className="carousel-control-prev-icon"></span>
      </button>
      <button className="carousel-control-next" type="button" data-bs-target="#heroCarousel" data-bs-slide="next">
        <span className="carousel-control-next-icon"></span>
      </button>
    </div>
  );
}
