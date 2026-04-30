import React from 'react';
import './CTA.css';

const CTA = () => {
  return (
    <section className="cta-section">
      <div className="cta-glass-card glass-panel subtle-glow">
        <div className="cta-content">
          <h2 className="gradient-text">Ready to Join the Ecosystem?</h2>
          <p>Get early access to our latest drone technologies and AI systems. Join 10k+ innovators worldwide.</p>
          <div className="cta-form">
            <input type="email" placeholder="Enter your email" className="cta-input" />
            <button className="cta-button">Join Now</button>
          </div>
        </div>
        <div className="cta-visual-glow"></div>
      </div>
    </section>
  );
};

export default CTA;
