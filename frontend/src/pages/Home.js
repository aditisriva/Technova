import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const services = [
    {
      title: 'Web Development',
      description: 'Custom websites and web applications built with modern technologies.',
      icon: '🌐'
    },
    {
      title: 'Mobile App Development',
      description: 'Native and cross-platform mobile apps for iOS and Android.',
      icon: '📱'
    },
    {
      title: 'UI/UX Design',
      description: 'Beautiful, intuitive designs that enhance user experience.',
      icon: '🎨'
    },
    {
      title: 'Digital Marketing',
      description: 'Comprehensive strategies to grow your online presence.',
      icon: '📈'
    }
  ];

  const stats = [
    { number: '500+', label: 'Projects Completed' },
    { number: '300+', label: 'Happy Clients' },
    { number: '50+', label: 'Team Members' },
    { number: '15+', label: 'Years Experience' }
  ];

  const testimonials = [
    {
      name: 'John Anderson',
      company: 'Tech Innovations',
      text: 'TechNova transformed our digital presence completely. Their team is professional, creative, and delivers on time.',
      rating: 5
    },
    {
      name: 'Emily Rodriguez',
      company: 'Global Ventures',
      text: 'Outstanding service! They understood our needs and delivered beyond expectations. Highly recommended!',
      rating: 5
    },
    {
      name: 'Michael Chen',
      company: 'StartUp Hub',
      text: 'Best decision we made was partnering with TechNova. Their expertise in web development is unmatched.',
      rating: 5
    }
  ];

  const whyChooseUs = [
    {
      title: 'Expert Team',
      description: 'Skilled professionals with years of industry experience.',
      icon: '👥'
    },
    {
      title: 'Quality Assurance',
      description: 'Rigorous testing ensures flawless delivery.',
      icon: '✓'
    },
    {
      title: '24/7 Support',
      description: 'Round-the-clock assistance for all your needs.',
      icon: '🔧'
    },
    {
      title: 'Affordable Pricing',
      description: 'Competitive rates without compromising quality.',
      icon: '💰'
    }
  ];

  return (
    <main style={{ marginTop: '70px' }}>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Transform Your Digital <span className="highlight">Vision</span> Into Reality
            </h1>
            <p className="hero-subtitle">
              We create innovative digital solutions that help businesses thrive in the modern world. 
              Let's build something amazing together.
            </p>
            <div className="hero-buttons">
              <Link to="/contact" className="btn btn-primary">Get Started</Link>
              <Link to="/services" className="btn btn-secondary">Our Services</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section services-section">
        <div className="container">
          <div className="section-title">
            <h2>Our Services</h2>
            <p>Comprehensive digital solutions tailored to your business needs</p>
          </div>
          <div className="services-grid">
            {services.map((service, index) => (
              <div key={index} className="service-card">
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <Link to="/services" className="service-link">Learn More →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section why-choose-section">
        <div className="container">
          <div className="section-title">
            <h2>Why Choose Us</h2>
            <p>We deliver excellence through innovation and dedication</p>
          </div>
          <div className="why-choose-grid">
            {whyChooseUs.map((item, index) => (
              <div key={index} className="why-card">
                <div className="why-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="section stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <h3 className="stat-number">{stat.number}</h3>
                <p className="stat-label">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section testimonials-section">
        <div className="container">
          <div className="section-title">
            <h2>What Our Clients Say</h2>
            <p>Don't just take our word for it</p>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card">
                <div className="testimonial-rating">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i}>⭐</span>
                  ))}
                </div>
                <p className="testimonial-text">"{testimonial.text}"</p>
                <div className="testimonial-author">
                  <h4>{testimonial.name}</h4>
                  <p>{testimonial.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Start Your Project?</h2>
            <p>Let's create something extraordinary together. Get in touch with us today!</p>
            <Link to="/contact" className="btn btn-primary btn-large">Contact Us Now</Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
