import React from 'react';
import { Container } from 'react-bootstrap';

const slide = {
  title: 'SUMMER SALE UP TO 50%',
  description: 'Refresh your summer style with our hottest deals.',
  image: '/Images/banner1.jpg'
};

function HeroBanner() {
  return (
    <section id="home">
      <div
        className="hero-slide d-flex align-items-center justify-content-center text-white text-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${slide.image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          height: '450px',
        }}
      >
        <Container>
          <div className="hero-content py-5">
            <h1 className="display-3 fw-bold mb-3">
              {slide.title}
            </h1>
            <p className="lead fs-4 mb-4">
              {slide.description}
            </p>
            <a
              href="#products"
              className="btn btn-light btn-lg px-4 py-2 fw-semibold text-primary shadow-sm"
            >
              Shop Now
            </a>
          </div>
        </Container>
      </div>
    </section>
  );
}

export default HeroBanner;
