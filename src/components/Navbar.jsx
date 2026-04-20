import React, { useState, useEffect } from 'react';
import { Menu, X, Cpu } from 'lucide-react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="navbar" style={{
      background: scrolled ? 'rgba(10, 10, 15, 0.95)' : 'transparent',
      boxShadow: scrolled ? '0 4px 30px rgba(0, 0, 0, 0.1)' : 'none',
      padding: scrolled ? '1rem 0' : '1.5rem 0'
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <a href="#" className="logo">
          <Cpu className="logo-icon" />
          <span>Akz IT Solutions</span>
        </a>
        
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#about">About Us</a>
          <a href="#courses">Courses & Internships</a>
        </div>

        <button 
          className="mobile-menu-btn" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          width: '100%',
          background: 'rgba(10, 10, 15, 0.98)',
          padding: '2rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem',
          borderBottom: '1px solid rgba(255,255,255,0.05)',
          zIndex: 999
        }}>
          <a href="#home" style={{ color: 'white', textDecoration: 'none' }} onClick={() => setMobileMenuOpen(false)}>Home</a>
          <a href="#services" style={{ color: 'white', textDecoration: 'none' }} onClick={() => setMobileMenuOpen(false)}>Services</a>
          <a href="#about" style={{ color: 'white', textDecoration: 'none' }} onClick={() => setMobileMenuOpen(false)}>About Us</a>
          <a href="#courses" style={{ color: 'white', textDecoration: 'none' }} onClick={() => setMobileMenuOpen(false)}>Courses & Internships</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
