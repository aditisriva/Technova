import React from 'react';
import { Link } from 'react-router-dom';
import './Services.css';

const Services = () => {
  const services = [
    {
      icon: '🌐',
      title: 'Web Development',
      tagline: 'Build powerful web solutions',
      description: 'Create stunning, responsive websites and powerful web applications that engage your audience and drive business growth.',
      features: [
        'Custom Website Development',
        'E-commerce Solutions',
        'Progressive Web Apps',
        'Content Management Systems',
        'API Development & Integration',
        'Performance Optimization'
      ],
      technologies: ['React', 'Node.js', 'Python', 'PHP', 'WordPress'],
      color: '#e50914'
    },
    {
      icon: '📱',
      title: 'Mobile App Development',
      tagline: 'Native & cross-platform apps',
      description: 'Build native and cross-platform mobile applications that provide seamless user experiences on iOS and Android.',
      features: [
        'iOS App Development',
        'Android App Development',
        'Cross-Platform Solutions',
        'App Store Optimization',
        'Mobile UI/UX Design',
        'App Maintenance & Support'
      ],
      technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Xamarin'],
      color: '#b20710'
    },
    {
      icon: '🎨',
      title: 'UI/UX Design',
      tagline: 'Beautiful & intuitive interfaces',
      description: 'Design beautiful, intuitive interfaces that delight users and enhance engagement with your digital products.',
      features: [
        'User Research & Analysis',
        'Wireframing & Prototyping',
        'Visual Design',
        'Interaction Design',
        'Usability Testing',
        'Design Systems'
      ],
      technologies: ['Figma', 'Adobe XD', 'Sketch', 'InVision', 'Principle'],
      color: '#f40612'
    },
    {
      icon: '📈',
      title: 'Digital Marketing',
      tagline: 'Grow your online presence',
      description: 'Grow your online presence and reach your target audience with comprehensive digital marketing strategies.',
      features: [
        'Search Engine Optimization',
        'Social Media Marketing',
        'Content Marketing',
        'Email Marketing',
        'Pay-Per-Click Advertising',
        'Analytics & Reporting'
      ],
      technologies: ['Google Ads', 'Facebook Ads', 'SEMrush', 'HubSpot', 'Mailchimp'],
      color: '#e50914'
    }
  ];

  return (
    <main style={{ marginTop: '70px' }}>
      {/* Header Section */}
      <section className="services-header">
        <div className="container">
          <h1>Our Services</h1>
          <p>Choose your perfect solution</p>
        </div>
      </section>

      {/* Services Grid Section */}
      <section className="section services-grid-section">
        <div className="container">
          <div className="services-grid">
            {services.map((service, index) => (
              <div key={index} className="service-card-new">
                <div className="service-icon-large">{service.icon}</div>
                <h3>{service.title}</h3>
                <p className="service-tagline">{service.tagline}</p>
                <p className="service-description">{service.description}</p>
                
                <div className="service-quick-features">
                  <h5>Key Features:</h5>
                  <ul>
                    {service.features.slice(0, 4).map((feature, idx) => (
                      <li key={idx}>
                        <span className="bullet">•</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="service-tech-preview">
                  {service.technologies.slice(0, 3).map((tech, idx) => (
                    <span key={idx} className="tech-pill">{tech}</span>
                  ))}
                  {service.technologies.length > 3 && (
                    <span className="tech-pill more">+{service.technologies.length - 3}</span>
                  )}
                </div>

                <Link to="/contact" className="service-cta-btn">
                  Get Started <span>→</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section services-why-section">
        <div className="container">
          <h2 className="section-heading">Why Choose Our Services?</h2>
          <div className="why-services-grid">
            <div className="why-service-item">
              <div className="why-icon">⚡</div>
              <h3>Fast Delivery</h3>
              <p>Quick turnaround without compromising quality</p>
            </div>
            <div className="why-service-item">
              <div className="why-icon">💎</div>
              <h3>Premium Quality</h3>
              <p>Top-notch work that exceeds expectations</p>
            </div>
            <div className="why-service-item">
              <div className="why-icon">🛡️</div>
              <h3>Dedicated Support</h3>
              <p>24/7 assistance for all your needs</p>
            </div>
            <div className="why-service-item">
              <div className="why-icon">💰</div>
              <h3>Great Value</h3>
              <p>Competitive pricing with maximum ROI</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="services-cta">
        <div className="container">
          <div className="cta-box">
            <h2>Ready to Transform Your Business?</h2>
            <p>Let's create something amazing together</p>
            <Link to="/contact" className="btn btn-primary btn-large">Start Your Project</Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Services;
