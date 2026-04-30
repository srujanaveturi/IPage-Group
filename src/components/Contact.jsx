import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-bg-glow"></div>
      
      <div className="contact-header">
        <motion.h2 
          className="gradient-text"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Get in Touch
        </motion.h2>
        <motion.p 
          className="contact-subtitle"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          Have questions about our ecosystem? Our team is here to help you build the future.
        </motion.p>
      </div>

      <div className="contact-container">
        
        <motion.div 
          className="contact-cards-wrapper"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="contact-cards-grid">
            <div className="contact-card glass-panel">
              <div className="card-icon-wrapper">
                <MapPin size={24} />
              </div>
              <div className="card-text">
                <h3>Our Location</h3>
                <p>5A/6B, White Waters, Timber Lake Colony, Hyderabad - 500008, India.</p>
              </div>
            </div>

            <div className="contact-card glass-panel">
              <div className="card-icon-wrapper">
                <Phone size={24} />
              </div>
              <div className="card-text">
                <h3>Call Us</h3>
                <p>+91-8804349999</p>
              </div>
            </div>

            <div className="contact-card glass-panel">
              <div className="card-icon-wrapper">
                <Mail size={24} />
              </div>
              <div className="card-text">
                <h3>Email Us</h3>
                <p>info@ipagegroup.com</p>
              </div>
            </div>

            <div className="contact-card glass-panel">
              <div className="card-icon-wrapper">
                <Globe size={24} />
              </div>
              <div className="card-text">
                <h3>Website</h3>
                <p>www.ipagegroup.com</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="contact-form-wrapper"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <form className="contact-form glass-panel" onSubmit={(e) => e.preventDefault()}>
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input type="text" id="name" placeholder="John Doe" required />
            </div>
            
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input type="email" id="email" placeholder="john@example.com" required />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input type="text" id="subject" placeholder="How can we help you?" required />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" rows="4" placeholder="Write your message here..." required></textarea>
            </div>

            <button type="submit" className="form-submit-btn">
              Send Message
            </button>
          </form>
        </motion.div>

      </div>
    </section>
  );
};

export default Contact;
