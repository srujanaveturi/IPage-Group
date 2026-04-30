import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false); // Close menu on route change
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Only track sections if on home page
      if (location.pathname === '/') {
        const sections = ['about', 'vision', 'ecosystem', 'contact'];
        let current = 'home';

        for (const section of sections) {
          const element = document.getElementById(section);
          if (element) {
            const offset = element.offsetTop - 100;
            if (window.scrollY >= offset) {
              current = section;
            }
          }
        }

        if (window.scrollY < 50) current = 'home';
        setActiveSection(current);
      } else {
        // Clear active section if on sub-page (or set to null)
        setActiveSection(null);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleHomeNav = (id) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        if (id) {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 100);
    } else {
      if (id) {
        scrollToSection(id);
      } else {
        scrollToTop();
      }
    }
  };

  const handleAboutNav = () => {
    handleHomeNav('about');
  };

  const handleContactNav = () => {
    handleHomeNav('contact');
  };

  const handleVisionNav = () => {
    handleHomeNav('vision');
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''} ${mobileMenuOpen ? 'mobile-open' : ''}`}>
      <div className="navbar-container">
        {/* Brand */}
        <div className="navbar-brand" onClick={() => handleHomeNav(null)}>
          <img src="/logo.svg" alt="Logo" className="brand-logo" />
          <span className="brand-text">IPAGE GROUP</span>
        </div>

        {/* Mobile Toggle */}
        <div className="mobile-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          <div className="bar"></div>
          <div className="bar"></div>
          <div className="bar"></div>
        </div>

        {/* Main Menu */}
        <ul className={`navbar-menu ${mobileMenuOpen ? 'active' : ''}`}>
          <li className={activeSection === 'home' ? 'active' : ''} onClick={() => handleHomeNav(null)}>Home</li>
          <li className={activeSection === 'about' ? 'active' : ''} onClick={handleAboutNav}>About</li>
          <li className={activeSection === 'vision' ? 'active' : ''} onClick={handleVisionNav}>Vision</li>
          <li className={activeSection === 'ecosystem' ? 'active' : ''} onClick={() => handleHomeNav('ecosystem')}>Ecosystem</li>
          <li className={activeSection === 'contact' ? 'active' : ''} onClick={handleContactNav}>Contact</li>
        </ul>

        {/* CTA */}
        <div className="navbar-cta">
          <button className="btn-get-started" onClick={() => handleHomeNav('cta-section')}>Join Now</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
