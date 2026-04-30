import { Link } from 'react-router-dom';
import { 
  Globe, 
  HelpCircle, 
  Mail, 
  Phone, 
  MapPin, 
  Rocket, 
  Navigation, 
  Layers 
} from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer">
      {/* Background depth elements */}
      <div className="footer-bg-grid"></div>
      <div className="footer-bg-glow"></div>
      <div className="footer-bg-particles">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="footer-particle"></div>
        ))}
      </div>
      <div className="footer-container">
        
        <div className="footer-grid">
          {/* Column 1: Brand */}
          <div className="footer-col brand-col">
            <div className="footer-logo" onClick={scrollToTop}>
              <img src="/logo.svg" alt="Ipage Group Logo" style={{ width: '40px', height: '40px', marginRight: '12px' }} />
              <span className="logo-text">Ipage Group</span>
              <div className="logo-glow"></div>
            </div>
            <p className="brand-description">
              An integrated ecosystem for AI, drone technology, analytics, and digital platforms.
            </p>
            <div className="footer-vision-btn-wrapper">
              <button className="footer-vision-btn" onClick={() => scrollToSection('vision')}>
                Discover Our Vision <Rocket size={16} className="btn-icon" />
              </button>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="footer-col">
            <h3><Navigation size={20} className="heading-icon" /> Quick Links</h3>
            <ul>
              <li onClick={scrollToTop}>Home</li>
              <li onClick={() => scrollToSection('about')}>About</li>
              <li onClick={() => scrollToSection('vision')}>Vision</li>
              <li onClick={() => scrollToSection('ecosystem')}>Ecosystem</li>
              <li onClick={() => scrollToSection('contact')}>Contact</li>
            </ul>
          </div>

          {/* Column 3: Websites / Ecosystem */}
          <div className="footer-col">
            <h3><Globe size={20} className="heading-icon" /> Ecosystem</h3>
            <ul>
              <li><a href="https://indiadroneacademy.com" target="_blank" rel="noopener noreferrer">India Drone Academy</a></li>
              <li><a href="https://devailabs.in" target="_blank" rel="noopener noreferrer">Dev AI Labs</a></li>
              <li><a href="https://www.devsfoundation.com" target="_blank" rel="noopener noreferrer">Devs Foundation</a></li>
              <li><a href="https://ipagevision.com" target="_blank" rel="noopener noreferrer">Ipage Vision</a></li>
              <li><a href="https://dronetv.in" target="_blank" rel="noopener noreferrer">Drone TV</a></li>
              <li><a href="https://virelbiz.com" target="_blank" rel="noopener noreferrer">Virelbiz</a></li>
              <li><a href="https://dronesimulator.in" target="_blank" rel="noopener noreferrer">Drone Simulator</a></li>
              <li><a href="https://ipageums.com" target="_blank" rel="noopener noreferrer">Ipage UMS</a></li>
            </ul>
          </div>

          {/* Column 4: Support */}
          <div className="footer-col">
            <h3><HelpCircle size={20} className="heading-icon" /> Support</h3>
            <ul>
              <li><Link to="/help">Help Center</Link></li>
              <li><Link to="/privacy">Privacy Policy</Link></li>
              <li><Link to="/terms">Terms & Conditions</Link></li>
            </ul>
          </div>

          {/* Column 5: Contact Info */}
          <div className="footer-col contact-col">
            <h3><Layers size={20} className="heading-icon" /> Get in Touch</h3>
            <ul className="contact-list">
              <li>
                <Mail size={18} className="contact-icon" />
                <a href="mailto:support@ipagegroup.com">support@ipagegroup.com</a>
              </li>
              <li>
                <Phone size={18} className="contact-icon" />
                <span>+91 88043 49999</span>
              </li>
              <li>
                <MapPin size={18} className="contact-icon" />
                <span>Hyderabad, India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-divider"></div>

        <div className="footer-bottom">
          <div className="copyright">
            © 2026 Ipage Group. All rights reserved.
          </div>
          
          <div className="social-links">
            <a href="https://www.linkedin.com/company/ipageumservices/" target="_blank" rel="noopener noreferrer" className="social-link" title="LinkedIn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
            </a>
            <a href="https://www.instagram.com/ipageumservices/" target="_blank" rel="noopener noreferrer" className="social-link" title="Instagram">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
            <a href="https://x.com/ipageumservices?t=ct95nznWFQ7GuCS32Mu0Pw&s=09" target="_blank" rel="noopener noreferrer" className="social-link" title="Twitter">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
            <a href="https://www.youtube.com/channel/UCgBpZ1QcWQJYZ9KfTbg_-oQ" target="_blank" rel="noopener noreferrer" className="social-link" title="YouTube">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
            </a>
            <a href="https://www.facebook.com/people/Ipage-Ums/100091517823705/" target="_blank" rel="noopener noreferrer" className="social-link" title="Facebook">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            </a>
          </div>

          <div 
            className="back-to-top"
            onClick={scrollToTop}
          >
            <span>Back to Top</span>
            <div className="back-to-top-icon">
              <span>↑</span>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
