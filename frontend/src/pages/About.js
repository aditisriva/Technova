import React from 'react';
import './About.css';

const About = () => {
  return (
    <main style={{ marginTop: '70px' }}>
      {/* Header Section */}
      <section className="about-header">
        <div className="container">
          <h1>About TechNova</h1>
          <p>Your Digital Transformation Partner</p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="section">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h2>Company Overview</h2>
              <p>
                TechNova Digital Agency is a leading provider of innovative digital solutions, 
                specializing in web development, mobile applications, UI/UX design, and digital 
                marketing. Founded in 2011, we have grown to become a trusted partner for 
                businesses worldwide.
              </p>
              <p>
                With a team of over 50 dedicated professionals, we combine creativity with 
                technical expertise to deliver exceptional results. Our portfolio includes 
                500+ successful projects across various industries, from startups to 
                Fortune 500 companies.
              </p>
              <p>
                We believe in building long-term relationships with our clients by providing 
                transparent communication, reliable support, and solutions that drive real 
                business growth. Our commitment to excellence has earned us recognition as 
                one of the top digital agencies in the industry.
              </p>
            </div>
            <div className="about-image">
              <div className="image-placeholder">
                <span style={{ fontSize: '80px' }}>🏢</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="section mission-section">
        <div className="container">
          <div className="mission-vision-grid">
            <div className="mission-card">
              <div className="card-icon">🎯</div>
              <h2>Our Mission</h2>
              <p>
                To empower businesses with cutting-edge digital solutions that drive growth, 
                innovation, and success. We strive to be the catalyst for digital transformation, 
                helping our clients navigate the ever-evolving technological landscape.
              </p>
              <p>
                Our mission is to deliver excellence in every project, exceed client expectations, 
                and create lasting value through innovative technology solutions. We are committed 
                to fostering a culture of continuous learning, collaboration, and innovation.
              </p>
            </div>

            <div className="mission-card">
              <div className="card-icon">🔭</div>
              <h2>Our Vision</h2>
              <p>
                To become the world's most trusted and innovative digital agency, recognized 
                for our exceptional quality, creativity, and client satisfaction. We envision 
                a future where technology seamlessly integrates with business strategy to 
                create meaningful impact.
              </p>
              <p>
                We aim to lead the industry in digital innovation, setting new standards for 
                excellence and pushing the boundaries of what's possible. Our vision is to 
                build a global community of satisfied clients who trust us as their primary 
                digital partner.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section values-section">
        <div className="container">
          <div className="section-title">
            <h2>Our Core Values</h2>
            <p>The principles that guide everything we do</p>
          </div>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">💡</div>
              <h3>Innovation</h3>
              <p>We constantly explore new technologies and methodologies to deliver cutting-edge solutions.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🤝</div>
              <h3>Integrity</h3>
              <p>We maintain the highest ethical standards in all our business practices and relationships.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">⭐</div>
              <h3>Excellence</h3>
              <p>We are committed to delivering superior quality in every project we undertake.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🚀</div>
              <h3>Growth</h3>
              <p>We believe in continuous improvement and invest in our team's professional development.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section team-section">
        <div className="container">
          <div className="section-title">
            <h2>Our Leadership Team</h2>
            <p>Meet the experts driving our success</p>
          </div>
          <div className="team-grid">
            <div className="team-card">
              <div className="team-avatar">👨‍💼</div>
              <h3>David Thompson</h3>
              <p className="team-role">CEO & Founder</p>
              <p className="team-desc">15+ years in digital strategy and business development</p>
            </div>
            <div className="team-card">
              <div className="team-avatar">👩‍💻</div>
              <h3>Sarah Mitchell</h3>
              <p className="team-role">CTO</p>
              <p className="team-desc">Expert in software architecture and technology innovation</p>
            </div>
            <div className="team-card">
              <div className="team-avatar">👨‍🎨</div>
              <h3>James Parker</h3>
              <p className="team-role">Creative Director</p>
              <p className="team-desc">Award-winning designer with a passion for user experience</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
