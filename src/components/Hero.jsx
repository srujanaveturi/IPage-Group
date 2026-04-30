import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Map, Cpu, Zap, Rocket, Compass } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  const navigate = useNavigate();
  const scrollToEcosystem = () => {
    const ecosystemSection = document.getElementById('ecosystem');
    if (ecosystemSection) {
      ecosystemSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToCTA = () => {
    const ctaSection = document.getElementById('cta-section');
    if (ctaSection) {
      ctaSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navigateToVision = () => {
    document.getElementById('vision')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero-container">

      


      {/* Subtle background glow for the hero */}
      <div className="hero-bg-glow"></div>
      
      <div className="hero-content-wrapper">
        <div className="hero-content">
          <motion.h1 
            className="hero-headline"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            Building the Future with <br />
            <span className="highlight">AI, Drones & Digital Systems</span>
          </motion.h1>
          
          <motion.p 
            className="hero-subtext"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            IPAGE GROUP is an integrated ecosystem powering innovation across multiple technologies. <br />
            We simplify complex systems by bringing multiple tools and services into one unified, intelligent platform.
          </motion.p>
          
          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          >
            <button className="cta-button" onClick={scrollToEcosystem}>
              Explore Ecosystem <Compass size={18} className="btn-icon" />
            </button>
            <button className="cta-button vision-btn" onClick={navigateToVision}>
              Discover Vision <Rocket size={18} className="btn-icon" />
            </button>
            <button className="cta-button secondary" onClick={scrollToCTA}>
              Join Now
            </button>
          </motion.div>

          <motion.div 
            className="hero-stats"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.2,
                  delayChildren: 0.6
                }
              }
            }}
          >
            <motion.div 
              className="stat-item"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 }
              }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
            >
              <div className="stat-icon-wrapper"><Map size={24} /></div>
              <span className="stat-label">Precision Mapping</span>
            </motion.div>
            <motion.div 
              className="stat-item"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 }
              }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
            >
              <div className="stat-icon-wrapper"><Cpu size={24} /></div>
              <span className="stat-label">AI Analytics</span>
            </motion.div>
            <motion.div 
              className="stat-item"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 }
              }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
            >
              <div className="stat-icon-wrapper"><Zap size={24} /></div>
              <span className="stat-label">Drone Tech</span>
            </motion.div>
          </motion.div>
        </div>

        <motion.div 
          className="hero-graphic-container"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.6, ease: "easeOut" }}
        >

          <img 
            src="https://images.unsplash.com/photo-1508614589041-895b88991e3e?q=80&w=1200&auto=format&fit=crop" 
            alt="Professional Tech Drone" 
            className="hero-graphic" 
          />
        </motion.div>
      </div>


    </section>
  );
};

export default Hero;
