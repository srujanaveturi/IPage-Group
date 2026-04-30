import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import About from './components/About';
import Contact from './components/Contact';
import OrbitalEcosystem from './components/OrbitalEcosystem';
import CTA from './components/CTA';
import Footer from './components/Footer';
import Vision from './components/Vision';

import InfoPage from './components/InfoPage';
import { useLocation } from 'react-router-dom';
import { useEffect } from 'react';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const helpContent = [
  { heading: "Getting Started", text: "Welcome to the Ipage Group Help Center. Our integrated ecosystem is designed to be intuitive and powerful. Start by exploring the Orbital Ecosystem map to see how our various modules connect." },
  { heading: "Module Integration", text: "Each module within Ipage Group, from India Drone Academy to Virelbiz, is designed to share data and insights seamlessly. If you're looking for specific module support, please visit the module's dedicated website." },
  { heading: "Contacting Support", text: "Need direct assistance? You can reach our support team through the Contact section on the home page or by emailing support@ipagegroup.com." }
];

const privacyContent = [
  { heading: "Data Collection", text: "At Ipage Group, we take your privacy seriously. We collect minimal data necessary to provide our integrated drone and AI services." },
  { heading: "Security Measures", text: "Our systems use industry-standard encryption to protect your data across our entire ecosystem hub." },
  { heading: "User Rights", text: "You have the right to access, correct, or delete your personal information at any time through our central management system." }
];

const termsContent = [
  { heading: "Usage Policy", text: "By using the Ipage Group platform and its associated websites, you agree to comply with all local and international drone and AI regulations." },
  { heading: "Intellectual Property", text: "All content, including the orbital ecosystem design and module names, is the property of IPage UM Services Pvt Ltd." },
  { heading: "Liability", text: "Ipage Group provides cutting-edge technology solutions but is not responsible for the operational decisions made by individual pilots or users of our drone simulators." }
];

function App() {
  return (
    <main>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={
          <>
            <Hero />
            <About />
            <div id="vision" style={{ scrollMarginTop: '80px' }}>
              <Vision />
            </div>
            <div id="ecosystem" style={{ scrollMarginTop: '80px' }}>
              <OrbitalEcosystem />
            </div>
            <Contact />
            <div id="cta-section">
              <CTA />
            </div>
          </>
        } />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/help" element={<InfoPage title="Help Center" content={helpContent} />} />
        <Route path="/privacy" element={<InfoPage title="Privacy Policy" content={privacyContent} />} />
        <Route path="/terms" element={<InfoPage title="Terms & Conditions" content={termsContent} />} />
      </Routes>
      <Footer />
    </main>
  );
}

export default App;
