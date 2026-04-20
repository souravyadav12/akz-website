import React from 'react';
import { Cpu, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <a href="#" className="logo" style={{ marginBottom: '1rem', display: 'flex' }}>
              <Cpu className="logo-icon" />
              <span>Akz IT Solutions</span>
            </a>
            <p style={{ maxWidth: '300px' }}>
              We design, build and scale highly optimized, secure, and intuitive digital solutions that drive business transformation.
            </p>
            <div className="social-links">
              <a href="#"><Facebook size={18} /></a>
              <a href="#"><Twitter size={18} /></a>
              <a href="#"><Instagram size={18} /></a>
              <a href="#"><Linkedin size={18} /></a>
            </div>
          </div>

          <div>
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#courses">Careers / Internships</a></li>
              <li><a href="#">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4>Services</h4>
            <ul>
              <li><a href="#">Web Development</a></li>
              <li><a href="#">App Development</a></li>
              <li><a href="#">UI/UX Design</a></li>
              <li><a href="#">Digital Marketing</a></li>
              <li><a href="#">Cloud Solutions</a></li>
            </ul>
          </div>

          <div>
            <h4>Contact Info</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', color: '#9ca3af' }}>
                <MapPin size={18} color="#6366f1" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
                <span>..................................</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#9ca3af' }}>
                <Phone size={18} color="#6366f1" />
                <span>+91 0000000000</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#9ca3af' }}>
                <Mail size={18} color="#6366f1" />
                <span>hello@akzwebsite.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Akz IT Solutions. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
