import React from 'react';

const WhyChoose = () => {
  return (
    <section className="why-choose" id="customers">
      <h2>Why Choose Us...</h2>
      <div className="why-grid">
        <div data-aos="fade-right" className="why-left">
          <ul>
            <li>
              <strong>✅ Verified & Trusted Projects</strong>
              <p>Every post goes through a background check.</p>
            </li>
            <li>
              <strong>💡 Showcase Your Skills</strong>
              <p>Build your credibility and gain customer trust.</p>
            </li>
            <li>
              <strong>🤝 Connect with Real Customers</strong>
              <p>Find genuine opportunities and collaborations.</p>
            </li>
          </ul>
        </div>
        <div data-aos="fade-left"className="why-right">
          <img
            src={process.env.PUBLIC_URL + '/assets/Group 13.png'}
            alt="Why Choose Us"
          />
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
