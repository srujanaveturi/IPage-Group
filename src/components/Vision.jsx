import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import './Vision.css';

const Vision = () => {
  return (
    <section id="vision" className="vision-page section-padding">
      <div className="vision-hero">
        <motion.h1 
          className="gradient-text"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Our Vision for the Future
        </motion.h1>
        <motion.p 
          className="vision-lead"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          To be the global leader in integrated spatial intelligence and drone-driven ecosystems, 
          empowering a smarter, more connected world through precision and innovation.
        </motion.p>
      </div>

      <div className="vision-container">
        <section className="vision-section">
          <motion.div 
            className="vision-card glass-panel"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h3>Mission</h3>
            <p>
              To democratize advanced surveying and mapping technologies by providing accessible, 
              high-precision drone services and AI-powered analytics to industries worldwide. 
              We bridge the gap between complex spatial data and actionable intelligence.
            </p>
          </motion.div>

          <motion.div 
            className="vision-card glass-panel"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3>Core Values</h3>
            <ul className="vision-list">
              <li><strong>Precision:</strong> Delivering millimeter-accurate data for critical decision-making.</li>
              <li><strong>Innovation:</strong> Continuously pushing the boundaries of UAV and AI integration.</li>
              <li><strong>Sustainability:</strong> Reducing environmental impact through efficient resource monitoring.</li>
              <li><strong>Empowerment:</strong> Training the next generation of drone pilots through our Academy.</li>
            </ul>
          </motion.div>
        </section>

      </div>
    </section>
  );
};

export default Vision;
