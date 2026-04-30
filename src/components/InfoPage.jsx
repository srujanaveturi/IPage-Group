import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import './InfoPage.css';

const InfoPage = ({ title, content }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [title]);

  return (
    <div className="info-page-container">
      <div className="info-bg-glow"></div>
      
      <motion.div 
        className="info-content-card glass-panel"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="gradient-text">{title}</h1>
        <div className="info-text-content">
          {content.map((section, idx) => (
            <div key={idx} className="info-section">
              <h2>{section.heading}</h2>
              <p>{section.text}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default InfoPage;
