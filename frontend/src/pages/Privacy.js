import React from 'react';
import './Privacy.css';

const Privacy = () => {
  return (
    <main style={{ marginTop: '70px' }}>
      {/* Header Section */}
      <section className="privacy-header">
        <div className="container">
          <h1>Privacy Policy</h1>
          <p>Last updated: June 2, 2026</p>
        </div>
      </section>

      {/* Privacy Content */}
      <section className="section privacy-content">
        <div className="container">
          <div className="privacy-wrapper">
            <div className="privacy-section">
              <h2>1. Information We Collect</h2>
              <p>
                At TechNova Digital Agency, we are committed to protecting your privacy. This Privacy Policy 
                explains how we collect, use, disclose, and safeguard your information when you visit our 
                website or use our services.
              </p>
              <p>
                We collect information that you provide directly to us, including:
              </p>
              <ul>
                <li>Name and contact information (email address, phone number)</li>
                <li>Company name and business information</li>
                <li>Service preferences and project requirements</li>
                <li>Payment and billing information</li>
                <li>Communications with our team</li>
              </ul>
            </div>

            <div className="privacy-section">
              <h2>2. How We Use Your Information</h2>
              <p>
                We use the information we collect for various purposes, including:
              </p>
              <ul>
                <li>Providing, maintaining, and improving our services</li>
                <li>Processing your transactions and managing your orders</li>
                <li>Sending you technical notices, updates, and support messages</li>
                <li>Responding to your comments, questions, and customer service requests</li>
                <li>Communicating with you about products, services, and events</li>
                <li>Monitoring and analyzing trends, usage, and activities</li>
                <li>Detecting, preventing, and addressing technical issues and security threats</li>
              </ul>
            </div>

            <div className="privacy-section">
              <h2>3. Information Sharing and Disclosure</h2>
              <p>
                We do not sell, trade, or rent your personal information to third parties. We may share 
                your information only in the following circumstances:
              </p>
              <ul>
                <li>With your consent or at your direction</li>
                <li>With service providers who perform services on our behalf</li>
                <li>To comply with legal obligations and respond to legal requests</li>
                <li>To protect the rights and safety of TechNova, our users, and the public</li>
                <li>In connection with a merger, acquisition, or sale of assets</li>
              </ul>
            </div>

            <div className="privacy-section">
              <h2>4. Data Security</h2>
              <p>
                We implement appropriate technical and organizational measures to protect your personal 
                information against unauthorized access, alteration, disclosure, or destruction. These 
                measures include:
              </p>
              <ul>
                <li>Encryption of data in transit and at rest</li>
                <li>Regular security assessments and audits</li>
                <li>Restricted access to personal information</li>
                <li>Employee training on data protection practices</li>
                <li>Secure backup and disaster recovery procedures</li>
              </ul>
              <p>
                However, no method of transmission over the internet or electronic storage is 100% secure. 
                While we strive to protect your personal information, we cannot guarantee its absolute security.
              </p>
            </div>

            <div className="privacy-section">
              <h2>5. Your Rights and Choices</h2>
              <p>
                You have certain rights regarding your personal information:
              </p>
              <ul>
                <li><strong>Access:</strong> You can request access to the personal information we hold about you</li>
                <li><strong>Correction:</strong> You can request that we correct inaccurate or incomplete information</li>
                <li><strong>Deletion:</strong> You can request that we delete your personal information</li>
                <li><strong>Objection:</strong> You can object to our processing of your personal information</li>
                <li><strong>Data Portability:</strong> You can request a copy of your data in a portable format</li>
                <li><strong>Withdraw Consent:</strong> You can withdraw consent for data processing at any time</li>
              </ul>
              <p>
                To exercise these rights, please contact us at privacy@technova.com.
              </p>
            </div>

            <div className="privacy-section">
              <h2>6. Cookies and Tracking Technologies</h2>
              <p>
                We use cookies and similar tracking technologies to collect information about your browsing 
                activities. Cookies help us:
              </p>
              <ul>
                <li>Remember your preferences and settings</li>
                <li>Understand how you use our website</li>
                <li>Improve our website performance and user experience</li>
                <li>Deliver relevant advertising and content</li>
              </ul>
              <p>
                You can control cookies through your browser settings. However, disabling cookies may affect 
                the functionality of our website.
              </p>
            </div>

            <div className="privacy-section">
              <h2>7. Children's Privacy</h2>
              <p>
                Our services are not intended for children under the age of 13. We do not knowingly collect 
                personal information from children under 13. If you believe we have collected information 
                from a child under 13, please contact us immediately at privacy@technova.com.
              </p>
            </div>

            <div className="privacy-section">
              <h2>8. International Data Transfers</h2>
              <p>
                Your information may be transferred to and processed in countries other than your country of 
                residence. These countries may have different data protection laws. We ensure appropriate 
                safeguards are in place to protect your information in accordance with this Privacy Policy.
              </p>
            </div>

            <div className="privacy-section">
              <h2>9. Changes to This Privacy Policy</h2>
              <p>
                We may update this Privacy Policy from time to time. We will notify you of any changes by 
                posting the new Privacy Policy on this page and updating the "Last updated" date. You are 
                advised to review this Privacy Policy periodically for any changes.
              </p>
            </div>

            <div className="privacy-section">
              <h2>10. Contact Us</h2>
              <p>
                If you have any questions, concerns, or requests regarding this Privacy Policy or our data 
                practices, please contact us:
              </p>
              <ul>
                <li><strong>Email:</strong> privacy@technova.com</li>
                <li><strong>Phone:</strong> +1 (555) 123-4567</li>
                <li><strong>Address:</strong> 123 Tech Street, Silicon Valley, CA 94025</li>
              </ul>
            </div>

            <div className="privacy-footer">
              <p>
                <strong>Your privacy matters to us.</strong> We are committed to being transparent about our 
                data practices and protecting your personal information. Thank you for trusting TechNova 
                Digital Agency.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Privacy;
