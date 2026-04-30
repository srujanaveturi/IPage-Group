import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useTime, useTransform, useMotionValue, useSpring } from 'framer-motion';
import './OrbitalEcosystem.css';

const modules = [
  { id: 1, title: 'India Drone Academy', description: 'Premier training institute for future drone pilots and engineers.', icon: '/IDA-logo.png', color: '#FBC02D', link: 'https://indiadroneacademy.com' },
  { id: 2, title: 'Dev AI Labs', description: 'Advanced artificial intelligence research and development hub.', icon: '/dev ai labs-logo.png', color: '#FBC02D', link: 'https://devailabs.in' },
  { id: 3, title: 'Devs Foundation', description: 'Building the core infrastructure for tomorrow\'s digital solutions.', icon: '🏢', color: '#FBC02D', link: 'https://www.devsfoundation.com' },
  { id: 5, title: 'Ipage Vision', description: 'Architecture - Visualizing the future of space.', icon: '/vision-logo.png', color: '#FBC02D', link: 'https://ipagevision.com' },
  { id: 6, title: 'Drone TV', description: 'Live streaming and media broadcasting platform for drone content.', icon: '/dronetv-logo.png', color: '#FBC02D', link: 'https://dronetv.in' },
  { id: 7, title: 'Virelbiz', description: 'Marketing and growth engine for rapid digital expansion.', icon: '/Virelbiz-logo.png', color: '#FBC02D', link: 'https://virelbiz.com' },
  { id: 8, title: 'Drone Simulator', description: 'Immersive virtual environments for safe, realistic flight training.', icon: '/Drone Simulator-logo.png', color: '#FBC02D', link: 'https://dronesimulator.in' },
  { id: 9, title: 'Ipage UMS', description: 'Unified Management System to streamline operations across all modules.', icon: '/IPageUMS-logo.png', color: '#FBC02D', link: 'https://ipageums.com' },
];

const ModuleNode = ({ mod, index, radius, rotation, hoverNode, setHoverNode, setSelectedNode }) => {
  const initialAngle = (index / modules.length) * (2 * Math.PI) - Math.PI / 2;
  const x = Math.cos(initialAngle) * radius;
  const y = Math.sin(initialAngle) * radius;
  const isHovered = hoverNode === mod.id;
  
  // Counter-rotation value that perfectly mirrors the parent's rotation
  const counterRotation = useTransform(rotation, (r) => -r);

  return (
    <motion.div
      className="module-node glass-panel"
      onClick={() => setSelectedNode(mod)}
      onMouseEnter={() => setHoverNode(mod.id)}
      onMouseLeave={() => setHoverNode(null)}
      style={{
        '--module-color': mod.color,
        position: 'absolute',
        top: '50%',
        left: '50%',
        zIndex: isHovered ? 20 : 10,
        x: `calc(-50% + ${x}px)`,
        y: `calc(-50% + ${y}px)`,
        rotate: counterRotation, // This keeps the node upright
        cursor: 'pointer'
      }}
      whileHover={{ scale: 1.15 }}
    >
      <div className="node-content">
        <motion.div 
          className="module-icon" 
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          animate={{ 
            scale: [1, 1.1, 1],
          }}
          transition={{ 
            duration: 4, 
            repeat: Infinity, 
            ease: "easeInOut",
            delay: index * 0.3
          }}
        >
          {mod.icon.startsWith('/') || mod.icon.startsWith('http') ? (
            <img 
              src={mod.icon} 
              alt={mod.title} 
              style={{ 
                width: '80px', 
                height: '50px', 
                objectFit: 'contain',
                filter: mod.icon.includes('vision-logo') ? 'invert(1) hue-rotate(180deg) brightness(1.2)' : 'none'
              }} 
            />
          ) : (
            <span style={{ fontSize: '24px' }}>{mod.icon}</span>
          )}
        </motion.div>
        <div className="module-info">
          <h3>{mod.title}</h3>
        </div>
      </div>
      
      <AnimatePresence>
        {isHovered && (
          <motion.div 
            className="module-tooltip"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
          >
            {mod.description}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="connection-line-container" style={{ transform: `rotate(${initialAngle + Math.PI / 2}rad)` }}>
        <div className="line-glow" style={{ background: `linear-gradient(to top, ${mod.color}00, ${mod.color}40)` }}></div>
      </div>
    </motion.div>
  );
};

const OrbitalEcosystem = () => {
  const navigate = useNavigate();
  const [scale, setScale] = useState(1);
  const radius = 300; 
  const [hoverNode, setHoverNode] = useState(null);
  const [selectedNode, setSelectedNode] = useState(null);
  
  const hubRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const mouseX = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseY = useSpring(y, { stiffness: 150, damping: 15 });

  const time = useTime();
  const rotation = useTransform(time, [0, 60000], [0, 360], { clamp: false });

  useEffect(() => {
    const handleResize = () => {
      const adjustedHeight = window.innerHeight - 80;
      const minDimension = Math.min(window.innerWidth, adjustedHeight);
      let newScale = minDimension / 800; 
      if (newScale > 1) newScale = 1;
      setScale(newScale);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleMouseMove = (e) => {
    if (!hubRef.current) return;
    const rect = hubRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;
    
    // Max movement of 15px in any direction
    const strength = 0.15;
    x.set(distanceX * strength);
    y.set(distanceY * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div className="ecosystem-container">
      <div className="orbit-wrapper" style={{ transform: `scale(${scale})` }}>
        <div className="orbital-rings">
          <div className="ring ring-1"></div>
          <div className="ring ring-2"></div>
          <div className="ring ring-3"></div>
        </div>

        <motion.div 
          ref={hubRef}
          className="central-hub glass-panel subtle-glow"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onClick={() => {
            navigate('/');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          style={{ 
            cursor: 'pointer',
            x: mouseX,
            y: mouseY
          }}
          whileHover={{ scale: 1.05 }}
        >
          <div className="hub-content">
            <motion.img 
              src="/logo.svg" 
              alt="IPage Group Logo" 
              style={{ width: '60px', height: '60px', marginBottom: '8px' }} 
              animate={{ 
                scale: [1, 1.08, 1],
                filter: [
                  'drop-shadow(0 0 0px rgba(254, 195, 16, 0))',
                  'drop-shadow(0 0 15px rgba(254, 195, 16, 0.5))',
                  'drop-shadow(0 0 0px rgba(254, 195, 16, 0))'
                ]
              }}
              transition={{ 
                duration: 4, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
            />
            <h1>IPAGE GROUP</h1>
            <p>Ecosystem Hub</p>
          </div>
          <div className="hub-pulse"></div>
        </motion.div>

        <motion.div 
          className="modules-container"
          style={{ rotate: rotation }}
        >
          {modules.map((mod, index) => (
            <ModuleNode 
              key={mod.id}
              mod={mod}
              index={index}
              radius={radius}
              rotation={rotation}
              hoverNode={hoverNode}
              setHoverNode={setHoverNode}
              setSelectedNode={setSelectedNode}
            />
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedNode && (
          <motion.div 
            className="details-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedNode(null)}
          >
            <motion.div 
              className="details-modal"
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", bounce: 0.4 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="close-btn" onClick={() => setSelectedNode(null)}>&times;</button>
              <div className="modal-icon">
                {selectedNode.icon.startsWith('/') || selectedNode.icon.startsWith('http') ? (
                  <img 
                    src={selectedNode.icon} 
                    alt={selectedNode.title} 
                    style={{ 
                      width: '120px', 
                      height: '80px', 
                      objectFit: 'contain',
                      filter: selectedNode.icon.includes('vision-logo') ? 'invert(1) hue-rotate(180deg) brightness(1.2)' : 'none'
                    }} 
                  />
                ) : (
                  <span style={{ fontSize: '32px' }}>{selectedNode.icon}</span>
                )}
              </div>
              <h2>{selectedNode.title}</h2>
              <p>{selectedNode.description}</p>
              
              <div className="modal-actions" style={{ marginTop: '10px' }}>
                <a href={selectedNode.link} target="_blank" rel="noopener noreferrer" className="modal-cta" style={{ textDecoration: 'none' }}>
                  Visit Site
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default OrbitalEcosystem;
