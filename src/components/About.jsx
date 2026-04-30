import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Rocket } from 'lucide-react';
import './About.css';

const About = () => {
  const navigate = useNavigate();

  const handleVisionClick = () => {
    document.getElementById('vision')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="about" className="about-section">
      <div className="about-container">
        
        {/* Left side text */}
        <motion.div 
          className="about-content"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="gradient-text">About Ipage Group</h2>
          <div className="about-text">
            <p>
              <strong>Ipage Group</strong> is an integrated technology ecosystem focused on building innovative solutions across AI, drone technology, analytics, and digital platforms. Our goal is to simplify complex systems by bringing multiple tools and services into one unified platform.
            </p>
            <p>
              From training and simulation to data intelligence and development tools, Ipage Group empowers individuals, businesses, and developers to learn, build, and scale with confidence in a rapidly evolving digital world.
            </p>
            <p>
              Our specialized <strong>Surveying & Mapping</strong> division leverages cutting-edge UAV technology for high-resolution aerial mapping, topographic surveys, and agricultural monitoring, providing the precision needed for modern infrastructure and smart city planning.
            </p>
          </div>
          
          <button className="cta-button about-btn" onClick={handleVisionClick}>
            Discover Our Vision <Rocket size={18} className="btn-icon" />
          </button>
        </motion.div>

        {/* Right side image */}
        <motion.div 
          className="about-image-wrapper"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="image-glow"></div>
          <img src="/about_drone_realistic.png" alt="IPage Group Advanced Drone Surveying" className="about-image" />
        </motion.div>

      </div>
    </section>
  );
};

export default About;
